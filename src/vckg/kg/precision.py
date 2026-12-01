"""Precision filter on a copied, already gated snapshot (staging only, never the ACTIVE one).

Rules (version ``precision-filter-v1``), designed on the test3/test3c DEV labels, so precision must be measured on a
fresh sample afterwards:

* ``PF_GENERIC_ORG_NAME`` (every tier): a non-VERIFIED organisation endpoint whose name is only a legal form followed by
  lowercase common words ("Công ty toàn quyền", "Công ty cổ phần đào tạo", "HĐND tỉnh").
* ``PF_C_SUBJECT_PROVISIONAL`` (tier C only): a single-sentence, LLM-only edge whose subject identity is PROVISIONAL.
* ``PF_C_ENDPOINT_NOT_IN_EVIDENCE`` (tier C only): no kept evidence sentence mentions both endpoints (name, alias,
  pre-repair name or merged name, accent-insensitive) — the LLM took an endpoint from the surrounding context.

``precision-filter-v2`` adds the endpoint-name rules of ``vckg.kg.name_rules`` (local agencies without a place, generic
organisation names, bond lots that are one bond's face value, abbreviated or cut person names, "Chính phủ"/decrees as
the sanctioning side) and drops LLM-only acquisitions; they were written from the test3-test6 labels.

Edges are only removed, never changed; nodes left without edges are dropped. Every decision is logged in
``precision_filter_log``.
"""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
import unicodedata
from collections import Counter
from contextlib import closing
from datetime import datetime
from pathlib import Path

from vckg.kg.schema import copy_snapshot
from vckg.kg.schema import network_metrics as _network_metrics

VERSION = "precision-filter-v2"
C_TIER = "C_SINGLE_LLM"
ORG_TYPES = {"ORGANIZATION", "BANK", "GOVERNMENT_AGENCY", "REGULATOR"}
_LEGAL = re.compile(r"^(công ty cổ phần|công ty tnhh mtv|công ty tnhh|công ty cp|công ty|ctcp|tập đoàn|tổng công ty|"
                    r"ngân hàng tmcp|ngân hàng|quỹ|hđnd|ubnd|hội)(?=\s|$)\s*", re.IGNORECASE)
_PREFIX = re.compile(r"^(cong ty co phan|cong ty tnhh mtv|cong ty tnhh|cong ty cp|cong ty|ctcp|tap doan|tong cong ty|"
                     r"ngan hang tmcp|ngan hang|quy dau tu|quy)\s+")


