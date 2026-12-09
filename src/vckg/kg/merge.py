"""Better display-level entity merging on a copied snapshot (``merge-v2``; staging only, never the ACTIVE one).

Organisations (union-find, every merge logged with its rule):

* ``ORG_SAME_NAME`` / ``ORG_COMPACT_NAME``: same accent-folded name, or (legal names only) the same name without spaces
  ("CTCP No Va" = "CTCP Nova"; brand words such as "Green Land"/"Greenland" are not merged).
* ``ORG_REGISTRY_ALIAS``: the whole name of a non-VERIFIED node equals the registry canonical name of a VERIFIED node
  (identity-provider names only; a bare ticker-shaped name is NOT enough: "VFS", "Sea", "EVe" were wrong in the audit).
* ``ORG_NODE_ALIAS``: an alias already attached to a node equals the whole name of exactly one other node.
* ``ORG_CURATED``: the whole name equals an alias of one group in ``config/identity_aliases.yaml`` (ticker, brand and
  legal name of the same company). A curated identity outranks a single extracted edge between two of its names, so
  these merges are allowed even when the two nodes are linked; the edge becomes a self-loop and is dropped (logged).
* ``AGENCY_ACRONYM``: an agency name equals the initials of another agency name (UBCKNN = Ủy ban Chứng khoán Nhà nước).
* ``AGENCY_CITY_FORM``: agency names that differ only in how the city is written ("Công an TP.HCM" = "Công an Thành
  phố Hồ Chí Minh", "Cục thuế TPHCM" = "Cục Thuế TP. Hồ Chí Minh").
* ``PERSON_TITLE_AS_ORG``: an organisation node that is really a person written with a title ("tỷ phú Phạm Nhật Vượng")
  or listed under ``persons`` in the curated file is merged into the only person node with that full name.

Guards: never merge a person with an organisation (except the rule above), agencies with companies (except curated
groups), two nodes with different tickers, or two nodes already linked by an edge (except curated groups).

Persons (``PERSON_SAME_NAME_NEAR_ORG``): the same full name with its tone marks (>= 3 syllables) and organisations that are the same, or
directly linked as parent/subsidiary/owner (no agency, no hub above ``HUB_LIMIT``). merge-v2.1 tightened these rules
after the audit in data/evaluation/wave2-merge-audit-20261129.

Edges whose endpoints collapse onto the same triple are combined (evidence kept, tier recomputed: >= 2 articles is
A_CORROBORATED); self-loops created by a merge are dropped and logged. After merging, every edge must still fit the
subject/object types of its relation in ``config/relations.yaml``; an edge that no longer fits (an organisation edge
such as PARTNERS_WITH carried onto a person by ``PERSON_TITLE_AS_ORG``) is dropped and logged as
``TYPE_MISMATCH_DROPPED``.
"""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from datetime import datetime
from pathlib import Path

import yaml

from vckg.kg.gate import latest_status
from vckg.kg.precision import fold
from vckg.kg.rules import person_key
from vckg.kg.schema import copy_snapshot
from vckg.kg.schema import network_metrics as _network_metrics

VERSION = "merge-v2.3"
ROOT = Path(__file__).resolve().parents[3]
CURATED = ROOT / "config" / "identity_aliases.yaml"
RELATIONS = ROOT / "config" / "relations.yaml"
REGISTRY = ROOT / "data" / "campaign" / "mass" / "registry_cumulative.sqlite"
COMPANY = {"ORGANIZATION", "BANK"}
AGENCY = {"GOVERNMENT_AGENCY", "REGULATOR"}
LINK_PREDICATES = {"SUBSIDIARY_OF", "OWNS_SHARES_IN", "ACQUIRED", "JOINT_VENTURE_WITH", "PARTNERS_WITH", "LENDS_TO", "ISSUED_BOND"}
GROUP_PREDICATES = {"SUBSIDIARY_OF", "OWNS_SHARES_IN", "ACQUIRED"}
LEGAL_PREFIXES = ("cong ty ", "ctcp ", "ngan hang ", "tap doan ", "tong cong ty ")
PERSON_LINKS = {"CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED", "OWNS_SHARES_IN"}
TIER_ORDER = ("A_CORROBORATED", "B_SINGLE_EVENT", "B_SINGLE_RULE", "C_SINGLE_LLM", "DERIVED")
HUB_LIMIT = 30
_STOP_KEYS = {"ngan hang", "cong ty", "tap doan", "tong cong ty", "ctcp", "quy", "bo", "so"}
PERSON_TITLES = ("tỷ phú ", "doanh nhân ", "đại gia ", "ông ", "bà ")
_CITY_FORMS = ((r"\b(?:tp ?hcm|tp ho chi minh|thanh pho hcm)\b", "thanh pho ho chi minh"), (r"\btp\b", "thanh pho"))


