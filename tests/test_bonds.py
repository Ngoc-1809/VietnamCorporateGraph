"""Bond issues rebuilt from article text (kg.bond_text, kg.bonds). Sentences are real ones from the corpus."""
import json
import sqlite3

from vckg.kg import bond_text as bt
from vckg.kg import bonds
from vckg.kg.schema import SCHEMA


def test_issue_size_is_not_the_face_value_of_one_bond():
    lot = bt.read_lot("Ở chiều ngược lại, ngày 2/8/2024, doanh nghiệp này phát hành 10.960 trái phiếu mã IPAH2429003 với "
                      "mệnh giá 100 triệu đồng/trái phiếu; giá trị phát hành là 1.096 tỷ đồng.")
    assert lot.codes == ["IPAH2429003"] and lot.amount == 1096 and lot.face_value == 0.1
    assert lot.issue_date == "2024-08-02" and lot.status == "FACT"


def test_numbers_in_both_digit_groupings():
    assert bt.parse_number("4.000") == 4000 and bt.parse_number("2,300") == 2300
    assert bt.parse_number("899,5") == 899.5 and bt.parse_number("44.9") == 44.9 and bt.parse_number("1,320.8") == 1320.8


def test_respectively_gives_each_code_its_own_size_and_several_lots_give_none():
    lot = bt.read_lot("Trước đó, chủ đầu tư dự án The Esme Dĩ An cũng đã huy động 2 lô trái phiếu THBCH2328001 và THBCH2429001 có "
                      "giá trị lần lượt 800 tỷ đồng và 600 tỷ đồng, kỳ hạn 5 năm tới 29/12/2028 và 29/06/2029.")
    assert lot.by_code == {"THBCH2328001": (800, "VND", "800 tỷ đồng"), "THBCH2429001": (600, "VND", "600 tỷ đồng")}
    assert lot.amount is None
    total = bt.read_lot("Trước đó (từ ngày 31/5 đến 24/6), Home Credit đã hoàn tất phát hành 4 lô trái phiếu với tổng giá trị 2,300 tỷ đồng.")
    assert total.multi_lot and total.amount is None


def test_sentences_that_are_not_a_new_issue():
    assert bt.skip_reason("Cũng trong năm 2024, Vinhomes đã tất toán lô trái phiếu VHMB2124001 có giá trị phát hành 2.160 tỷ đồng."
                          ).startswith("NOT_AN_ISSUE")
    assert bt.skip_reason("Theo số liệu của MBS, năm 2024, tổng giá trị trái phiếu doanh nghiệp phát hành đạt hơn 472.100 tỷ đồng, "
                          "tăng 49% so với năm 2023.") == "MARKET_TOTAL"
    assert bt.skip_reason("Kho bạc Nhà nước phát hành 13.734 tỷ đồng trái phiếu chính phủ.") == "GOVERNMENT_BOND"
    assert bt.skip_reason("Số tiền thu được, CII sẽ đầu tư trái phiếu do BOT Ninh Thuận phát hành (1,200 tỷ đồng), còn lại dùng để "
                          "thanh toán cho hai lô trái phiếu CIIB2024009 (500 tỷ đồng).").startswith("NOT_AN_ISSUE")
    assert bt.skip_reason("CTCP Cảng Quốc tế Lào - Việt (VLP) thông báo đã không thể phát hành được bất kỳ trái phiếu nào trong hai "
                          "lô trái phiếu LVPCH2329003 và LVPCH2329004.").startswith("NOT_AN_ISSUE")


