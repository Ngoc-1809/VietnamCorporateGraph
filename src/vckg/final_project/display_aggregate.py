"""Read-only Passed relationship view: one edge per directed triple, full provenance."""
from __future__ import annotations

import hashlib
import json
import sqlite3
from collections import defaultdict
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path


@dataclass(frozen=True)
class PassedView:
    edges: dict[str, dict]
    evidence: dict[str, list[dict]]
    raw_to_display: dict[str, str]


@lru_cache(maxsize=6)
def passed_view(snapshot: str) -> PassedView:
    """Aggregate display edges without changing QA rows, event statuses or source DB."""
    path = Path(snapshot) / "profile.sqlite"
    with sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True) as db:
        db.row_factory = sqlite3.Row
        source_edges = [dict(row) for row in db.execute("SELECT * FROM edges ORDER BY edge_uid")]
        source_evidence = [dict(row) for row in db.execute(
            "SELECT v.*,e.factual_status AS source_status,e.tier AS source_tier,"
            "e.valid_from AS source_valid_from,e.valid_to AS source_valid_to "
            "FROM evidence v JOIN edges e ON e.edge_uid=v.edge_uid ORDER BY v.evidence_id")]
    groups: dict[tuple[str, str, str], list[dict]] = defaultdict(list)
    for row in source_edges:
        groups[(row["subject_id"], row["predicate"], row["object_id"])].append(row)
    edges: dict[str, dict] = {}
    raw_to_display: dict[str, str] = {}
    for triple, rows in sorted(groups.items()):
        uid = (rows[0]["edge_uid"] if len(rows) == 1 else
               "PASSED:agg:" + hashlib.sha1("|".join(triple).encode()).hexdigest()[:20])
        statuses = sorted({row["factual_status"] for row in rows})
        tiers = sorted({row["tier"] for row in rows})
        windows = sorted({(row["valid_from"] or "", row["valid_to"] or "") for row in rows})
        edge = {**rows[0], "edge_uid": uid,
                "edge_id": rows[0]["edge_id"] if len(rows) == 1 else uid.rsplit(":", 1)[-1],
                "tier": tiers[0] if len(tiers) == 1 else "MIXED",
                "factual_status": statuses[0] if len(statuses) == 1 else "MIXED",
                "factual_statuses": json.dumps(statuses), "source_tiers": json.dumps(tiers),
                "source_edge_uids": json.dumps([row["edge_uid"] for row in rows]),
                "validity_windows": json.dumps(windows),
                "valid_from": windows[0][0] if len(windows) == 1 else None,
                "valid_to": windows[0][1] if len(windows) == 1 else None}
        edges[uid] = edge
        for row in rows:
            raw_to_display[row["edge_uid"]] = uid
    grouped_evidence: dict[str, dict[tuple, dict]] = defaultdict(dict)
    for row in source_evidence:
        uid = raw_to_display[row["edge_uid"]]
        key = (row["article_id"], row["source_url"], row["evidence_start"],
               row["evidence_end"], row["evidence_text"])
        group = grouped_evidence[uid]
        if key not in group:
            group[key] = {**row, "edge_uid": uid, "_statuses": set(), "_tiers": set(),
                          "_source_uids": set(), "_windows": set()}
        item = group[key]
        item["_statuses"].add(row["source_status"])
        item["_tiers"].add(row["source_tier"])
        item["_source_uids"].add(row["edge_uid"])
        item["_windows"].add((row["source_valid_from"] or "", row["source_valid_to"] or ""))
    evidence: dict[str, list[dict]] = {}
    for uid, edge in edges.items():
        records = []
        for item in grouped_evidence[uid].values():
            statuses = sorted(item.pop("_statuses"))
            item["factual_status"] = statuses[0] if len(statuses) == 1 else "MIXED"
            item["source_factual_statuses"] = json.dumps(statuses)
            item["source_tiers"] = json.dumps(sorted(item.pop("_tiers")))
            item["source_edge_uids"] = json.dumps(sorted(item.pop("_source_uids")))
            item["validity_windows"] = json.dumps(sorted(item.pop("_windows")))
            item.pop("source_status")
            item.pop("source_tier")
            item.pop("source_valid_from")
            item.pop("source_valid_to")
            records.append(item)
        records.sort(key=lambda row: (row["published_at"] or "", row["article_id"] or "",
                                      row["evidence_id"]), reverse=True)
        evidence[uid] = records
        edge["evidence_count"] = len(records)
        edge["article_count"] = len({row["article_id"] for row in records if row["article_id"]})
    return PassedView(edges, evidence, raw_to_display)
