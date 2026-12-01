"""Import the published graph into Neo4j as (:KGEntity)-[:<PREDICATE>]->(:KGEntity), scoped by snapshot_id."""
from __future__ import annotations

import argparse
import json
import sqlite3
from pathlib import Path

from vckg.final_project.app import snapshot_dir
from vckg.graph.neo4j_sync import connect


def _rows(db: sqlite3.Connection, table: str) -> list[dict]:
    db.row_factory = sqlite3.Row
    return [dict(row) for row in db.execute(f"SELECT * FROM {table}")]


def _counts(session) -> dict:
    return {
        "legacy_nodes": session.run("MATCH (n:Entity) RETURN count(n) AS n").single()["n"],
        "legacy_edges": session.run("MATCH (:Entity)-[r]->(:Entity) WHERE r.edge_id IS NOT NULL RETURN count(r) AS n").single()["n"],
        "validated_nodes": session.run("MATCH (n:VEntity) RETURN count(n) AS n").single()["n"],
        "validated_edges": session.run("MATCH (:VEntity)-[r]->(:VEntity) RETURN count(r) AS n").single()["n"],
    }


PREDICATE_TYPES = {"CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED", "OWNS_SHARES_IN", "SUBSIDIARY_OF", "ACQUIRED",
                   "LENDS_TO", "ISSUED_BOND", "JOINT_VENTURE_WITH", "PARTNERS_WITH", "SANCTIONED_BY", "PROSECUTED_BY"}


