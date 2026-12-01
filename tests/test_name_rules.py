"""Endpoint-name rules of precision-filter-v2."""
import pytest

from vckg.kg.name_rules import generic_org, has_place, name_reason


def _n(name, kind="ORGANIZATION", identity="ARTICLE_GROUNDED"):
    return {"name": name, "entity_type": kind, "identity_status": identity}


PERSON = _n("Trần Văn Bình", "PERSON")


@pytest.mark.parametrize("agency, reason", [
    ("Văn phòng cơ quan cảnh sát điều tra", "PF_AGENCY_WITHOUT_PLACE"),
    ("Sở Xây dựng", "PF_AGENCY_WITHOUT_PLACE"),
    ("Sở Xây dựng tỉnh Hà Tĩnh", ""),
    ("Công an TP.HCM", ""),
    ("Chi Cục Thuế Khu vực XV", ""),
    ("Đội CSGT đường bộ cao tốc số 1", ""),
    ("Viện KSND Tối cao", ""),
    ("Ủy ban Chứng khoán Nhà nước", ""),
    ("Bộ Công an", ""),
])
def test_local_agency_needs_a_place(agency, reason):
    assert name_reason("PROSECUTED_BY", "B_SINGLE_EVENT", PERSON, _n(agency, "GOVERNMENT_AGENCY")) == reason


def test_generic_organisation_names():
    for name in ("Công ty BĐS", "Tập đoàn Công nghiệp", "CTCP Thiết bị", "Uỷ ban", "ngân hàng thương mại Việt Nam",
                 "quốc gia Đông Phi"):
        assert generic_org(name), name
    for name in ("Ngân hàng TMCP Kỹ Thương", "Công ty Điện Quang", "Tập đoàn Dầu khí Việt Nam", "CTCP đầu tư Toàn Việt",
                 "Công ty Hà Nam", "Ngân hàng Nhà nước"):
        assert not generic_org(name), name
    assert name_reason("CHAIR_OF", "A_CORROBORATED", PERSON, _n("Công ty BĐS", identity="VERIFIED")) == ""


def test_bond_lots():
    issuer = _n("CTCP Việt An")
    assert name_reason("ISSUED_BOND", "B_SINGLE_RULE", issuer, _n("Trái phiếu Việt An 100triệuđồng 12/3/2024", "BOND_ISSUE")) \
        == "PF_BOND_FACE_VALUE_AS_LOT"
    assert name_reason("ISSUED_BOND", "B_SINGLE_RULE", issuer, _n("Trái phiếu Văn Phú 100triệuđồng VPI12503", "BOND_ISSUE")) == ""
    assert name_reason("ISSUED_BOND", "B_SINGLE_RULE", issuer, _n("Trái phiếu Việt An 300tỷđồng", "BOND_ISSUE")) == ""
    assert name_reason("ISSUED_BOND", "B_SINGLE_RULE", PERSON, _n("Trái phiếu X 300tỷđồng", "BOND_ISSUE")) \
        == "PF_BOND_ISSUER_IS_PERSON"


def test_person_names_and_authorities():
    assert name_reason("PROSECUTED_BY", "B_SINGLE_EVENT", _n("Nguyễn Đình H", "PERSON"),
                       _n("Công an tỉnh Bắc Ninh", "GOVERNMENT_AGENCY")) == "PF_PERSON_NAME_ABBREVIATED"
    assert name_reason("OWNS_SHARES_IN", "C_SINGLE_LLM", _n("Nguyễn Thị"), _n("Sovico")) == "PF_PERSON_AS_ORG"
    assert name_reason("SANCTIONED_BY", "B_SINGLE_EVENT", _n("PNJ"), _n("Chính phủ", "GOVERNMENT_AGENCY")) \
        == "PF_AUTHORITY_IS_GOVERNMENT_OR_DECREE"
    assert has_place("Công an tỉnh Bắc Ninh") and not has_place("Sở An toàn thực phẩm")


def test_llm_only_acquisition_is_dropped():
    assert name_reason("ACQUIRED", "C_SINGLE_LLM", _n("Công ty Alpha"), _n("Công ty Beta")) == "PF_C_ACQUIRED"
    assert name_reason("ACQUIRED", "A_CORROBORATED", _n("Công ty Alpha"), _n("Công ty Beta")) == ""
