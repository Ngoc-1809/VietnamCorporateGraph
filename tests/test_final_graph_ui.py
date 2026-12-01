"""Graph-view contracts for filtering, bounded drawing, evidence and paths on the published graph."""
import json
import sqlite3

from fastapi.testclient import TestClient

from vckg.final_project.app import app
from vckg.final_project.graph_view import communities, load_graph, overview, subgraph
from vckg.kg.schema import SCHEMA

NODES = [("a", "Alpha", "ORGANIZATION", 0), ("b", "Beta", "ORGANIZATION", 0), ("c", "Chi An", "PERSON", 0),
         ("d", "Delta", "BANK", 1)]
EDGES = [("ab", "a", "b", "PARTNERS_WITH", "FACT"), ("ac", "a", "c", "CEO_OF", "FACT"), ("bd", "b", "d", "LENDS_TO", "FACT")]


def _snapshot(tmp_path):
    folder = tmp_path / "snap"
    (folder / "derived").mkdir(parents=True)
    with sqlite3.connect(folder / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN source_edge_uids TEXT")
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases,pagerank,degree,in_degree,"
                       "out_degree,community,core_number,component) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
                       [(k, name, kind, "ARTICLE_GROUNDED", "[]", 0.25, 2, 1, 1, community, 1, 0)
                        for k, name, kind, community in NODES])
        for uid, source, target, relation, status in EDGES:
            db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,"
                       "evidence_count,article_count,source_edge_uids) VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, "UNIFIED", source, relation, target, status, 2 if uid == "ac" else 1, 1, json.dumps([uid])))
            db.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)", (
                uid, uid, uid, f"https://example.org/{uid}", "Example", "2026-11-01", f"Source evidence for {uid}", "RULE", 0, 20))
        db.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)", (
            "ac-old", "ac", "old", "https://example.org/old", "Example", "2020-01-01", "An từng là CEO", "RULE", 0, 20))
    (folder / "derived" / "unified_metrics.json").write_text(json.dumps(
        {"snapshot_id": "test-unified", "node_count": 4, "edge_count": 3, "evidence_count": 4, "relation_types": 3,
         "analysis": {"largest_component": 4}}), encoding="utf-8")
    load_graph.cache_clear()
    return str(folder)


def test_filters_apply_before_limits_and_overview_preserves_communities(tmp_path):
    snapshot = _snapshot(tmp_path)
    filtered = subgraph(snapshot, "unified", "global", 2, 1, predicates=("CEO_OF",), min_incident_edges=1)
    assert filtered["counts"]["filtered_nodes"] == 2
    assert filtered["counts"]["filtered_edges"] == 1
    assert {(edge["source"], edge["target"]) for edge in filtered["edges"]} == {("a", "c")}
    assert subgraph(snapshot, "unified", "global", 4, 3, predicates=("CEO_OF",), min_incident_edges=2)["nodes"] == []
    result = overview(snapshot, "unified")
    assert result["counts"]["total_communities"] == 2
    assert result["counts"]["filtered_edges"] == 3
    assert sum(item["member_count"] for item in result["nodes"]) == 4


def test_all_communities_remain_reachable_with_filters_and_pagination(tmp_path, monkeypatch):
    snapshot = _snapshot(tmp_path)
    first, second = communities(snapshot, "unified", limit=1), communities(snapshot, "unified", limit=1, offset=1)
    assert first["total"] == second["total"] == 2
    assert [(row["id"], row["node_count"], row["edge_count"]) for row in first["communities"] + second["communities"]] \
        == [(0, 3, 2), (1, 1, 0)]
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", snapshot)
    client = TestClient(app)
    assert client.get("/api/graph/communities", params={"q": "1"}).json()["communities"][0]["id"] == 1
    only_ceo = client.get("/api/graph/communities", params={"predicates": "CEO_OF"}).json()
    assert [(row["id"], row["node_count"]) for row in only_ceo["communities"]] == [(0, 2)]


def test_focused_graph_is_bounded_and_keeps_edge_direction(tmp_path):
    result = subgraph(_snapshot(tmp_path), "unified", "neighborhood", 2, 1, node_id="a", hops=1)
    assert result["counts"]["filtered_nodes"] == 3
    assert result["counts"]["drawn_nodes"] == 2
    assert len(result["edges"]) == 1 and result["edges"][0]["source"] == "a"
    assert result["counts"]["truncated_nodes"]


def test_edge_profile_and_path_apis_read_the_published_graph(tmp_path, monkeypatch):
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", _snapshot(tmp_path))
    client = TestClient(app)
    details = client.get("/api/graph/edge/ac").json()
    assert details["total"] == 2
    assert {item["source_url"] for item in details["evidence"]} == {"https://example.org/ac", "https://example.org/old"}
    portrait = client.get("/api/profile/a").json()
    assert portrait["total"] == 2 and {r["edge_uid"] for r in portrait["relations"]} == {"ab", "ac"}
    route = client.get("/api/path", params={"start_id": "c", "target_id": "d"}).json()
    assert route["found"] and route["hops"] == 3
    assert client.get("/api/stats").json()["edge_count"] == 3
    assert client.get("/api/health").json()["ok"] is True
