"""GraphRAG retrieval and answer checks: entity matching, relation keywords, context retrieval, citation/number grounding."""
import sqlite3

import pytest
from fastapi.testclient import TestClient

from vckg.final_project import app as web
from vckg.final_project import graph_rag as rag
from vckg.final_project.relation_paths import snapshot_graph
from vckg.kg.schema import SCHEMA

NODES = [  # node_id, name, type, aliases, pagerank, community
    ("pvgas", "PV GAS", "ORGANIZATION", "pv gas|khi viet nam", 0.02, 1),
    ("pvn", "Tập đoàn Dầu khí Việt Nam", "ORGANIZATION", '["petrovietnam", "pvn"]', 0.03, 1),
    ("hoi", "Dương Trí Hội", "PERSON", "", 0.005, 1),
    ("tien", "Bùi Minh Tiến", "PERSON", "", 0.006, 1),
    ("nhung", "Nhung", "PERSON", "", 0.001, 2),
    ("hpg", "CTCP Tập đoàn Hòa Phát", "ORGANIZATION", '["ctcp tap doan hoa phat"]', 0.01, 2),
    ("ubck", "Ủy ban Chứng khoán Nhà nước", "GOVERNMENT_AGENCY", '["ubcknn"]', 0.05, 2),
    ("alpha", "Ngân hàng TMCP Alpha", "BANK", "", 0.004, 2),
]
EDGES = [  # uid, subject, predicate, object, status, tier, articles
    ("e1", "hoi", "CEO_OF", "pvgas", "FACT", "A_CORROBORATED", 3),
    ("e2", "tien", "CHAIR_OF", "pvgas", "FACT", "A_CORROBORATED", 2),
    ("e3", "pvn", "OWNS_SHARES_IN", "pvgas", "FACT", "A_CORROBORATED", 4),
    ("e4", "tien", "BOARD_MEMBER_OF", "pvn", "HISTORICAL", "B_SINGLE_RULE", 1),
    ("e5", "hpg", "SANCTIONED_BY", "ubck", "FACT", "B_SINGLE_EVENT", 1),
    ("e6", "alpha", "SANCTIONED_BY", "ubck", "FACT", "B_SINGLE_EVENT", 2),
    ("e7", "hpg", "PARTNERS_WITH", "pvn", "FACT", "C_SINGLE_LLM", 1),
]


@pytest.fixture()
def snapshot(tmp_path, monkeypatch):
    folder = tmp_path / "snap"
    (folder / "derived").mkdir(parents=True)
    path = folder / "derived" / "unified.sqlite"
    with sqlite3.connect(path) as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        degree = {n: sum(n in (e[1], e[3]) for e in EDGES) for n, *_ in NODES}
        db.executemany("INSERT INTO nodes VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
                       [(n, name, kind, "ARTICLE_GROUNDED", aliases, pr, degree[n], 0, 0, community, 1, 0)
                        for n, name, kind, aliases, pr, community in NODES])
        for uid, s, p, o, status, tier, articles in EDGES:
            db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,"
                       "evidence_count,article_count,support_tier) VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, "UNIFIED", s, p, o, status, articles, articles, tier))
            db.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, f"art-{uid}", f"https://example.org/{uid}", "CafeF", "2026-09-16",
                        f"Câu báo năm 2025 cho {uid}.", "RULE", 0, 20))
    monkeypatch.setenv("VCKG_FINAL_SNAPSHOT", str(folder))
    return path


def test_relation_keywords_ignore_lookalike_words():
    assert rag.detect_predicates("Ai đang điều hành PV GAS?") == ["CEO_OF", "CHAIR_OF"]
    assert rag.detect_predicates("Hòa Phát phát hành trái phiếu năm nào?") == ["ISSUED_BOND"]
    assert rag.detect_predicates("Như vậy công ty có liên quan không?") == []


def test_entities_are_exact_names_aliases_or_names_without_legal_form(snapshot):
    index = rag.entity_index(snapshot)
    found = rag.find_entities(index, "Dương Tri Hội có liên hệ gì với PETROVIETNAM?")
    assert [e["node_id"] for e in found] == ["hoi", "pvn"]
    assert [e["node_id"] for e in rag.find_entities(index, "Hòa Phát bị ai xử phạt?")] == ["hpg"]
    assert rag.find_entities(index, "Những công ty nào bị phạt?") == []  # one-word person "Nhung" is never matched
    assert rag.find_entities(index, "pvn là ai?") == []                   # bare short alias in lower case
    assert [e["node_id"] for e in rag.find_entities(index, "PVN là ai?")] == ["pvn"]
    assert [e["node_id"] for e in rag.find_entities(index, "mã pvn của ai?")] == ["pvn"]


def test_typed_question_stays_on_the_asked_relations(snapshot):
    g = snapshot_graph(snapshot)
    found = rag.retrieve(g, rag.entity_index(snapshot), "Ai đang điều hành PV GAS?")
    assert found.kind == "node"
    assert {g.edges[uid]["predicate"] for uid in found.edge_uids} == {"CEO_OF", "CHAIR_OF"}
    assert set(found.hops.values()) == {1}


