"""Regression cases from the 12,017-article campaign, expressed as offline sentences."""
from vckg.models import Mention
from vckg.ner.scope import classify_scope
from vckg.preprocessing.text import split_sentences
from vckg.relation_extraction.candidates import generate_candidates, load_relations

REL = load_relations("config/relations.yaml")


def mention(text: str, surface: str, label: str, entity_id: str) -> Mention:
    start = text.index(surface)
    return Mention(text=surface, start=start, end=start + len(surface), label=label, entity_id=entity_id, sentence_index=0,
                   article_id="art1", link_status="grounded")


def test_bare_roles_do_not_mask_board_member_wording():
    text = "Tân Tổng Giám đốc Kelly Wong hiện là Thành viên HĐQT CTCP Zion, đơn vị vận hành nền tảng thanh toán ZaloPay."
    mentions = [mention(text, "Tổng Giám đốc", "GOVERNMENT_AGENCY", "bad:role1"), mention(text, "Kelly Wong", "PERSON", "person:kelly"),
                mention(text, "Thành viên", "BANK", "bad:role2"), mention(text, "CTCP Zion", "ORGANIZATION", "org:zion")]
    assert not classify_scope(mentions[0])[0] and not classify_scope(mentions[2])[0]
    candidates = generate_candidates(split_sentences(text), mentions, REL, "art1", text)
    assert [(c.predicate, c.subject.entity_id, c.object.entity_id) for c in candidates] == [
        ("BOARD_MEMBER_OF", "person:kelly", "org:zion")]


def test_reverse_ownership_wording_is_discovered():
    text = "Số lượng cổ phần sở hữu của Vinachem tại DGC là 15.144.090 cổ phần, tương ứng 8,85% tại thời điểm công bố."
    mentions = [mention(text, "Vinachem", "ORGANIZATION", "org:vinachem"), mention(text, "DGC", "ORGANIZATION", "org:dgc")]
    candidates = generate_candidates(split_sentences(text), mentions, REL, "art1", text)
    assert any(c.predicate == "OWNS_SHARES_IN" and c.pattern_id == "OWNS_SHARES_IN.shares_of_at" for c in candidates)