def city_key(key: str) -> str:
    """Folded agency name with the city written one way ("cong an tp hcm" -> "cong an thanh pho ho chi minh")."""
    for pattern, repl in _CITY_FORMS:
        key = re.sub(pattern, repl, key)
    return key


def compact(key: str) -> str:
    return key.replace(" ", "")


def boundaries(key: str) -> set[int]:
    """Positions of word boundaries inside the compact form ("no va" -> {2})."""
    out, pos = set(), 0
    for word in key.split()[:-1]:
        pos += len(word)
        out.add(pos)
    return out


def same_compact(a: str, b: str) -> bool:
    """True when one name is the other written without some spaces ("No Va" = "Nova"), not a re-split ("Phúc Hậu" != "Phú Châu")."""
    if compact(a) != compact(b):
        return False
    ba, bb = boundaries(a), boundaries(b)
    return ba <= bb or bb <= ba


def initials(key: str) -> str:
    return "".join(word[0] for word in key.split() if word)


def node_aliases(raw: str) -> set[str]:
    raw = raw or ""
    if raw.startswith("["):
        try:
            return {fold(a) for a in json.loads(raw) if a}
        except json.JSONDecodeError:
            return set()
    return {fold(a) for a in raw.split("|") if a.strip()}


class Clusters:
    """Union-find that refuses unions violating the guards."""

    def __init__(self, nodes: dict[str, dict], tickers: dict[str, str], linked: set[frozenset]):
        self.parent = {n: n for n in nodes}
        self.members = {n: {n} for n in nodes}
        self.nodes, self.tickers, self.linked = nodes, tickers, linked
        self.log: list[tuple[str, str, str, str]] = []
        self.refused = Counter()

    def find(self, n: str) -> str:
        while self.parent[n] != n:
            self.parent[n] = self.parent[self.parent[n]]
            n = self.parent[n]
        return n

    def _conflict(self, a: str, b: str, allow_kinds: bool, allow_linked: bool = False, allow_person: bool = False) -> str:
        ma, mb = self.members[a], self.members[b]
        kinds_a = {self.nodes[n]["entity_type"] for n in ma}
        kinds_b = {self.nodes[n]["entity_type"] for n in mb}
        if ("PERSON" in kinds_a) != ("PERSON" in kinds_b) and not allow_person:
            return "PERSON_VS_ORG"
        if not allow_kinds and ((kinds_a & AGENCY and kinds_b & COMPANY) or (kinds_a & COMPANY and kinds_b & AGENCY)):
            return "AGENCY_VS_COMPANY"
        ta = {self.tickers[n] for n in ma if n in self.tickers}
        tb = {self.tickers[n] for n in mb if n in self.tickers}
        if ta and tb and not ta & tb:
            return "DIFFERENT_TICKERS"
        if not allow_linked and any(frozenset((x, y)) in self.linked for x in ma for y in mb):
            return "ALREADY_LINKED"
        return ""

    def union(self, a: str, b: str, rule: str, detail: str, allow_kinds: bool = False, allow_linked: bool = False,
              allow_person: bool = False) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        problem = self._conflict(ra, rb, allow_kinds, allow_linked, allow_person)
        if problem:
            self.refused[f"{rule}:{problem}"] += 1
            return False
        if len(self.members[ra]) < len(self.members[rb]):
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.members[ra] |= self.members.pop(rb)
        self.log.append((a, b, rule, detail))
        return True