def sync_unified(snapshot_dir: Path, *, dry_run: bool = False) -> dict:
    """Import the displayed graph (derived/unified.sqlite) as (:KGEntity)-[:<PREDICATE>]->(:KGEntity).

    Each relationship keeps status, support tier, evidence/article counts and source URLs; node analytics
    (PageRank, Louvain community, k-core, component) come from the snapshot so Cypher queries can use them.
    KG* data of other snapshots is left untouched; every write is scoped by snapshot_id, and importing the same
    snapshot again first removes what an earlier import of it left."""
    path = snapshot_dir / "derived" / "unified.sqlite"
    metrics = json.loads((snapshot_dir / "derived" / "unified_metrics.json").read_text(encoding="utf-8"))
    snapshot_id = metrics.get("snapshot_id") or snapshot_dir.name
    with sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True) as db:
        nodes, edges = _rows(db, "nodes"), _rows(db, "edges")
        urls = {}
        for uid, url, first, last in db.execute(
                "SELECT edge_uid, group_concat(DISTINCT source_url), min(published_at), max(published_at) FROM evidence GROUP BY edge_uid"):
            urls[uid] = ((url or "").split(",")[:20], first, last)
    unknown = {e["predicate"] for e in edges} - PREDICATE_TYPES
    if unknown:
        raise ValueError(f"Unexpected predicates: {sorted(unknown)}")
    result = {"snapshot_id": snapshot_id, "nodes": len(nodes), "edges": len(edges), "dry_run": dry_run}
    if dry_run:
        return result
    with connect() as driver, driver.session() as session:
        def layer_counts() -> dict:
            counts = _counts(session)
            counts["final_nodes"] = session.run("MATCH (n:FEntity) RETURN count(n) AS n").single()["n"]
            counts["quarantine_nodes"] = session.run("MATCH (n:QEntity) RETURN count(n) AS n").single()["n"]
            return counts

        before = layer_counts()
        replaced = 0
        while True:  # importing a snapshot again replaces it, so rebuilt snapshots never keep stale nodes or edges
            deleted = session.run("MATCH (n:KGEntity {snapshot_id:$s}) WITH n LIMIT 2000 DETACH DELETE n RETURN count(*) AS n",
                                  s=snapshot_id).single()["n"]
            replaced += deleted
            if not deleted:
                break
        result["replaced_nodes"] = replaced
        session.run("CREATE CONSTRAINT kg_entity_uid IF NOT EXISTS FOR (n:KGEntity) REQUIRE n.uid IS UNIQUE").consume()
        session.run("CREATE INDEX kg_entity_name IF NOT EXISTS FOR (n:KGEntity) ON (n.name)").consume()
        for start in range(0, len(nodes), 500):
            batch = [{"uid": f"{snapshot_id}|{n['node_id']}", **n} for n in nodes[start:start + 500]]
            session.run("""
                UNWIND $rows AS x
                MERGE (n:KGEntity {uid:x.uid})
                SET n.snapshot_id=$snapshot, n.node_id=x.node_id, n.name=x.name, n.entity_type=x.entity_type,
                    n.identity_status=x.identity_status, n.aliases=x.aliases, n.pagerank=x.pagerank,
                    n.degree=x.degree, n.in_degree=x.in_degree, n.out_degree=x.out_degree,
                    n.community=x.community, n.core_number=x.core_number, n.component=x.component
            """, rows=batch, snapshot=snapshot_id).consume()
        by_type: dict[str, list[dict]] = {}
        for e in edges:
            source_urls, first, last = urls.get(e["edge_uid"], ([], None, None))
            by_type.setdefault(e["predicate"], []).append({
                "uid": f"{snapshot_id}|{e['edge_uid']}", "subject_uid": f"{snapshot_id}|{e['subject_id']}",
                "object_uid": f"{snapshot_id}|{e['object_id']}", "edge_uid": e["edge_uid"],
                "factual_status": e["factual_status"], "support_tier": e.get("support_tier"),
                "evidence_count": e["evidence_count"], "article_count": e["article_count"],
                "valid_from": e["valid_from"], "valid_to": e["valid_to"], "source_urls": source_urls,
                "first_published": first, "last_published": last})
        for predicate, rows in by_type.items():  # relationship types come from the fixed PREDICATE_TYPES whitelist
            for start in range(0, len(rows), 500):
                session.run(f"""
                    UNWIND $rows AS x
                    MATCH (a:KGEntity {{uid:x.subject_uid}}), (b:KGEntity {{uid:x.object_uid}})
                    MERGE (a)-[r:{predicate} {{uid:x.uid}}]->(b)
                    SET r.snapshot_id=$snapshot, r.edge_uid=x.edge_uid, r.factual_status=x.factual_status,
                        r.support_tier=x.support_tier, r.evidence_count=x.evidence_count,
                        r.article_count=x.article_count, r.valid_from=x.valid_from, r.valid_to=x.valid_to,
                        r.source_urls=x.source_urls, r.first_published=x.first_published,
                        r.last_published=x.last_published
                """, rows=rows[start:start + 500], snapshot=snapshot_id).consume()
        after = layer_counts()
        if before != after:
            raise RuntimeError(f"Other Neo4j layers changed: {before} -> {after}")
        actual_nodes = session.run("MATCH (n:KGEntity {snapshot_id:$s}) RETURN count(n) AS n", s=snapshot_id).single()["n"]
        actual_edges = session.run("MATCH (:KGEntity {snapshot_id:$s})-[r {snapshot_id:$s}]->(:KGEntity) RETURN count(r) AS n",
                                   s=snapshot_id).single()["n"]
        if (actual_nodes, actual_edges) != (len(nodes), len(edges)):
            raise RuntimeError(f"Import incomplete: {(actual_nodes, actual_edges)} != {(len(nodes), len(edges))}")
        result.update({"neo4j_nodes": actual_nodes, "neo4j_edges": actual_edges, "relationship_types": len(by_type),
                       "other_layers_unchanged": True})
    (snapshot_dir / "derived" / "neo4j_unified_sync.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", type=Path)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--gds", action="store_true", help="then run PageRank/WCC/Louvain/k-core/betweenness in Neo4j GDS")
    args = parser.parse_args()
    snapshot = args.snapshot or snapshot_dir()
    result = {"sync": sync_unified(snapshot, dry_run=args.dry_run)}
    if args.gds and not args.dry_run:
        from vckg.final_project.neo4j_gds import run_and_compare

        result["gds"] = run_and_compare(snapshot)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