def test_untyped_thin_neighbourhood_adds_marked_second_hop(snapshot):
    g = snapshot_graph(snapshot)
    uids, hops, _ = rag.neighbourhood(g, "hoi")
    assert uids[0] == "e1" and hops["e1"] == 1
    assert any(hop == 2 for hop in hops.values())
    _, lines = rag.facts(g, uids, lambda uid: [], hops)
    assert "không trực tiếp" in lines[-1] and "không trực tiếp" not in lines[0]


def test_two_entities_use_paths_and_no_entity_ranks_the_whole_graph(snapshot):
    g, index = snapshot_graph(snapshot), rag.entity_index(snapshot)
    path = rag.retrieve(g, index, "Dương Trí Hội và Hòa Phát có liên hệ gì?")
    assert path.kind == "path" and path.paths[0]["hops"] == 3
    ranked = rag.retrieve(g, index, "Ngân hàng nào bị xử phạt?")
    assert ranked.kind == "global" and [e["node_id"] for e in ranked.entities] == ["alpha"]
    assert rag.retrieve(g, index, "Hôm nay trời thế nào?").kind == "none"


def test_answer_must_cite_retrieved_facts_and_known_numbers():
    context = "[1] A là chủ tịch của B. Trích báo: \"năm 2025 ...\" (CafeF, 2026-09-16)"
    assert rag.grounded("A là chủ tịch B từ 2025 [1].", 1, context)
    assert not rag.grounded("A là chủ tịch B [2].", 1, context)
    assert not rag.grounded("A là chủ tịch B.", 1, context)
    assert not rag.grounded("A nắm 51% cổ phần B [1].", 1, context)
    assert rag.grounded("Bài ngày 16/09/2026 nói A là chủ tịch B [1].", 1, context)


def test_ask_endpoint_uses_model_only_when_grounded_and_caches_it(snapshot, monkeypatch):
    calls = []
    monkeypatch.setattr(web, "_qwen", lambda prompt, n, max_tokens=400, check=True: calls.append(prompt) or
                        "Dương Trí Hội là tổng giám đốc PV GAS [1].")
    client = TestClient(web.app)
    first = client.post("/api/ask", json={"question": "Ai là tổng giám đốc PV GAS?"}).json()
    assert first["model_used"] and not first["cached"] and first["sources"][0]["edge_uid"] == "e1"
    assert {n["node_id"] for n in first["graph"]["nodes"]} >= {"pvgas", "hoi"}
    again = client.post("/api/ask", json={"question": "ai là  tổng giám đốc PV GAS?"}).json()
    assert again["cached"] and len(calls) == 1
    monkeypatch.setattr(web, "_qwen", lambda prompt, n, max_tokens=400, check=True: "PV GAS có 900 nhân viên [1].")
    invented = client.post("/api/ask", json={"question": "Ai là chủ tịch PV GAS?"}).json()
    assert not invented["model_used"] and "[1]" in invented["answer"]


def test_summary_endpoint_reports_network_position(snapshot, monkeypatch):
    monkeypatch.setattr(web, "_qwen", lambda prompt, n, max_tokens=400, check=True: None)
    result = TestClient(web.app).post("/api/summary", json={"node_id": "pvgas"}).json()
    assert result["network"]["pagerank_rank"] == 3 and result["network"]["community_size"] == 4
    assert not result["model_used"] and result["answer"].startswith("PV GAS là tổ chức có 3 quan hệ")
    assert TestClient(web.app).post("/api/summary", json={"node_id": "missing"}).status_code == 404


def test_curated_aliases_name_a_node_and_rankings_need_no_citation():
    nodes = {"bidv": {"name": "Ngân hàng TMCP Đầu tư và Phát triển Việt Nam", "entity_type": "BANK", "aliases": ""},
             "other": {"name": "BIDV Hà Nội", "entity_type": "BANK", "aliases": ""}}
    index = rag.build_index(nodes, [["Ngân hàng TMCP Đầu tư và Phát triển Việt Nam", "Ngân hàng BIDV", "BIDV"]])
    assert [e["node_id"] for e in rag.find_entities(index, "Vietcombank và BIDV có liên hệ gì?")] == ["bidv"]
    context = "Xếp hạng: Vinhomes (26); Văn Phú (7). [1] ..."
    assert rag.grounded("Vinhomes đứng đầu với 26 quan hệ.", 1, context, cite=False)
    assert not rag.grounded("Vinhomes đứng đầu với 30 quan hệ.", 1, context, cite=False)


def test_type_words_narrow_an_authority_neighbourhood(snapshot):
    g = snapshot_graph(snapshot)
    found = rag.retrieve(g, rag.entity_index(snapshot), "Ngân hàng nào bị Ủy ban Chứng khoán Nhà nước xử phạt?")
    assert found.kind == "node" and found.edge_uids == ["e6"]


def test_non_numeric_brackets_are_not_left_in_answers():
    assert rag.tidy("PV GAS xếp hạng 181 [chỉ số mạng]. Hội là TGĐ [1].") == "PV GAS xếp hạng 181. Hội là TGĐ [1]."