def load_curated(path: Path = CURATED) -> list[set[str]]:
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    return [{fold(a) for a in group} for group in data["groups"]]


def load_curated_persons(path: Path = CURATED) -> dict[str, str]:
    """Organisation-node name -> person full name (both as ``person_key``), from the ``persons`` section."""
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    return {person_key(alias): person_key(person) for person, aliases in (data.get("persons") or {}).items() for alias in aliases}


def registry_index(path: Path = REGISTRY) -> tuple[dict[str, str], dict[str, set[str]]]:
    """ticker by entity id and identity-provider names (canonical + ticker) by entity id."""
    tickers, names = {}, defaultdict(set)
    if not path.exists():
        return tickers, names
    with closing(sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True)) as db:
        for entity, ticker in db.execute("SELECT entity_id, ticker FROM entities WHERE resolution_status='VERIFIED' AND ticker IS NOT NULL"):
            tickers[entity] = ticker
        for entity, text, kind in db.execute("SELECT entity_id, alias_text, kind FROM aliases WHERE source_type='identity_provider' AND kind='canonical'"):
            names[entity].add(fold(text))
    return tickers, names


def org_merges(c: Clusters, nodes: dict[str, dict], registry_names: dict[str, set[str]], curated: list[set[str]]) -> None:
    orgs = [n for n, v in nodes.items() if v["entity_type"] in COMPANY | AGENCY]
    by_key, by_compact = defaultdict(list), defaultdict(list)
    for n in orgs:
        key = fold(nodes[n]["name"])
        if key and key not in _STOP_KEYS:
            by_key[key].append(n)
            if len(compact(key)) >= 4 and key.startswith(LEGAL_PREFIXES):
                by_compact[compact(key)].append(n)
    for key, group in by_key.items():
        for other in group[1:]:
            c.union(group[0], other, "ORG_SAME_NAME", key)
    for key, group in by_compact.items():
        for i, a in enumerate(group):
            for b in group[i + 1:]:
                if same_compact(fold(nodes[a]["name"]), fold(nodes[b]["name"])):
                    c.union(a, b, "ORG_COMPACT_NAME", key)
    verified = {n for n in orgs if nodes[n]["identity_status"] == "VERIFIED"}
    for n in verified:
        for alias in registry_names.get(n, ()):
            for other in by_key.get(alias, ()):
                if other != n and nodes[other]["identity_status"] != "VERIFIED":
                    c.union(n, other, "ORG_REGISTRY_ALIAS", alias)
    for n in orgs:
        for alias in node_aliases(nodes[n].get("aliases")):
            targets = [t for t in by_key.get(alias, ()) if t != n]
            if len(targets) == 1 and alias not in _STOP_KEYS and len(compact(alias)) >= 3:
                c.union(n, targets[0], "ORG_NODE_ALIAS", alias)
    for group in curated:
        hits = [n for alias in group for n in by_key.get(alias, ())]
        for other in hits[1:]:
            c.union(hits[0], other, "ORG_CURATED", min(group), allow_kinds=True, allow_linked=True)
    agencies = [n for n in orgs if nodes[n]["entity_type"] in AGENCY]
    by_initials = defaultdict(list)
    for n in agencies:
        key = fold(nodes[n]["name"])
        if len(key.split()) >= 4:
            by_initials[initials(key)].append(n)
    for n in agencies:
        key = fold(nodes[n]["name"])
        if " " not in key and len(key) >= 4:
            targets = by_initials.get(key, [])
            if len({c.find(t) for t in targets}) == 1:
                c.union(targets[0], n, "AGENCY_ACRONYM", key)
    by_city = defaultdict(list)
    for n in agencies:
        by_city[city_key(fold(nodes[n]["name"]))].append(n)
    for key, group in by_city.items():
        for other in group[1:]:
            c.union(group[0], other, "AGENCY_CITY_FORM", key)


