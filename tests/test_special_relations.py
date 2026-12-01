"""Special relations on a hand-made network of three business worlds."""
import sqlite3

import pytest

from vckg.final_project import special_relations as sr
from vckg.final_project.relation_paths import SnapshotGraph
from vckg.kg.schema import SCHEMA

WORLDS = {"a": ["Alpha", "Bravo", "Charlie", "Delta"], "b": ["Echo", "Foxtrot", "Golf", "Hotel"],
          "c": ["India", "Juliet", "Kilo", "Lima"]}


def _graph(tmp_path, extra_edges=(), extra_nodes=()):
    nodes = [(f"org:{w}{i}", f"Công ty {name}", "ORGANIZATION") for w, names in WORLDS.items() for i, name in enumerate(names, 1)]
    nodes += [("person:p", "Nguyễn Văn Phúc", "PERSON"), *extra_nodes]
    edges = []
    for w in WORLDS:  # each world is a clique of partnerships
        for i in range(1, 5):
            for j in range(i + 1, 5):
                edges.append((f"org:{w}{i}", "PARTNERS_WITH", f"org:{w}{j}", "A_CORROBORATED"))
    edges += [("org:a1", "OWNS_SHARES_IN", "org:b1", "A_CORROBORATED"),   # the only link between worlds a and b
              ("person:p", "CHAIR_OF", "org:a3", "A_CORROBORATED"),       # one person in worlds a and c
              ("person:p", "BOARD_MEMBER_OF", "org:c3", "B_SINGLE_RULE"),
              ("org:a4", "LENDS_TO", "org:a2", "A_CORROBORATED"),          # partners + lender
              ("org:c1", "OWNS_SHARES_IN", "org:c2", "A_CORROBORATED"),    # c1 -> c2 -> c4 -> c1
              ("org:c2", "OWNS_SHARES_IN", "org:c4", "A_CORROBORATED"),
              ("org:c4", "OWNS_SHARES_IN", "org:c1", "B_SINGLE_RULE"),
              ("org:b2", "SUBSIDIARY_OF", "org:b3", "A_CORROBORATED"),     # contradiction, not cross-ownership
              ("org:b2", "OWNS_SHARES_IN", "org:b3", "A_CORROBORATED"),
              *extra_edges]
    path = tmp_path / "unified.sqlite"
    with sqlite3.connect(path) as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases,degree,pagerank,community,core_number)"
                       " VALUES(?,?,?,'VERIFIED','[]',1,0.1,0,1)", nodes)
        db.executemany("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,support_tier,"
                       "evidence_count,article_count) VALUES(?,?,'UNIFIED',?,?,?,'FACT',?,1,1)",
                       [(f"e{i}", f"e{i}", s, p, o, t) for i, (s, p, o, t) in enumerate(edges)])
    return path


@pytest.fixture(autouse=True)
def small_worlds(monkeypatch):
    monkeypatch.setattr(sr, "MIN_WORLD", 4)


def _ctx(path, include_llm=False):
    return sr.build_context(SnapshotGraph(path), include_llm, sr.node_aliases(path))


def test_bridge_between_two_worlds_without_shared_partners(tmp_path):
    items = sr.bridges(_ctx(_graph(tmp_path)))
    assert [item["pair"] for item in items] == [["org:a1", "org:b1"]]
    bridge = items[0]
    assert bridge["span"] is None and bridge["links_between_worlds"] == 1
    assert any(edge["focus"] and edge["edge_uid"] for edge in bridge["graph"]["edges"])
    assert {n["node_id"] for n in bridge["graph"]["nodes"]} >= {"org:a2", "org:b2"}  # both worlds are drawn


def test_llm_only_bridge_needs_opt_in(tmp_path):
    path = _graph(tmp_path, extra_edges=[("org:b4", "PARTNERS_WITH", "org:c4", "C_SINGLE_LLM")])
    assert ["org:b4", "org:c4"] not in [sorted(i["pair"]) for i in sr.bridges(_ctx(path))]
    assert ["org:b4", "org:c4"] in [sorted(i["pair"]) for i in sr.bridges(_ctx(path, include_llm=True))]


def test_person_with_seats_in_unconnected_worlds(tmp_path):
    items = sr.interlocks(_ctx(_graph(tmp_path)))
    assert len(items) == 1
    assert items[0]["person"]["node_id"] == "person:p" and set(items[0]["pair"]) == {"org:a3", "org:c3"}
    assert items[0]["distance"] is None


def test_multiplex_pair_needs_two_kinds_of_tie(tmp_path):
    items = {tuple(i["pair"]): i["groups"] for i in sr.multiplex(_ctx(_graph(tmp_path)))}
    assert items[("org:a2", "org:a4")] == ["credit", "business"]
    assert items[("org:c1", "org:c2")] == ["ownership", "business"]
    assert ("org:a1", "org:a2") not in items  # partners only: one kind of tie


def test_ownership_cycle_and_direction_contradiction(tmp_path):
    items = sr.cycles(_ctx(_graph(tmp_path)))
    assert [sorted(n["node_id"] for n in i["nodes"]) for i in items] == [["org:c1", "org:c2", "org:c4"]]
    (tmp_path / "second").mkdir()
    path = _graph(tmp_path / "second",
                  extra_edges=[("org:b3", "OWNS_SHARES_IN", "org:b4", "A_CORROBORATED"),
                               ("org:b4", "OWNS_SHARES_IN", "org:b3", "A_CORROBORATED")])
    two_way = [i for i in sr.cycles(_ctx(path)) if i["length"] == 2]
    assert [sorted(n["node_id"] for n in i["nodes"]) for i in two_way] == [["org:b3", "org:b4"]]


def test_same_brand_uses_aliases_and_id_slug(tmp_path):
    path = _graph(tmp_path, extra_nodes=[("org:dat-xanh", "DXG", "ORGANIZATION"),
                                         ("org:dat-xanh-services", "Đất Xanh Services", "ORGANIZATION")])
    ctx = _ctx(path)
    assert ctx.same_brand("org:dat-xanh", "org:dat-xanh-services")
    assert not ctx.same_brand("org:a1", "org:b1")
