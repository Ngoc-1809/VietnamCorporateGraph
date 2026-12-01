"""The graph build: one command, one snapshot, four stages that write into the same ``derived/unified.sqlite``.

    assemble  ER v2 evidence rows + exact QA verdicts -> eligible sentences -> one edge per triple   (kg.assemble)
    names     full organisation names taken from the articles themselves                            (final_project.name_repair)
    gate      sentence-level quality rules + status + support tier, then edge-level precision rules  (evidence_gate, precision_filter)
    merge     display-level entity consolidation (aliases, legal names, people at the same company)   (merge_v2)
    analyse   PageRank, Louvain, k-core, small-world statistics                                      (network_stats)

Every stage records what it kept, dropped or merged in its own log table of the same database, so the snapshot
explains itself. Profiles: ``full`` keeps every support tier; ``core`` keeps corroborated (A) and single-event (B)
edges only.
"""
from __future__ import annotations

import json
import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path

from vckg.final_project import evidence_gate, merge_v2, name_repair, network_stats, precision_filter
from vckg.kg.assemble import PIPELINE, ROOT, STAGING, assemble

OUT = ROOT / "data" / "final_project"
PROFILES = {"full": None, "core": {"A_CORROBORATED", "B_SINGLE_EVENT"}}


def _counts(snapshot: Path) -> dict:
    with closing(sqlite3.connect(f"file:{(snapshot / 'derived' / 'unified.sqlite').as_posix()}?mode=ro", uri=True)) as db:
        return {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0]}


def build(er_dir: Path, profile: str = "full", name: str | None = None, out_root: Path = OUT,
          pipeline: Path = PIPELINE, staging: Path = STAGING, log=print) -> dict:
    if profile not in PROFILES:
        raise ValueError(f"profile must be one of {sorted(PROFILES)}")
    er_dir = er_dir.resolve()
    snapshot = out_root / (name or f"{datetime.now():%Y%m%d-%H%M%S}-kg-{profile}")
    stages = []

    def done(stage: str, detail: dict | None = None) -> None:
        counts = _counts(snapshot)
        stages.append({"stage": stage, **counts, **({"detail": detail} if detail else {})})
        log(f"[{stage}] {counts['nodes']} nodes · {counts['edges']} edges · {counts['evidence']} evidence")

    done("assemble", assemble(er_dir, snapshot, pipeline=pipeline, staging=staging)["assemble"])
    fts = er_dir / "corpus_fts.sqlite"
    repaired = name_repair.repair(snapshot, staging, fts if fts.exists() else None)
    done("names", {"changed": repaired.get("changed"), "unresolved": repaired.get("unresolved")})
    gated = evidence_gate.gate(snapshot, policy="clean_id", pipeline=pipeline, er_db=er_dir / "er_v2.sqlite",
                               tiers=PROFILES[profile])
    done("gate", {"evidence_match": gated["evidence_match"], "edge_reasons": gated["edge_reasons"]})
    filtered = precision_filter.apply(snapshot)
    done("precision", filtered["reasons"])
    merged = merge_v2.apply(snapshot)
    done("merge", merged["merged_nodes_by_rule"])
    stats = network_stats.compute(snapshot)
    done("analyse", {"small_world": stats["small_world"], "components": stats["components"]})
    metrics_path = snapshot / "derived" / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8"))
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "profile": profile, "er_dir": str(er_dir), "build_stages": stages})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (snapshot / "build.json").write_text(json.dumps({"profile": profile, "er_dir": str(er_dir), "stages": stages,
                                                     "built_at": datetime.now().astimezone().isoformat(timespec="seconds")},
                                                    ensure_ascii=False, indent=2), encoding="utf-8")
    return {"snapshot": str(snapshot), "profile": profile, "stages": stages}