def person_title_merges(c: Clusters, nodes: dict[str, dict], curated_persons: dict[str, str]) -> None:
    """Organisation nodes that are a titled person name (or curated as one) join the single person node of that name."""
    persons = defaultdict(list)
    for n, v in nodes.items():
        key = person_key(v["name"])
        if v["entity_type"] == "PERSON" and len(key.split()) >= 3:
            persons[key].append(n)
    for n, v in nodes.items():
        if v["entity_type"] == "PERSON":
            continue
        key = person_key(v["name"])
        name = curated_persons.get(key) or next((key[len(t):] for t in PERSON_TITLES if key.startswith(t)), "")
        if len({c.find(p) for p in persons.get(name, ())}) == 1:
            c.union(persons[name][0], n, "PERSON_TITLE_AS_ORG", name, allow_kinds=True, allow_linked=True, allow_person=True)


def person_merges(c: Clusters, nodes: dict[str, dict], edges: list[dict]) -> None:
    org_adj = defaultdict(set)
    person_orgs = defaultdict(set)
    for e in edges:
        s, o = e["subject_id"], e["object_id"]
        ks, ko = nodes[s]["entity_type"], nodes[o]["entity_type"]
        if ks in COMPANY and ko in COMPANY and e["predicate"] in GROUP_PREDICATES:
            rs, ro = c.find(s), c.find(o)
            if rs != ro:
                org_adj[rs].add(ro)
                org_adj[ro].add(rs)
        if ks == "PERSON" and ko in COMPANY and e["predicate"] in PERSON_LINKS:
            person_orgs[s].add(c.find(o))

    def near(a: set[str], b: set[str]) -> bool:
        if a & b:
            return True
        return any(len(org_adj[x]) <= HUB_LIMIT and org_adj[x] & b for x in a)

    by_name = defaultdict(list)
    for n, v in nodes.items():
        key = person_key(v["name"])  # tone marks kept: Thiện and Thiền are two people
        if v["entity_type"] == "PERSON" and len(key.split()) >= 3 and person_orgs.get(n):
            by_name[key].append(n)
    for key, group in by_name.items():
        for i, a in enumerate(group):
            for b in group[i + 1:]:
                if near(person_orgs[a], person_orgs[b]):
                    c.union(a, b, "PERSON_SAME_NAME_NEAR_ORG", key)


def endpoint_types(path: Path = RELATIONS) -> dict[str, tuple[set[str], set[str]]]:
    """Allowed subject and object entity types per predicate, from the relation inventory."""
    spec = yaml.safe_load(path.read_text(encoding="utf-8"))["relations"]
    return {p: (set(r["subject"]), set(r["object"])) for p, r in spec.items()}


def fits_schema(predicate: str, subject_type: str, object_type: str, types: dict[str, tuple[set[str], set[str]]]) -> bool:
    if predicate not in types:
        return True  # relations outside the inventory are not this stage's business
    subjects, objects = types[predicate]
    return subject_type in subjects and object_type in objects


def _canonical(members: set[str], nodes: dict[str, dict], tickers: dict[str, str], degree: Counter) -> str:
    rank = {"VERIFIED": 3, "ARTICLE_GROUNDED": 2, "PROVISIONAL": 1}
    return max(members, key=lambda n: (nodes[n]["entity_type"] == "PERSON", n in tickers,
                                       rank.get(nodes[n]["identity_status"], 0), degree[n], n))


def _date(value: str) -> str:
    value = (value or "")[:10]
    return "" if value.startswith("2002-01-01") else value


