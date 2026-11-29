import sqlite3

from vckg.final_project.build import SCHEMA
from vckg.final_project.relation_paths import SnapshotGraph, edge_strength, find_relation

NODES = [("a", "Tập đoàn A", "ORGANIZATION"), ("b", "Ngân hàng B", "BANK"), ("p", "Nguyễn Văn P", "PERSON"),
         ("x", "Công ty X", "ORGANIZATION"), ("y", "Công ty Y", "ORGANIZATION"), ("reg", "Ủy ban Chứng khoán", "REGULATOR")]
EDGES = [("e1", "p", "CHAIR_OF", "a", "FACT", "A_CORROBORATED", 3),
         ("e2", "p", "BOARD_MEMBER_OF", "b", "FACT", "B_SINGLE_RULE", 1),
         ("e3", "a", "OWNS_SHARES_IN", "x", "FACT", "A_CORROBORATED", 2),
         ("e4", "x", "PARTNERS_WITH", "y", "ENDED", "C_SINGLE_LLM", 1),
         ("e5", "y", "OWNS_SHARES_IN", "b", "FACT", "A_CORROBORATED", 2),
         ("e6", "a", "SANCTIONED_BY", "reg", "FACT", "B_SINGLE_EVENT", 1),
         ("e7", "b", "SANCTIONED_BY", "reg", "FACT", "B_SINGLE_EVENT", 1)]


def _graph(tmp_path):
    path = tmp_path / "unified.sqlite"
    with sqlite3.connect(path) as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,degree,pagerank,community,core_number)"
                       " VALUES(?,?,?,'VERIFIED',1,0.1,0,1)", NODES)
        db.executemany("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,support_tier,"
                       "evidence_count,article_count) VALUES(?,?,'QA_PASS',?,?,?,?,?,1,?)",
                       [(u, u, s, p, o, st, t, n) for u, s, p, o, st, t, n in EDGES])
    return SnapshotGraph(path)


def test_paths_skip_authorities_by_default(tmp_path):
    g = _graph(tmp_path)
    result = find_relation(g, "a", "b")
    assert result["shortest_hops"] == 2
    routes = [[n["node_id"] for n in p["nodes"]] for p in result["paths"]]
    assert routes[0] == ["a", "p", "b"]
    assert all("reg" not in r for r in routes)
    assert ["a", "x", "y", "b"] in routes
    assert result["brokers"][0]["node_id"] == "p" and result["brokers"][0]["share"] == 1.0
    assert result["common_neighbors"][0]["node_id"] == "p"
    first = result["paths"][0]["edges"]
    assert first[0]["predicate"] == "CHAIR_OF" and first[0]["forward"] is False


def test_authority_allowed_and_relation_filters(tmp_path):
    g = _graph(tmp_path)
    assert any([n["node_id"] for n in p["nodes"]] == ["a", "reg", "b"]
               for p in find_relation(g, "a", "b", exclude_authorities=False)["paths"])
    ownership = find_relation(g, "a", "b", predicates=frozenset({"OWNS_SHARES_IN", "PARTNERS_WITH"}))
    assert [[n["node_id"] for n in p["nodes"]] for p in ownership["paths"]] == [["a", "x", "y", "b"]]
    current = find_relation(g, "a", "b", current_only=True)  # the ENDED partnership is dropped
    assert all("x" not in [n["node_id"] for n in p["nodes"]] or "y" not in [n["node_id"] for n in p["nodes"]]
               for p in current["paths"])


def test_no_path_within_limit(tmp_path):
    g = _graph(tmp_path)
    result = find_relation(g, "a", "b", predicates=frozenset({"OWNS_SHARES_IN", "PARTNERS_WITH"}), max_hops=2)
    assert result["paths"] == [] and result["shortest_hops"] == 3


def test_edge_strength_orders_tiers():
    strong = edge_strength({"support_tier": "A_CORROBORATED", "factual_status": "FACT", "article_count": 3})
    weak = edge_strength({"support_tier": "C_SINGLE_LLM", "factual_status": "PLANNED", "article_count": 1})
    assert 0 < weak < strong <= 1
