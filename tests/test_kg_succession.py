"""Role sentences about another person, and chair/CEO roles handed to a later appointee."""
from vckg.kg.gate import _same_person, evidence_rule, role_of_other_person
from vckg.kg.succession import successions

LIST = ("Ở vị trí thứ 3, 4, 5 lần lượt là bà Phạm Thúy Hằng, Phó Chủ tịch HĐQT Tập đoàn Vingroup (51.500 tỷ đồng), "
        "ông Trần Đình Long, Chủ tịch HĐQT Tập đoàn Hòa Phát (43.800 tỷ đồng).")


def test_role_title_of_someone_else_is_not_evidence():
    assert role_of_other_person(LIST, "Trần Đình Long", "Vingroup")
    assert evidence_rule("CHAIR_OF", LIST, "Trần Đình Long", "Vingroup", "PERSON", "ORGANIZATION") == "RULE_ROLE_OF_OTHER_PERSON"
    assert not role_of_other_person(LIST, "Trần Đình Long", "Hòa Phát")
    # kinship phrases and the person's own title are not another holder
    kin = "ông Nguyễn Tường Huy, con trai bà Khúc Thị Quỳnh Lâm - Phó Chủ tịch HĐQT SeABank, đăng ký bán cổ phiếu."
    assert not role_of_other_person(kin, "Khúc Thị Quỳnh Lâm", "SeABank")
    two = "ông A Văn B, Chủ tịch HĐQT Vingroup, cho biết ông C Văn D, Tổng giám đốc Vingroup sẽ trình bày."
    assert not role_of_other_person(two, "C Văn D", "Vingroup")


def test_name_variants_are_one_person():
    assert _same_person("Bùi Thanh Nhơn", "Bùi Thành Nhơn")
    assert _same_person("Kim Byoung Ho", "Kim Byoungho")
    assert _same_person("Đặng Tất", "Đặng Tất Thắng")
    assert not _same_person("Nguyễn Thanh Bình", "Bùi Minh Tiến")


def _row(day, text):
    return {"day": day, "text": text}


def test_later_explicit_appointment_ends_the_old_role():
    names = {"binh": "Nguyễn Thanh Bình", "tien": "Bùi Minh Tiến", "hoi": "Dương Trí Hội", "binh2": "Nguyễn Thanh Binh"}
    edges = [{"edge_uid": u, "subject_id": s, "predicate": p, "object_id": "pvgas", "factual_status": "FACT"}
             for u, s, p in (("e1", "binh", "CHAIR_OF"), ("e2", "tien", "CHAIR_OF"), ("e3", "hoi", "CEO_OF"),
                             ("e4", "binh2", "CHAIR_OF"))]
    rows = {"e1": [_row("2026-05-25", "Chủ tịch HĐQT PV GAS, ông Nguyễn Thanh Bình chia sẻ.")],
            "e2": [_row("2026-09-16", "HĐQT PV GAS đã bầu ông Bùi Minh Tiến giữ chức Chủ tịch HĐQT.")],
            "e3": [_row("2026-09-16", "ông Dương Trí Hội được bổ nhiệm giữ chức Tổng Giám đốc PV GAS.")],
            "e4": [_row("2026-10-01", "Chủ tịch Nguyễn Thanh Binh phát biểu.")]}
    # e4 is dated after the appointment and states none itself: it stays FACT and does not end anything
    assert successions(edges, names, rows) == {"e1": "e2"}
    # no appointment wording in the newer passage: nothing changes
    rows["e2"] = [_row("2026-09-16", "Chủ tịch HĐQT PV GAS Bùi Minh Tiến phát biểu.")]
    assert successions(edges[:3], names, rows) == {}


