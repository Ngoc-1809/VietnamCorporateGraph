"""Graph-view contracts for filtering, bounded drawing, and review-only candidates."""
import json
import sqlite3

from fastapi.testclient import TestClient

from vckg.final_project.app import app
from vckg.final_project.build import SCHEMA
from vckg.final_project.graph_view import communities, overview, subgraph
from vckg.final_project.unified import build as build_unified


def _snapshot(tmp_path):
    nodes = [
        ("a", "Alpha", "ORGANIZATION", 0),
        ("b", "Beta", "ORGANIZATION", 0),
        ("c", "Chi", "PERSON", 0),
        ("d", "Delta", "BANK", 1),
    ]
    for filename, quarantine in (("profile.sqlite", False), ("quarantine.sqlite", True)):
        with sqlite3.connect(tmp_path / filename) as db:
            db.executescript(SCHEMA)
            if quarantine:
                db.execute("ALTER TABLE edges ADD COLUMN endpoint_quality TEXT")
            db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases,pagerank,"
                           "degree,in_degree,out_degree,community,core_number,component) "
                           "VALUES(?,?,?,?,?,?,?,?,?,?,?,?)", [
                (key, name, kind, "ARTICLE_GROUNDED", "[]", 0.25, 2, 1, 1, community, 1, 0)
                for key, name, kind, community in nodes])
            edges = [("ab", "a", "b", "PARTNERS_WITH", "FACT", "ELIGIBLE"),
                     ("ac", "a", "c", "CEO_OF", "FACT", "ELIGIBLE"),
                     ("bd", "b", "d", "LENDS_TO", "FACT", "ELIGIBLE")]
            if quarantine:
                edges.append(("generic", "c", "d", "CEO_OF", "DENIED", "GENERIC_ENDPOINT"))
            for uid, source, target, relation, status, quality in edges:
                db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,"
                           "factual_status,valid_from,valid_to,evidence_count,article_count) "
                           "VALUES(?,?,?,?,?,?,?,?,?,?,?)", (uid, uid, "QUARANTINE" if quarantine else "QA_PASS",
                                                      source, relation, target, status, None, None, 1, 1))
                if quarantine:
                    db.execute("UPDATE edges SET endpoint_quality=? WHERE edge_uid=?", (quality, uid))
                db.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)", (
                    uid, uid, uid, f"https://example.org/{uid}", "Example", "2026-11-01",
                    f"Source evidence for {uid}", "RULE", 0, 20))
    return str(tmp_path)


def test_filters_apply_before_limits_and_overview_preserves_communities(tmp_path):
    snapshot = _snapshot(tmp_path)
    filtered = subgraph(snapshot, "passed", "global", 2, 1, predicates=("CEO_OF",),
                        min_incident_edges=1)
    assert filtered["counts"]["filtered_nodes"] == 2
    assert filtered["counts"]["filtered_edges"] == 1
    assert {(edge["source"], edge["target"]) for edge in filtered["edges"]} == {("a", "c")}
    assert subgraph(snapshot, "passed", "global", 4, 3, predicates=("CEO_OF",),
                    min_incident_edges=2)["nodes"] == []
    overview_result = overview(snapshot, "passed")
    assert overview_result["counts"]["total_communities"] == 2
    assert overview_result["counts"]["filtered_edges"] == 3
    assert overview_result["counts"]["shown_links"] <= overview_result["counts"]["total_links"]
    assert sum(item["member_count"] for item in overview_result["nodes"]) == 4


def test_all_communities_remain_reachable_with_filters_and_pagination(tmp_path, monkeypatch):
    snapshot = _snapshot(tmp_path)
    first = communities(snapshot, "passed", limit=1)
    second = communities(snapshot, "passed", limit=1, offset=1)
    assert first["total"] == second["total"] == 2
    assert [(row["id"], row["node_count"], row["edge_count"])
            for row in first["communities"] + second["communities"]] == [(0, 3, 2), (1, 1, 0)]
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", snapshot)
    client = TestClient(app)
    filtered = client.get("/api/graph/communities", params={"mode": "quarantine", "q": "1"}).json()
    assert filtered["total"] == 1
    assert filtered["communities"][0]["id"] == 1
    only_ceo = client.get("/api/graph/communities", params={"mode": "passed",
                                                             "predicates": "CEO_OF"}).json()
    assert [(row["id"], row["node_count"]) for row in only_ceo["communities"]] == [(0, 2)]


