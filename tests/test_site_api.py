"""Website endpoints (/api/site): home, search, entity tear sheet, edges with evidence, network overview."""
import sqlite3

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from vckg.final_project import site_api
from vckg.kg.schema import SCHEMA

NODES = [  # node_id, name, type, aliases
    ("pvgas", "PV GAS", "ORGANIZATION", "pv gas|khi viet nam"),
    ("pvn", "Tập đoàn Dầu khí Việt Nam", "ORGANIZATION", '["petrovietnam", "pvn"]'),
    ("hoi", "Dương Trí Hội", "PERSON", ""),
    ("tien", "Bùi Minh Tiến", "PERSON", ""),
    ("ubck", "Ủy ban Chứng khoán Nhà nước", "GOVERNMENT_AGENCY", ""),
    ("alpha", "Ngân hàng TMCP Alpha", "BANK", ""),
]
EDGES = [  # uid, subject, predicate, object, status, published_at, url
    ("e1", "hoi", "CEO_OF", "pvgas", "FACT", "2026-09-16", "https://cafef.vn/a-188260916101010101.chn"),
    ("e2", "tien", "CHAIR_OF", "pvgas", "FACT", "", "https://cafef.vn/b-188250310101010101.chn"),
    ("e3", "pvn", "OWNS_SHARES_IN", "pvgas", "FACT", "2002-01-01", "https://vietstock.vn/2024/05/c-1.htm"),
    ("e4", "alpha", "SANCTIONED_BY", "ubck", "FACT", "", "https://vietstock.vn/2026/11/d-2.htm"),
    ("e5", "tien", "BOARD_MEMBER_OF", "pvn", "HISTORICAL", "2021-04-02", "https://cafef.vn/e.chn"),
]


@pytest.fixture()
def client(tmp_path, monkeypatch):
    folder = tmp_path / "snap"
    (folder / "derived").mkdir(parents=True)
    with sqlite3.connect(folder / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        degree = {n: sum(n in (e[1], e[3]) for e in EDGES) for n, *_ in NODES}
        db.executemany("INSERT INTO nodes VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
                       [(n, name, kind, "VERIFIED", aliases, 0.01 * degree[n], degree[n], 0, 0, 1, 1, 0)
                        for n, name, kind, aliases in NODES])
        for uid, s, p, o, status, published, url in EDGES:
            db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,"
                       "evidence_count,article_count,support_tier) VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, "UNIFIED", s, p, o, status, 1, 1, "B_SINGLE_RULE"))
            db.execute("INSERT INTO evidence VALUES(?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, f"art-{uid}", url, url.split("/")[2], published, f"Câu bằng chứng cho {uid}.",
                        "RULE", 0, 20))
    monkeypatch.setattr(site_api, "REGISTRY", tmp_path / "no-registry.sqlite")
    site_api.configure(lambda: folder)
    app = FastAPI()
    app.include_router(site_api.router)
    return TestClient(app)


def test_article_dates_come_from_the_url_and_vietstock_gives_only_a_month():
    assert site_api._date("2026-09-16", "https://cafef.vn/x.chn") == "2026-09-16"
    assert site_api._date("", "https://cafef.vn/a-188250310101010101.chn") == "2025-03-10"
    assert site_api._date("2002-01-01", "https://vietstock.vn/2024/05/c-1.htm") == "2024-05"
    assert site_api._date("", "https://example.org/no-date") == ""


def test_home_counts_and_lists_news_lines_only_for_quotes_that_report_an_event(client, tmp_path):
    home = client.get("/api/site/home").json()
    assert home["totals"]["entities"] == len(NODES) and home["totals"]["relations"] == len(EDGES)
    assert home["totals"]["people"] == 2 and home["totals"]["companies"] == 3
    assert {g["key"] for g in home["groups"]} >= {"banks", "corporates", "people", "authorities"}
    assert home["events"] == []   # "Câu bằng chứng cho e1." reports nothing that happened
    with sqlite3.connect(tmp_path / "snap" / "derived" / "unified.sqlite") as db:
        db.execute("UPDATE evidence SET evidence_text='UBCK ban hành quyết định xử phạt Ngân hàng TMCP Alpha 200 triệu "
                   "đồng.' WHERE edge_uid='e4'")
        db.execute("UPDATE evidence SET evidence_text='HĐQT PV GAS bổ nhiệm ông Dương Trí Hội giữ chức Tổng giám đốc.' "
                   "WHERE edge_uid='e1'")
    events = client.get("/api/site/home").json()["events"]
    assert [(e["category"], e["date"]) for e in events] == [("Nhân sự", "2026-09-16"), ("Xử phạt", "2026-11")]
    assert events[0]["headline"] == "Dương Trí Hội được bổ nhiệm làm tổng giám đốc PV GAS"
    assert events[0]["link_id"] == "pvgas" and events[1]["link_id"] == "alpha"


