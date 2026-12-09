"""What stands out around one entity, for its page: the sectors it sits at the centre of, and the relations that reach
outside its own part of the network.

* Sectors: every company tied to the entity by ownership, subsidiary, acquisition, credit or partnership is put in a
  sector by keywords (``config/sectors.yaml``) found in its name, or else in the news sentences that link the two.
  It is a reading aid, not a classification of the company; companies with no keyword stay under "Khác".
* Outreach: relations to a partner in another world of the business network (Louvain communities of
  ``special_relations``: people, companies and banks, no agencies), from the trusted tiers, ranked by how much they
  open up: no partner in common, how far apart the two would be without this relation (Granovetter's local bridge),
  how many entities become reachable within three steps only through it, and who sits on the other side.
"""
from __future__ import annotations

import math
import re
import sqlite3
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path

import networkx as nx
import yaml

from vckg.final_project.special_relations import COMPANY_TYPES, Context, cached_context
from vckg.kg.precision import fold

ROOT = Path(__file__).resolve().parents[3]
SECTORS = ROOT / "config" / "sectors.yaml"
OUTWARD = {"OWNS_SHARES_IN": "own", "SUBSIDIARY_OF": "sub", "ACQUIRED": "own", "LENDS_TO": "credit",
           "PARTNERS_WITH": "partner", "JOINT_VENTURE_WITH": "partner", "ISSUED_BOND": None}
ROLE_ORDER = ("ecosystem", "parent", "partner")
REACH = 3
MIN_GAIN = 3
BUSINESS = {"PARTNERS_WITH", "JOINT_VENTURE_WITH"}


@lru_cache(maxsize=1)
def sector_rules(path: str = str(SECTORS)) -> list[dict]:
    data = yaml.safe_load(Path(path).read_text(encoding="utf-8"))["sectors"]

    def pattern(words: list[str]) -> re.Pattern | None:
        words = [fold(w) for w in words or [] if fold(w)]
        return re.compile(r"\b(?:" + "|".join(re.escape(w) for w in words) + r")\b") if words else None

    return [{"key": key, "label": spec["label"], "name": pattern(spec["name"]), "text": pattern(spec.get("text"))}
            for key, spec in data.items()]


def _hits(pattern: re.Pattern | None, text: str) -> int:
    return len(pattern.findall(text)) if pattern and text else 0


def classify(name: str, aliases: list[str], sentences: list[str], entity_type: str = "ORGANIZATION",
             context_names: tuple[str, ...] = ()) -> str | None:
    """Sector key by name keywords (weight 3) and sentence keywords (weight 1); None when nothing matches.
    ``context_names`` (the entity being viewed) are removed from the sentences first, so that a construction group's
    own name does not make every partner a construction company. A company known only from sentences needs two hits
    and a clear lead."""
    if entity_type == "BANK":
        return "tai_chinh"
    words = []
    for n in [name, *aliases]:
        key = fold(n)
        words += [key, fold(re.sub(r"(?<=[a-z])(?=[A-Z])", " ", n))]   # also "VinMetal" -> "vin metal"
        # brand names glued to the group prefix: "vinhomes" -> "homes", "vinpearl" -> "pearl"
        words += [w[3:] for w in key.split() if w.startswith("vin") and len(w) >= 5]
    names = " | ".join(words)
    text = " | ".join(fold(s) for s in sentences)
    for other in sorted({fold(n) for n in context_names if fold(n)}, key=len, reverse=True):
        text = re.sub(rf"\b{re.escape(other)}\b", " ", text)
    named = Counter({r["key"]: _hits(r["name"], names) for r in sector_rules()})
    said = Counter({r["key"]: _hits(r["text"], text) for r in sector_rules()})
    if any(named.values()):
        order = {r["key"]: i for i, r in enumerate(sector_rules())}   # ties go to the sector listed first
        return max((k for k in named if named[k]), key=lambda k: (3 * named[k] + said[k], -order[k]))
    best = said.most_common(2)
    if best[0][1] >= 2 and (len(best) == 1 or best[0][1] > best[1][1]):
        return best[0][0]
    return None


_GENERIC = re.compile(r"^(?:doanh nghiep|cong ty|tap doan|ngan hang|nha dau tu|doi tac)(?: [a-z ]+)?$")


def _generic(name: str) -> bool:
    """A description instead of a name ("Doanh nghiệp Nhà nước", "các ngân hàng"): every word lower case."""
    words = (name or "").split()
    if len(words) == 1 and fold(name) != name.lower():
        return True   # one Vietnamese word ("Cường"): a cut-off person name, not a company
    return bool(words) and all(w.islower() or w in {"Nhà", "Nước"} for w in words[1:]) and bool(_GENERIC.match(fold(name)))