def fold(text: str) -> str:
    """Lowercase, strip Vietnamese accents and punctuation."""
    text = unicodedata.normalize("NFD", text or "").replace("đ", "d").replace("Đ", "D")
    text = "".join(c for c in text if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def generic_org_name(name: str) -> bool:
    match = _LEGAL.match((name or "").strip())
    if not match:
        return False
    words = [w for w in re.split(r"[\s\-–,&/]+", name[match.end():]) if w]
    return all(w.isalpha() and w.islower() for w in words)


def node_surfaces(names: set[str]) -> set[str]:
    out = set()
    for name in names:
        key = fold(name)
        if key:
            out.add(key)
            short = _PREFIX.sub("", key)
            if len(short) >= 3:
                out.add(short)
    return out


def mentions(surfaces: set[str], text: str) -> bool:
    padded = f" {fold(text)} "
    return any(f" {s} " in padded for s in surfaces)


def _names(db: sqlite3.Connection, node: dict) -> set[str]:
    names = {node["name"]}
    aliases = node.get("aliases") or ""
    if aliases.startswith("["):
        try:
            names |= set(json.loads(aliases))
        except json.JSONDecodeError:
            names.add(aliases)
    elif aliases:
        names.add(aliases)
    tables = {r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    if "name_repair_log" in tables:
        names |= {r[0] for r in db.execute("SELECT old_name FROM name_repair_log WHERE node_id=?", (node["node_id"],)) if r[0]}
    if "node_merge_log" in tables:
        names |= {r[0] for r in db.execute("SELECT name FROM node_merge_log WHERE canonical_id=?", (node["node_id"],)) if r[0]}
    return names


def edge_reason(edge: dict, subject: dict, object_: dict, texts: list[str], surfaces) -> str:
    from vckg.kg.name_rules import name_reason  # name_rules imports fold from this module

    reason = name_reason(edge.get("predicate") or "", edge.get("support_tier") or "", subject, object_)
    if reason:
        return reason
    for node in (subject, object_):
        if node["entity_type"] in ORG_TYPES and node["identity_status"] != "VERIFIED" and generic_org_name(node["name"]):
            return "PF_GENERIC_ORG_NAME"
    if edge.get("support_tier") != C_TIER:
        return ""
    if subject["identity_status"] == "PROVISIONAL":
        return "PF_C_SUBJECT_PROVISIONAL"
    s, o = surfaces(subject), surfaces(object_)
    if not any(mentions(s, t) and mentions(o, t) for t in texts):
        return "PF_C_ENDPOINT_NOT_IN_EVIDENCE"
    return ""


def apply(snapshot: Path) -> dict:
    target = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(target)) as db:
        db.row_factory = sqlite3.Row
        cols = {r[1] for r in db.execute("PRAGMA table_info(edges)")}
        if "support_tier" not in cols:
            raise SystemExit("snapshot has no support_tier: run evidence_gate first")
        if {r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE name='precision_filter_log'")}:
            raise SystemExit("precision filter already applied to this snapshot")
        nodes = {r["node_id"]: dict(r) for r in db.execute("SELECT * FROM nodes")}
        cache: dict[str, set[str]] = {}

        def surfaces(node: dict) -> set[str]:
            if node["node_id"] not in cache:
                cache[node["node_id"]] = node_surfaces(_names(db, node))
            return cache[node["node_id"]]

        texts: dict[str, list[str]] = {}
        for uid, text in db.execute("SELECT edge_uid, evidence_text FROM evidence"):
            texts.setdefault(uid, []).append(text or "")
        before = {"nodes": len(nodes), "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0]}
        log, stats, by_tier = [], Counter(), Counter()
        for edge in [dict(r) for r in db.execute("SELECT edge_uid, subject_id, object_id, predicate, support_tier FROM edges")]:
            reason = edge_reason(edge, nodes[edge["subject_id"]], nodes[edge["object_id"]], texts.get(edge["edge_uid"], []), surfaces)
            stats[reason or "KEPT"] += 1
            if reason:
                by_tier[edge["support_tier"]] += 1
            log.append((edge["edge_uid"], int(not reason), reason))
        db.execute("CREATE TABLE precision_filter_log(edge_uid TEXT PRIMARY KEY, kept INTEGER NOT NULL, reason TEXT NOT NULL)")
        db.executemany("INSERT INTO precision_filter_log VALUES(?,?,?)", log)
        db.execute("DELETE FROM edges WHERE edge_uid IN (SELECT edge_uid FROM precision_filter_log WHERE kept=0)")
        db.execute("DELETE FROM evidence WHERE edge_uid NOT IN (SELECT edge_uid FROM edges)")
        db.execute("DELETE FROM nodes WHERE NOT EXISTS (SELECT 1 FROM edges WHERE subject_id=nodes.node_id OR object_id=nodes.node_id)")
        stamp = datetime.now().astimezone().isoformat(timespec="seconds")
        db.executemany("INSERT OR REPLACE INTO gate_meta VALUES(?,?)", [("precision_filter", VERSION), ("precision_filter_at", stamp)])
        analysis = _network_metrics(db)
        after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                 "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                 "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                 "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                 "by_tier": dict(db.execute("SELECT support_tier,count(*) FROM edges GROUP BY 1 ORDER BY 2 DESC").fetchall())}
        db.commit()
    summary = {"version": VERSION, "built_at": stamp, "before": before, "after": after, "reasons": dict(stats.most_common()),
               "removed_by_tier": dict(by_tier), "analysis": analysis,
               "quality_note": "Rules designed on the test3-test6 DEV labels; precision must be measured on a fresh sample."}
    folder = snapshot / "derived"
    metrics_path = folder / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8")) if metrics_path.exists() else {}
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "node_count": after["nodes"], "edge_count": after["edges"],
                    "display_edge_count": after["edges"], "evidence_count": after["evidence"],
                    "relation_types": after["relation_types"], "analysis": analysis, "precision_filter": VERSION})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "precision_filter_metrics.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="gated snapshot to copy (never modified)")
    parser.add_argument("--name", required=True, help="new snapshot folder name under data/final_project")
    args = parser.parse_args()
    print(json.dumps(apply(copy_snapshot(args.source, args.name)), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
