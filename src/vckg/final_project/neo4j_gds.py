"""Run the network algorithms inside Neo4j (Graph Data Science) and check them against the snapshot.

The graph imported by ``neo4j_sync`` is projected twice, scoped to one ``snapshot_id``:

* ``vckg-directed``   distinct (subject -> object) pairs, as in the NetworkX DiGraph used for PageRank;
* ``vckg-undirected`` distinct unordered pairs, as in the NetworkX Graph used for WCC, Louvain and k-core.

PageRank, weakly connected components, Louvain, k-core and betweenness are written back to the ``KGEntity`` nodes as
``gds_*`` properties, so Cypher queries can rank or group by them. ``compare`` then measures agreement with the values
the build computed in NetworkX (stored in ``unified.sqlite``): Spearman correlation and top-k overlap for PageRank,
exact agreement for components and k-core, and the adjusted Rand index between the two Louvain partitions (Louvain
depends on node order and tie-breaking, so two implementations never give identical communities; ARI shows how close
they are). Louvain runs with concurrency 1 so the GDS result is reproducible.
"""
from __future__ import annotations

import argparse
import json
import sqlite3
from collections import Counter
from contextlib import closing
from math import comb
from pathlib import Path

from vckg.graph.neo4j_sync import connect

DIRECTED, UNDIRECTED = "vckg-directed", "vckg-undirected"
PROPERTIES = ("gds_pagerank", "gds_component", "gds_community", "gds_core", "gds_betweenness")

_PROJECT_DIRECTED = """
MATCH (a:KGEntity {snapshot_id:$s})
OPTIONAL MATCH (a)-[r]->(b:KGEntity {snapshot_id:$s}) WHERE r.snapshot_id = $s
WITH DISTINCT a, b
WITH gds.graph.project($g, a, b) AS g
RETURN g.nodeCount AS nodes, g.relationshipCount AS relationships
"""
_PROJECT_UNDIRECTED = """
MATCH (a:KGEntity {snapshot_id:$s})
OPTIONAL MATCH (a)-[r]-(b:KGEntity {snapshot_id:$s}) WHERE r.snapshot_id = $s AND elementId(a) < elementId(b)
WITH DISTINCT a, b
WITH gds.graph.project($g, a, b, {}, {undirectedRelationshipTypes: ['*']}) AS g
RETURN g.nodeCount AS nodes, g.relationshipCount AS relationships
"""


def _drop(session, name: str) -> None:
    session.run("CALL gds.graph.drop($g, false) YIELD graphName RETURN graphName", g=name).consume()


def run(snapshot_id: str) -> dict:
    """Project the snapshot, run the algorithms, write ``gds_*`` properties; returns the algorithm summaries."""
    out: dict = {"snapshot_id": snapshot_id}
    with connect() as driver, driver.session() as session:
        out["gds_version"] = session.run("RETURN gds.version() AS v").single()["v"]
        for name in (DIRECTED, UNDIRECTED):
            _drop(session, name)
        out["projection_directed"] = session.run(_PROJECT_DIRECTED, s=snapshot_id, g=DIRECTED).single().data()
        out["projection_undirected"] = session.run(_PROJECT_UNDIRECTED, s=snapshot_id, g=UNDIRECTED).single().data()
        if not out["projection_directed"]["nodes"]:
            raise ValueError(f"No KGEntity nodes for snapshot {snapshot_id}; import it with neo4j_sync first")
        out["pagerank"] = session.run(
            "CALL gds.pageRank.write($g, {writeProperty:'gds_pagerank', dampingFactor:0.85, maxIterations:100, tolerance:1e-7}) "
            "YIELD ranIterations, didConverge, nodePropertiesWritten RETURN ranIterations, didConverge, nodePropertiesWritten",
            g=DIRECTED).single().data()
        out["wcc"] = session.run(
            "CALL gds.wcc.write($g, {writeProperty:'gds_component'}) YIELD componentCount, componentDistribution "
            "RETURN componentCount, componentDistribution.max AS largest", g=UNDIRECTED).single().data()
        out["louvain"] = session.run(
            "CALL gds.louvain.write($g, {writeProperty:'gds_community', concurrency:1}) "
            "YIELD communityCount, modularity, ranLevels RETURN communityCount, modularity, ranLevels",
            g=UNDIRECTED).single().data()
        out["kcore"] = session.run(
            "CALL gds.kcore.write($g, {writeProperty:'gds_core'}) YIELD degeneracy, nodePropertiesWritten "
            "RETURN degeneracy, nodePropertiesWritten", g=UNDIRECTED).single().data()
        out["betweenness"] = session.run(
            "CALL gds.betweenness.write($g, {writeProperty:'gds_betweenness'}) YIELD centralityDistribution "
            "RETURN centralityDistribution.max AS max, centralityDistribution.mean AS mean", g=UNDIRECTED).single().data()
        for name in (DIRECTED, UNDIRECTED):
            _drop(session, name)
    return out