def _named(name: str) -> bool:
    """A proper name worth showing as a stepping stone ("ngân hàng cho vay Ekonomi" is a description)."""
    return bool(name) and not (name[0].islower() and " " in name) and not _generic(name)   # "xAI" is a name


def _role(edges: list[tuple[str, str, str]], center: str) -> str:
    """ecosystem (the entity owns / is parent of / bought it), parent (it owns the entity) or partner."""
    roles = set()
    for s, p, o in edges:
        kind = OUTWARD.get(p)
        if kind == "own":
            roles.add("ecosystem" if s == center else "parent")
        elif kind == "sub":
            roles.add("ecosystem" if o == center else "parent")
        elif kind:
            roles.add("partner")
    return next((r for r in ROLE_ORDER if r in roles), "partner")


def _split_aliases(raw: str | None) -> list[str]:
    return [a for a in re.split(r'[|\[\]",]+', raw or "") if a.strip()]


def sectors(connection: sqlite3.Connection, center: str) -> dict:
    rows = connection.execute(
        "SELECT e.edge_uid, e.subject_id, e.predicate, e.object_id, n.node_id AS other, n.name, n.entity_type, n.aliases "
        "FROM edges e JOIN nodes n ON n.node_id = CASE WHEN e.subject_id=? THEN e.object_id ELSE e.subject_id END "
        "WHERE (e.subject_id=? OR e.object_id=?) AND n.entity_type IN ('ORGANIZATION','BANK')",
        (center, center, center)).fetchall()
    by_other: dict[str, dict] = {}
    for r in rows:
        if r["predicate"] not in OUTWARD or OUTWARD[r["predicate"]] is None or _generic(r["name"]):
            continue
        item = by_other.setdefault(r["other"], {"node_id": r["other"], "name": r["name"], "entity_type": r["entity_type"],
                                                "aliases": r["aliases"], "edges": [], "uids": []})
        item["edges"].append((r["subject_id"], r["predicate"], r["object_id"]))
        item["uids"].append(r["edge_uid"])
    texts = defaultdict(list)
    uids = [u for item in by_other.values() for u in item["uids"]]
    owner = {u: other for other, item in by_other.items() for u in item["uids"]}
    for start in range(0, len(uids), 500):
        chunk = uids[start:start + 500]
        for uid, text in connection.execute(
                f"SELECT edge_uid, evidence_text FROM evidence WHERE edge_uid IN ({','.join('?' * len(chunk))})", chunk):
            texts[owner[uid]].append(text or "")
    labels = {rule["key"]: rule["label"] for rule in sector_rules()}
    me = connection.execute("SELECT name, aliases FROM nodes WHERE node_id=?", (center,)).fetchone()
    context = (me["name"], *_split_aliases(me["aliases"])) if me else ()
    groups: dict[str, list[dict]] = defaultdict(list)
    for other, item in by_other.items():
        key = classify(item["name"], _split_aliases(item["aliases"]), texts[other], item["entity_type"], context) or "khac"
        groups[key].append({"node_id": other, "name": item["name"], "role": _role(item["edges"], center),
                            "relations": len(item["edges"])})
    out = []
    for key, members in groups.items():
        members.sort(key=lambda m: (ROLE_ORDER.index(m["role"]), -m["relations"], m["name"]))
        out.append({"key": key, "label": labels.get(key, "Khác"), "members": members,
                    "ecosystem": sum(m["role"] == "ecosystem" for m in members)})
    out.sort(key=lambda g: (g["key"] == "khac", -len(g["members"]), g["label"]))
    return {"companies": len(by_other), "sectors": out}


def _ball(view: nx.Graph, node: str) -> set[str]:
    return set(nx.single_source_shortest_path_length(view, node, cutoff=REACH))


