"""Offline tests for the evidence-level quality gate and the blind edge evaluation helpers.

Cases are taken from errors observed in the development sample (data/evaluation/evidence-gate-dev-20261126);
they check the rule logic, not graph quality.
"""
from __future__ import annotations

import csv
import json

import pytest

from vckg.final_project import edge_eval
from vckg.final_project.evidence_gate import (
    agency_problem,
    endpoint_problem,
    evidence_rule,
    latest_status,
    status_rule,
    verdict_reason,
)

P, O = "PERSON", "ORGANIZATION"


@pytest.mark.parametrize("pred,text,s,o,sk,want", [
    ("CEO_OF", "Ông Ollie Boden, Giám đốc phụ trách kinh doanh đối tác của Chelsea FC, cho biết.", "Ollie Boden", "Chelsea FC", P,
     "RULE_NO_HEAD_EXECUTIVE_CUE"),
    ("CEO_OF", "ông Nguyễn Tư Khánh (nguyên Giám đốc sàn giao dịch Bất động sản Petroland)", "Nguyễn Tư Khánh", "Petroland", P,
     "RULE_NO_HEAD_EXECUTIVE_CUE"),
    ("CEO_OF", "Ông Trần Văn B - Phó Tổng Giám đốc Safoco cho biết.", "Trần Văn B", "Safoco", P, "RULE_NO_HEAD_EXECUTIVE_CUE"),
    ("CEO_OF", "Ông Nguyễn Văn An, Giám đốc Công ty TNHH An Phát, cho biết.", "Nguyễn Văn An", "Công ty TNHH An Phát", P, ""),
    ("CEO_OF", "Công ty TNHH Việt Trí Dũng do Phạm Văn Dũng làm giám đốc, với sự tham gia của bà Mai.", "Phạm Văn Dũng",
     "Công ty TNHH Việt Trí Dũng", P, ""),
    ("CEO_OF", "Tháng 7/2024, ông Minh Hoàng trở thành Tổng giám đốc Công ty Green Future.", "Minh Hoàng", "Green Future", P, ""),
    ("BOARD_MEMBER_OF", "ông Cha Jin-seok, Phó Chủ tịch của SK Hynix, cho biết", "Cha Jin-seok", "SK Hynix", P, "RULE_BOARD_CUE_MISSING"),
    ("BOARD_MEMBER_OF", "bà Lê Thị B, thành viên HĐQT Vinamilk, cho biết", "Lê Thị B", "Vinamilk", P, ""),
    ("CHAIR_OF", "bà Võ Thị Kim Khoa, Chủ tịch BNP Global, cho biết", "Võ Thị Kim Khoa", "Global", P, "RULE_LEFT_TRUNCATED_NAME"),
    ("CHAIR_OF", "Chủ tịch HĐQT Vinamilk Lê Thành Liêm cho biết", "Lê Thành Liêm", "Vinamilk", P, ""),
    ("OWNS_SHARES_IN", "Các trái phiếu lưu ký tại CTCP Chứng khoán VNDIRECT (HOSE: VND) – công ty vốn đang được chính IPA nắm giữ 25.84% vốn.",
     "CTCP Chứng khoán VNDIRECT", "IPA", O, "RULE_OWNERSHIP_REVERSED"),
    ("OWNS_SHARES_IN", "Do cổ đông lớn là Tập đoàn Hóa chất Việt Nam (Vinachem), đơn vị nắm 36% vốn Cao su Sao Vàng.",
     "Cao su Sao Vàng", "Tập đoàn Hóa chất Việt Nam", O, "RULE_OWNERSHIP_REVERSED"),
    ("OWNS_SHARES_IN", "PNJ được Dragon Capital nắm giữ 10% vốn.", "Dragon Capital", "PNJ", O, ""),
    ("OWNS_SHARES_IN", "Công ty Tuấn Lộc đã bán toàn bộ hơn 20.8 triệu cp CC1 (19%) đang nắm giữ.", "Công ty Tuấn Lộc", "CC1", O, ""),
    ("OWNS_SHARES_IN", "Hiện ông Phùng Văn Quý – Thành viên HĐQT IDV nắm giữ 3.05% vốn Công ty.", "Phùng Văn Quý", "IDV", O, ""),
    ("OWNS_SHARES_IN", "Quỹ PANDO đăng ký gom thêm 40 triệu cp APG để nâng sở hữu lên 23.14%.", "PANDO", "APG", O, ""),
])
def test_evidence_rules(pred, text, s, o, sk, want):
    assert evidence_rule(pred, text, s, o, sk, O) == want


