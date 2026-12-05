from collections import Counter

from vckg.kg.merge import (
    Clusters,
    _canonical,
    city_key,
    initials,
    node_aliases,
    person_merges,
    person_title_merges,
    same_compact,
)
from vckg.kg.precision import fold
from vckg.kg.rules import person_key


def _nodes(**spec):
    return {n: {"node_id": n, "name": name, "entity_type": kind, "identity_status": "ARTICLE_GROUNDED", "aliases": ""}
            for n, (name, kind) in spec.items()}


def test_same_compact_only_removes_spaces():
    assert same_compact(fold("No Va"), fold("Nova"))
    assert same_compact(fold("HD Bank"), fold("HDBank"))
    assert not same_compact(fold("Phúc Hậu"), fold("Phú Châu"))


def test_initials_of_agency_name():
    assert initials(fold("Ủy ban Chứng khoán Nhà nước")) == "ubcknn"


def test_node_aliases_formats():
    assert node_aliases("novaland|tập đoàn novaland") == {"novaland", "tap doan novaland"}
    assert node_aliases('["ctcp 28 hung phu"]') == {"ctcp 28 hung phu"}


def test_guards_refuse_person_org_tickers_and_linked():
    nodes = _nodes(a=("ACB", "BANK"), b=("Ngân hàng TMCP Á Châu", "BANK"), p=("ACB", "PERSON"), c=("VCB", "BANK"))
    c = Clusters(nodes, {"a": "ACB", "c": "VCB"}, {frozenset(("a", "b"))})
    assert not c.union("a", "p", "R", "")
    assert not c.union("a", "c", "R", "")
    assert not c.union("a", "b", "R", "")
    assert c.refused == {"R:PERSON_VS_ORG": 1, "R:DIFFERENT_TICKERS": 1, "R:ALREADY_LINKED": 1}


def test_person_merge_needs_nearby_organisations():
    nodes = _nodes(p1=("Bùi Văn An", "PERSON"), p2=("Bùi Văn An", "PERSON"), p3=("Bùi Văn An", "PERSON"),
                   x=("Công ty X", "ORGANIZATION"), y=("Công ty Y", "ORGANIZATION"), z=("Công ty Z", "ORGANIZATION"))
    edges = [{"subject_id": "p1", "predicate": "CHAIR_OF", "object_id": "x"},
             {"subject_id": "p2", "predicate": "CEO_OF", "object_id": "y"},
             {"subject_id": "y", "predicate": "SUBSIDIARY_OF", "object_id": "x"},
             {"subject_id": "p3", "predicate": "CEO_OF", "object_id": "z"}]
    c = Clusters(nodes, {}, set())
    person_merges(c, nodes, edges)
    assert c.find("p1") == c.find("p2")
    assert c.find("p3") != c.find("p1")


def test_curated_group_merges_even_when_linked_by_an_edge():
    nodes = _nodes(a=("MSN", "ORGANIZATION"), b=("Masan Group", "ORGANIZATION"))
    c = Clusters(nodes, {}, {frozenset(("a", "b"))})
    assert not c.union("a", "b", "ORG_SAME_NAME", "")
    assert c.union("a", "b", "ORG_CURATED", "masan", allow_kinds=True, allow_linked=True)


def test_city_forms_of_agency_names():
    keys = {city_key(fold(n)) for n in ("Công an TP.HCM", "Công an Thành phố Hồ Chí Minh", "công an TPHCM")}
    assert keys == {"cong an thanh pho ho chi minh"}
    assert city_key(fold("Công an TP. Hà Nội")) == city_key(fold("Công an thành phố Hà Nội"))
    assert city_key(fold("Công an tỉnh Hà Nam")) != city_key(fold("Công an thành phố Hà Nội"))


def test_titled_person_typed_as_organisation_joins_the_person():
    nodes = _nodes(p=("Phạm Nhật Vượng", "PERSON"), t=("tỷ phú Phạm Nhật Vượng", "ORGANIZATION"),
                   g=("Tập đoàn Phạm Nhật Vượng", "ORGANIZATION"), h=("Tập đoàn Nguyễn Hoàng", "ORGANIZATION"),
                   q=("Nguyễn Hoàng", "PERSON"))
    c = Clusters(nodes, {}, set())
    person_title_merges(c, nodes, {person_key("Tập đoàn Phạm Nhật Vượng"): person_key("Phạm Nhật Vượng")})
    assert c.find("t") == c.find("p") == c.find("g")
    assert c.find("h") != c.find("q")  # a company named after a person is not curated, so it stays a company
    assert _canonical(c.members[c.find("p")], nodes, {}, Counter({"g": 18, "t": 9, "p": 6})) == "p"


def test_titled_name_with_two_different_people_is_not_merged():
    nodes = _nodes(p1=("Nguyễn Văn Bình", "PERSON"), p2=("Nguyễn Văn Bình", "PERSON"), t=("ông Nguyễn Văn Bình", "ORGANIZATION"))
    c = Clusters(nodes, {}, set())
    person_title_merges(c, nodes, {})
    assert c.find("t") == "t"


def test_person_names_differing_only_in_tone_marks_are_different_people():
    nodes = _nodes(p1=("Nguyễn Văn Thiện", "PERSON"), p2=("Nguyễn Văn Thiền", "PERSON"), p3=("Nguyễn Văn Thiện", "PERSON"),
                   x=("Công ty X", "ORGANIZATION"))
    edges = [{"subject_id": p, "predicate": "CHAIR_OF", "object_id": "x"} for p in ("p1", "p2", "p3")]
    c = Clusters(nodes, {}, set())
    person_merges(c, nodes, edges)
    assert c.find("p1") == c.find("p3") != c.find("p2")
    assert person_key("Nguyễn Thị Hoà") == person_key("nguyễn thị  Hòa")


def test_fits_schema_uses_relation_inventory():
    from vckg.kg.merge import endpoint_types, fits_schema

    types = endpoint_types()
    assert fits_schema("PARTNERS_WITH", "ORGANIZATION", "BANK", types)
    # "Công ty của tỷ phú Phạm Nhật Vượng bắt tay Viettel Post": after PERSON_TITLE_AS_ORG the subject is a person
    assert not fits_schema("PARTNERS_WITH", "ORGANIZATION", "PERSON", types)
    assert not fits_schema("ISSUED_BOND", "PERSON", "BOND_ISSUE", types)
    assert fits_schema("OWNS_SHARES_IN", "PERSON", "ORGANIZATION", types)
    assert fits_schema("SANCTIONED_BY", "PERSON", "REGULATOR", types)
