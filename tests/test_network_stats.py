import json
import sqlite3

import networkx as nx

from vckg.kg.schema import SCHEMA
from vckg.kg.stats import compute, small_world


def test_small_world_on_ring_lattice_with_shortcuts():
    graph = nx.connected_watts_strogatz_graph(400, 6, 0.05, seed=1)
    result = small_world(graph, trials=2, random_sources=100)
    assert result["nodes"] == 400
    assert result["average_clustering"] > 5 * result["random_average_clustering"]
    assert result["sigma"] > 1


def test_compute_writes_stats_and_metrics(tmp_path):
    snapshot = tmp_path / "snap"
    (snapshot / "derived").mkdir(parents=True)
    with sqlite3.connect(snapshot / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        for i, key in enumerate("abcde"):
            db.execute("INSERT INTO nodes(node_id,name,entity_type,identity_status,degree,pagerank,community,core_number) "
                       "VALUES(?,?,?,?,?,?,?,?)", (key, key.upper(), "ORGANIZATION", "VERIFIED", 1, 0.1 * (i + 1), 0, 1))
        for s, o in (("a", "b"), ("b", "c"), ("c", "d"), ("d", "a"), ("d", "e")):
            db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,evidence_count,article_count)"
                       " VALUES(?,?,?,?,?,?,?,?,?)", (s + o, s + o, "QA_PASS", s, "PARTNERS_WITH", o, "FACT", 1, 1))
    (snapshot / "derived" / "unified_metrics.json").write_text(json.dumps({"node_count": 5}), encoding="utf-8")
    result = compute(snapshot, trials=1)
    assert result["components"] == {"count": 1, "largest": 5, "top5": [5], "pairs": 0}
    assert result["pagerank_top20"][0]["name"] == "E"
    assert json.loads((snapshot / "derived" / "unified_metrics.json").read_text(encoding="utf-8"))["small_world"]["nodes"] == 5


def test_neo4j_unified_sync_dry_run_checks_predicates(tmp_path):
    import pytest

    from vckg.final_project.neo4j_sync import sync_unified

    snapshot = tmp_path / "snap"
    (snapshot / "derived").mkdir(parents=True)
    with sqlite3.connect(snapshot / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,evidence_count,article_count)"
                   " VALUES('x','x','QA_PASS','a','CEO_OF','b','FACT',1,1)")
    (snapshot / "derived" / "unified_metrics.json").write_text(json.dumps({"snapshot_id": "s"}), encoding="utf-8")
    assert sync_unified(snapshot, dry_run=True) == {"snapshot_id": "s", "nodes": 0, "edges": 1, "dry_run": True}
    with sqlite3.connect(snapshot / "derived" / "unified.sqlite") as db:
        db.execute("UPDATE edges SET predicate='KNOWS'")
    with pytest.raises(ValueError, match="Unexpected predicates"):
        sync_unified(snapshot, dry_run=True)


def test_omega_separates_lattice_small_world_and_random_graphs():
    from vckg.kg.stats import omega

    small = omega(nx.connected_watts_strogatz_graph(120, 6, 0.1, seed=3), references=1, random_niter=2,
                  lattice_niter=2, workers=2)
    random_like = omega(nx.connected_watts_strogatz_graph(120, 6, 1.0, seed=3), references=1, random_niter=2,
                        lattice_niter=2, workers=2)
    assert -0.5 < small["omega"] < 0.5
    assert random_like["omega"] > small["omega"]
    assert small["lattice_clustering_used"] >= small["average_clustering"]