def collapse(db: sqlite3.Connection, nodes: dict[str, dict], edges: list[dict], canon: dict[str, str],
             types: dict[str, tuple[set[str], set[str]]], edge_log: str) -> tuple[list, list, list, int]:
    """Move every edge onto the canonical ids in ``canon`` (node -> canonical node; nodes not in it stay), combine edges
    that now share a triple (evidence kept, tier and status recomputed), drop self-loops and edges that no longer fit
    the relation schema, record each edge action in ``edge_log``, fold merged names into the aliases of the canonical
    node and delete merged and orphaned nodes. Returns (combined pairs, dropped loops, dropped type mismatches, orphans)."""
    canon = {n: canon.get(n, n) for n in nodes}
    moved = {n: t for n, t in canon.items() if n != t}
    evidence = defaultdict(list)
    for r in db.execute("SELECT evidence_id, edge_uid, article_id, published_at, factual_status FROM evidence"):
        evidence[r["edge_uid"]].append(dict(r))
    groups = defaultdict(list)
    dropped_loops, dropped_types = [], []
    for e in edges:
        s, o = canon[e["subject_id"]], canon[e["object_id"]]
        if s == o:
            dropped_loops.append(e["edge_uid"])
            continue
        if not fits_schema(e["predicate"], nodes[s]["entity_type"], nodes[o]["entity_type"], types):
            dropped_types.append(e["edge_uid"])
            continue
        groups[(s, e["predicate"], o)].append(e)
    updates, combine = [], []
    for (s, _p, o), group in groups.items():
        group.sort(key=lambda e: (TIER_ORDER.index(e["support_tier"]) if e["support_tier"] in TIER_ORDER else 9, e["edge_uid"]))
        keep = group[0]
        rows = [ev for e in group for ev in evidence[e["edge_uid"]]]
        articles = {r["article_id"] for r in rows}
        tiers = [e["support_tier"] for e in group]
        tier = "A_CORROBORATED" if len(articles) >= 2 and "DERIVED" not in tiers else keep["support_tier"]
        status = latest_status([{"article_id": r["article_id"], "date": _date(r["published_at"]), "status": r["factual_status"]} for r in rows]) if len(group) > 1 else keep["factual_status"]
        source = sorted({u for e in group for u in json.loads(e["source_edge_uids"] or "[]")} | {e["edge_uid"] for e in group[1:]})
        updates.append((s, o, status, len(rows), len(articles), tier, json.dumps(sorted({r["factual_status"] for r in rows})),
                        json.dumps(source), keep["edge_uid"]))
        combine += [(keep["edge_uid"], e["edge_uid"]) for e in group[1:]]

    db.executemany(f"INSERT INTO {edge_log} VALUES(?,?,?)", [(u, "SELF_LOOP_DROPPED", None) for u in dropped_loops] +
                   [(u, "TYPE_MISMATCH_DROPPED", None) for u in dropped_types] +
                   [(old, "COMBINED", new) for new, old in combine])
    db.executemany("UPDATE evidence SET edge_uid=? WHERE edge_uid=?", combine)
    dropped = [(u,) for u in dropped_loops + dropped_types]
    db.executemany("DELETE FROM evidence WHERE edge_uid=?", dropped)
    db.executemany("DELETE FROM edges WHERE edge_uid=?", dropped + [(old,) for _, old in combine])
    db.executemany("UPDATE edges SET subject_id=?, object_id=?, factual_status=?, evidence_count=?, article_count=?, support_tier=?,"
                   " factual_statuses=?, source_edge_uids=? WHERE edge_uid=?", updates)
    changed = {e["edge_uid"] for e in edges if e["subject_id"] in moved or e["object_id"] in moved} | {new for new, _ in combine}
    db.executemany("UPDATE edges SET merge_changed=1 WHERE edge_uid=?", [(u,) for u in changed])
    alias_add = defaultdict(set)
    for n, t in moved.items():
        alias_add[t].add(nodes[n]["name"])
    for t, names in alias_add.items():
        current = node_aliases(nodes[t].get("aliases"))
        merged = sorted(current | {fold(x) for x in names} - {fold(nodes[t]["name"])})
        db.execute("UPDATE nodes SET aliases=? WHERE node_id=?", (json.dumps(merged, ensure_ascii=False), t))
    db.executemany("DELETE FROM nodes WHERE node_id=?", [(n,) for n in moved])
    # a node whose only edges were dropped above is no longer part of the graph
    orphans = db.execute("DELETE FROM nodes WHERE node_id NOT IN (SELECT subject_id FROM edges UNION SELECT object_id FROM edges)").rowcount
    return combine, dropped_loops, dropped_types, orphans