def test_planned_or_done():
    done = bt.read_lot("Trước đó, vào tháng 5/2021, Bkav Pro huy động 170 tỷ đồng trái phiếu, kỳ hạn 3 năm (sẽ đáo hạn vào tháng 5/2024).")
    assert done.status == "FACT" and done.term_months == 36
    through = bt.read_lot("Đáng chú ý, Công ty TNHH Xây dựng Hạ tầng Crystal huy động 2.000 tỷ đồng thông qua phát hành trái phiếu "
                          "với kỳ hạn 5 năm.")
    assert through.status == "FACT"
    plan = bt.read_lot("Trước đó, ngày 28/05/2026, Văn Phú đã ban hành Nghị quyết số 2805/NQ-HĐQT v/v phê duyệt chào bán trái phiếu "
                       "riêng lẻ với tổng mệnh giá tối đa là 150 tỷ đồng, kỳ hạn 3 năm.")
    assert plan.status == "PLANNED" and plan.issue_date is None and plan.planned_cap == 150
    code = bt.read_lot("Trước đó, ngày 10/1/2026, F88 đã chào bán thành công đợt 1 gồm 3 triệu trái phiếu tên F88BOND.PO.01, mã trái "
                       "phiếu dự kiến là F88126002, tổng giá trị phát hành 300 tỷ đồng, kỳ hạn 24 tháng.")
    assert code.status == "FACT" and code.codes == ["F88126002"] and code.amount == 300


def test_legal_names_keep_lower_case_syllables_and_stop_at_the_verb():
    text = ("CTCP Phát triển Khu Công nghệ thông tin Đà Nẵng hoàn tất phát hành. Công ty Tài chính Tổng hợp Cổ phần Điện lực "
            "(HoSE: EVF) phát hành. Công ty TNHH Dịch vụ và Tư vấn Xây dựng Anh Quân vừa qua công bố phát hành.")
    assert [n for *_, n in bonds.legal_names(text)] == [
        "CTCP Phát triển Khu Công nghệ thông tin Đà Nẵng", "Công ty Tài chính Tổng hợp Cổ phần Điện lực",
        "Công ty TNHH Dịch vụ và Tư vấn Xây dựng Anh Quân"]


def _gazetteer(*nodes):
    g = bonds.Gazetteer()
    for node_id, name, aliases in nodes:
        g.nodes[node_id] = {"name": name, "entity_type": "ORGANIZATION", "identity_status": "ARTICLE_GROUNDED"}
        for surface in [name, *aliases]:
            g.add(node_id, surface)
    return g


def test_issuer_is_the_named_company_before_the_verb_not_a_look_alike():
    g = _gazetteer(("org:capital", "Capital", []), ("org:hung-vuong", "Hùng Vương", []), ("org:huong", "Hương", []),
                   ("org:thang-long", "Tổng Công ty Thăng Long - CTCP", ["thăng long"]))
    s = "Trước đó, hồi tháng 3/2022, WorldWide Capital đã phát hành hai lô trái phiếu mã WWCCB2223001 và WWCCB2223002."
    assert bonds.issuer_of(s, bonds.ArticleNames(s, g))[0] is None
    s = ("Hưng Vượng Developer từng ban hành Nghị quyết để phát hành 6,000 trái phiếu mã HVDCH2123001, mệnh giá 100 triệu đồng/tp.")
    assert bonds.issuer_of(s, bonds.ArticleNames(s, g))[0] is None
    s = ("Công ty CP Đầu tư và Du lịch Vạn Hương (Vạn Hương Investoco) phát hành riêng lẻ 14.964 trái phiếu lô DRGCH2427002.")
    issuer, why = bonds.issuer_of(s, bonds.ArticleNames(s, g))
    assert why == "OK" and issuer.node_id is None and issuer.legal == "Công ty CP Đầu tư và Du lịch Vạn Hương"
    s = "Công ty TNHH Thăng Long phát hành trái phiếu trị giá 459 tỷ đồng với lãi suất 10.33%/năm."
    issuer, _ = bonds.issuer_of(s, bonds.ArticleNames(s, g))
    assert issuer.node_id is None and issuer.legal == "Công ty TNHH Thăng Long"   # not the Tổng công ty


