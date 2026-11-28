from vckg.final_project.precision_filter import edge_reason, fold, generic_org_name, mentions, node_surfaces


def _node(name, kind="ORGANIZATION", identity="ARTICLE_GROUNDED", node_id=None):
    return {"node_id": node_id or name, "name": name, "entity_type": kind, "identity_status": identity, "aliases": ""}


def _surf(node):
    return node_surfaces({node["name"]})


def test_fold_strips_accents():
    assert fold("Công ty Cổ phần Đào tạo") == "cong ty co phan dao tao"


def test_generic_org_names():
    assert generic_org_name("Công ty toàn quyền")
    assert generic_org_name("Công ty cổ phần đào tạo")
    assert generic_org_name("HĐND tỉnh")
    assert not generic_org_name("Công ty 620")
    assert not generic_org_name("CTCP Tập đoàn T&T")
    assert not generic_org_name("Tổng công ty xây dựng công trình giao thông 5")
    assert not generic_org_name("Vingroup")


def test_mentions_accent_insensitive_and_prefix_free():
    s = node_surfaces({"CTCP Sữa Việt Nam"})
    assert mentions(s, "Theo đó, Sữa Việt Nam (VNM) công bố...")
    assert not mentions(s, "Công ty Sữa Mộc Châu")


def test_generic_rule_applies_to_every_tier():
    edge = {"support_tier": "A_CORROBORATED"}
    reason = edge_reason(edge, _node("Đỗ Quý Hải", "PERSON"), _node("Công ty toàn quyền"), ["..."], _surf)
    assert reason == "PF_GENERIC_ORG_NAME"


def test_verified_generic_name_kept():
    edge = {"support_tier": "A_CORROBORATED"}
    assert edge_reason(edge, _node("Ông A", "PERSON"), _node("Công ty quản lý", identity="VERIFIED"), ["x"], _surf) == ""


def test_c_tier_subject_provisional():
    edge = {"support_tier": "C_SINGLE_LLM"}
    text = ["Nguyễn Thị nắm giữ cổ phần Sovico"]
    reason = edge_reason(edge, _node("Nguyễn Thị", identity="PROVISIONAL"), _node("Sovico"), text, _surf)
    assert reason == "PF_C_SUBJECT_PROVISIONAL"


def test_c_tier_endpoint_must_be_in_evidence():
    edge = {"support_tier": "C_SINGLE_LLM"}
    text = ["PVN sở hữu 35% vốn của PVI"]
    assert edge_reason(edge, _node("Mirae Asset"), _node("PVI"), text, _surf) == "PF_C_ENDPOINT_NOT_IN_EVIDENCE"
    assert edge_reason(edge, _node("PVN"), _node("PVI"), text, _surf) == ""


def test_other_tiers_not_checked_for_evidence_mentions():
    edge = {"support_tier": "B_SINGLE_RULE"}
    assert edge_reason(edge, _node("Mirae Asset", identity="PROVISIONAL"), _node("PVI"), ["PVN sở hữu PVI"], _surf) == ""
