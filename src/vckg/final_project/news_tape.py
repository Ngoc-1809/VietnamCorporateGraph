"""News lines for the home page ticker, written only from relations whose own quote reports an event.

A relation is not news by itself: "ông A, Chủ tịch B, cho biết..." proves A chairs B but reports nothing that
happened. A line is made only when the evidence sentence carries the event (bầu/bổ nhiệm, mua lại, xử phạt, ký
kết, cấp tín dụng); the wording of the line follows that sentence and never says more than it does. Bonds,
prosecutions of individuals, tickers standing alone as names, unsettled identities and quotes that look back to
older years ("năm 2010", "giai đoạn 2015-2019") are left out.
"""
from __future__ import annotations

import json
import re
import sqlite3
from collections import defaultdict
from collections.abc import Callable, Iterable

AUTHORITY_TYPES = {"REGULATOR", "GOVERNMENT_AGENCY"}
TRUSTED_TIERS = {"A_CORROBORATED", "B_SINGLE_RULE", "B_SINGLE_EVENT"}
ROLE = {"CHAIR_OF": "chủ tịch", "CEO_OF": "tổng giám đốc"}
CATEGORY = {"CHAIR_OF": "Nhân sự", "CEO_OF": "Nhân sự", "ACQUIRED": "M&A", "SANCTIONED_BY": "Xử phạt",
            "JOINT_VENTURE_WITH": "Hợp tác", "PARTNERS_WITH": "Hợp tác", "LENDS_TO": "Tín dụng"}
ORDER = ("Nhân sự", "M&A", "Xử phạt", "Hợp tác", "Tín dụng")

ELECTED = re.compile(r"được bầu|bầu (?:ông|bà)|trúng cử", re.IGNORECASE)
APPOINTED = re.compile(r"bổ nhiệm|nhậm chức|kế nhiệm|chính thức (?:đảm nhận|giữ chức)", re.IGNORECASE)
LEFT = re.compile(r"từ nhiệm|miễn nhiệm|thôi (?:giữ|làm|đảm nhiệm)|rời (?:ghế|vị trí|chức)", re.IGNORECASE)
NOT_THE_COMPANY = re.compile(r"\s*(?:ủy ban|uỷ ban|ban\b|tiểu ban|công đoàn|hiệp hội|hội\b|câu lạc bộ|"
                             r"hội đồng (?!quản trị|thành viên))", re.IGNORECASE)
ROLE_WORDS = {"CHAIR_OF": re.compile(r"chủ tịch", re.IGNORECASE), "CEO_OF": re.compile(r"tổng giám đốc|\bceo\b|\btgđ\b", re.IGNORECASE)}
TRIGGERS = {
    "ACQUIRED": re.compile(r"mua lại|thâu tóm|nhận chuyển nhượng|sáp nhập|chào mua|mua \S+ ?% |mua cổ phần", re.IGNORECASE),
    "SANCTIONED_BY": re.compile(r"xử phạt|phạt tiền|bị phạt", re.IGNORECASE),
    "JOINT_VENTURE_WITH": re.compile(r"liên doanh|ký kết|ký thỏa thuận|bắt tay|thành lập", re.IGNORECASE),
    "PARTNERS_WITH": re.compile(r"ký kết|ký thỏa thuận|biên bản ghi nhớ|\bMOU\b|bắt tay", re.IGNORECASE),
    "LENDS_TO": re.compile(r"hợp đồng tín dụng|giải ngân|tài trợ vốn|cấp tín dụng|thu xếp vốn|khoản vay", re.IGNORECASE),
}
STAKE = re.compile(r"(\d{1,3}(?:[.,]\d+)?\s?%)")
YEAR = re.compile(r"\b(19[5-9]\d|20[0-4]\d)\b")
LEGAL_FORM = re.compile(r"^(?:ngân hàng tmcp|ngân hàng|tổng công ty cổ phần|tổng công ty|công ty cổ phần|công ty tnhh(?: mtv)?|"
                        r"công ty|ctcp|tập đoàn)\s+", re.IGNORECASE)