def test_short_form_uses_the_legal_name_printed_in_the_article_and_pronouns_are_not_resolved():
    g = _gazetteer()
    text = ("CTCP Tandoland vừa công bố thông tin. Trước đó, vào ngày 04/06, Tandoland đã huy động thành công 300 tỷ đồng trái phiếu "
            "mã TDR12601 với kỳ hạn 60 tháng.")
    sentence = text.split(". ", 1)[1]
    issuer, why = bonds.issuer_of(sentence, bonds.ArticleNames(text, g))
    assert why == "OK" and issuer.legal == "CTCP Tandoland" and issuer.how == "short-form"
    s = "Ở chiều ngược lại, doanh nghiệp này phát hành 10.960 trái phiếu mã IPAH2429003."
    assert bonds.issuer_of(s, bonds.ArticleNames(s, g)) == (None, "PRONOUN_SUBJECT")


def test_a_bare_ticker_needs_ticker_context_or_the_full_name_in_the_article():
    g = _gazetteer(("org:vinhomes", "Vinhomes", ["vhm"]))
    s = "Trước đó, ngày 27/8/2026, VHM đã phát hành 10.000 trái phiếu mã VHML12616."
    assert bonds.issuer_of(s, bonds.ArticleNames(s, g))[0] is None
    issuer, _ = bonds.issuer_of(s, bonds.ArticleNames("Vinhomes công bố. " + s, g))
    assert issuer.node_id == "org:vinhomes"


def test_lot_labels_are_readable():
    assert bonds.lot_name("VHM12613", 3000, "VND", 36, None, "Vinhomes") == "Trái phiếu VHM12613 (3.000 tỷ đồng)"
    assert (bonds.lot_name(None, 899.5, "VND", 60, "2021-11-05", "CTCP Nhiệt điện Thăng Long")
            == "Lô trái phiếu Nhiệt điện Thăng Long · 899,5 tỷ đồng · kỳ hạn 5 năm · phát hành 5/11/2021")
    assert bonds.lot_name(None, 300, "USD", None, None, "NVL") == "Lô trái phiếu NVL · 300 triệu USD"


ARTICLES = [  # article_id, url, text
    ("a1", "https://cafef.vn/x-188240101000000001.chn",
     ("CTCP Tập đoàn Alpha (HOSE: ALP) vừa công bố. Alpha đã phát hành thành công lô trái phiếu mã ALPH2427001 trị giá 500 tỷ "
      "đồng, kỳ hạn 3 năm, lãi suất 10%/năm. Alpha cũng huy động thành công 200 tỷ đồng trái phiếu kỳ hạn 2 năm, lãi suất 9%/năm.")),
    ("a2", "https://vietstock.vn/2024/02/y-3118-2.htm",
     ("Lô trái phiếu ALPH2427001 được Alpha phát hành ngày 15/1/2024, giá trị 500 tỷ đồng. "
      "Alpha cũng huy động thành công 200 tỷ đồng trái phiếu kỳ hạn 2 năm, lãi suất 9%/năm.")),
    ("a3", "https://cafef.vn/z-188240301000000003.chn",
     "Công ty TNHH Beta Land vừa phát hành thành công 1.000 tỷ đồng trái phiếu, kỳ hạn 5 năm, lãi suất 12%/năm."),
]