@pytest.mark.parametrize("pred,text,s,status,want", [
    ("OWNS_SHARES_IN", "Ông Phạm Ngọc Quỳnh đang sở hữu 195 ngàn cp (2.49%) và đăng ký mua thêm 100 ngàn cp.", "Phạm Ngọc Quỳnh",
     "PLANNED", "FACT"),
    ("OWNS_SHARES_IN", "Bà Vũ Lâm Nhi đã bán toàn bộ 1 triệu cổ phiếu, không còn là cổ đông.", "Vũ Lâm Nhi", "FACT", "ENDED"),
    ("OWNS_SHARES_IN", "Bà Vũ Lâm Nhi đăng ký bán toàn bộ 1 triệu cổ phiếu.", "Vũ Lâm Nhi", "FACT", "FACT"),
    ("BOARD_MEMBER_OF", "HĐQT REE vừa nhận được đơn từ nhiệm của ông Alain Xavier Cany, thành viên HĐQT.", "Alain Xavier Cany",
     "ENDED", "FACT"),
    ("BOARD_MEMBER_OF", "ĐHĐCĐ đã thông qua việc miễn nhiệm ông A Bê, người trước đó nộp đơn từ nhiệm.", "A Bê", "ENDED", "ENDED"),
    ("PROSECUTED_BY", "Lê Văn Thắng đã bị khởi tố bị can về tội lừa đảo, theo cáo buộc.", "Lê Văn Thắng", "ALLEGED", "FACT"),
    ("SANCTIONED_BY", "CTCP X bị xử phạt 100 triệu đồng năm 2020.", "CTCP X", "HISTORICAL", "FACT"),
])
def test_status_rules(pred, text, s, status, want):
    assert status_rule(pred, text, s, status) == want


@pytest.mark.parametrize("name,ok", [
    ("Công an tỉnh Nghệ An", True), ("VKSND TP.HCM", True), ("Ủy Ban chứng khoán nhà nước", True), ("Bộ Công an", True),
    ("Chi Cục Thuế Khu vực XV", True), ("VKSND tỉnh", False), ("Viện Kiểm sát nhân dân", False), ("UBND TP", False),
    ("Cục Cảnh sát", False), ("Đà Nẵng", False), ("Thủ tướng", False), ("Bộ luật Hình sự", False), ("Viện KSND cùng cấp", False),
])
def test_agency_specificity(name, ok):
    assert (agency_problem(name) == "") is ok


def test_endpoint_problems():
    org = {"entity_type": O, "identity_status": "PROVISIONAL"}
    assert endpoint_problem({**org, "name": "công ty rượu"}) == "LOWERCASE_UNVERIFIED_NAME"
    assert endpoint_problem({**org, "name": "ctcp cap nuoc trung an", "identity_status": "VERIFIED"}) == ""
    assert endpoint_problem({**org, "name": "CTCP Đầu tư Xây dựng và"}) == "TRUNCATED_TRAILING_CONJUNCTION"
    assert endpoint_problem({**org, "name": "Đà Nẵng"}, authority_role=True) == "PLACE_OR_NON_AGENCY_AS_AUTHORITY"
    assert endpoint_problem({"name": "Nữ giám đốc", "entity_type": P}) == "PERSON_NAME_IS_ROLE"
    assert endpoint_problem({"name": "diễn viên Chi Bảo", "entity_type": P}) == "PERSON_NAME_NOT_PROPER"
    assert endpoint_problem({"name": "Nguyễn Văn", "entity_type": P}) == "PERSON_NAME_TRUNCATED"
    assert endpoint_problem({"name": "Trái phiếu X 3.000tỷđồng", "entity_type": "BOND_ISSUE",
                             "identity_status": "PROVISIONAL"}) == "BOND_NOT_GROUNDED"


def test_latest_status_prefers_newest_then_precedence():
    assert latest_status([{"status": "FACT", "date": "2020-01-01"}, {"status": "ENDED", "date": "2024-01-01"}]) == "ENDED"
    assert latest_status([{"status": "FACT", "date": "2024-01-01"}, {"status": "PLANNED", "date": "2024-01-01"}]) == "FACT"
    assert latest_status([{"status": "PLANNED", "date": ""}, {"status": "ENDED", "date": ""}]) == "ENDED"
    same_article = [{"status": "FACT", "date": "2024-01-01", "article_id": "a"}, {"status": "PLANNED", "date": "2024-01-01", "article_id": "a"}]
    assert latest_status(same_article) == "FACT"