# "Công ty CP In sách giáo khoa Hòa Phát": a legal form, then words that are not part of the name we look for
CLASH = re.compile(r"(?:công ty|ctcp|cty|tập đoàn|ngân hàng|tổng công ty)(?:\s+(?:cổ phần|cp|tnhh))?((?:\s+\S+){1,6})\s*$", re.IGNORECASE)
LINK_WORDS = {"mua", "lại", "bán", "và", "với", "của", "cho", "tại", "đã", "sẽ", "nhận", "là", "được", "từ", "bị", "ký", "vay", "thâu", "tóm",
              "chuyển", "nhượng", "sở", "hữu", "thuộc", "vốn", "hợp", "tác", "liên", "doanh", "phạt", "giữa", "cùng"}
NAME_SUFFIX = {"group", "holdings", "jsc", "corp", "corporation", "việt", "nam"}
FIXED_NAMES = {"ủy ban chứng khoán nhà nước": "Ủy ban Chứng khoán Nhà nước", "uỷ ban chứng khoán nhà nước": "Ủy ban Chứng khoán Nhà nước"}


def display_name(name: str | None, entity_type: str) -> str | None:
    """The name as a reader can take it in a headline, or None when it would look like noise."""
    name = " ".join((name or "").split())
    if not name or len(name) > 70:
        return None
    if entity_type in AUTHORITY_TYPES:
        return FIXED_NAMES.get(name.lower(), name[0].upper() + name[1:])
    if entity_type == "PERSON":
        words = name.split()
        return name if 2 <= len(words) <= 5 and all(w[0].isupper() and w.replace("-", "").isalpha() for w in words) else None
    if entity_type == "BOND_ISSUE" or not name[0].isupper():
        return None
    if " " not in name and not any(ch.islower() for ch in name) and entity_type != "BANK":   # a bare ticker (MPC, VCS)
        return None
    return name


def _aliases(raw: str | None) -> list[str]:
    if not raw:
        return []
    try:
        values = json.loads(raw)
    except ValueError:
        values = raw.split("|")
    return [v.strip() for v in values if isinstance(v, str) and len(v.strip()) >= 3]


def mentioned(text: str, name: str, entity_type: str, aliases: Iterable[str] = ()) -> bool:
    """The quote names this very entity: the whole person name, or a company name that is not the tail of another
    company's name (a merged node can carry the short name of a different firm)."""
    if entity_type in AUTHORITY_TYPES:
        return True
    lower = text.lower()
    if entity_type == "PERSON":   # "Võ Đình" inside "Võ Đình Tuyên" is not the same person
        return any(not _capital_next(text[m.end():]) for m in re.finditer(re.escape(name.lower()), lower))
    own = set(name.lower().split())
    core = name
    while (shorter := LEGAL_FORM.sub("", core)) != core:   # "CTCP Tập đoàn Thiên Long" -> "Thiên Long"
        core = shorter
    for candidate in dict.fromkeys([name, core, *aliases]):
        if len(candidate) < 3:
            continue
        for m in re.finditer(re.escape(candidate.lower()), lower):
            between = CLASH.search(lower[max(0, m.start() - 60): m.start()])
            words = set(between.group(1).split()) if between else set()
            if words and not words <= own and words.isdisjoint(LINK_WORDS):
                continue   # "Công ty CP In sách giáo khoa Hòa Phát" is not Hòa Phát
            after = _capital_next(text[m.end():])
            if after and after.lower() not in own | NAME_SUFFIX:
                continue   # "Hòa Phát Dung Quất" is not Hòa Phát either
            return True
    return False


def _capital_next(text: str) -> str | None:
    """The next word when it starts with a capital letter (str.isupper also knows Đ, Ư, Ơ...)."""
    m = re.match(r"\s+(\w+)", text)
    return m.group(1) if m and m.group(1)[0].isupper() else None