def spearman(a: list[float], b: list[float]) -> float:
    """Spearman rank correlation with average ranks for ties (no SciPy needed)."""
    def ranks(values: list[float]) -> list[float]:
        order = sorted(range(len(values)), key=values.__getitem__)
        result = [0.0] * len(values)
        i = 0
        while i < len(order):
            j = i
            while j + 1 < len(order) and values[order[j + 1]] == values[order[i]]:
                j += 1
            for k in range(i, j + 1):
                result[order[k]] = (i + j) / 2
            i = j + 1
        return result
    ra, rb = ranks(a), ranks(b)
    n = len(a)
    ma, mb = sum(ra) / n, sum(rb) / n
    cov = sum((x - ma) * (y - mb) for x, y in zip(ra, rb, strict=True))
    var = (sum((x - ma) ** 2 for x in ra) * sum((y - mb) ** 2 for y in rb)) ** 0.5
    return cov / var if var else 1.0


def adjusted_rand(a: list, b: list) -> float:
    """Adjusted Rand index between two labelings of the same items (1 = identical partitions)."""
    n = len(a)
    pairs = sum(comb(c, 2) for c in Counter(zip(a, b, strict=True)).values())
    rows = sum(comb(c, 2) for c in Counter(a).values())
    cols = sum(comb(c, 2) for c in Counter(b).values())
    expected = rows * cols / comb(n, 2) if n > 1 else 0
    top = (rows + cols) / 2 - expected
    return (pairs - expected) / top if top else 1.0


def same_partition(a: list, b: list) -> bool:
    """True when two labelings group the items identically (label values may differ)."""
    return len(set(a)) == len(set(b)) == len(set(zip(a, b, strict=True)))


def compare(snapshot_id: str, database: Path, top: int = 50) -> dict:
    """Agreement between the GDS results in Neo4j and the NetworkX results stored in the snapshot database."""
    with closing(sqlite3.connect(f"file:{database.as_posix()}?mode=ro", uri=True)) as db:
        local = {r[0]: r[1:] for r in db.execute("SELECT node_id, pagerank, component, community, core_number FROM nodes")}
    with connect() as driver, driver.session() as session:
        remote = {r["id"]: r for r in session.run(
            "MATCH (n:KGEntity {snapshot_id:$s}) RETURN n.node_id AS id, n.gds_pagerank AS pr, n.gds_component AS wcc, "
            "n.gds_community AS louvain, n.gds_core AS core", s=snapshot_id)}
    ids = sorted(set(local) & set(remote))
    if len(ids) != len(local):
        raise ValueError(f"Neo4j has {len(remote)} nodes for {snapshot_id}, the snapshot has {len(local)}")
    pr_local, pr_gds = [local[i][0] for i in ids], [remote[i]["pr"] for i in ids]
    top_local = set(sorted(ids, key=lambda i: -local[i][0])[:top])
    top_gds = set(sorted(ids, key=lambda i: -remote[i]["pr"])[:top])
    louvain_local, louvain_gds = [local[i][2] for i in ids], [remote[i]["louvain"] for i in ids]
    return {"nodes": len(ids),
            "pagerank_spearman": round(spearman(pr_local, pr_gds), 4),
            f"pagerank_top{top}_overlap": len(top_local & top_gds) / top,
            "components_identical": same_partition([local[i][1] for i in ids], [remote[i]["wcc"] for i in ids]),
            "kcore_agreement": sum(local[i][3] == remote[i]["core"] for i in ids) / len(ids),
            "louvain_communities": {"networkx": len(set(louvain_local)), "gds": len(set(louvain_gds))},
            "louvain_adjusted_rand": round(adjusted_rand(louvain_local, louvain_gds), 4)}


def run_and_compare(snapshot: Path) -> dict:
    metrics = json.loads((snapshot / "derived" / "unified_metrics.json").read_text(encoding="utf-8"))
    snapshot_id = metrics.get("snapshot_id") or snapshot.name
    result = run(snapshot_id)
    result["agreement_with_networkx"] = compare(snapshot_id, snapshot / "derived" / "unified.sqlite")
    (snapshot / "derived" / "neo4j_gds.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", type=Path)
    args = parser.parse_args()
    if args.snapshot is None:
        from vckg.final_project.app import snapshot_dir

        args.snapshot = snapshot_dir()
    print(json.dumps(run_and_compare(args.snapshot), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