class _Canon:
    def __call__(self, node):
        return node


def _verdict(**kw):
    base = {"decision": "QUARANTINE", "semantic": "OK", "semantic_code": "ROLE_ATTACHED_TO_SUBJECT", "hard_failed": [],
            "corrections": {}, "subject_id": "person:a", "object_id": "org:b"}
    return {**base, **kw}


def test_verdict_reason_policy():
    edge = {"predicate": "CHAIR_OF", "subject_id": "person:a", "object_id": "org:b"}
    tolerate_none, tolerate_id = frozenset(), frozenset({"IDENTITY_NOT_GROUNDED"})
    assert verdict_reason(_verdict(), tolerate_none, edge, _Canon()) == ""
    assert verdict_reason(_verdict(semantic="INSUFFICIENT", semantic_code="ROLE_CUE_MISSING"), tolerate_id, edge,
                          _Canon()) == "QA_SEMANTIC_ROLE_CUE_MISSING"
    grounded = _verdict(hard_failed=["IDENTITY_NOT_GROUNDED"])
    assert verdict_reason(grounded, tolerate_none, edge, _Canon()) == "QA_HARD_IDENTITY_NOT_GROUNDED"
    assert verdict_reason(grounded, tolerate_id, edge, _Canon()) == ""
    reversed_ = _verdict(subject_id="org:b", object_id="person:a")
    assert verdict_reason(reversed_, tolerate_none, edge, _Canon()) == "QA_DIRECTION_MISMATCH"
    assert verdict_reason(_verdict(decision="REJECT"), tolerate_id, edge, _Canon()) == "QA_REJECT"


def test_wilson_and_kappa():
    low, high = edge_eval.wilson(90, 100)
    assert 0.82 < low < 0.84 and 0.94 < high < 0.95
    assert edge_eval.kappa([True, False, True, False], [True, False, True, False]) == 1.0
    assert edge_eval.kappa([], []) is None