def _snapshot(tmp_path):
    folder = tmp_path / "snap"
    (folder / "derived").mkdir(parents=True)
    with sqlite3.connect(folder / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        for column in ("source_edge_uids", "factual_statuses", "validity_windows"):
            db.execute(f"ALTER TABLE edges ADD COLUMN {column} TEXT")
        db.execute("ALTER TABLE edges ADD COLUMN merge_changed INTEGER")
        db.execute("ALTER TABLE evidence ADD COLUMN factual_status TEXT")
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) VALUES(?,?,?,?,?)", [
            ("org:alpha", "Alpha", "ORGANIZATION", "VERIFIED", json.dumps(["tập đoàn alpha", "alp"])),
            ("org:gamma", "Gamma", "ORGANIZATION", "VERIFIED", ""),
            ("org:old", "Cần Giờ", "ORGANIZATION", "PROVISIONAL", ""),
            ("bond:old", "Trái phiếu Alpha 100triệuđồng", "BOND_ISSUE", "ARTICLE_GROUNDED", "")])
        db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status) "
                   "VALUES('own','own','UNIFIED','org:gamma','OWNS_SHARES_IN','org:alpha','FACT')")
        db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status) "
                   "VALUES('oldb','oldb','UNIFIED','org:old','ISSUED_BOND','bond:old','FACT')")
        db.execute("INSERT INTO evidence(evidence_id,edge_uid,evidence_text) VALUES('ev','oldb','x')")
    staging = tmp_path / "staging.sqlite"
    with sqlite3.connect(staging) as db:
        db.execute("CREATE TABLE articles(article_id TEXT, url TEXT, source TEXT, published_at TEXT, text TEXT)")
        db.executemany("INSERT INTO articles VALUES(?,?,?,?,?)",
                       [(a, u, u.split("/")[2].split(".")[0], None, t) for a, u, t in ARTICLES])
    return folder, staging


def test_stage_replaces_the_bond_layer_and_merges_lots_only_by_code(tmp_path, monkeypatch):
    monkeypatch.setattr(bonds, "OUT", tmp_path / "no-active")
    folder, staging = _snapshot(tmp_path)
    summary = bonds.apply(folder, staging)
    assert summary["removed"] == {"edges": 1, "nodes": 1, "issuers_left_without_edges": 1}
    with sqlite3.connect(folder / "derived" / "unified.sqlite") as db:
        assert db.execute("SELECT count(*) FROM nodes WHERE node_id IN ('org:old','bond:old')").fetchone()[0] == 0
        assert db.execute("SELECT count(*) FROM edges WHERE predicate='OWNS_SHARES_IN'").fetchone()[0] == 1
        lots = {r[0]: r[1:] for r in db.execute("SELECT node_id, issuer_id, amount, term_months, issue_date, article_count "
                                                "FROM bond_issues")}
        coded = lots.pop("bond:ALPH2427001")
        assert coded == ("org:alpha", 500, 36, "2024-01-15", 2)     # one node for both articles
        alpha_plain = [v for v in lots.values() if v[0] == "org:alpha"]
        assert len(alpha_plain) == 2                                 # no code, no date: not merged across articles
        beta = [v for v in lots.values() if v[0] != "org:alpha"]
        assert len(beta) == 1 and beta[0][1] == 1000
        name, kind, status = db.execute("SELECT name, entity_type, identity_status FROM nodes WHERE node_id=?", (beta[0][0],)).fetchone()
        assert (name, kind, status) == ("Công ty TNHH Beta Land", "ORGANIZATION", "ARTICLE_GROUNDED")
        tier = db.execute("SELECT support_tier, article_count FROM edges WHERE object_id='bond:ALPH2427001'").fetchone()
        assert tier == ("A_CORROBORATED", 2)
        assert db.execute("SELECT count(*) FROM evidence WHERE edge_uid IN (SELECT edge_uid FROM edges WHERE "
                          "object_id='bond:ALPH2427001')").fetchone()[0] == 2


def test_a_yearly_total_or_another_company_s_size_is_not_a_lot():
    total = bt.read_lot("Vinhomes đã phát hành 20.500 tỷ đồng trái phiếu trong năm 2024, tất cả đều có lãi suất 12%/năm")
    assert total.multi_lot and total.amount is None
    g = _gazetteer(("org:vinhomes", "Vinhomes", []))
    s = ("Gần đây, Vinhomes phát hành lô trái phiếu 2.000 tỷ đồng với lãi suất 12,5%/năm trong hai kỳ đầu, còn Tandoland huy "
         "động 258 tỷ đồng với mức 13%/năm.")
    issuer, _ = bonds.issuer_of(s, bonds.ArticleNames(s, g))
    lot = bt.read_lot(s)
    assert issuer.node_id == "org:vinhomes"
    assert lot.amount is None or bonds._amount_in_issuer_clause(s, issuer, lot) is (lot.amount == 2000)
