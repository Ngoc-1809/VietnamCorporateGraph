"""Build one deduplicated, press-evidenced display graph from both local snapshots.

The two input databases are read-only. This derived graph does not change QA decisions.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from pathlib import Path

import networkx as nx

from vckg.entity_linking.generic import is_generic_entity
from vckg.entity_linking.normalize import fold
from vckg.final_project.build import SCHEMA

SYMMETRIC = {"JOINT_VENTURE_WITH", "PARTNERS_WITH"}
EXTRA_GENERIC = {"quy dau tu", "tap doan duong sat phap", "doanh nghiep bat dong san",
                 "cong ty hoat dong", "trai phieu doanh nghiep"}
PERSON_ROLE_RELATIONS = {"CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED", "OWNS_SHARES_IN"}


def derived_dir(snapshot: Path) -> Path:
    return snapshot / "derived"


def _connection(path: Path) -> sqlite3.Connection:
    connection = sqlite3.connect(f"file:{path.resolve().as_posix()}?mode=ro", uri=True)
    connection.row_factory = sqlite3.Row
    return connection


def _generic(node: dict) -> bool:
    name = node["name"].strip()
    return (is_generic_entity(name) or fold(name) in EXTRA_GENERIC
            or node["entity_type"] == "UNRESOLVED_TEXT"
            or (node["entity_type"] == "PERSON" and len(name.split()) < 2))


def _statuses(row: dict) -> set[str]:
    try:
        values = json.loads(row.get("factual_statuses") or "[]")
    except json.JSONDecodeError:
        values = []
    return set(values or [row["factual_status"]]) - {"DENIED"}


def _edge_key(row: dict) -> tuple[str, str, str]:
    subject, object_ = row["subject_id"], row["object_id"]
    if row["predicate"] in SYMMETRIC:
        subject, object_ = sorted((subject, object_))
    return subject, row["predicate"], object_


def _uid(key: tuple[str, str, str]) -> str:
    return "unified:" + hashlib.sha256(json.dumps(key, ensure_ascii=False).encode()).hexdigest()[:24]


def _merge_person_ids(
    nodes: dict[str, dict], passed_ids: set[str],
    grouped: dict[tuple[str, str, str], dict],
    evidence_by_edge: dict[tuple[str, str, str], dict[tuple, dict]],
) -> tuple[dict[tuple[str, str, str], dict], dict[tuple[str, str, str], dict[tuple, dict]], list[tuple]]:
    """Unify a full-name person only when the same role points to the same organization ID.

    Names alone cannot establish identity. Bond issues and organizations are never merged here.
    """
    matches: dict[tuple[str, str, str], set[str]] = defaultdict(set)
    for subject, predicate, object_ in grouped:
        node = nodes[subject]
        if predicate in PERSON_ROLE_RELATIONS and node["entity_type"] == "PERSON":
            matches[(fold(node["name"]), predicate, object_)].add(subject)
    parent: dict[str, str] = {}

    def find(node: str) -> str:
        parent.setdefault(node, node)
        if parent[node] != node:
            parent[node] = find(parent[node])
        return parent[node]

    for members in matches.values():
        if len(members) < 2:
            continue
        first = min(members)
        for member in members:
            parent[find(member)] = find(first)
    clusters: dict[str, set[str]] = defaultdict(set)
    for node in parent:
        clusters[find(node)].add(node)
    mapping: dict[str, str] = {}
    log: list[tuple] = []
    for members in clusters.values():
        if len(members) < 2:
            continue
        canonical = min(members, key=lambda node: (node not in passed_ids, node))
        for member in sorted(members):
            mapping[member] = canonical
            if member != canonical:
                log.append((member, canonical, nodes[member]["name"], "same_full_name_role_org_id"))
    if not mapping:
        return grouped, evidence_by_edge, log
    merged: dict[tuple[str, str, str], dict] = {}
    merged_evidence: dict[tuple[str, str, str], dict[tuple, dict]] = defaultdict(dict)
    for old_key, group in grouped.items():
        subject, predicate, object_ = old_key
        new_key = (mapping.get(subject, subject), predicate, mapping.get(object_, object_))
        target = merged.setdefault(new_key, {field: set() for field in group})
        for field, values in group.items():
            target[field].update(values)
        for ev_key, item in evidence_by_edge[old_key].items():
            record = merged_evidence[new_key].setdefault(
                ev_key, {**item, "statuses": set(), "source_uids": set()})
            record["statuses"].update(item["statuses"])
            record["source_uids"].update(item["source_uids"])
    return merged, merged_evidence, sorted(log)


def build(snapshot: Path) -> dict:
    """Make one edge per canonical directed triple, with distinct source evidence."""
    snapshot = snapshot.resolve()
    files = {"passed": snapshot / "profile.sqlite", "quarantine": snapshot / "quarantine.sqlite"}
    if any(not path.exists() for path in files.values()):
        raise FileNotFoundError("Both profile.sqlite and quarantine.sqlite are required")
    source_nodes: dict[str, dict] = {}
    passed_ids: set[str] = set()
    conflicts: set[str] = set()
    grouped: dict[tuple[str, str, str], dict] = {}
    evidence_by_edge: dict[tuple[str, str, str], dict[tuple, dict]] = defaultdict(dict)
    counters: Counter = Counter()
    with closing(_connection(files["passed"])) as passed, closing(_connection(files["quarantine"])) as quarantine:
        sources = (("passed", passed), ("quarantine", quarantine))
        for source, connection in sources:
            for record in connection.execute("SELECT * FROM nodes"):
                row = dict(record)
                if source == "passed":
                    passed_ids.add(row["node_id"])
                old = source_nodes.setdefault(row["node_id"], row)
                if fold(old["name"]) != fold(row["name"]) or old["entity_type"] != row["entity_type"]:
                    conflicts.add(row["node_id"])
        for source, connection in sources:
            for record in connection.execute("SELECT * FROM edges ORDER BY edge_uid"):
                row = dict(record)
                counters[f"{source}_source_edges"] += 1
                if source == "quarantine" and row["endpoint_quality"] != "ELIGIBLE":
                    counters["excluded_endpoint_quality"] += 1
                    continue
                subject, object_ = row["subject_id"], row["object_id"]
                if subject == object_ or subject not in source_nodes or object_ not in source_nodes:
                    counters["excluded_self_or_missing"] += 1
                    continue
                if subject in conflicts or object_ in conflicts:
                    counters["excluded_identity_conflict"] += 1
                    continue
                if _generic(source_nodes[subject]) or _generic(source_nodes[object_]):
                    counters["excluded_generic"] += 1
                    continue
                statuses = _statuses(row)
                if not statuses:
                    counters["excluded_denied"] += 1
                    continue
                raw_evidence = [dict(item) for item in connection.execute(
                    "SELECT * FROM evidence WHERE edge_uid=?", (row["edge_uid"],))]
                raw_evidence = [item for item in raw_evidence if item.get("factual_status") != "DENIED"
                                and "DENIED" not in json.loads(item.get("source_factual_statuses") or "[]")]
                if not raw_evidence:
                    counters["excluded_no_positive_evidence"] += 1
                    continue
                key = _edge_key(row)
                group = grouped.setdefault(key, {"statuses": set(), "source_uids": set(),
                                                 "windows": set(), "source_modes": set()})
                group["statuses"].update(statuses)
                group["source_uids"].add(f"{source}:{row['edge_uid']}")
                group["source_modes"].add(source)
                group["windows"].add((row.get("valid_from") or "", row.get("valid_to") or ""))
                for item in raw_evidence:
                    ev_key = (item.get("article_id") or "", item.get("source_url") or "",
                              item.get("evidence_start"), item.get("evidence_end"),
                              item.get("evidence_text") or "")
                    entry = evidence_by_edge[key].setdefault(ev_key, {**item, "statuses": set(),
                                                                    "source_uids": set()})
                    entry["statuses"].add(item.get("factual_status") or row["factual_status"])
                    entry["source_uids"].add(f"{source}:{row['edge_uid']}")
                counters[f"{source}_included_edges"] += 1
    grouped, evidence_by_edge, person_merge_log = _merge_person_ids(
        source_nodes, passed_ids, grouped, evidence_by_edge)
    used = {node for subject, _predicate, object_ in grouped for node in (subject, object_)}
    graph, directed = nx.Graph(), nx.DiGraph()
    graph.add_nodes_from(used)
    directed.add_nodes_from(used)
    for subject, _predicate, object_ in grouped:
        graph.add_edge(subject, object_)
        directed.add_edge(subject, object_)
    components = sorted(nx.connected_components(graph), key=lambda group: (-len(group), min(group)))
    communities = sorted(nx.community.louvain_communities(graph, seed=7),
                         key=lambda group: (-len(group), min(group)))
    component_of = {node: index for index, group in enumerate(components) for node in group}
    community_of = {node: index for index, group in enumerate(communities) for node in group}
    core = nx.core_number(graph)
    pagerank = nx.pagerank(directed, alpha=0.85, weight=None)
    destination = derived_dir(snapshot)
    destination.mkdir(parents=True, exist_ok=True)
    temporary = destination / "unified.building.sqlite"
    if temporary.exists():
        temporary.unlink()
    db = sqlite3.connect(temporary)
    try:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN source_edge_uids TEXT")
        db.execute("ALTER TABLE edges ADD COLUMN factual_statuses TEXT")
        db.execute("ALTER TABLE edges ADD COLUMN validity_windows TEXT")
        db.execute("ALTER TABLE evidence ADD COLUMN factual_status TEXT")
        db.execute("ALTER TABLE evidence ADD COLUMN source_factual_statuses TEXT")
        db.execute("ALTER TABLE evidence ADD COLUMN source_edge_uids TEXT")
        db.execute("CREATE TABLE node_merge_log (original_id TEXT PRIMARY KEY, canonical_id TEXT NOT NULL, "
                   "name TEXT NOT NULL, reason TEXT NOT NULL)")
        db.executemany("INSERT INTO node_merge_log VALUES(?,?,?,?)", person_merge_log)
        db.executemany("INSERT INTO nodes VALUES(?,?,?,?,?,?,?,?,?,?,?,?)", [
            (node, source_nodes[node]["name"], source_nodes[node]["entity_type"],
             source_nodes[node]["identity_status"], source_nodes[node]["aliases"],
             pagerank[node], graph.degree(node), directed.in_degree(node), directed.out_degree(node),
             community_of[node], core[node], component_of[node]) for node in sorted(used)])
        edges = []
        evidence = []
        overlap = 0
        for key, group in sorted(grouped.items()):
            uid = _uid(key)
            statuses = sorted(group["statuses"])
            windows = sorted(group["windows"])
            records = evidence_by_edge[key]
            overlap += len(group["source_modes"]) > 1
            edges.append((uid, uid, "UNIFIED", *key,
                          statuses[0] if len(statuses) == 1 else "MIXED",
                          windows[0][0] if len(windows) == 1 else None,
                          windows[0][1] if len(windows) == 1 else None,
                          len(records), len({item[0] for item in records if item[0]}),
                          json.dumps(sorted(group["source_uids"])), json.dumps(statuses),
                          json.dumps(windows)))
            for ev_key, item in sorted(records.items(), key=lambda pair: str(pair[0])):
                digest = hashlib.sha256(json.dumps((uid, ev_key), ensure_ascii=False).encode()).hexdigest()[:24]
                ev_statuses = sorted(item["statuses"])
                evidence.append((digest, uid, item.get("article_id"), item.get("source_url"),
                                 item.get("publisher"), item.get("published_at"), item.get("evidence_text"),
                                 item.get("extraction_method"), item.get("evidence_start"),
                                 item.get("evidence_end"),
                                 ev_statuses[0] if len(ev_statuses) == 1 else "MIXED",
                                 json.dumps(ev_statuses), json.dumps(sorted(item["source_uids"]))))
        db.executemany("INSERT INTO edges VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)", edges)
        db.executemany("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)", evidence)
        db.commit()
    finally:
        db.close()
    os.replace(temporary, destination / "unified.sqlite")
    metrics = {"snapshot_id": snapshot.name + "-unified", "node_count": len(used),
               "edge_count": len(grouped), "display_edge_count": len(grouped),
               "evidence_count": len(evidence), "relation_types": len({key[1] for key in grouped}),
               "analysis": {"largest_component": len(components[0]) if components else 0,
                            "connected_components": len(components), "communities": len(communities),
                            "max_core": max(core.values(), default=0)},
               "source_edges": dict(counters), "cross_source_duplicate_triples": overlap,
               "source_edge_rows_collapsed": counters["passed_included_edges"]
               + counters["quarantine_included_edges"] - len(grouped),
               "person_ids_collapsed": len(person_merge_log),
               "policy": "Single derived graph; QA source databases unchanged. No precision claim."}
    (destination / "unified_metrics.json").write_text(
        json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path)
    args = parser.parse_args()
    print(json.dumps(build(args.snapshot), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
