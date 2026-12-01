from vckg.kg.assemble import VerdictIndex, _edge_key, generic_node
from vckg.kg.rules import tone_variant


def _index(entity_map, person_merges=None, spans=None):
    index = VerdictIndex.__new__(VerdictIndex)  # skip reading the campaign QA files
    index.entity_map, index.person_merges, index.by_span = entity_map, person_merges or {}, spans or {}
    return index


def _verdict(subject, predicate, object_, chunk="camp-c00001", decision="PASS"):
    return {"key": [subject, predicate, object_, "FACT"], "predicate": predicate, "subject": "S", "object": "O",
            "subject_id": subject + "-raw", "object_id": object_, "label": "FACT", "methods": ["RULE"],
            "decision": decision, "qclass": "", "semantic": "OK", "semantic_code": "", "hard_failed": [],
            "final_status": "FACT", "corrections": {}, "chunk": chunk}


def test_generic_endpoints():
    assert generic_node({"name": "Nguyễn", "entity_type": "PERSON"})
    assert generic_node({"name": "Công ty A", "entity_type": "UNRESOLVED_TEXT"})
    assert not generic_node({"name": "Nguyễn Văn An", "entity_type": "PERSON"})
    assert not generic_node({"name": "Vingroup", "entity_type": "ORGANIZATION"})


def test_canon_prefers_er_decision_then_aggregator_merge():
    index = _index({"person:a@art:1": "person:a@art:1", "person:b@art:2": "qp:b", "org:x@job:camp-c00007": "org:x2"},
                   {"person:a@art:1": "person:a@art:9", "person:c@art:3": "person:b@art:2"})
    assert index.canon("person:a@art:1", "camp-c00001") == "person:a@art:1"   # ER kept it apart: merge ignored
    assert index.canon("person:c@art:3", "camp-c00001") == "qp:b"              # unknown to ER: follow merge, then ER
    assert index.canon("org:x", "camp-c00007") == "org:x2"                     # ID conflict scoped by chunk
    assert index.canon("org:y", "camp-c00001") == "org:y"


def test_lookup_uses_consolidated_key_and_exact_pair():
    spans = {("art1", 10, 50): [_verdict("person:a", "CEO_OF", "org:x"), _verdict("person:z", "CEO_OF", "org:x"),
                                _verdict("person:a", "CHAIR_OF", "org:x")]}
    index = _index({}, spans=spans)
    row = {"article_id": "art1", "evidence_start": "10", "evidence_end": "50", "relation_type": "CEO_OF",
           "subject_id": "person:a", "object_id": "org:x"}
    found = index.lookup(row)
    assert [q["key"][0] for q in found] == ["person:a"]
    assert index.lookup({**row, "evidence_start": "11"}) == []


def test_symmetric_relations_match_either_direction():
    spans = {("art1", 0, 9): [_verdict("org:b", "PARTNERS_WITH", "org:a")]}
    row = {"article_id": "art1", "evidence_start": 0, "evidence_end": 9, "relation_type": "PARTNERS_WITH",
           "subject_id": "org:a", "object_id": "org:b"}
    assert len(_index({}, spans=spans).lookup(row)) == 1
    assert _edge_key("org:b", "PARTNERS_WITH", "org:a") == ("org:a", "PARTNERS_WITH", "org:b")
    assert _edge_key("org:b", "OWNS_SHARES_IN", "org:a") == ("org:b", "OWNS_SHARES_IN", "org:a")


def test_person_endpoint_takes_the_spelling_of_its_sentence():
    text = "Ông Nguyễn Văn Thiện, Chủ tịch HĐQT Tập đoàn Xuân Thiện cho biết"
    assert tone_variant("Nguyễn Văn Thiền", text) == "Nguyễn Văn Thiện"
    assert tone_variant("Nguyễn Văn Thiện", text) is None          # same spelling: nothing to change
    assert tone_variant("Nguyễn Thị Hòa", "bà Nguyễn Thị Hoà") is None  # old/new tone placement is the same name
    assert tone_variant("Trần Văn An", "ông Nguyễn Văn Bình") is None   # name not in the sentence at all