def test_focused_graph_is_bounded_and_keeps_edge_direction(tmp_path):
    snapshot = _snapshot(tmp_path)
    result = subgraph(snapshot, "passed", "neighborhood", 2, 1, node_id="a", hops=1)
    assert result["counts"]["filtered_nodes"] == 3
    assert result["counts"]["drawn_nodes"] == 2
    assert len(result["edges"]) == 1
    assert result["edges"][0]["source"] == "a"
    assert result["counts"]["truncated_nodes"]


def test_quarantine_review_edges_are_accessible_but_not_drawn(tmp_path, monkeypatch):
    snapshot = _snapshot(tmp_path)
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", snapshot)
    client = TestClient(app)
    graph = client.get("/api/graph/subgraph", params={"mode": "quarantine", "scope": "global",
                                                      "max_nodes": 4, "max_edges": 4}).json()
    assert {edge["uid"] for edge in graph["edges"]} == {"ab", "ac", "bd"}
    review = client.get("/api/graph/review/c", params={"limit": 1}).json()
    assert review["total"] == 1
    assert review["relations"][0]["edge_uid"] == "generic"
    evidence = client.get("/api/graph/edge/generic", params={"mode": "quarantine"}).json()
    assert evidence["evidence"][0]["source_url"] == "https://example.org/generic"
    assert client.get("/api/graph/overview", params={"mode": "quarantine",
                                                     "predicates": "CEO_OF"}).json()["counts"]["filtered_edges"] == 1


def test_passed_duplicate_triple_is_one_display_edge_with_all_source_evidence(tmp_path, monkeypatch):
    snapshot = _snapshot(tmp_path)
    with sqlite3.connect(tmp_path / "profile.sqlite") as connection:
        connection.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,"
                           "factual_status,valid_from,valid_to,evidence_count,article_count) "
                           "VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                           ("ac-old", "ac-old", "LEGACY_OFFICIAL", "a", "CEO_OF", "c",
                            "HISTORICAL", "2019", "2020", 1, 1))
        connection.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                           ("ac-old", "ac-old", "old-article", "https://example.org/old", "Example",
                            "2020-01-01", "An từng là CEO Chi", "RULE", 0, 20))
        connection.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,"
                           "factual_status,valid_from,valid_to,evidence_count,article_count) "
                           "VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                           ("ac-chair", "ac-chair", "QA_PASS", "a", "CHAIR_OF", "c",
                            "FACT", "", "", 1, 1))
        connection.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                           ("ac-chair", "ac-chair", "chair-article", "https://example.org/chair",
                            "Example", "2026-01-01", "An là chủ tịch Chi", "RULE", 0, 20))
        assert connection.execute("SELECT count(*) FROM edges").fetchone()[0] == 5
    (tmp_path / "metrics.json").write_text(json.dumps({"snapshot_id": "test", "edge_count": 5}),
                                            encoding="utf-8")
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", snapshot)
    monkeypatch.setenv("VCKG_DISABLE_NEO4J", "1")
    client = TestClient(app)
    graph = client.get("/api/graph/subgraph", params={"mode": "passed", "scope": "global",
                                                      "max_nodes": 4, "max_edges": 10}).json()
    assert graph["counts"]["filtered_edges"] == 4
    ceo = [edge for edge in graph["edges"] if edge["predicate"] == "CEO_OF"]
    assert len(ceo) == 1
    assert ceo[0]["status"] == "MIXED"
    uid = ceo[0]["uid"]
    details = client.get(f"/api/graph/edge/{uid}", params={"mode": "passed"}).json()
    assert details["total"] == 2
    assert set(json.loads(details["edge"]["source_edge_uids"])) == {"ac", "ac-old"}
    assert {item["factual_status"] for item in details["evidence"]} == {"FACT", "HISTORICAL"}
    portrait = client.get("/api/profile/a", params={"mode": "passed"}).json()
    assert portrait["total"] == 3
    assert {item["edge_uid"] for item in portrait["relations"]} >= {uid, "ac-chair"}
    route = client.get("/api/path", params={"start_id": "a", "target_id": "c", "mode": "passed"}).json()
    assert route["found"]
    assert route["edges"][0]["edge_uid"] == uid


