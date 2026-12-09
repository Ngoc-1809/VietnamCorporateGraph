from vckg.final_project.highlights import _generic, _named, _role, classify


def test_sector_from_name_including_glued_group_prefix():
    assert classify("Vinhomes", [], []) == "bat_dong_san"
    assert classify("VinMetal", [], []) == "cong_nghiep"
    assert classify("VinFast", [], []) == "o_to"
    assert classify("Ngân hàng TMCP Á Châu", [], [], "BANK") == "tai_chinh"


def test_sector_from_sentences_and_unknown():
    assert classify("Movian", [], ["Công ty phát triển trí tuệ nhân tạo và robot"]) == "cong_nghe"
    assert classify("Công ty Ngọc Việt", [], ["Vingroup góp 51% vốn"]) is None


def test_role_follows_edge_direction():
    assert _role([("c", "OWNS_SHARES_IN", "x")], "c") == "ecosystem"
    assert _role([("x", "SUBSIDIARY_OF", "c")], "c") == "ecosystem"
    assert _role([("x", "OWNS_SHARES_IN", "c")], "c") == "parent"
    assert _role([("x", "PARTNERS_WITH", "c"), ("c", "OWNS_SHARES_IN", "x")], "c") == "ecosystem"
    assert _role([("x", "PARTNERS_WITH", "c")], "c") == "partner"


def test_descriptions_are_not_names():
    assert _generic("Doanh nghiệp Nhà nước") and _generic("Cường")
    assert not _generic("SpaceX") and not _generic("Tổng Công ty Đường sắt Việt Nam")
    assert not _named("ngân hàng cho vay Ekonomi") and _named("Nvidia") and _named("xAI")
