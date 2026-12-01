"""Stage 1 of the graph build: one evidence table -> one display graph.

Reads the evidence-level export of Global ER v2 (``edges_v2.csv``: one row per sentence, endpoints already mapped to
canonical ids) and produces ``derived/unified.sqlite`` in a single pass:

1. attach the hybrid-QA verdicts of every sentence *exactly* (article, span, predicate, canonical subject/object), before
   any endpoint is rewritten, so later stages never have to re-match verdicts by name or offset;
2. rewrite endpoints with the evidence-local repairs (generic name -> the named entity in the same sentence, unresolved
   organisation after a role title -> its unique exact namesake, article-scoped people sharing full name + organisation
   + role in >= 2 articles);
3. keep a sentence only when it is eligible: validated rows (QA_PASS / legacy official) need an official status and
   grounded endpoints; every row needs specific (non-generic) endpoints, a non-DENIED status and no self-loop;
4. group the kept sentences into one edge per (subject, predicate, object) (symmetric predicates unordered) and unify
   article-scoped people with the same full name, role and organisation.

QA tiers are carried along as provenance only; nothing is promoted. Every endpoint rewrite is logged.
"""
from __future__ import annotations

import csv
import hashlib
import json
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from datetime import datetime
from pathlib import Path

import networkx as nx

from vckg.entity_linking.generic import is_generic_entity
from vckg.entity_linking.normalize import fold, slugify
from vckg.kg.gate import load_qa_index
from vckg.kg.generic_repair import agency_key
from vckg.kg.role_rules import person_overlay, resolve_role_org_aliases, status_for_role
from vckg.kg.rules import (
    EXCLUSIONS,
    EXTRA_GENERIC,
    SYMMETRIC,
    _endpoints_ok,
    _merge_person_ids,
    _official,
    _repair,
    person_key,
    tone_variant,
)
from vckg.kg.schema import SCHEMA

VERSION = "kg-assemble-v2"
ROOT = Path(__file__).resolve().parents[3]
PIPELINE = ROOT / "data" / "pipeline"
STAGING = ROOT / "data" / "staging" / "staging.sqlite"
VALIDATED_TIERS = {"QA_PASS", "LEGACY_OFFICIAL"}
VERDICT_FIELDS = ("key", "predicate", "subject", "object", "subject_id", "object_id", "label", "methods", "decision", "qclass",
                  "semantic", "semantic_code", "hard_failed", "final_status", "corrections", "chunk")


def _read_csv(path: Path) -> list[dict]:
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def generic_node(node: dict) -> bool:
    """Endpoints that cannot carry a relation: generic names, unresolved text, one-word person names."""
    name = (node.get("name") or "").strip()
    return (is_generic_entity(name) or fold(name) in EXTRA_GENERIC or node.get("entity_type") == "UNRESOLVED_TEXT"
            or (node.get("entity_type") == "PERSON" and len(name.split()) < 2))


class VerdictIndex:
    """Exact sentence-level QA verdicts keyed by ER-canonical ids."""

    def __init__(self, pipeline: Path, entity_map: dict[str, str], person_merges: dict[str, str] | None = None):
        self.by_span = load_qa_index(pipeline)
        self.entity_map = entity_map
        self.person_merges = person_merges or {}

    def canon(self, node: str, chunk: str) -> str:
        """Pipeline id -> ER v2 canonical id; ids ER never saw follow the aggregator's person merges first."""
        for _ in range(8):
            scoped = f"{node}@job:{chunk}"
            if scoped in self.entity_map:
                return self.entity_map[scoped]
            if node in self.entity_map:
                return self.entity_map[node]  # ER v2 decided this id (it may have rejected an earlier merge)
            if node not in self.person_merges:
                return node
            node = self.person_merges[node]
        return node

    def lookup(self, row: dict) -> list[dict]:
        try:
            key = (row["article_id"], int(row["evidence_start"]), int(row["evidence_end"]))
        except (TypeError, ValueError):
            return []
        pair = (row["subject_id"], row["object_id"])
        found = []
        for q in self.by_span.get(key, ()):
            # `key` holds the candidate after the worker's registry consolidation (what staging_edges stores);
            # subject_id/object_id are the pre-consolidation mentions.
            subject, predicate, object_ = (q["key"][:3] if len(q.get("key") or []) >= 3
                                           else (q["subject_id"], q["predicate"], q["object_id"]))
            if predicate != row["relation_type"]:
                continue
            s, o = self.canon(subject, q["chunk"]), self.canon(object_, q["chunk"])
            if (s, o) == pair or (row["relation_type"] in SYMMETRIC and (o, s) == pair):
                found.append({k: q[k] for k in VERDICT_FIELDS})
        return found


