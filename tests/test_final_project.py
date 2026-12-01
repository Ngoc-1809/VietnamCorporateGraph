"""Endpoint rules of the graph build and graph traversal of the web app."""

import sqlite3

from vckg.final_project.app import _cites_retrieved_sources, _path_sqlite
from vckg.kg.rules import _endpoints_ok, _official


def test_nonofficial_status_cannot_enter_profile_graph():
    row = {"qa_tier": "QA_PASS", "factual_status": "FACT", "in_validated_graph": "1"}
    assert _official(row)
    for status in ("PLANNED", "ALLEGED", "UNKNOWN", "DENIED"):
        assert not _official({**row, "factual_status": status})
    assert not _official({**row, "qa_tier": "QUARANTINE"})


def test_canonical_endpoint_gate_rejects_provisional_and_one_word_organization():
    edge = {"subject_id": "a", "object_id": "b", "subject_identity_status": "ARTICLE_GROUNDED",
            "object_identity_status": "VERIFIED"}
    nodes = {"a": {"name": "Hương", "entity_type": "ORGANIZATION", "identity_status": "ARTICLE_GROUNDED"},
             "b": {"name": "ACB", "entity_type": "BANK", "identity_status": "VERIFIED"}}
    assert not _endpoints_ok(edge, nodes)
    nodes["a"]["name"] = "CTCP Thiên Hương"
    assert _endpoints_ok(edge, nodes)
    edge["object_identity_status"] = "PROVISIONAL"
    assert not _endpoints_ok(edge, nodes)


def test_canonical_endpoint_gate_rejects_generic_authority_even_if_grounded():
    edge = {"subject_id": "firm", "object_id": "tax", "subject_identity_status": "VERIFIED",
            "object_identity_status": "ARTICLE_GROUNDED"}
    nodes = {"firm": {"name": "CTCP A", "entity_type": "ORGANIZATION", "identity_status": "VERIFIED"},
             "tax": {"name": "Cục Thuế", "entity_type": "GOVERNMENT_AGENCY",
                     "identity_status": "ARTICLE_GROUNDED"}}
    assert not _endpoints_ok(edge, nodes)
    nodes["tax"]["name"] = "Cục Thuế tỉnh Bình Dương"
    assert _endpoints_ok(edge, nodes)


def test_bounded_path_uses_edges_and_stops_at_three_hops():
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.execute("CREATE TABLE edges(subject_id TEXT,object_id TEXT,edge_uid TEXT)")
    db.executemany("INSERT INTO edges VALUES(?,?,?)", [("a", "b", "ab"), ("b", "c", "bc"),
                                                    ("c", "d", "cd"), ("d", "e", "de")])
    assert _path_sqlite(db, "a", "d") == (["a", "b", "c", "d"], ["ab", "bc", "cd"])
    assert _path_sqlite(db, "a", "e") is None
    db.close()


def test_graph_answer_references_only_retrieved_sources():
    assert _cites_retrieved_sources("Theo bài [1] và [2].", 2)
    assert not _cites_retrieved_sources("Theo bài [3].", 2)
    assert not _cites_retrieved_sources("Có liên hệ.", 2)