def test_appointment_must_name_this_person_and_this_head_role():
    from vckg.kg.succession import states_appointment
    assert states_appointment("HĐQT PV GAS đã bầu ông Bùi Minh Tiến giữ chức Chủ tịch HĐQT.", "Bùi Minh Tiến", "CHAIR_OF")
    assert states_appointment("Ông Lê Mạnh Cường vừa được bổ nhiệm giữ chức vụ Thành viên HĐTV, Tổng Giám đốc Petrovietnam.",
                              "Lê Mạnh Cường", "CEO_OF")
    assert states_appointment("Những thử thách chờ đón tân Tổng Giám đốc Petrovietnam Ông Lê Mạnh Cường", "Lê Mạnh Cường", "CEO_OF")
    # someone else is appointed; a committee chair; a deputy post
    assert not states_appointment("Ông Harry Hiếu Nguyễn, Tổng Giám đốc Techvify, công bố bổ nhiệm ông Lê Hải vào vị trí COO",
                                  "Harry Hiếu Nguyễn", "CEO_OF")
    assert not states_appointment("DIC Corp bổ nhiệm ông Đinh Hồng Kỳ giữ chức Chủ tịch Ủy ban Chiến lược.", "Đinh Hồng Kỳ", "CHAIR_OF")
    assert not states_appointment("Ông Doãn Hữu Đoàn được bầu giữ chức vụ Phó Chủ tịch HĐQT.", "Doãn Hữu Đoàn", "CHAIR_OF")
    assert not states_appointment("Nhà đầu tư lo ngại về khả năng bổ nhiệm ông Kevin Hassett làm chủ tịch Fed.",
                                  "Kevin Hassett", "CHAIR_OF")
    assert not states_appointment("Ông Nguyễn Văn A sẽ được bầu làm Chủ tịch HĐQT.", "Nguyễn Văn A", "CHAIR_OF")
    # the title after the comma is one already held; the new post is another
    assert not states_appointment("Agribank công bố quyết định tiếp nhận, bổ nhiệm ông Phan Đình Điền, Chủ tịch HĐQT Ngân hàng "
                                  "TMCP Sài Gòn (SCB), giữ chức Thành viên Hội đồng thành viên Agribank.", "Phan Đình Điền", "CHAIR_OF")
    assert states_appointment("HĐQT Đất Xanh bổ nhiệm ông Bùi Ngọc Đức - Tổng Giám đốc Tập đoàn làm Chủ tịch Hội đồng Quản trị.",
                              "Bùi Ngọc Đức", "CHAIR_OF")
    assert not states_appointment("Ông Bùi Minh Tiến được bầu giữ chức Chủ tịch HĐQT, ông Dương Trí Hội giữ chức Tổng Giám đốc.",
                                  "Bùi Minh Tiến", "CEO_OF")
    assert states_appointment("HĐQT Bảo Việt bổ nhiệm bà Trần Thị Diệu Hằng giữ chức vụ Thành viên HĐQT, Quyền Chủ tịch HĐQT.",
                              "Trần Thị Diệu Hằng", "CHAIR_OF")
    assert states_appointment("HĐQT Nam A Bank vừa ban hành quyết định bổ nhiệm chính thức ông Trần Khải Hoàn làm Tổng giám đốc.",
                              "Trần Khải Hoàn", "CEO_OF")


def test_recap_of_an_old_appointment_does_not_date_it():
    from vckg.kg.succession import appointment_day
    recap = "Đến ngày 24/11/2023, ông Lê Quốc Long chính thức được bổ nhiệm giữ chức Tổng Giám đốc SeABank."
    assert appointment_day([_row("2026-11-24", recap)], "Lê Quốc Long", "CEO_OF") == ""
    assert appointment_day([_row("2023-11-25", recap)], "Lê Quốc Long", "CEO_OF") == "2023-11-25"
    born = "Ông Lê Văn Tần - SN 1970 chính thức đảm nhận vị trí Tổng Giám đốc SeABank."
    assert appointment_day([_row("2026-11-25", born)], "Lê Văn Tần", "CEO_OF") == "2026-11-25"
