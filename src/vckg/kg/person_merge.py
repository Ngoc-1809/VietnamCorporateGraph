"""Handwritten person merges on a copied snapshot (``person-merge-v1``; never the ACTIVE snapshot).

Automatic person merging (``kg.merge``) needs the same full name; a short form ("ông Quân Anh") or a misspelt name in
the same article stays a separate node. ``config/person_merges.yaml`` lists such cases by exact node id, each with the
reason read from its evidence sentences. Only PERSON nodes are merged; edges are moved, combined and checked against
the relation schema exactly as in ``kg.merge.collapse``; every node and edge action is logged
(``person_merge_log``, ``person_merge_edge_log``) and node-level network metrics are recomputed.

    python -m vckg.kg.person_merge data/final_project/<snapshot> --name <new snapshot>
"""
from __future__ import annotations

import argparse
import json
import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path

import yaml

from vckg.kg.merge import RELATIONS, collapse, endpoint_types
from vckg.kg.schema import copy_snapshot
from vckg.kg.schema import network_metrics as _network_metrics

VERSION = "person-merge-v1"
ROOT = Path(__file__).resolve().parents[3]
CURATED = ROOT / "config" / "person_merges.yaml"


def load(path: Path = CURATED) -> list[tuple[str, str, str]]:
    """(node folded away, node kept, reason) for every listed merge."""
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    return [(m["id"], entry["keep"], m["reason"]) for entry in data.get("merges") or [] for m in entry["merge"]]


def apply(snapshot: Path, curated_path: Path = CURATED, relations_path: Path = RELATIONS) -> dict:
    target = snapshot / "derived" / "unified.sqlite"
    plan = load(curated_path)
    with closing(sqlite3.connect(target)) as db:
        db.row_factory = sqlite3.Row
        if db.execute("SELECT 1 FROM sqlite_master WHERE name='person_merge_log'").fetchone():
            raise SystemExit(f"{VERSION} already applied to this snapshot")
        nodes = {r["node_id"]: dict(r) for r in db.execute("SELECT * FROM nodes")}
        edges = [dict(r) for r in db.execute("SELECT * FROM edges")]
        canon, log, skipped = {}, [], []
        for node, keep, reason in plan:
            problem = ("MISSING_NODE" if node not in nodes else "MISSING_KEEP" if keep not in nodes
                       else "NOT_A_PERSON" if {nodes[node]["entity_type"], nodes[keep]["entity_type"]} != {"PERSON"} else "")
            if problem:
                skipped.append({"id": node, "keep": keep, "problem": problem})
                continue
            canon[node] = keep
            log.append((node, keep, nodes[node]["name"], reason))
        before = {"nodes": len(nodes), "edges": len(edges)}
        if "merge_changed" not in {r[1] for r in db.execute("PRAGMA table_info(edges)")}:
            db.execute("ALTER TABLE edges ADD COLUMN merge_changed INTEGER NOT NULL DEFAULT 0")
        db.execute("CREATE TABLE person_merge_log(original_id TEXT PRIMARY KEY, canonical_id TEXT NOT NULL, original_name TEXT, reason TEXT)")
        db.executemany("INSERT INTO person_merge_log VALUES(?,?,?,?)", log)
        db.execute("CREATE TABLE person_merge_edge_log(edge_uid TEXT PRIMARY KEY, action TEXT NOT NULL, into_uid TEXT)")
        combine, loops, mismatched, orphans = collapse(db, nodes, edges, canon, endpoint_types(relations_path), "person_merge_edge_log")
        stamp = datetime.now().astimezone().isoformat(timespec="seconds")
        db.executemany("INSERT OR REPLACE INTO gate_meta VALUES(?,?)", [("person_merge", VERSION), ("person_merge_at", stamp)])
        analysis = _network_metrics(db)
        after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                 "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                 "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                 "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0]}
        db.commit()
    summary = {"version": VERSION, "built_at": stamp, "before": before, "after": after, "merged_nodes": len(log),
               "combined_edges": len(combine), "self_loops_dropped": len(loops), "type_mismatch_dropped": len(mismatched),
               "orphan_nodes_dropped": orphans, "skipped": skipped, "analysis": analysis}
    folder = snapshot / "derived"
    metrics_path = folder / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8")) if metrics_path.exists() else {}
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "node_count": after["nodes"], "edge_count": after["edges"],
                    "display_edge_count": after["edges"], "evidence_count": after["evidence"],
                    "relation_types": after["relation_types"], "analysis": analysis, "person_merge": VERSION})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "person_merge_metrics.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="snapshot to copy (never modified)")
    parser.add_argument("--name", required=True, help="new snapshot folder name under data/final_project")
    args = parser.parse_args()
    print(json.dumps(apply(copy_snapshot(args.source, args.name)), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
