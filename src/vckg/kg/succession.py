"""Leadership succession on a built snapshot (``succession-v1``).

A chair or CEO edge stays FACT forever unless some passage says the role ended, so an old chair kept showing as the
current one after a later article reported a new appointment (PV GAS: Nguyễn Thanh Bình in 05/2026, Bùi Minh Tiến
elected 09/2026). This stage marks such an edge ENDED and points it to the newer edge (``edges.superseded_by``) when

* both edges are CHAIR_OF or both CEO_OF of the same organisation, held by two different people, both FACT;
* a passage of the newer edge says that this person was elected/appointed to that head role ("<tên> được bầu giữ
  chức Chủ tịch HĐQT", "bổ nhiệm ông <tên> làm Tổng Giám đốc", "tân Tổng Giám đốc ... <tên>"; deputy, committee and
  other posts do not count), and that article is dated after every passage of the old edge;
* the two names are not spelling variants of one person (token subset, swapped tokens, <= 2 letters apart).

Evidence rows are never changed; every decision is written to ``succession_log``. Runs after the display merge, so
merged organisations and people are compared as one node.
"""
from __future__ import annotations

import re
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from pathlib import Path

from vckg.entity_resolution.core import best_date
from vckg.kg.gate import _same_person

VERSION = "succession-v1"
ROLES = ("CHAIR_OF", "CEO_OF")
_I = re.IGNORECASE
ROLE_WORDS = {
    "CHAIR_OF": r"(?<!phó )chủ tịch(?!\s+(?:ủy ban|uỷ ban|tiểu ban|hội đồng (?!quản trị|thành viên)|công đoàn|ubnd|hiệp hội))",
    "CEO_OF": r"(?<!phó )(?:tổng giám đốc|\bceo\b|giám đốc điều hành)",
}
_BECOMES = (r"được bầu|được bổ nhiệm|được chọn|được chỉ định|nhậm chức|chính thức (?:giữ|trở thành|đảm nhận|làm|tiếp quản)|"
            r"đảm nhận|tiếp quản|lên làm|trở thành tân")
_INTENT = re.compile(r"khả năng|có thể|dự kiến|\bsẽ\b|đề cử|ứng (?:cử )?viên|đề xuất|tờ trình|nếu|muốn|kế hoạch", _I)
_GAP = r"(?:(?!\b(?:ông|bà)\s)[^.;])"  # no sentence end and no second person in between
_TAKES = (r"\b(?:làm|giữ|vào|đảm nhận|đảm nhiệm|lên|là|nắm|tiếp quản)\s+(?:(?:chức vụ|chức|vị trí|cương vị|ghế)\s+)?"
          r"(?:[^,.;]{0,45},\s*)?(?:quyền\s+)?")  # also 'giữ chức Ủy viên HĐQT, Quyền Chủ tịch HĐQT'
_NAMES_HOLDER = re.compile(r"(?:bầu|bổ nhiệm|chọn|chỉ định)\s+(?:chính thức\s+)?(?:ông|bà|ngài)?\s*$", _I)


def states_appointment(text: str, name: str, predicate: str) -> bool:
    """The passage says this person was elected/appointed to this head role (not a deputy, committee or other post):
    '<name> được bầu giữ chức Chủ tịch HĐQT', 'bổ nhiệm ông <name> làm Tổng Giám đốc', 'tân Tổng Giám đốc ... <name>'."""
    role = ROLE_WORDS[predicate]
    tokens = name.split()
    for surface in dict.fromkeys((name, " ".join(tokens[-2:]) if len(tokens) > 2 else name)):
        start = text.find(surface)
        while start >= 0:
            before, after = text[max(0, start - 70):start], text[start + len(surface): start + len(surface) + 130]
            if (hit := re.match(rf"([^.;]{{0,60}}?)(?:{_BECOMES}){_GAP}{{0,50}}?{role}", after, _I)) and not _INTENT.search(hit.group(1)):
                return True
            # 'bổ nhiệm ông <name>, Chủ tịch HĐQT SCB, giữ chức Thành viên HĐTV Agribank': the title after the comma is
            # the one he already holds, so the head role must follow the taking-office verb itself
            if (_NAMES_HOLDER.search(before) and not _INTENT.search(before[-45:])
                    and (hit := re.match(rf"({_GAP}{{0,90}}?){_TAKES}{role}", after, _I)) and not _INTENT.search(hit.group(1))):
                return True
            if re.search(rf"\btân {role}[^.;]{{0,60}}$", before, _I):
                return True
            start = text.find(surface, start + 1)
    return False