def aggregator_person_merges(preview_snapshot: Path) -> dict[str, str]:
    """Cross-article person merges applied by the aggregator before ER v2 (dropped id -> kept id)."""
    db_path = preview_snapshot / "snapshot" / "staging_graph.sqlite"
    if not db_path.exists():
        return {}
    with closing(sqlite3.connect(f"file:{db_path.as_posix()}?mode=ro", uri=True)) as db:
        return dict(db.execute("SELECT dropped, kept FROM person_merges"))


def _named_nodes(nodes: dict[str, dict]) -> dict[str, set[str]]:
    named: dict[str, set[str]] = defaultdict(set)
    for node_id, node in nodes.items():
        if not is_generic_entity(node["name"]):
            key = agency_key(node["name"])
            if key:
                named[key].add(node_id)
            if node["entity_type"] in {"ORGANIZATION", "BANK"}:
                named[f"org:{slugify(fold(node['name']))}"].add(node_id)
    return named


def _uid(key: tuple[str, str, str]) -> str:
    return "unified:" + hashlib.sha256(json.dumps(key, ensure_ascii=False).encode()).hexdigest()[:24]


def _edge_key(subject: str, predicate: str, object_: str) -> tuple[str, str, str]:
    if predicate in SYMMETRIC:
        subject, object_ = sorted((subject, object_))
    return subject, predicate, object_