def looks_back(text: str, day: str) -> bool:
    """The quote dates its event more than three months before the article ("năm 2025", "cuối tháng 5/2025",
    "ngày 14/02/2025") or names a year two or more years back: an old event retold, not news."""
    now = int(day[:4]) * 12 + (int(day[5:7]) if len(day) >= 7 else 12)
    months = [int(y) * 12 + int(m) for m, y in re.findall(r"(?:tháng|\d{1,2}/)\s*(\d{1,2})/((?:19|20)\d{2})\b", text)
              if 1 <= int(m) <= 12]
    months += [int(y) * 12 + 12 for y in re.findall(r"\bnăm ((?:19|20)\d{2})\b", text, re.IGNORECASE)]
    months += [int(y) * 12 + 12 for y in YEAR.findall(text) if int(y) <= int(day[:4]) - 2]
    return any(now - month > 3 for month in months)


def sentences(text: str) -> list[str]:
    """The quote cut into sentences, so a name, its event word and the other party must share one."""
    return [part for part in re.split(r"(?<=[.!?…])\s+(?=[^\W\d_])|\n+", text) if part.strip()]


def _window(text: str, name: str) -> str:
    """The words right around the person's name ("bầu ông A làm...", "A được bổ nhiệm..."), not the whole quote."""
    at = text.lower().find(name.lower())
    return text[max(0, at - 40): at + len(name) + 90] if at >= 0 else ""


def _verb_for_role(near: str, verb: re.Pattern, role: re.Pattern) -> bool:
    """The verb governs the role: "được bầu làm Chủ tịch", "bổ nhiệm ông A giữ chức Tổng giám đốc"; not "bổ nhiệm
    ông A, Chủ tịch B, giữ chức [another post]", where the role only describes the person."""
    for m in verb.finditer(near):
        tail = near[m.end(): m.end() + 70]
        r = role.search(tail)
        if not r:
            continue
        between = tail[: r.start()]
        if re.search(r"[,;(–-]\s*$", between) or re.search(r"\b(phó|quyền)\s*$", between, re.IGNORECASE):
            continue
        if NOT_THE_COMPANY.match(tail[r.end():]):   # "Chủ tịch Ủy ban Chiến lược", "Chủ tịch Công đoàn"
            continue
        return True
    return False


def headline(row: dict, text: str, names: tuple[str, str]) -> str | None:
    """One news line for this relation and quote, or None when the quote reports no event."""
    predicate, status = row["predicate"], row["factual_status"]
    s, o = names
    if predicate in ROLE:
        near = _window(text, s)
        if not near:
            return None
        role, words = ROLE[predicate], ROLE_WORDS[predicate]
        if status in ("HISTORICAL", "ENDED"):
            return f"{s} thôi làm {role} {o}" if _verb_for_role(near, LEFT, words) else None
        if status != "FACT":
            return None
        if _verb_for_role(near, ELECTED, words):
            return f"{s} được bầu làm {role} {o}"
        if _verb_for_role(near, APPOINTED, words):
            return f"{s} được bổ nhiệm làm {role} {o}"
        return None
    trigger = TRIGGERS.get(predicate)
    if trigger is None or not trigger.search(text):
        return None
    if predicate == "ACQUIRED":
        if status not in ("FACT", "PLANNED") or row["subject_type"] == "PERSON":
            return None
        if re.search(rf"\b(?:anh|ông|bà|chị)\s+{re.escape(s)}", text, re.IGNORECASE):
            return None   # a person typed as a company ("anh Nguyễn Hoàng Giang mua lại...")
        at = text.lower().find(o.lower())
        if at >= 0 and re.match(r"\s+tại\b", text[at + len(o):]):
            return None   # "mua 70% cổ phần của Mercedes-Benz Group AG tại liên doanh MBV" is not buying Mercedes
        verb = "dự kiến mua" if status == "PLANNED" else "mua"
        a, b = text.lower().find(s.lower()), text.lower().find(o.lower())
        between = text[min(a, b): max(a, b)] if a >= 0 and b >= 0 else ""
        stake = STAKE.search(between)
        return f"{s} {verb} {stake.group(1).replace(' ', '')} vốn {o}" if stake else f"{s} {verb} lại {o}"
    if status != "FACT":
        return None
    if predicate == "SANCTIONED_BY":
        return f"{s} bị {o} xử phạt"
    if predicate == "LENDS_TO":
        return f"{s} cấp tín dụng cho {o}"
    if predicate == "JOINT_VENTURE_WITH" and re.search(r"liên doanh", text, re.IGNORECASE):
        return f"{s} và {o} lập liên doanh" if re.search(r"thành lập|ký|góp vốn", text, re.IGNORECASE) else f"Liên doanh {s} – {o}"
    return f"{s} và {o} ký kết hợp tác"