def appointment_day(rows: list[dict], name: str, predicate: str) -> str:
    """Latest dated passage that states this person's appointment to the role ('' when none). A passage that only
    names earlier years ('Đến ngày 24/11/2023, ông X chính thức được bổ nhiệm...' in a 2026 article) is a recap and
    does not date the appointment."""
    days = [r["day"] for r in rows if r["day"] and states_appointment(r["text"], name, predicate)
            and not _recap(r["text"], r["day"])]
    return max(days) if days else ""


def _recap(text: str, day: str) -> bool:
    text = re.sub(r"(?:\bsn|sinh(?: năm)?)\s*\d{4}", " ", text, flags=_I)  # birth years are not event dates
    years = {int(y) for y in re.findall(r"(?<!\d)((?:19|20)\d{2})(?!\d)", text)}
    return bool(years) and max(years) < int(day[:4])


def successions(edges: list[dict], names: dict[str, str], rows_by_edge: dict[str, list[dict]]) -> dict[str, str]:
    """{old edge_uid: newer edge_uid} for head roles handed to someone else by a later, explicit appointment."""
    groups: dict[tuple[str, str], list[tuple[str, str, str]]] = defaultdict(list)
    for edge in edges:
        if edge["predicate"] not in ROLES or edge["factual_status"] != "FACT":
            continue
        rows = rows_by_edge.get(edge["edge_uid"], [])
        days = [r["day"] for r in rows if r["day"]]
        if days:
            groups[(edge["object_id"], edge["predicate"])].append(
                (max(days), appointment_day(rows, names[edge["subject_id"]], edge["predicate"]), edge["edge_uid"]))
    by_uid = {e["edge_uid"]: e for e in edges}
    out = {}
    for items in groups.values():
        for newest, _, uid in items:
            holder = by_uid[uid]["subject_id"]
            later = sorted((day, other) for _, day, other in items
                           if day > newest and by_uid[other]["subject_id"] != holder
                           and not _same_person(names[by_uid[other]["subject_id"]], names[holder]))
            if later:
                out[uid] = later[0][1]
    return out


def apply(snapshot: Path) -> dict:
    target = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(target)) as db:
        db.row_factory = sqlite3.Row
        if db.execute("SELECT 1 FROM sqlite_master WHERE name='succession_log'").fetchone():
            raise SystemExit("succession already applied to this snapshot")
        people = {r["node_id"]: r["name"] for r in db.execute("SELECT node_id, name FROM nodes WHERE entity_type='PERSON'")}
        edges = [dict(r) for r in db.execute(
            f"SELECT edge_uid, subject_id, predicate, object_id, factual_status FROM edges WHERE predicate IN {ROLES}")
                 if r["subject_id"] in people]
        wanted = {e["edge_uid"] for e in edges}
        rows_by_edge: dict[str, list[dict]] = defaultdict(list)
        for uid, text, published, url in db.execute("SELECT edge_uid, evidence_text, published_at, source_url FROM evidence"):
            if uid in wanted:
                day = best_date(published, url)
                rows_by_edge[uid].append({"text": text or "", "day": day.isoformat() if day else ""})
        found = successions(edges, people, rows_by_edge)
        db.execute("ALTER TABLE edges ADD COLUMN superseded_by TEXT")
        db.execute("CREATE TABLE succession_log(edge_uid TEXT PRIMARY KEY, superseded_by TEXT NOT NULL, old_status TEXT,"
                   " last_passage TEXT, appointed_on TEXT, version TEXT)")
        by_uid = {e["edge_uid"]: e for e in edges}
        db.executemany("INSERT INTO succession_log VALUES(?,?,?,?,?,?)", [
            (old, new, by_uid[old]["factual_status"], max(r["day"] for r in rows_by_edge[old] if r["day"]),
             appointment_day(rows_by_edge[new], people[by_uid[new]["subject_id"]], by_uid[new]["predicate"]), VERSION) for old, new in found.items()])
        db.executemany("UPDATE edges SET factual_status='ENDED', superseded_by=? WHERE edge_uid=?",
                       [(new, old) for old, new in found.items()])
        db.commit()
    return {"version": VERSION, "ended": len(found),
            "by_predicate": dict(Counter(by_uid[old]["predicate"] for old in found))}