def test_score_weights_strata_and_agreement(tmp_path):
    (tmp_path / "manifest.json").write_text(json.dumps({"population": {"A": 300, "B": 100}}), encoding="utf-8")
    with (tmp_path / "key.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(("item_id", "edge_uid", "stratum", "predicate", "article_id"))
        w.writerows([("E1", "u1", "A", "CEO_OF", "a1"), ("E2", "u2", "A", "CEO_OF", "a2"), ("E3", "u3", "B", "OWNS_SHARES_IN", "a3"),
                     ("E4", "u4", "B", "OWNS_SHARES_IN", "a4")])
    head = ("item_id", "endpoints_ok", "predicate_ok", "direction_ok", "evidence_ok", "status_ok", "first_error", "notes")
    rows_a = [("E1", "Y", "Y", "Y", "Y", "Y", "", ""), ("E2", "Y", "Y", "Y", "Y", "N", "STATUS", "x"),
              ("E3", "N", "Y", "Y", "Y", "Y", "ENDPOINT", "x"), ("E4", "Y", "Y", "Y", "Y", "Y", "", "")]
    rows_b = [r if r[0] != "E3" else ("E3", "Y", "Y", "Y", "Y", "Y", "", "") for r in rows_a]
    for name, rows in (("a.csv", rows_a), ("b.csv", rows_b)):
        with (tmp_path / name).open("w", encoding="utf-8-sig", newline="") as f:
            w = csv.writer(f)
            w.writerow(head)
            w.writerows(rows)
    out = edge_eval.score(tmp_path, [tmp_path / "a.csv", tmp_path / "b.csv"])
    assert out["relaxed"]["by_stratum"]["A"]["precision"] == 1.0
    assert out["relaxed"]["population_weighted"] == pytest.approx(0.75 * 1.0 + 0.25 * 0.5)
    assert out["strict"]["by_stratum"]["A"]["precision"] == 0.5
    assert out["agreement"]["relaxed"]["observed"] == 0.75
    assert edge_eval.disagreements(tmp_path, tmp_path / "a.csv", tmp_path / "b.csv") == ["E3"]


def test_support_tier():
    from vckg.final_project.evidence_gate import support_tier

    one_llm = [{"method": "LLM", "article_id": "a1"}]
    assert support_tier("CEO_OF", one_llm, 1) == "C_SINGLE_LLM"
    assert support_tier("CEO_OF", one_llm, 2) == "A_CORROBORATED"  # the triple appears in another article upstream
    assert support_tier("CEO_OF", one_llm + [{"method": "LLM", "article_id": "a2"}], 1) == "A_CORROBORATED"
    assert support_tier("CEO_OF", [{"method": "RULE", "article_id": "a1"}, {"method": "LLM", "article_id": "a1"}], 1) == "A_CORROBORATED"
    assert support_tier("SANCTIONED_BY", one_llm, 1) == "B_SINGLE_EVENT"
    assert support_tier("CHAIR_OF", [{"method": "RULE", "article_id": "a1"}], 1) == "B_SINGLE_RULE"


@pytest.mark.parametrize("pred,text,s,o,sk,ok,want", [
    ("SANCTIONED_BY", "UBCKNN xử phạt VietinBank Capital 100 triệu đồng.", "VietinBank", "UBCKNN", O, "GOVERNMENT_AGENCY",
     "RULE_RIGHT_TRUNCATED_NAME"),
    ("CHAIR_OF", "Chủ tịch HĐQT Vinamilk Lê Thành Liêm cho biết", "Lê Thành Liêm", "Vinamilk", P, O, ""),
    ("CHAIR_OF", "bà Đàm Thúy Nga, Phó Chủ tịch Tập đoàn Nguyễn Hoàng, cho biết", "Đàm Thúy Nga", "Tập đoàn Nguyễn Hoàng", P, O,
     "RULE_NO_CHAIR_CUE"),
    ("CEO_OF", "ông Michael Vu, Giám đốc quốc gia Boeing tại Việt Nam, cho biết", "Michael Vu", "Boeing", P, O,
     "RULE_NO_HEAD_EXECUTIVE_CUE"),
    ("CEO_OF", "ông Ludovic Weber, Tổng giám đốc Saint-Gobain tại Việt Nam, cho biết", "Ludovic Weber", "Saint-Gobain", P, O,
     "RULE_REGIONAL_HEAD"),
])
def test_v4_evidence_rules(pred, text, s, o, sk, ok, want):
    assert evidence_rule(pred, text, s, o, sk, ok) == want


def test_v4_person_and_place_endpoints():
    assert endpoint_problem({"name": "Nhật Huy", "entity_type": P}) == "PERSON_NAME_NO_SURNAME"
    assert endpoint_problem({"name": "BĐS Tô Anh Hùng", "entity_type": P}) == "PERSON_NAME_PREFIXED"
    assert endpoint_problem({"name": "Nguyễn Văn An", "entity_type": P}) == ""
    assert endpoint_problem({"name": "Mark Selby", "entity_type": P}) == ""
    assert endpoint_problem({"name": "Điện Biên", "entity_type": O, "identity_status": "PROVISIONAL"}) == "PLACE_NAME_AS_ORG"


def test_v4_status_rules():
    text = "Ông Mai Công Toàn, Chủ tịch HĐQT SDG, đăng ký mua 1 triệu cổ phiếu."
    assert status_rule("CHAIR_OF", text, "Mai Công Toàn", "PLANNED") == "FACT"
    text = "Ông A Bê được đề cử làm Chủ tịch HĐQT tại ĐHĐCĐ sắp tới."
    assert status_rule("CHAIR_OF", text, "A Bê", "PLANNED") == "PLANNED"
    assert status_rule("OWNS_SHARES_IN", "Ông Đàm Mạnh Cường đã thoái sạch cổ phiếu TCO.", "Đàm Mạnh Cường", "FACT") == "ENDED"


def test_v4b_false_positive_guards():
    assert endpoint_problem({"name": "Miu Lê", "entity_type": P}) == ""
    assert endpoint_problem({"name": "Dư Thị Vân", "entity_type": P}) == ""
    assert endpoint_problem({"name": "Thái Bình", "entity_type": O, "identity_status": "ARTICLE_GROUNDED"}) == ""
    text = "Thanh tra Bộ Y tế yêu cầu Nadyphar chấp hành quyết định xử phạt."
    assert evidence_rule("SANCTIONED_BY", text, "Nadyphar", "Thanh tra Bộ", O, "GOVERNMENT_AGENCY", "Nadyphar", "Thanh tra Bộ Y tế") == ""
