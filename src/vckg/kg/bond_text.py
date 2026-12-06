"""Reading one sentence about a bond issue: which lot, how big, on what terms, issued or only planned.

Pure text functions, no database. The graph stage (``kg.bonds``) decides who the issuer is and how lots from several
articles fit together; this module only reports what the sentence itself prints:

* ``issuance_verbs``   where the sentence says a bond is issued / offered / raised (``phát hành``, ``chào bán``,
  ``huy động``), never the noun phrases "giá trị phát hành", "ngày phát hành", "đợt phát hành";
* ``skip_reason``      why a sentence is not about a new issue at all: market totals, government or foreign bonds,
  repurchase, maturity, extension, late payment, conversion of bonds into shares, advisers, failed issues;
* ``read_lot``         codes, issue size (never the face value of one bond), face value, term, rate, issue date,
  maturity date, kind, and whether the issue is done (FACT) or planned (PLANNED).

Nothing is guessed: a date without a year stays out, a size that is only "tối đa" marks a plan, a sentence that
sums several lots gives no size to any of them.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field

CODE = re.compile(r"(?<![A-Za-z0-9])(?=[A-Z0-9]*[A-Z])(?=[A-Z0-9]*\d{5})[A-Z][A-Z0-9]{2,9}\d{3,7}(?![A-Za-z0-9])")
_NOT_CODE = re.compile(r"^(?:VN\d|ISO|TCVN|QCVN)")
BOND = re.compile(r"trái phiếu|\bTPDN\b", re.IGNORECASE)
_VERB = re.compile(r"(?<![\wÀ-ỹ])(phát hành|chào bán|huy động)(?![\wÀ-ỹ])", re.IGNORECASE)
_NOUN_BEFORE = re.compile(r"(?:giá trị|khối lượng|đợt|ngày|lãi suất|mệnh giá|kỳ|hồ sơ|phương thức|hình thức|tổ chức|"
                          r"đơn vị|đại lý|tư vấn|bảo lãnh|thu xếp|thời điểm|thời gian|kế hoạch|tình hình|hoạt động|"
                          r"lượng|số tiền|tiền|chi phí|giấy phép|thông báo|quy mô|tổng)\s+$", re.IGNORECASE)

MARKET = re.compile(r"toàn thị trường|VBMA|Hiệp hội Thị trường Trái phiếu|lũy kế|tổng giá trị trái phiếu doanh nghiệp|"
                    r"\b\d+ (?:đợt|doanh nghiệp)\b|các doanh nghiệp|các ngân hàng|nhóm ngân hàng|ngành bất động sản|"
                    r"thị trường trái phiếu|FiinRatings|VIS Rating|theo (?:số liệu|dữ liệu|báo cáo|thống kê)|"
                    r"so với cùng kỳ|chiếm \d", re.IGNORECASE)
GOVERNMENT = re.compile(r"trái phiếu (?:chính phủ|Chính phủ|chính quyền|kho bạc|Kho bạc|đô thị|quốc tế của Chính phủ)|"
                        r"\bTPCP\b|Kho bạc Nhà nước|KBNN|Bộ Tài chính phát hành|ngân sách", re.IGNORECASE)
NOT_ISSUE = re.compile(r"mua lại|mua trước hạn|tất toán|gia hạn|giãn|chậm (?:trả|thanh toán)|không (?:trả|thanh toán)|"
                       r"vi phạm|hoán đổi|chuyển đổi (?:thành|sang) cổ phiếu|cổ phiếu (?:để|nhằm) (?:chuyển đổi|hoán đổi|trả)|"
                       r"phát hành [\d.,]+ (?:triệu|nghìn|ngàn)? ?cổ phiếu|để chuyển đổi|thanh toán (?:gốc|lãi|nợ)|"
                       r"trả (?:nợ|gốc|lãi)|thanh toán cho|chuyển nhượng|điều chỉnh|thay đổi (?:lãi suất|kỳ hạn|điều kiện)|đầu tư (?:vào )?trái phiếu|mua trái phiếu|cơ cấu lại|dư nợ|khởi tố|lừa đảo|chiếm đoạt|truy tố|xét xử|phong tỏa|xử phạt|bị phạt|"
                       r"niêm yết|đăng ký giao dịch|xếp hạng tín nhiệm|thu hồi|hủy|hoãn|tạm dừng|dừng phát hành|"
                       r"không (?:thể|thành công|phát hành được|bán được)|chưa (?:phát hành|bán)|"
                       r"tư vấn phát hành|đại lý phát hành|bảo lãnh phát hành|thu xếp phát hành|"
                       r"nhà đầu tư (?:mua|nắm giữ|sở hữu)|mua (?:toàn bộ|hết|vào) (?:lô|số)? ?trái phiếu|"
                       r"đã mua|nắm giữ|sở hữu", re.IGNORECASE)
PLANNED = re.compile(r"dự kiến|dự định|kế hoạch|phương án|thông qua (?:việc|phương án|kế hoạch|nghị quyết|chủ trương|đề xuất)|phê duyệt|lấy ý kiến|tờ trình|trình cổ đông|"
                     r"\bsẽ\b|muốn|chuẩn bị|sắp|tối đa|không quá|tính phát hành|có thể phát hành|xin|đăng ký chào bán|"
                     r"chốt danh sách|ấn định|lên lịch|mở bán", re.IGNORECASE)
DONE = re.compile(r"thành công|hoàn tất|hoàn thành|đã (?:phát hành|chào bán|huy động)|vừa (?:phát hành|chào bán|huy động)|"
                  r"kết quả|kết thúc đợt|kết chúc|thu về|hút|được phát hành (?:từ|vào|ngày)|phát hành (?:từ|vào) ngày|"
                  r"phát hành ngày|đã bán", re.IGNORECASE)
AGGREGATE = re.compile(r"trong (?:cả )?năm \d{4}|trong (?:năm|quý|tháng|tuần) (?:nay|qua|này)|từ đầu năm|tổng cộng|lũy kế|"
                       r"chỉ (?:hơn|trong) (?:\d+|một) (?:ngày|tuần|tháng)|trong (?:hơn )?\d+ (?:ngày|tuần|tháng)|tính chung", re.IGNORECASE)
_NOT_PLAN = re.compile(r"(?:sẽ|dự kiến) (?:đáo hạn|đến hạn)|mã(?: trái phiếu)? dự kiến(?: là)?", re.IGNORECASE)
MULTI_LOT = re.compile(r"(?<![\w/])(?:[2-9]|\d{2,}|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|các|nhiều|loạt) (?:lô|đợt|gói)\b",
                       re.IGNORECASE)

_NUMBER = r"\d{1,3}(?:[.,]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?"
AMOUNT = re.compile(r"(?P<num>" + _NUMBER + r")\s*(?P<unit>nghìn tỷ đồng|ngàn tỷ đồng|nghìn tỷ|ngàn tỷ|tỷ đồng|tỷ|"
                    r"triệu đồng|triệu USD|triệu đô la|triệu đô|tỷ USD|tỷ đô la)(?![\wÀ-ỹ])", re.IGNORECASE)
_FACE_AFTER = re.compile(r"^\s*(?:đồng)?\s*/\s*(?:trái phiếu|tp|TP|1 trái phiếu|một trái phiếu)", re.IGNORECASE)
_FACE_BEFORE = re.compile(r"(?<!tổng )mệnh giá(?: phát hành)?(?: là| mỗi trái phiếu| của mỗi trái phiếu)?\s*:?\s*$",
                          re.IGNORECASE)
_LOT_BEFORE = re.compile(r"(?:tổng giá trị|giá trị|quy mô|trị giá|tổng mệnh giá|huy động|phát hành|chào bán|tương ứng|"
                         r"tương đương|với|thu về|hút|gồm|lô|đợt|khoảng|hơn|gần|gần như|thêm|tối đa|không quá|là|đạt|trái phiếu)"
                         r"(?: thành công| phát hành| được| là| ước tính| khoảng| hơn| gần| tối đa| không quá| thêm|:)*\s*$",
                         re.IGNORECASE)
_LOT_AFTER = re.compile(r"^\s*(?:đồng\s*)?(?:trái phiếu|TPDN)", re.IGNORECASE)
_OTHER_MONEY = re.compile(r"(?:vốn điều lệ|vốn chủ sở hữu|doanh thu|lợi nhuận|nợ|tài sản|lỗ|lãi|chi phí|dự án|"
                          r"tổng mức đầu tư|vốn đầu tư|cổ phiếu|cổ tức|tiền gửi|cho vay|tín dụng)[^,;]{0,25}$", re.IGNORECASE)
_CAP_WORDS = re.compile(r"(?:tối đa|không quá)(?: là| khoảng| ở mức)?\s*:?\s*$", re.IGNORECASE)
TERM = re.compile(r"kỳ hạn\s+(?:là\s+)?(\d+(?:[.,]\d+)?)\s*(năm|tháng)", re.IGNORECASE)
RATE = re.compile(r"lãi suất(?: phát hành| danh nghĩa| cố định| thả nổi| coupon| năm đầu(?: tiên)?| kỳ đầu(?: tiên)?| ban đầu|"
                  r" áp dụng| được| là| ở mức| khoảng| từ|:)*\s*(\d+(?:[.,]\d+)?)\s*%", re.IGNORECASE)
DATE = re.compile(r"(\d{1,2})/(\d{1,2})/(\d{4})")
_ISSUE_DATE = re.compile(r"(?:phát hành|chào bán|huy động|hoàn tất|ngày phát hành)(?:(?!đáo hạn|đến hạn|đến|tới|kéo dài|hết hạn)[^;]){0,70}?"
                         r"(?:vào |từ |trong )?(?:ngày )?"
                         r"(\d{1,2})/(\d{1,2})/(\d{4})", re.IGNORECASE)
_LEAD_DATE = re.compile(r"^[^.;]{0,30}?ngày (\d{1,2})/(\d{1,2})/(\d{4}),")
_SPAN = re.compile(r"(?:tính )?từ (?:ngày )?(\d{1,2})/(\d{1,2})/(\d{4}) (?:đến|tới) (?:ngày )?(\d{1,2})/(\d{1,2})/(\d{4})", re.IGNORECASE)
_MATURITY = re.compile(r"(?:đáo hạn|đến hạn|kéo dài đến|tới)(?: vào| là| dự kiến)?(?: ngày)?\s*(\d{1,2})/(\d{1,2})/(\d{4})", re.IGNORECASE)
_RESPECTIVELY = re.compile(r"lần lượt(?: là)?", re.IGNORECASE)
KINDS = {"riêng lẻ": "riêng lẻ", "ra công chúng": "ra công chúng", "công chúng": "ra công chúng", "quốc tế": "quốc tế",
         "chuyển đổi": "chuyển đổi", "xanh": "trái phiếu xanh", "vốn cấp 2": "tăng vốn cấp 2", "bảo đảm": "có bảo đảm",
         "đảm bảo": "có bảo đảm", "không có tài sản bảo đảm": "không có tài sản bảo đảm"}


def parse_number(text: str) -> float:
    """Vietnamese and English digit grouping: a separator followed by exactly three digits groups thousands."""
    if re.fullmatch(r"\d{1,3}(?:[.,]\d{3})+", text):
        return float(re.sub(r"[.,]", "", text))
    m = re.fullmatch(r"(\d{1,3}(?:[.,]\d{3})+)[.,](\d+)", text)
    if m:   # "1.234,5" or "1,234.5"
        return float(re.sub(r"[.,]", "", m.group(1)) + "." + m.group(2))
    return float(text.replace(",", "."))


@dataclass
class Amount:
    value: float          # billion VND, or million USD when currency == "USD"
    currency: str
    start: int
    end: int
    text: str
    role: str             # lot | face | cap | other


def _to_unit(num: str, unit: str) -> tuple[float, str]:
    n, u = parse_number(num), unit.lower()
    if u.startswith(("nghìn tỷ", "ngàn tỷ")):
        return n * 1000, "VND"
    if u.startswith(("tỷ usd", "tỷ đô")):
        return n * 1000, "USD"
    if u.startswith("tỷ"):
        return n, "VND"
    if u.startswith("triệu đồng"):
        return n / 1000, "VND"
    return n, "USD"


def amounts(sentence: str) -> list[Amount]:
    out = []
    for m in AMOUNT.finditer(sentence):
        value, currency = _to_unit(m.group("num"), m.group("unit"))
        before, after = sentence[max(0, m.start() - 45):m.start()], sentence[m.end():m.end() + 25]
        if _FACE_AFTER.match(after) or _FACE_BEFORE.search(before):
            role = "face"
        elif _OTHER_MONEY.search(before) and not _LOT_BEFORE.search(before):
            role = "other"
        elif _CAP_WORDS.search(before):
            role = "cap"
        elif _LOT_BEFORE.search(before) or _LOT_AFTER.match(after):
            role = "lot"
        else:
            role = "other"
        out.append(Amount(value, currency, m.start(), m.end(), m.group(0), role))
    return out


def codes(sentence: str) -> list[tuple[str, int]]:
    found, seen = [], set()
    for m in CODE.finditer(sentence):
        c = m.group(0)
        if _NOT_CODE.match(c) or c in seen:
            continue
        seen.add(c)
        found.append((c, m.start()))
    return found


def issuance_verbs(sentence: str) -> list[re.Match]:
    """Verb uses of phát hành / chào bán / huy động (not the noun phrases built on them)."""
    return [m for m in _VERB.finditer(sentence) if not _NOUN_BEFORE.search(sentence[max(0, m.start() - 20):m.start()])]


def skip_reason(sentence: str) -> str | None:
    if not BOND.search(sentence):
        return "NO_BOND"
    if not issuance_verbs(sentence) and not re.search(r"giá trị phát hành|ngày phát hành", sentence, re.IGNORECASE):
        return "NO_ISSUANCE_VERB"
    if GOVERNMENT.search(sentence):
        return "GOVERNMENT_BOND"
    if MARKET.search(sentence):
        return "MARKET_TOTAL"
    if m := NOT_ISSUE.search(sentence):
        return "NOT_AN_ISSUE:" + m.group(0).lower()
    return None


@dataclass
class LotFacts:
    codes: list[str] = field(default_factory=list)
    amount: float | None = None
    currency: str | None = None
    amount_text: str | None = None
    by_code: dict[str, tuple[float, str, str]] = field(default_factory=dict)   # "lần lượt" lists
    face_value: float | None = None
    planned_cap: float | None = None
    term_months: int | None = None
    rate: float | None = None
    issue_date: str | None = None
    maturity_date: str | None = None
    kinds: list[str] = field(default_factory=list)
    status: str = "FACT"
    multi_lot: bool = False

    @property
    def grounded(self) -> bool:
        """AGENTS rule: a printed code, or a size together with a term, a rate or a full date."""
        return bool(self.codes) or (self.amount is not None and any(
            x is not None for x in (self.term_months, self.rate, self.issue_date, self.maturity_date)))


def _iso(day: str, month: str, year: str) -> str | None:
    d, m, y = int(day), int(month), int(year)
    return f"{y:04d}-{m:02d}-{d:02d}" if 1 <= d <= 31 and 1 <= m <= 12 and 1990 <= y <= 2060 else None


def read_lot(sentence: str) -> LotFacts:
    facts = LotFacts()
    facts.codes = [c for c, _ in codes(sentence)]
    facts.multi_lot = bool(MULTI_LOT.search(sentence) or AGGREGATE.search(sentence)) or len(facts.codes) > 1
    found = amounts(sentence)
    lots = [a for a in found if a.role == "lot"]
    caps = [a for a in found if a.role == "cap"]
    faces = [a for a in found if a.role == "face"]
    if faces:
        facts.face_value = faces[0].value
    resp = _RESPECTIVELY.search(sentence)
    if resp and len(facts.codes) > 1:
        after = [a for a in found if a.start > resp.end() and a.role != "face"]
        if len(after) == len(facts.codes):
            facts.by_code = {c: (a.value, a.currency, a.text) for c, a in zip(facts.codes, after, strict=True)}
    if not facts.multi_lot:
        distinct = {(round(a.value, 3), a.currency) for a in lots}
        if len(distinct) == 1:
            facts.amount, facts.currency, facts.amount_text = lots[0].value, lots[0].currency, lots[0].text
        elif not lots and len({(round(a.value, 3), a.currency) for a in caps}) == 1:
            facts.planned_cap = caps[0].value
            facts.amount, facts.currency, facts.amount_text = caps[0].value, caps[0].currency, caps[0].text
    terms = {(float(n.replace(",", ".")) * (12 if u.lower() == "năm" else 1)) for n, u in TERM.findall(sentence)}
    if len(terms) == 1 and not facts.multi_lot:
        facts.term_months = round(terms.pop())
    rates = {float(r.replace(",", ".")) for r in RATE.findall(sentence)}
    if len(rates) == 1 and not facts.multi_lot:
        r = rates.pop()
        facts.rate = r if 0 < r < 30 else None
    if not facts.multi_lot:
        m = _ISSUE_DATE.search(sentence) or _LEAD_DATE.search(sentence)
        if m:
            facts.issue_date = _iso(*m.groups())
        m = _MATURITY.search(sentence)
        if m:
            facts.maturity_date = _iso(*m.groups())
        m = _SPAN.search(sentence)
        if m:
            facts.issue_date = facts.issue_date or _iso(*m.groups()[:3])
            facts.maturity_date = facts.maturity_date or _iso(*m.groups()[3:])
    low = sentence.lower()
    facts.kinds = sorted({label for word, label in KINDS.items() if word in low})
    plain = _NOT_PLAN.sub(" ", re.sub(r"\([^()]*\)", " ", sentence))
    plan, done = PLANNED.search(plain), DONE.search(plain)
    if facts.planned_cap is not None or (plan and not done):
        facts.status = "PLANNED"
        facts.issue_date = None   # a date in a plan is the date of the decision or the target, not of an issue
    return facts
