"""Home-page news lines: only quotes that report an event become a line, worded no stronger than the quote.

The negative cases are real sentences from the graph that produced wrong or silly lines before these rules.
"""
from vckg.final_project.news_tape import display_name, headline, looks_back, mentioned


def row(predicate, status="FACT", subject_type="ORGANIZATION"):
    return {"predicate": predicate, "factual_status": status, "subject_type": subject_type}


def test_names_that_would_look_like_noise_are_left_out():
    assert display_name("MPC", "ORGANIZATION") is None                       # a bare ticker
    assert display_name("PV GAS", "ORGANIZATION") == "PV GAS"
    assert display_name("OCB", "BANK") == "OCB"
    assert display_name("Trái phiếu NVL 300triệuusd", "BOND_ISSUE") is None
    assert display_name("công ty con AG&P LNG", "ORGANIZATION") is None      # a fragment, not a name
    assert display_name("Võ", "PERSON") is None
    assert display_name("Ủy Ban chứng khoán nhà nước", "GOVERNMENT_AGENCY") == "Ủy ban Chứng khoán Nhà nước"
    assert display_name("cục Thuế TP.HCM", "REGULATOR") == "Cục Thuế TP.HCM"


def test_a_name_must_be_the_entity_itself_not_part_of_another_name():
    fine = ("Thanh tra UBCKNN xử phạt đối với Công ty CP In sách giáo khoa Hòa Phát (Đà Nẵng).")
    assert not mentioned(fine, "CTCP Tập đoàn Hòa Phát", "ORGANIZATION", ["hòa phát"])
    assert not mentioned("ông Võ Đình Tuyên thôi giữ chức Giám đốc", "Võ Đình", "PERSON")
    assert mentioned("ông Lê Văn Tần được bổ nhiệm", "Lê Văn Tần", "PERSON")
    deal = "CTCP Tập đoàn Hà Đô mua lại Điện gió Bình Gia"
    assert mentioned(deal, "Điện gió Bình Gia", "ORGANIZATION")                # a verb in between is no clash
    assert mentioned("Tập đoàn Kokuyo hoàn tất nhận chuyển nhượng 47% vốn Thiên Long", "CTCP Tập đoàn Thiên Long",
                     "ORGANIZATION")


def test_appointments_must_be_to_the_role_itself():
    names = ("Lê Văn Tần", "SeABank")
    text = "HĐQT SeABank quyết định bổ nhiệm ông Lê Văn Tần giữ chức Tổng Giám đốc kể từ ngày 25/11/2026."
    assert headline(row("CEO_OF"), text, names) == "Lê Văn Tần được bổ nhiệm làm tổng giám đốc SeABank"
    described = ("Agribank công bố quyết định tiếp nhận, bổ nhiệm ông Phan Đình Điền, Chủ tịch HĐQT Ngân hàng TMCP "
                 "Sài Gòn (SCB), giữ chức Thành viên HĐTV Agribank.")
    assert headline(row("CHAIR_OF"), described, ("Phan Đình Điền", "Ngân hàng TMCP Sài Gòn")) is None
    committee = "DIC Corp bổ nhiệm ông Đinh Hồng Kỳ giữ chức Chủ tịch Ủy ban Chiến lược và Phát triển bền vững."
    assert headline(row("CHAIR_OF"), committee, ("Đinh Hồng Kỳ", "DIC Corp")) is None
    deputy = "Công ty bổ nhiệm ông Trần Văn A làm Phó Tổng giám đốc."
    assert headline(row("CEO_OF"), deputy, ("Trần Văn A", "Công ty X")) is None
    incidental = "Ông Liew Bing Fooi, Chủ tịch HĐQT Gamuda Land Việt Nam, cho rằng hợp tác này là bước tiến."
    assert headline(row("CHAIR_OF"), incidental, ("Liew Bing Fooi", "Gamuda Land Việt Nam")) is None
    elected = "ĐHĐCĐ đã bầu ông Ngô Ngọc Quang làm Chủ tịch HĐQT nhiệm kỳ mới."
    assert headline(row("CHAIR_OF"), elected, ("Ngô Ngọc Quang", "PSI")).startswith("Ngô Ngọc Quang được bầu làm chủ tịch")
    left = "Ông Hoàng Việt thôi giữ chức Chủ tịch HĐQT từ ngày 14/02/2026."
    assert headline(row("CHAIR_OF", "ENDED"), left, ("Hoàng Việt", "PPE Corp")) == "Hoàng Việt thôi làm chủ tịch PPE Corp"


def test_deals_fines_and_partnerships_follow_the_quote():
    stake = "Tập đoàn Kokuyo đã hoàn tất nhận chuyển nhượng 47% vốn tại Tập đoàn Thiên Long từ cổ đông lớn."
    assert headline(row("ACQUIRED"), stake, ("Kokuyo", "Tập đoàn Thiên Long")) == "Kokuyo mua 47% vốn Tập đoàn Thiên Long"
    planned = "Taseco Land thông qua phương án nhận chuyển nhượng cổ phần Plaschem."
    assert headline(row("ACQUIRED", "PLANNED"), planned, ("Taseco Land", "Plaschem")) == "Taseco Land dự kiến mua lại Plaschem"
    owner = "Tasco Auto đề xuất mua lại 70% cổ phần của Mercedes-Benz Group AG tại liên doanh Mercedes-Benz Việt Nam."
    assert headline(row("ACQUIRED"), owner, ("Tasco Auto", "Mercedes-Benz Group AG")) is None
    person = "Cơ duyên đến khi anh Nguyễn Hoàng Giang mua lại Chứng khoán Đại Nam."
    assert headline(row("ACQUIRED"), person, ("Nguyễn Hoàng Giang", "Chứng khoán Đại Nam")) is None
    fine = "Thanh tra UBCKNN ban hành quyết định xử phạt CTCP IDJ Việt Nam 85 triệu đồng."
    assert headline(row("SANCTIONED_BY"), fine, ("CTCP IDJ Việt Nam", "Thanh tra Chứng khoán Nhà nước")) == \
        "CTCP IDJ Việt Nam bị Thanh tra Chứng khoán Nhà nước xử phạt"
    talk = "Trên thực tế, Vingroup và Sacombank có nhiều mối liên hệ đáng chú ý."
    assert headline(row("PARTNERS_WITH"), talk, ("Vingroup", "Sacombank")) is None
    signed = "FPT Retail và Techcombank ký kết thỏa thuận hợp tác chiến lược."
    assert headline(row("PARTNERS_WITH"), signed, ("FPT Retail", "Techcombank")) == "FPT Retail và Techcombank ký kết hợp tác"


def test_old_events_retold_in_new_articles_are_not_news():
    assert looks_back("Điển hình như thương vụ Exxon sáp nhập Mobil năm 1999.", "2026-11-26")
    assert looks_back("Năm 2025 cũng là thời điểm Golden Gate hoàn tất mua lại The Coffee House.", "2026-08-27")
    assert looks_back("Hồi tháng 4/2026, Vingroup và Sacombank chính thức ký kết thỏa thuận.", "2026-09-04")
    assert not looks_back("Ông Michael Hung Nguyen được bổ nhiệm kể từ ngày 21/10/2026.", "2026-11-26")
    assert not looks_back("Tại ĐHĐCĐ thường niên 2026, cổ đông thông qua kế hoạch.", "2026-04")
