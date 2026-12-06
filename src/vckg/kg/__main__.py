"""python -m vckg.kg build --er <ER v2 dir> [--profile full|core] [--name NAME] [--activate] [--neo4j]
   python -m vckg.kg bonds <snapshot> --name NAME   (copy a snapshot, rebuild its bond layer, recompute the statistics)"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from vckg.kg.pipeline import OUT, PROFILES, build


def main() -> None:
    parser = argparse.ArgumentParser(prog="python -m vckg.kg", description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    run = sub.add_parser("build", help="build one graph snapshot from a finished ER v2 run")
    run.add_argument("--er", type=Path, required=True, help="data/entity_resolution/<run> (status COMPLETED)")
    run.add_argument("--profile", choices=sorted(PROFILES), default="full")
    run.add_argument("--name", help="snapshot folder name under data/final_project")
    run.add_argument("--activate", action="store_true", help="point data/final_project/ACTIVE.txt at the result")
    run.add_argument("--neo4j", action="store_true", help="import the result into the local Neo4j (KGEntity) and run the GDS algorithms there")
    redo = sub.add_parser("bonds", help="copy a snapshot and rebuild only its ISSUED_BOND layer from the articles")
    redo.add_argument("source", type=Path)
    redo.add_argument("--name", required=True)
    args = parser.parse_args()
    if args.command == "bonds":
        from vckg.kg import bonds, stats
        from vckg.kg.schema import copy_snapshot

        snapshot = copy_snapshot(args.source, args.name)
        result = {"snapshot": str(snapshot), "bonds": bonds.apply(snapshot)}
        result["bonds"].pop("analysis", None)
        result["small_world"] = stats.compute(snapshot)["small_world"]
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    result = build(args.er, args.profile, args.name)
    snapshot = Path(result["snapshot"])
    if args.neo4j:
        from vckg.final_project.neo4j_gds import run_and_compare
        from vckg.final_project.neo4j_sync import sync_unified

        result["neo4j"] = sync_unified(snapshot)
        result["neo4j_gds"] = run_and_compare(snapshot)
    if args.activate:
        (OUT / "ACTIVE.txt").write_text(str(snapshot.resolve()), encoding="ascii")
        result["active"] = str(snapshot.resolve())
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
