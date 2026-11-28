from vckg.final_project.merge_v2 import Clusters, initials, node_aliases, person_merges, same_compact
from vckg.final_project.precision_filter import fold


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