def assemble(er_dir: Path, out: Path, pipeline: Path = PIPELINE, staging: Path = STAGING) -> dict:
    """Build ``out/derived/unified.sqlite`` from an ER v2 run; ``out`` must not exist yet."""
    status = json.loads((er_dir / "status.json").read_text(encoding="utf-8"))
    if status.get("state") != "COMPLETED":
        raise ValueError("Entity resolution v2 must be COMPLETED")
    if out.exists():
        raise FileExistsError(out)
    nodes = {row["node_id"]: row for row in _read_csv(er_dir / "nodes_v2.csv")}
    rows = _read_csv(er_dir / "edges_v2.csv")
    with closing(sqlite3.connect(f"file:{(er_dir / 'er_v2.sqlite').as_posix()}?mode=ro", uri=True)) as er:
        entity_map = dict(er.execute("SELECT original_key, canonical_id FROM entity_map"))
    verdicts = VerdictIndex(pipeline, entity_map, aggregator_person_merges(Path(status["snapshot"])))
    exclusions = {(r["qa_tier"], r["edge_id"]) for r in _read_csv(EXCLUSIONS)} if EXCLUSIONS.exists() else set()
    counters: Counter = Counter()

    # ---- 1. exact QA verdicts, attached to the original (pre-repair) sentence row
    for row in rows:
        row["_verdicts"] = verdicts.lookup(row)
        counters["evidence_with_qa_verdict" if row["_verdicts"] else "evidence_without_qa_verdict"] += 1

    # ---- 1b. a person endpoint takes the spelling its own sentence uses (tone marks tell people apart: Thiện != Thiền)
    for row in rows:
        for side in ("subject", "object"):
            base = nodes.get(row[f"{side}_id"])
            variant = tone_variant(row[f"{side}_name"], row["evidence_text"]) if base and base["entity_type"] == "PERSON" else None
            if variant:
                split_id = f"{base['node_id']}~{hashlib.sha1(person_key(variant).encode()).hexdigest()[:8]}"
                nodes.setdefault(split_id, {**base, "node_id": split_id, "name": variant, "aliases": "", "original_ids": base["node_id"]})
                row[f"{side}_id"], row[f"{side}_name"] = split_id, variant
                counters["person_tone_variant_split"] += 1

    # ---- 2. validated rows: official status + grounded, specific endpoints; candidate rows: endpoint repairs
    validated, candidates, repair_log = [], [], []
    named = _named_nodes(nodes)
    article_text: dict[str, str | None] = {}
    with closing(sqlite3.connect(f"file:{staging.as_posix()}?mode=ro", uri=True)) as corpus:
        for row in rows:
            if row["qa_tier"] in VALIDATED_TIERS:
                if not _official(row):
                    counters[f"validated_dropped_status_{row['factual_status']}"] += 1
                elif (row["qa_tier"], row["edge_id"]) in exclusions:
                    counters["validated_dropped_screened"] += 1
                elif any(is_generic_entity(nodes[row[f"{s}_id"]]["name"]) for s in ("subject", "object") if row[f"{s}_id"] in nodes):
                    counters["validated_dropped_generic"] += 1
                elif not _endpoints_ok(row, nodes):
                    counters["validated_dropped_identity"] += 1
                else:
                    validated.append(row)
                continue
            fixed = row
            if is_generic_entity(row["subject_name"]) or is_generic_entity(row["object_name"]):
                aid = row["article_id"]
                if aid not in article_text:
                    found = corpus.execute("SELECT text FROM articles WHERE article_id=?", (aid,)).fetchone()
                    article_text[aid] = found[0] if found else None
                repaired = _repair(row, article_text[aid], named, nodes)
                if repaired:
                    fixed, log = repaired
                    repair_log.append(log)
            candidates.append((row, fixed))
    candidates, role_log = resolve_role_org_aliases(candidates, nodes)
    person_map, person_groups = person_overlay([fixed for _, fixed in candidates], nodes)
    counters.update(generic_repairs=len(repair_log), role_org_repairs=len(role_log),
                    person_groups=len(person_groups), person_ids_grouped=len(person_map))

    # ---- 3. per-sentence eligibility and 4. grouping by triple
    grouped: dict[tuple, dict] = {}
    evidence_by_edge: dict[tuple, dict[tuple, dict]] = defaultdict(dict)
    staged = [("validated", row, row, row["factual_status"], "") for row in validated]
    for original, fixed in candidates:
        status, adjustment = status_for_role(fixed, nodes)
        changed = dict(fixed)
        for side in ("subject", "object"):
            changed[f"{side}_id"] = person_map.get(changed[f"{side}_id"], changed[f"{side}_id"])
        staged.append(("candidate", original, changed, status, adjustment))
    for layer, original, row, status, adjustment in staged:
        s, o, p = row["subject_id"], row["object_id"], row["relation_type"]
        if s == o:
            counters["dropped_self_loop"] += 1
            continue
        if s not in nodes or o not in nodes:
            counters["dropped_missing_node"] += 1
            continue
        if generic_node(nodes[s]) or generic_node(nodes[o]):
            counters["dropped_generic_endpoint"] += 1
            continue
        if status == "DENIED" or original["factual_status"] == "DENIED":
            counters["dropped_denied"] += 1
            continue
        key = _edge_key(s, p, o)
        source_uid = f"{original['qa_tier']}:{original['edge_id']}"
        group = grouped.setdefault(key, {"statuses": set(), "source_uids": set(), "windows": set(), "source_modes": set()})
        group["statuses"].add(status)
        group["source_uids"].add(source_uid)
        group["source_modes"].add(layer)
        group["windows"].add((row.get("valid_from") or "", row.get("valid_to") or ""))
        ev_key = (row["article_id"] or "", row["source_url"] or "", row["evidence_start"], row["evidence_end"], row["evidence_text"] or "")
        entry = evidence_by_edge[key].setdefault(ev_key, {**row, "statuses": set(), "source_uids": set(),
                                                          "original_statuses": set(), "adjustments": set(), "verdicts": {}})
        entry["statuses"].add(status)
        entry["source_uids"].add(source_uid)
        entry["original_statuses"].add(original["factual_status"])
        if adjustment:
            entry["adjustments"].add(adjustment)
        for q in original["_verdicts"]:
            entry["verdicts"][json.dumps(q, sort_keys=True, ensure_ascii=False)] = q
        counters[f"kept_{layer}_sentences"] += 1
    grouped, evidence_by_edge, merge_log = _merge_person_ids(nodes, {r["subject_id"] for r in validated} | {r["object_id"] for r in validated},
                                                            grouped, evidence_by_edge)
    merge_log = [(member, canonical, nodes[member]["name"], "SAME_FULL_NAME_ORG_ROLE_GROUP")
                 for member, canonical in sorted(person_map.items())] + list(merge_log)

    # ---- write
    used = sorted({n for key in grouped for n in (key[0], key[2])})
    graph, directed = nx.Graph(), nx.DiGraph()
    graph.add_nodes_from(used)
    directed.add_nodes_from(used)
    for s, _p, o in grouped:
        graph.add_edge(s, o)
        directed.add_edge(s, o)
    folder = out / "derived"
    folder.mkdir(parents=True)
    target = folder / "unified.sqlite"
    with closing(sqlite3.connect(target)) as db:
        db.executescript(SCHEMA)
        for ddl in ("ALTER TABLE edges ADD COLUMN source_edge_uids TEXT", "ALTER TABLE edges ADD COLUMN factual_statuses TEXT",
                    "ALTER TABLE edges ADD COLUMN validity_windows TEXT", "ALTER TABLE evidence ADD COLUMN factual_status TEXT",
                    "ALTER TABLE evidence ADD COLUMN source_factual_statuses TEXT", "ALTER TABLE evidence ADD COLUMN source_edge_uids TEXT",
                    "ALTER TABLE evidence ADD COLUMN status_adjustment TEXT", "ALTER TABLE evidence ADD COLUMN qa_verdicts TEXT",
                    "CREATE TABLE node_merge_log(original_id TEXT PRIMARY KEY, canonical_id TEXT NOT NULL, name TEXT NOT NULL, reason TEXT NOT NULL)",
                    ("CREATE TABLE endpoint_repair_log(source_edge_uid TEXT, article_id TEXT, old_node_id TEXT, new_node_id TEXT, "
                     "old_name TEXT, new_name TEXT, rule TEXT, evidence_start INTEGER, evidence_end INTEGER)"),
                    "CREATE TABLE build_meta(key TEXT PRIMARY KEY, value TEXT)"):
            db.execute(ddl)
        db.executemany("INSERT OR REPLACE INTO node_merge_log VALUES(?,?,?,?)", merge_log)
        db.executemany("INSERT INTO endpoint_repair_log VALUES(?,?,?,?,?,?,?,?,?)", [
            (log["source_edge_uid"], log["article_id"], log["old_node_id"], log["new_node_id"], log["old_name"],
             log["new_name"], log["rule"], log["evidence_start"], log["evidence_end"]) for log in repair_log] + [
            (log["source_edge_uid"], log["article_id"], log["old_node_id"], log["new_node_id"], log["name"],
             nodes[log["new_node_id"]]["name"], "EXACT_NAMED_ORG_ROLE", None, None) for log in role_log])
        db.executemany("INSERT INTO nodes VALUES(?,?,?,?,?,?,?,?,?,?,?,?)", [
            (n, nodes[n]["name"], nodes[n]["entity_type"], nodes[n]["identity_status"], nodes[n].get("aliases") or "",
             0.0, graph.degree(n), directed.in_degree(n), directed.out_degree(n), 0, 0, 0) for n in used])
        edges, evidence = [], []
        for key, group in sorted(grouped.items()):
            uid = _uid(key)
            statuses, windows, records = sorted(group["statuses"]), sorted(group["windows"]), evidence_by_edge[key]
            edges.append((uid, uid, "UNIFIED", *key, statuses[0] if len(statuses) == 1 else "MIXED",
                          windows[0][0] if len(windows) == 1 else None, windows[0][1] if len(windows) == 1 else None,
                          len(records), len({k[0] for k in records if k[0]}), json.dumps(sorted(group["source_uids"])),
                          json.dumps(statuses), json.dumps(windows)))
            for ev_key, item in sorted(records.items(), key=lambda pair: str(pair[0])):
                ev_statuses = sorted(item["statuses"])
                evidence.append((hashlib.sha256(json.dumps((uid, ev_key), ensure_ascii=False).encode()).hexdigest()[:24], uid,
                                 item.get("article_id"), item.get("source_url"), item.get("publisher"), item.get("published_at"),
                                 item.get("evidence_text"), item.get("extraction_method"), item.get("evidence_start"),
                                 item.get("evidence_end"), ev_statuses[0] if len(ev_statuses) == 1 else "MIXED",
                                 json.dumps(sorted(item.get("original_statuses") or ev_statuses)),
                                 json.dumps(sorted(item["source_uids"])), ";".join(sorted(item.get("adjustments") or ())),
                                 json.dumps(list(item.get("verdicts", {}).values()), ensure_ascii=False)))
        db.executemany("INSERT INTO edges VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)", edges)
        db.executemany("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", evidence)
        stamp = datetime.now().astimezone().isoformat(timespec="seconds")
        db.executemany("INSERT INTO build_meta VALUES(?,?)", [("assemble", VERSION), ("assembled_at", stamp),
                                                              ("er_dir", str(er_dir))])
        db.commit()
    metrics = {"snapshot_id": f"{out.name}-unified", "node_count": len(used), "edge_count": len(grouped),
               "display_edge_count": len(grouped), "evidence_count": len(evidence),
               "relation_types": len({k[1] for k in grouped}), "analysis": {}, "assemble": dict(counters),
               "er_dir": str(er_dir), "version": VERSION}
    (folder / "unified_metrics.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    return metrics
