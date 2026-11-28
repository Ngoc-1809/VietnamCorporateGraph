"""Experiment: remove every graph node whose displayed name is entirely lowercase.

This is deliberately a literal, high-recall rule for comparison, not a validated QA gate.
Only an inactive copy of a final-project snapshot may be changed.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import shutil
import sqlite3
from collections import Counter
from contextlib import closing
from pathlib import Path

import networkx as nx

from vckg.final_project.build import OUT


def _readonly(path: Path) -> sqlite3.Connection:
    return sqlite3.connect(f"file:{path.resolve().as_posix()}?mode=ro", uri=True)


def _fully_lowercase(name: str) -> bool:
    return name.strip().islower()


def _lowercase_initial(name: str) -> bool:
    visible = name.lstrip()
    return bool(visible) and visible[0].islower()


def _risk_flags(name: str, kind: str, identity: str | None) -> list[str]:
    """Flag potentially valid identities for human inspection; never claim ground truth."""
    flags = []
    if identity in {"VERIFIED", "EXTERNAL_VERIFIED"}:
        flags.append("VERIFIED_IDENTITY")
    if kind in {"GOVERNMENT_AGENCY", "REGULATOR"} and "tỉnh" in name:
        flags.append("SPECIFIC_AUTHORITY")
    return flags


def _network_metrics(connection: sqlite3.Connection) -> dict:
    rows = connection.execute("SELECT node_id FROM nodes").fetchall()
    nodes = [row[0] for row in rows]
    edges = connection.execute("SELECT subject_id,object_id FROM edges").fetchall()
    graph, directed = nx.Graph(), nx.DiGraph()
    graph.add_nodes_from(nodes)
    directed.add_nodes_from(nodes)
    graph.add_edges_from(edges)
    directed.add_edges_from(edges)
    components = sorted(nx.connected_components(graph), key=lambda group: (-len(group), min(group)))
    communities = sorted(nx.community.louvain_communities(graph, seed=7),
                         key=lambda group: (-len(group), min(group)))
    component_of = {node: index for index, group in enumerate(components) for node in group}
    community_of = {node: index for index, group in enumerate(communities) for node in group}
    core = nx.core_number(graph) if graph else {}
    rank = nx.pagerank(directed, alpha=0.85, weight=None) if directed else {}
    connection.executemany("UPDATE nodes SET pagerank=?,degree=?,in_degree=?,out_degree=?,"
                           "community=?,core_number=?,component=? WHERE node_id=?", [
                               (rank.get(node, 0.0), graph.degree(node), directed.in_degree(node),
                                directed.out_degree(node), community_of[node], core[node],
                                component_of[node], node) for node in nodes])
    return {"largest_component": len(components[0]) if components else 0,
            "connected_components": len(components), "communities": len(communities),
            "max_core": max(core.values(), default=0)}


def prune(snapshot: Path) -> dict:
    snapshot = snapshot.resolve()
    active = OUT / "ACTIVE.txt"
    if active.exists() and Path(active.read_text(encoding="utf-8-sig").strip()).resolve() == snapshot:
        raise ValueError("Refusing to prune the active final-project snapshot")
    target = snapshot / "derived" / "unified.sqlite"
    if not target.exists() or not (snapshot / "profile.sqlite").exists():
        raise FileNotFoundError("A complete copied final-project snapshot is required")
    with closing(_readonly(target)) as db:
        if db.execute("SELECT 1 FROM sqlite_master WHERE name='lowercase_prune_log'").fetchone():
            raise ValueError("This copy has already been pruned; start from a fresh copy")
        nodes = [dict(zip(("node_id", "name", "entity_type", "identity_status", "degree"), row))
                 for row in db.execute("SELECT node_id,name,entity_type,identity_status,degree FROM nodes")]
        direct = [row for row in nodes if _fully_lowercase(row["name"])]
        direct_ids = {row["node_id"] for row in direct}
        incident: Counter = Counter()
        affected_edges = []
        for uid, subject, predicate, object_, evidence_count in db.execute(
            "SELECT edge_uid,subject_id,predicate,object_id,evidence_count FROM edges"):
            if subject in direct_ids or object_ in direct_ids:
                affected_edges.append((uid, subject, predicate, object_, evidence_count))
                if subject in direct_ids:
                    incident[subject] += 1
                if object_ in direct_ids and object_ != subject:
                    incident[object_] += 1
        evidence_before = db.execute("SELECT count(*) FROM evidence").fetchone()[0]
        before = {"nodes": len(nodes),
                  "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                  "evidence": evidence_before,
                  "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                  "fully_lowercase": len(direct),
                  "lowercase_initial": sum(_lowercase_initial(row["name"]) for row in nodes)}
    risk = {row["node_id"]: _risk_flags(row["name"], row["entity_type"], row["identity_status"])
            for row in direct}
    temporary = target.with_name("unified.prune-building.sqlite")
    if temporary.exists():
        raise FileExistsError(temporary)
    shutil.copy2(target, temporary)
    try:
        with closing(sqlite3.connect(temporary)) as db:
            db.execute("PRAGMA foreign_keys=ON")
            db.execute("CREATE TABLE lowercase_prune_log(node_id TEXT PRIMARY KEY,name TEXT NOT NULL,"
                       "entity_type TEXT NOT NULL,identity_status TEXT,incident_edges INTEGER NOT NULL,"
                       "risk_flags TEXT NOT NULL)")
            db.executemany("INSERT INTO lowercase_prune_log VALUES(?,?,?,?,?,?)", [
                (row["node_id"], row["name"], row["entity_type"], row["identity_status"],
                 incident[row["node_id"]], json.dumps(risk[row["node_id"]])) for row in direct])
            db.execute("CREATE TEMP TABLE pruned_ids(node_id TEXT PRIMARY KEY)")
            db.executemany("INSERT INTO pruned_ids VALUES(?)", [(node,) for node in sorted(direct_ids)])
            condition = "subject_id IN (SELECT node_id FROM pruned_ids) OR object_id IN (SELECT node_id FROM pruned_ids)"
            db.execute(f"DELETE FROM evidence WHERE edge_uid IN (SELECT edge_uid FROM edges WHERE {condition})")
            db.execute(f"DELETE FROM edges WHERE {condition}")
            db.execute("DELETE FROM nodes WHERE node_id IN (SELECT node_id FROM pruned_ids)")
            orphans = [row[0] for row in db.execute(
                "SELECT node_id FROM nodes WHERE NOT EXISTS (SELECT 1 FROM edges "
                "WHERE subject_id=nodes.node_id OR object_id=nodes.node_id)")]
            db.executemany("DELETE FROM nodes WHERE node_id=?", [(node,) for node in orphans])
            analysis = _network_metrics(db)
            after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                     "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                     "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                     "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                     "fully_lowercase": 0,
                     "lowercase_initial": sum(_lowercase_initial(row[0])
                                              for row in db.execute("SELECT name FROM nodes"))}
            db.commit()
        os.replace(temporary, target)
    finally:
        if temporary.exists():
            temporary.unlink()

    folder = snapshot / "derived"
    with (folder / "lowercase_prune_nodes.csv").open("w", newline="", encoding="utf-8-sig") as stream:
        writer = csv.writer(stream)
        writer.writerow(("node_id", "name", "entity_type", "identity_status", "incident_edges", "risk_flags"))
        writer.writerows((row["node_id"], row["name"], row["entity_type"], row["identity_status"],
                          incident[row["node_id"]], "|".join(risk[row["node_id"]])) for row in direct)
    by_id = {row["node_id"]: row for row in nodes}
    with (folder / "lowercase_prune_orphans.csv").open("w", newline="", encoding="utf-8-sig") as stream:
        writer = csv.writer(stream)
        writer.writerow(("node_id", "name", "entity_type", "identity_status", "previous_degree"))
        writer.writerows((node, by_id[node]["name"], by_id[node]["entity_type"],
                          by_id[node]["identity_status"], by_id[node]["degree"]) for node in orphans)
    with (folder / "lowercase_prune_edges.csv").open("w", newline="", encoding="utf-8-sig") as stream:
        writer = csv.writer(stream)
        writer.writerow(("edge_uid", "subject_id", "predicate", "object_id", "evidence_count"))
        writer.writerows(affected_edges)
    metrics = json.loads((folder / "unified_metrics.json").read_text(encoding="utf-8"))
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "node_count": after["nodes"],
                    "edge_count": after["edges"], "display_edge_count": after["edges"],
                    "evidence_count": after["evidence"], "relation_types": after["relation_types"],
                    "analysis": analysis})
    summary = {"rule": "prune if the entire displayed name is lowercase (Python str.islower)",
               "before": before, "after": after, "direct_lowercase_nodes": len(direct),
               "collateral_isolates": len(orphans), "removed_edges": len(affected_edges),
               "removed_evidence": before["evidence"] - after["evidence"],
               "risk_flagged_nodes": sum(bool(flags) for flags in risk.values()),
               "verified_removed": sum("VERIFIED_IDENTITY" in flags for flags in risk.values()),
               "verified_collateral_isolates": sum(by_id[node]["identity_status"] == "VERIFIED"
                                                    for node in orphans),
               "article_grounded_collateral_isolates": sum(
                   by_id[node]["identity_status"] == "ARTICLE_GROUNDED" for node in orphans),
               "removed_by_type": dict(Counter(row["entity_type"] for row in direct)),
               "analysis": analysis,
               "quality_note": "No gold labels were used; this experiment does not estimate precision."}
    metrics["lowercase_prune"] = {"direct_nodes": len(direct), "removed_edges": len(affected_edges),
                                   "risk_flagged_nodes": summary["risk_flagged_nodes"]}
    (folder / "unified_metrics.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "lowercase_prune_metrics.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path)
    args = parser.parse_args()
    print(json.dumps(prune(args.snapshot), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