def test_search_matches_names_and_aliases(client):
    assert client.get("/api/site/search", params={"q": "petrovietnam"}).json()[0]["node_id"] == "pvn"
    found = client.get("/api/site/search", params={"q": "PV GAS"}).json()
    assert found[0]["node_id"] == "pvgas" and found[0]["headline"]["predicate"] in {"CEO_OF", "CHAIR_OF", "OWNS_SHARES_IN"}


def test_entity_tear_sheet_orients_relations_from_the_centre(client):
    data = client.get("/api/site/entity/pvgas").json()
    assert data["total"] == 3 and data["node"]["aliases"] == ["khi viet nam"]   # the name itself is not repeated
    owner = next(r for r in data["relations"] if r["predicate"] == "OWNS_SHARES_IN")
    assert owner["other_id"] == "pvn" and owner["center_is"] == "object" and owner["first_date"] == "2024-05"
    assert owner["evidence"][0]["evidence_text"] == "Câu bằng chứng cho e3."
    pvn = client.get("/api/site/entity/pvn").json()
    assert pvn["node"]["aliases"] == ["petrovietnam", "pvn"]   # JSON-stored aliases are parsed, not shown raw
    assert client.get("/api/site/entity/nobody").status_code == 404


def test_entity_carries_its_position_in_the_network(client):
    position = client.get("/api/site/entity/pvgas").json()["network"]
    assert position["neighbours"] == 3 and position["two_hop"] == 0    # Hội, Tiến, PVN; nothing further away
    assert position["neighbour_links"] == 1 and position["clustering"] == pytest.approx(1 / 3, abs=1e-4)   # Tiến - PVN
    assert position["pagerank_rank"] == 1 and position["degree_rank"] == 1
    assert position["community_size"] == len(NODES) and position["in_largest_component"]
    assert "pvgas" not in {m["node_id"] for m in position["community_members"]}


def test_edges_keep_request_order_and_carry_dated_evidence(client):
    rows = client.get("/api/site/edges", params=[("uids", "e4"), ("uids", "e1"), ("uids", "missing")]).json()
    assert [r["edge_uid"] for r in rows] == ["e4", "e1"]
    assert rows[0]["subject_name"] == "Ngân hàng TMCP Alpha" and rows[0]["evidence"][0]["date"] == "2026-11"


def test_network_overview_works_without_precomputed_statistics(client):
    data = client.get("/api/site/network").json()
    assert data["communities"][0]["nodes"] == len(NODES)
    assert sum(p["n"] for p in data["predicates"]) == len(EDGES)
    assert data["stats"]["small_world"] is None
    metrics = data["metrics"]   # computed from the snapshot itself, no precomputed file needed
    assert metrics["nodes"] == len(NODES) and metrics["edges"] == len(EDGES) and metrics["largest"] == 4
    assert metrics["components"] == 2 and metrics["small_world"]["mean_path"] > 0
    assert [x["node_id"] for x in data["rankings"]["authorities"]] == ["ubck"]
    assert {x["node_id"] for x in data["rankings"]["people"]} == {"hoi", "tien"}


def test_a_superseded_seat_names_its_successor(client, tmp_path):
    with sqlite3.connect(tmp_path / "snap" / "derived" / "unified.sqlite") as db:
        db.execute("ALTER TABLE edges ADD COLUMN superseded_by TEXT")
        db.execute("UPDATE edges SET superseded_by='e1', factual_status='ENDED' WHERE edge_uid='e2'")
    seat = next(r for r in client.get("/api/site/entity/tien").json()["relations"] if r["edge_uid"] == "e2")
    assert seat["successor"] == {"node_id": "hoi", "name": "Dương Trí Hội"}
    assert client.get("/api/site/edges", params={"uids": "e2"}).json()[0]["superseded_by"] == "e1"