def tape_events(connection: sqlite3.Connection, date_of: Callable[[str | None, str | None], str],
                limit: int = 24) -> list[dict]:
    """Newest news lines, categories taken in turn and each company or person at most once."""
    marks = ",".join("?" * len(CATEGORY))
    columns = {row[1] for row in connection.execute("PRAGMA table_info(edges)")}
    tier = "e.support_tier" if "support_tier" in columns else "NULL AS support_tier"
    rows = connection.execute(
        f"SELECT e.edge_uid, e.predicate, e.subject_id, e.object_id, e.factual_status, {tier}, "
        "s.name AS subject_name, s.entity_type AS subject_type, s.identity_status AS subject_identity, s.aliases AS subject_aliases, "
        "o.name AS object_name, o.entity_type AS object_type, o.identity_status AS object_identity, o.aliases AS object_aliases "
        "FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
        f"WHERE e.predicate IN ({marks})", tuple(CATEGORY)).fetchall()
    evidence: dict[str, list] = defaultdict(list)
    for ev in connection.execute(f"SELECT v.edge_uid, v.evidence_text, v.source_url, v.publisher, v.published_at "
                                 f"FROM evidence v JOIN edges e ON e.edge_uid=v.edge_uid WHERE e.predicate IN ({marks})",
                                 tuple(CATEGORY)):
        evidence[ev["edge_uid"]].append(ev)
    found = []
    for row in map(dict, rows):
        if row["support_tier"] not in (None, *TRUSTED_TIERS):
            continue
        if "PROVISIONAL" in (row["subject_identity"], row["object_identity"]):
            continue
        if row["predicate"] == "LENDS_TO" and (row["subject_type"] != "BANK" or "Nhà nước" in row["subject_name"]):
            continue   # the central bank does not lend to companies; such edges are misreadings
        names = (display_name(row["subject_name"], row["subject_type"]), display_name(row["object_name"], row["object_type"]))
        if None in names:
            continue
        best = None
        for ev in evidence.get(row["edge_uid"], []):
            day = date_of(ev["published_at"], ev["source_url"])
            if not day:
                continue
            for text in sentences(ev["evidence_text"] or ""):
                text = " ".join(text.split())
                if looks_back(text, day):
                    continue
                if not all(mentioned(text, row[f"{side}_name"], row[f"{side}_type"], _aliases(row[f"{side}_aliases"]))
                           for side in ("subject", "object")):
                    continue
                line = headline(row, text, names)
                if line and (best is None or day > best[0]):
                    best = (day, line, ev)
        if best:
            day, line, ev = best
            focus = row["object_id"] if row["predicate"] in ROLE else row["subject_id"]
            found.append({"edge_uid": row["edge_uid"], "predicate": row["predicate"], "category": CATEGORY[row["predicate"]],
                          "headline": line, "date": day, "link_id": focus, "subject_id": row["subject_id"],
                          "object_id": row["object_id"], "publisher": ev["publisher"], "source_url": ev["source_url"],
                          "parties": [i for i, t in ((row["subject_id"], row["subject_type"]),
                                                     (row["object_id"], row["object_type"])) if t not in AUTHORITY_TYPES]})
    return _mix(sorted(found, key=lambda item: item["date"], reverse=True), limit)


def _mix(events: Iterable[dict], limit: int) -> list[dict]:
    by_category: dict[str, list[dict]] = defaultdict(list)
    for item in events:
        by_category[item["category"]].append(item)
    out, seen = [], set()
    while len(out) < limit and any(by_category.values()):
        for category in ORDER:
            while by_category[category]:
                item = by_category[category].pop(0)
                if seen.isdisjoint(item["parties"]):   # one line per company or person
                    seen.update(item["parties"])
                    out.append(item)
                    break
            if len(out) == limit:
                break
    return out