def apply(snapshot: Path, registry: Path = REGISTRY, curated_path: Path = CURATED, relations_path: Path = RELATIONS) -> dict:
    target = snapshot / "derived" / "unified.sqlite"
    types = endpoint_types(relations_path)
    tickers_by_entity, registry_names = registry_index(registry)
    curated = load_curated(curated_path)
    curated_persons = load_curated_persons(curated_path)
    with closing(sqlite3.connect(target)) as db:
        db.row_factory = sqlite3.Row
        if db.execute("SELECT 1 FROM sqlite_master WHERE name='merge_v2_log'").fetchone():
            raise SystemExit("merge-v2 already applied to this snapshot")
        nodes = {r["node_id"]: dict(r) for r in db.execute("SELECT * FROM nodes")}
        edges = [dict(r) for r in db.execute("SELECT * FROM edges")]
        degree = Counter()
        linked = set()
        for e in edges:
            degree[e["subject_id"]] += 1
            degree[e["object_id"]] += 1
            linked.add(frozenset((e["subject_id"], e["object_id"])))
        tickers = {n: tickers_by_entity[n] for n in nodes if n in tickers_by_entity and nodes[n]["identity_status"] == "VERIFIED"}
        c = Clusters(nodes, tickers, linked)
        org_merges(c, nodes, registry_names, curated)
        person_merges(c, nodes, edges)
        person_title_merges(c, nodes, curated_persons)

        canon = {}
        for members in c.members.values():
            target_id = _canonical(members, nodes, tickers, degree)
            for m in members:
                canon[m] = target_id
        moved = {n: t for n, t in canon.items() if n != t}
        rule_of = {}
        for a, b, rule, detail in c.log:
            for n in (a, b):
                rule_of.setdefault(n, (rule, detail))

        db.execute("CREATE TABLE merge_v2_log(original_id TEXT PRIMARY KEY, canonical_id TEXT NOT NULL, rule TEXT NOT NULL, detail TEXT)")
        db.executemany("INSERT INTO merge_v2_log VALUES(?,?,?,?)", [(n, t, *rule_of.get(n, ("", ""))) for n, t in moved.items()])
        db.execute("CREATE TABLE merge_v2_edge_log(edge_uid TEXT PRIMARY KEY, action TEXT NOT NULL, into_uid TEXT)")
        db.execute("ALTER TABLE edges ADD COLUMN merge_changed INTEGER NOT NULL DEFAULT 0")
        combine, dropped_loops, dropped_types, orphans = collapse(db, nodes, edges, canon, types, "merge_v2_edge_log")
        stamp = datetime.now().astimezone().isoformat(timespec="seconds")
        db.executemany("INSERT OR REPLACE INTO gate_meta VALUES(?,?)", [("merge", VERSION), ("merge_at", stamp)])
        analysis = _network_metrics(db)
        after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                 "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                 "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                 "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                 "by_tier": dict(db.execute("SELECT support_tier,count(*) FROM edges GROUP BY 1 ORDER BY 2 DESC").fetchall())}
        db.commit()
    summary = {"version": VERSION, "built_at": stamp, "before": {"nodes": len(nodes), "edges": len(edges)}, "after": after,
               "merged_nodes_by_rule": dict(Counter(rule_of[n][0] for n in moved if n in rule_of)),
               "merged_nodes": len(moved), "combined_edges": len(combine), "self_loops_dropped": len(dropped_loops),
               "type_mismatch_dropped": len(dropped_types), "orphan_nodes_dropped": orphans,
               "refused_unions": dict(c.refused.most_common()), "analysis": analysis,
               "quality_note": "Merges change endpoints: measure precision on a fresh sample that over-weights merged edges."}
    folder = snapshot / "derived"
    metrics_path = folder / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8")) if metrics_path.exists() else {}
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "node_count": after["nodes"], "edge_count": after["edges"],
                    "display_edge_count": after["edges"], "evidence_count": after["evidence"],
                    "relation_types": after["relation_types"], "analysis": analysis, "merge": VERSION})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "merge_v2_metrics.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="snapshot to copy (never modified)")
    parser.add_argument("--name", required=True, help="new snapshot folder name under data/final_project")
    args = parser.parse_args()
    print(json.dumps(apply(copy_snapshot(args.source, args.name)), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