def test_unified_graph_collapses_cross_source_duplicates_and_keeps_evidence(tmp_path, monkeypatch):
    snapshot = _snapshot(tmp_path)
    with sqlite3.connect(tmp_path / "quarantine.sqlite") as connection:
        connection.execute("UPDATE evidence SET source_url=? WHERE edge_uid='bd'",
                           ("https://example.org/q-bd",))
        connection.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,"
                           "factual_status,valid_from,valid_to,evidence_count,article_count,endpoint_quality) "
                           "VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
                           ("ad-only", "ad-only", "QUARANTINE", "a", "PARTNERS_WITH", "d",
                            "FACT", "", "", 1, 1, "ELIGIBLE"))
        connection.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                           ("ad-only", "ad-only", "only-article", "https://example.org/only", "Example",
                            "2026-01-01", "Alpha partners with Delta", "RULE", 0, 25))
    result = build_unified(tmp_path)
    assert result["edge_count"] == 3  # ac is excluded: the one-word PERSON name is not identifiable.
    assert result["cross_source_duplicate_triples"] == 2
    assert result["source_edge_rows_collapsed"] == 2
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", snapshot)
    client = TestClient(app)
    graph = client.get("/api/graph/subgraph", params={"scope": "global", "max_nodes": 4,
                                                     "max_edges": 10}).json()
    assert graph["mode"] == "unified"
    assert graph["counts"]["filtered_edges"] == 3
    assert len({(edge["source"], edge["predicate"], edge["target"]) for edge in graph["edges"]}) == 3
    shared = next(edge for edge in graph["edges"] if edge["predicate"] == "LENDS_TO")
    details = client.get(f"/api/graph/edge/{shared['uid']}").json()
    assert details["total"] == 2
    assert {item["source_url"] for item in details["evidence"]} == {
        "https://example.org/bd", "https://example.org/q-bd"}
    assert client.get("/api/profile/a").json()["total"] == 2
    with sqlite3.connect(tmp_path / "profile.sqlite") as connection:
        assert connection.execute("SELECT count(*) FROM edges").fetchone()[0] == 3
    with sqlite3.connect(tmp_path / "quarantine.sqlite") as connection:
        assert connection.execute("SELECT count(*) FROM edges").fetchone()[0] == 5


def test_unified_graph_merges_person_ids_only_with_same_name_role_and_org(tmp_path):
    _snapshot(tmp_path)
    for filename, person_id, edge_id in (("profile.sqlite", "person-one", "role-one"),
                                         ("quarantine.sqlite", "person-two", "role-two")):
        with sqlite3.connect(tmp_path / filename) as connection:
            connection.execute(
                "INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases,pagerank,"
                "degree,in_degree,out_degree,community,core_number,component) "
                "VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
                (person_id, "Nguyễn Văn An", "PERSON", "ARTICLE_GROUNDED", "[]", 0, 1, 0, 1, 0, 1, 0))
            columns = ("edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,"
                       "valid_from,valid_to,evidence_count,article_count")
            connection.execute(
                f"INSERT INTO edges({columns}) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                (edge_id, edge_id, "QA_PASS", person_id, "CHAIR_OF", "a", "FACT", None, None, 1, 1))
            if filename == "quarantine.sqlite":
                connection.execute("UPDATE edges SET endpoint_quality='ELIGIBLE' WHERE edge_uid=?", (edge_id,))
            connection.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                               (edge_id, edge_id, edge_id, f"https://example.org/{edge_id}",
                                "Example", "2026-01-01", f"Nguyễn Văn An là chủ tịch Alpha {edge_id}",
                                "RULE", 0, 35))
    result = build_unified(tmp_path)
    assert result["person_ids_collapsed"] == 1
    with sqlite3.connect(tmp_path / "derived" / "unified.sqlite") as connection:
        roles = connection.execute("SELECT edge_uid,subject_id,evidence_count FROM edges "
                                   "WHERE predicate='CHAIR_OF'").fetchall()
        assert len(roles) == 1
        assert roles[0][1:] == ("person-one", 2)
        assert connection.execute("SELECT original_id,canonical_id FROM node_merge_log").fetchall() == [
            ("person-two", "person-one")]
        assert connection.execute("SELECT count(*) FROM nodes WHERE node_id LIKE 'person-%'").fetchone()[0] == 1