def outreach(ctx: Context, center: str, limit: int = 6) -> list[dict]:
    """Company ties that reach outside the entity's own circle. A company's own subsidiaries are expected and left out
    (for a person, the companies they own are kept). Kept only when the two share no partner or sit in different
    worlds."""
    if center not in ctx.net:
        return []
    is_person = ctx.g.nodes[center]["entity_type"] == "PERSON"
    mine = set(ctx.net[center])
    ball = _ball(ctx.net, center)
    items = []
    for other in mine:
        if ctx.g.nodes[other]["entity_type"] not in COMPANY_TYPES or ctx.same_brand(center, other):
            continue
        if _generic(ctx.g.nodes[other]["name"]):
            continue
        uids = [u for u in ctx.g.pairs.get(frozenset((center, other)), [])
                if OUTWARD.get(ctx.g.edges[u]["predicate"])]
        trusted = [u for u in uids if ctx.trusted(ctx.g.edges[u])]
        if not trusted:
            continue
        role = _role([(ctx.g.edges[u]["subject_id"], ctx.g.edges[u]["predicate"], ctx.g.edges[u]["object_id"]) for u in trusted], center)
        if role == "ecosystem" and not is_person:
            continue
        common = mine & set(ctx.net[other])
        other_world = ctx.world.get(other) != ctx.world.get(center)
        if common and not other_world:
            continue
        view = nx.restricted_view(ctx.net, [], [(center, other)])
        span = nx.single_source_shortest_path_length(view, center, cutoff=10).get(other)
        gained = ball - _ball(view, center)
        beyond = sorted((m for m in ctx.net[other] if m != center and m not in mine and _named(ctx.g.nodes[m]["name"])),
                        key=lambda m: (-ctx.g.nodes[m]["pagerank"], -ctx.net.degree(m), m))
        if not beyond or len(gained) < MIN_GAIN:
            continue   # a partner known only through this one relation opens nothing up
        score = (2.0 * (not common) + 1.0 * other_world + (3.0 if span is None else min(span, 8) / 8 * 2.5)
                 + math.log1p(len(gained)) + 1.5 * ctx.percentile.get(other, 0))
        w_self, w_other = ctx.world[center], ctx.world[other]
        items.append({
            "node_id": other, "name": ctx.g.nodes[other]["name"], "entity_type": ctx.g.nodes[other]["entity_type"],
            "role": role, "other_world": other_world,
            "score": round(score, 2), "common": len(common), "span": span, "gained": len(gained),
            "world": {"label": ctx.world_label[w_other], "size": ctx.world_size[w_other]},
            "own_world": {"label": ctx.world_label[w_self], "size": ctx.world_size[w_self]},
            "via": [{"node_id": m, "name": ctx.g.nodes[m]["name"], "entity_type": ctx.g.nodes[m]["entity_type"]}
                    for m in beyond[:5]],
            "uids": sorted(trusted, key=lambda u: (-ctx.g.edges[u]["strength"], u)),
        })
    items.sort(key=lambda i: (-i["score"], i["name"]))
    return items[:limit]


@lru_cache(maxsize=2)
def _showcase(path: str, mtime: float, top: int, limit: int) -> tuple[dict, ...]:
    ctx = cached_context(path, mtime, False)
    centers = sorted((n for n in ctx.net if ctx.g.nodes[n]["entity_type"] in COMPANY_TYPES and not _generic(ctx.g.nodes[n]["name"])),
                     key=lambda n: (-ctx.g.nodes[n]["pagerank"], n))[:top]
    between = Counter(frozenset((ctx.world[a], ctx.world[b])) for a, b in ctx.net.edges() if ctx.world[a] != ctx.world[b])
    found = []
    for center in centers:
        for item in outreach(ctx, center, limit=10):
            other = ctx.g.nodes[item["node_id"]]
            # business partnerships only: a bank lending or a fund holding shares is routine, not a surprise
            business = any(ctx.g.edges[u]["predicate"] in BUSINESS for u in item["uids"])
            if (item["common"] or len(item["via"]) < 2 or not business or other["entity_type"] == "BANK"
                    or classify(other["name"], [], []) == "tai_chinh"):
                continue
            pair = frozenset((ctx.world[center], ctx.world[item["node_id"]]))
            rare = item["other_world"] and between[pair] <= 2
            rank = item["score"] + 1.5 * rare + 2 * ctx.percentile.get(center, 0)
            item["uids"].sort(key=lambda u: ctx.g.edges[u]["predicate"] not in BUSINESS)   # the partnership is shown first
            found.append((rank, center, item))
    found.sort(key=lambda f: (-f[0], f[1], f[2]["node_id"]))
    picked, seen = [], set()
    for _, center, item in found:
        if center in seen or item["node_id"] in seen:
            continue   # one card per company, either side
        seen |= {center, item["node_id"]}
        node = ctx.g.nodes[center]
        picked.append({"center": {"node_id": center, "name": node["name"], "entity_type": node["entity_type"]}, **item})
        if len(picked) == limit:
            break
    return tuple(picked)


def showcase(path: Path, top: int = 60, limit: int = 12) -> list[dict]:
    """The most outward-reaching tie of each of the largest companies (by PageRank), one card per company."""
    return [dict(item, uids=list(item["uids"])) for item in _showcase(str(path), path.stat().st_mtime, top, limit)]


def highlights(path: Path, connection: sqlite3.Connection, center: str) -> dict:
    ctx = cached_context(str(path), path.stat().st_mtime, False)
    found = outreach(ctx, center)
    world = ctx.world.get(center)
    return {"sectors": sectors(connection, center), "outreach": found,
            "world": {"label": ctx.world_label[world], "size": ctx.world_size[world]} if world is not None else None}
