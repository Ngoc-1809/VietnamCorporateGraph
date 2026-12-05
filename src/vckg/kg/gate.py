"""Evidence-level quality gate for a COPIED unified final-project snapshot.

Why: the 14k unified graph displays every Quarantine relation that was not generic, including
evidence the hybrid validator had already judged INSUFFICIENT (role/ownership cue missing, another
person between subject and role, direction unproven, ...) or HARD_BLOCK. Those verdicts are stored
per evidence sentence in ``data/pipeline/camp-c*/qa/results.jsonl`` but were dropped when the ER v2
CSV was aggregated, so the display graph could not use them.

This module re-attaches each evidence row to its original QA verdict by
(article_id, evidence_start, evidence_end, predicate) and endpoint identity, then:

* keeps an evidence row only when the policy accepts its verdict (default ``clean``: semantic
  check OK, not REJECT, no hard failure at all);
* drops evidence whose QA correction (direction/predicate) is not reflected by the edge;
* keeps an edge only when at least one evidence row survives, and drops the others from it;
* recomputes the edge status from surviving evidence (latest dated statement wins; MIXED only
  when the dates cannot order them);
* applies predicate-specific post rules (``post_rules``) that encode error patterns found in the
  development sample; every rule is logged and never adds an edge;
* removes orphan nodes and recomputes network measures.

No QA tier is changed in any source database. The source snapshot is copied, never modified.
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import shutil
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from datetime import datetime
from pathlib import Path

from vckg.entity_linking.generic import is_generic_entity
from vckg.entity_linking.normalize import fold
from vckg.entity_resolution.core import best_date
from vckg.kg.schema import OUT, ROOT
from vckg.kg.schema import network_metrics as _network_metrics

VERSION = "evidence-gate-v4"
ER_DB = ROOT / "data/entity_resolution/final_20261120/er_v2.sqlite"
PIPELINE = ROOT / "data/pipeline"
SYMMETRIC = {"JOINT_VENTURE_WITH", "PARTNERS_WITH"}
ID_ONLY = {"IDENTITY_NOT_GROUNDED"}
POLICIES = {
    # hard failures tolerated per policy (semantic must be OK in every policy)
    "clean": frozenset(),
    "clean_id": frozenset(ID_ONLY),
}
LEGACY_TIERS = ("LEGACY_OFFICIAL",)  # matches "passed:LEGACY_OFFICIAL:<id>" (old snapshots) and "LEGACY_OFFICIAL:<id>"


def _ro(path: Path) -> sqlite3.Connection:
    return sqlite3.connect(f"file:{path.resolve().as_posix()}?mode=ro", uri=True)


# ----------------------------------------------------------------------------- QA verdict index
def load_qa_index(pipeline: Path = PIPELINE) -> dict[tuple[str, int, int], list[dict]]:
    """(article_id, start, end) -> slim QA verdicts of every candidate whose evidence covers that span."""
    index: dict[tuple[str, int, int], list[dict]] = defaultdict(list)
    for path in sorted(glob.glob(str(pipeline / "camp-c*" / "qa" / "results.jsonl"))):
        chunk = Path(path).parent.parent.name
        with open(path, encoding="utf-8") as stream:
            for line in stream:
                row = json.loads(line)
                verdict = row["hybrid"]
                slim = {"key": row.get("key") or [], "predicate": row["predicate"], "subject": row["subject"], "object": row["object"],
                        "subject_id": row["subject_id"], "object_id": row["object_id"],
                        "label": row["label_status"], "methods": row.get("methods") or [],
                        "decision": verdict["decision"], "qclass": verdict.get("quarantine_class") or "",
                        "semantic": verdict.get("semantic") or "", "semantic_code": verdict.get("semantic_code") or "",
                        "hard_failed": sorted(set(verdict.get("hard_failed") or [])),
                        "final_status": verdict.get("final_status") or "",
                        "corrections": verdict.get("corrections") or {}, "chunk": chunk}
                for item in row.get("evidence_all") or []:
                    index[(item["article_id"], int(item["evidence_start"]), int(item["evidence_end"]))].append(slim)
    return index


class Canon:
    """Original pipeline id -> unified node id (ER v2 entity_map, then the unified merge log)."""

    def __init__(self, unified: sqlite3.Connection, er_db: Path = ER_DB) -> None:
        with closing(_ro(er_db)) as er:
            self.entity_map = dict(er.execute("SELECT original_key,canonical_id FROM entity_map"))
        self.merge = dict(unified.execute("SELECT original_id,canonical_id FROM node_merge_log"))

    def __call__(self, node: str) -> str:
        node = self.entity_map.get(node, node)
        for _ in range(8):
            if node not in self.merge:
                break
            node = self.merge[node]
        return node


def _surfaces(node: dict) -> set[str]:
    values = {fold(node.get("name") or "")}
    try:
        values |= {fold(alias) for alias in json.loads(node.get("aliases") or "[]") if isinstance(alias, str)}
    except json.JSONDecodeError:
        pass
    return {value for value in values if value}


def _name_score(q: dict, subject: dict, object_: dict, canon: Canon) -> int:
    score = 0
    for surface, cid, node in ((q["subject"], canon(q["subject_id"]), subject), (q["object"], canon(q["object_id"]), object_)):
        if cid == node["node_id"]:
            score += 2
        elif fold(surface) in _surfaces(node):
            score += 1
    return score


def match_verdicts(index: dict, key: tuple[str, int, int], predicate: str, subject: dict, object_: dict,
                   canon: Canon) -> tuple[list[dict], str]:
    """Verdicts for one unified evidence row; ``how`` tells how the candidate was identified."""
    same_predicate = [q for q in index.get(key, []) if q["predicate"] == predicate]
    pair = {subject["node_id"], object_["node_id"]}
    exact = [q for q in same_predicate if {canon(q["subject_id"]), canon(q["object_id"])} == pair]
    if exact:
        return exact, "EXACT_PAIR"
    if len(same_predicate) == 1:
        return same_predicate, "UNIQUE_SPAN"
    corrected = [q for q in index.get(key, []) if q["corrections"].get("predicate") == predicate
                 and {canon(q["subject_id"]), canon(q["object_id"])} == pair]
    if corrected:
        return corrected, "CORRECTED_PREDICATE"
    if same_predicate:
        scored = sorted(((max(_name_score(q, subject, object_, canon), _name_score(q, object_, subject, canon)), i)
                         for i, q in enumerate(same_predicate)), reverse=True)
        best = scored[0][0]
        winners = [same_predicate[i] for score, i in scored if score == best]
        if best >= 2 and len({(q["subject"], q["object"]) for q in winners}) == 1:
            return winners, "NAME_MATCH"
        return [], "AMBIGUOUS_SPAN"
    return [], "NO_QA_VERDICT"


def verdict_reason(q: dict, tolerated: frozenset[str], edge: dict, canon: Canon) -> str:
    """'' when the verdict supports this edge under the policy, otherwise a blocking reason code."""
    if q["decision"] == "REJECT":
        return "QA_REJECT"
    if q["semantic"] != "OK":
        return "QA_SEMANTIC_" + (q["semantic_code"] or q["semantic"] or "MISSING")
    blocking = [code for code in q["hard_failed"] if code not in tolerated]
    if blocking:
        return "QA_HARD_" + blocking[0]
    corrections = q["corrections"]
    if corrections.get("predicate") and corrections["predicate"] != edge["predicate"]:
        return "QA_CORRECTION_NOT_APPLIED_PREDICATE"
    if edge["predicate"] not in SYMMETRIC:
        subject, object_ = canon(q["subject_id"]), canon(q["object_id"])
        if corrections.get("direction") == "SWAP":
            subject, object_ = object_, subject
        # Only a positive sign of reversal counts: ids may legitimately differ after display merges.
        if subject == edge["object_id"] or object_ == edge["subject_id"]:
            return "QA_DIRECTION_MISMATCH"
    return ""


# ----------------------------------------------------------------------------- post rules
_I = re.IGNORECASE
_DEPUTY = re.compile(r"\b(?:phó|p\.)\s*(?:tổng giám đốc|tgđ|giám đốc|chủ tịch|ct)\b", _I)
_SUB_UNIT = re.compile(r"\b(?:ceo|giám đốc|tổng giám đốc|chủ tịch)\s+(?:điều hành\s+)?(?:khối|mảng|bộ phận|khu vực|"
                       r"chi nhánh|ban|phòng|văn phòng|nhà máy|dự án|vùng|miền|toàn cầu của|châu á|thị trường)\b", _I)
_ROLE_WORDS = re.compile(r"\b(?:giám đốc|chủ tịch|thành viên|ủy viên|tổng giám đốc|hđqt|hđtv|phó|trưởng ban|"
                         r"kế toán|cổ đông|nhà đầu tư|lãnh đạo|người đứng đầu|đại diện)\b", _I)
_PLACE_ONLY = re.compile(r"^(?:tp\.?\s*|thành phố\s+|tỉnh\s+|huyện\s+|quận\s+)?(?:hà nội|hồ chí minh|hcm|đà nẵng|"
                         r"hải phòng|cần thơ|việt nam|mỹ|trung quốc|nhật bản|hàn quốc|singapore|châu âu|châu á)$", _I)
_FULL_NAME = re.compile(r"^[A-ZÀ-Ỹ][\wÀ-ỹ'.-]*(?:\s+[A-ZÀ-Ỹ][\wÀ-ỹ'.-]*)+$")


AGENCY_TYPES = {"GOVERNMENT_AGENCY", "REGULATOR"}
AUTHORITY_OBJECT = {"SANCTIONED_BY", "PROSECUTED_BY"}
_AGENCY_HEADS = [h.split() for h in (
    "cong an", "canh sat", "csgt", "co quan", "vksnd", "vien ksnd", "vien kiem sat", "kiem sat", "tand", "toa an", "toa",
    "ubnd", "uy ban nhan dan", "uy ban", "so", "bo", "tong cuc", "chi cuc", "cuc", "thue", "hai quan", "thanh tra",
    "ban", "doi", "phong", "don bien phong", "bien phong", "quan ly thi truong", "ngan hang nha nuoc", "nhnn", "ubck",
    "ubcknn", "thanh uy", "tinh uy", "trung tam", "dieu tra", "an ninh dieu tra", "csdt", "andt", "vien")]
_AGENCY_FILLER = [h.split() for h in (
    "nhan dan", "tinh", "tp", "thanh pho", "phuong", "xa", "huyen", "quan", "khu vuc", "cung cap", "dia phuong",
    "co so", "quan ly", "chuyen an", "kiem tra", "chuc nang", "khoi to", "chuc", "kinh te", "to tung", "cong tac")]
_NATIONAL = re.compile(r"nhà nước|tối cao|chính phủ|^bộ\s+(?!luật)\S|^tổng cục\s|^ủy ban chứng khoán|^ubck|^c0\d\b", _I)
_NOT_AGENCY = re.compile(r"^(?:thủ tướng|tổng thống|bộ luật|trưởng ban|chủ tịch)\b", _I)


def _strip_phrases(tokens: list[tuple[str, str]], phrases: list[list[str]]) -> tuple[list[tuple[str, str]], bool]:
    kept, hit, i = [], False, 0
    ordered = sorted(phrases, key=len, reverse=True)
    while i < len(tokens):
        for phrase in ordered:
            if [t[1] for t in tokens[i:i + len(phrase)]] == phrase:
                i += len(phrase)
                hit = True
                break
        else:
            kept.append(tokens[i])
            i += 1
    return kept, hit


def agency_problem(name: str) -> str:
    """An authority must be national or carry a specific place/name, e.g. 'Công an tỉnh Nghệ An', not 'VKSND tỉnh'."""
    if _NOT_AGENCY.search(name):
        return "NOT_AN_AGENCY"
    if _NATIONAL.search(name):
        return ""
    tokens = [(t, fold(t)) for t in re.split(r"[\s.,()\-–]+", name) if t]
    rest, has_head = _strip_phrases(tokens, _AGENCY_HEADS)
    rest, _ = _strip_phrases(rest, _AGENCY_FILLER)
    if not has_head:
        return "PLACE_OR_NON_AGENCY_AS_AUTHORITY"
    if not any(t[0][:1].isupper() or t[0][:1].isdigit() for t in rest):
        return "AGENCY_WITHOUT_LOCALITY"
    return ""


def endpoint_problem(node: dict, authority_role: bool = False) -> str:
    """Display-name checks for endpoints that cannot identify a real entity on their own."""
    name = (node.get("name") or "").strip()
    kind = node.get("entity_type") or ""
    if not name or is_generic_entity(name):
        return "GENERIC_NAME"
    if re.search(r"(?:\s(?:và|của|tại|&)|[-–&,])$", name, _I):
        return "TRUNCATED_TRAILING_CONJUNCTION"
    if kind == "BOND_ISSUE" and node.get("identity_status") not in ("ARTICLE_GROUNDED", "VERIFIED"):
        return "BOND_NOT_GROUNDED"
    if kind != "PERSON" and name == name.lower() and node.get("identity_status") != "VERIFIED":
        return "LOWERCASE_UNVERIFIED_NAME"
    if kind in AGENCY_TYPES or (authority_role and kind != "PERSON"):
        problem = agency_problem(name)
        if problem:
            return problem
    if kind == "PERSON":
        if _ROLE_WORDS.search(name):
            return "PERSON_NAME_IS_ROLE"
        if not _FULL_NAME.match(name):
            return "PERSON_NAME_NOT_PROPER"
        tokens = name.split()
        if len(tokens) == 2 and tokens[1].lower() in {"văn", "thị", "hữu", "đức", "ngọc", "quang", "xuân"}:
            return "PERSON_NAME_TRUNCATED"
        problem = person_name_problem(name)
        if problem:
            return problem
    elif kind != "BOND_ISSUE":
        if _PLACE_ONLY.match(name) or (fold(name) in PROVINCES and node.get("identity_status") not in ("VERIFIED", "ARTICLE_GROUNDED")):
            return "PLACE_NAME_AS_ORG"
        if re.match(r"^(?:ông|bà|anh|chị)\s", name, _I):
            return "PERSON_AS_ORG"
    return ""


_LEGAL_FORM = {"công", "ty", "ctcp", "cổ", "phần", "tập", "đoàn", "tổng", "ngân", "hàng", "tmcp", "tnhh", "mtv", "jsc",
               "nhóm", "quỹ", "ông", "bà", "anh", "chị", "và", "của", "cùng", "với", "tại", "là"}
_GENERIC_TOKEN_ORG = {"capital", "global", "group", "holding", "holdings", "invest", "investment", "land", "bank", "fund",
                      "partners", "asia", "energy", "power", "tech", "solar", "corp", "corporation", "international",
                      "securities", "finance", "media", "foods", "food", "pharma", "logistics", "resort", "city"}


_ABBREV = {"HĐQT", "HĐTV", "CEO", "TGĐ", "BĐS", "CP", "CK", "CTCK", "CTCP", "TNHH", "MTV", "HOSE", "HNX", "UPCOM", "NHNN",
           "UBND", "UBCKNN", "UBCK", "ĐHĐCĐ", "KCN", "TP", "TP.", "TMCP", "BKS", "VKSND", "TAND", "CFO", "COO", "CTO", "GĐ",
           "PTGĐ", "ĐHCĐ", "NĐT", "DN", "NH", "TCTD", "BCTC", "LNST", "USD", "VND", "VNĐ", "MỚI"}
_SENTENCE_WORDS = {"còn", "hiện", "theo", "trong", "tại", "với", "sau", "trước", "năm", "ngoài", "đồng", "cùng", "riêng",
                   "khi", "do", "về", "phía", "bên", "đối", "nhưng", "tuy", "ngày", "tháng", "hôm", "mới", "gần", "đây",
                   "trên", "dưới", "từ", "cho", "các", "những", "một", "hai", "ba", "này", "đó", "nay", "thì", "là", "được",
                   "bị", "đã", "sẽ", "vừa", "cũng", "nhà", "doanh", "cổ", "đông", "chủ", "tịch", "giám", "đốc", "phó",
                   "thành", "viên", "ủy", "người", "vợ", "chồng", "con", "anh", "chị", "em", "cha", "mẹ", "tân",
                   "nguyên", "cựu", "quyền", "kiêm", "trưởng", "đại", "diện", "lãnh", "đạo", "sáng", "lập", "nhóm",
                   "quỹ", "mã", "cổ phiếu", "phiếu", "ngân", "hàng", "tổng", "công", "ty", "tập", "đoàn", "liên",
                   "bộ", "thứ", "chính", "phủ", "vì", "nếu", "để", "và", "hay", "hoặc", "ở"}


def _positions(text: str, surface: str) -> list[int]:
    out, i = [], text.find(surface) if surface else -1
    while i >= 0:
        out.append(i)
        i = text.find(surface, i + 1)
    return out


def left_truncated(text: str, surface: str, person: bool) -> bool:
    """Every occurrence of the surface is glued to a preceding capitalised name token ('BNP Global', 'Phát An Gia')."""
    hits = _positions(text, surface)
    if not hits:
        return False
    for i in hits:
        m = re.search(r"(\S+)\s$", text[max(0, i - 40):i])
        if not m:
            return False
        token = m.group(1)
        if not token[:1].isupper() or token[-1:] in ".,;:!?)\"”’–-" or token.lower() in _LEGAL_FORM:
            return False
        if token.upper() in _ABBREV or token.lower() in _SENTENCE_WORDS:
            return False
        if person and (token.isupper() or token.lower() in {"ceo", "chủ", "tổng", "giám", "phó"}):
            return False
    return True


VN_SURNAMES = {
    "nguyen", "tran", "le", "pham", "hoang", "huynh", "phan", "vu", "vo", "dang", "bui", "do", "ho", "ngo", "duong", "ly",
    "dao", "doan", "vuong", "trinh", "truong", "lam", "phung", "mai", "to", "ha", "ta", "cao", "luong", "dinh", "quach",
    "luu", "thai", "chau", "la", "kieu", "nghiem", "hua", "diep", "tang", "than", "khuc", "mac", "au", "luc", "chu", "tu",
    "ton", "ong", "bach", "giang", "kim", "lai", "ma", "phi", "quan", "thach", "trieu", "vi", "dam", "dong", "khong", "cu", "tieu", "nong", "hau", "ninh", "lo", "lieu", "tong", "nham", "van", "hong", "son", "khuat", "ung",
    "yen", "giap", "thieu", "lang", "quang", "dien", "hy", "an", "khac", "tiet", "thang", "man", "bang", "sai",
    "ngu", "trang", "lu", "khau", "phuong", "kha", "uong", "danh", "tra", "du", "yang", "miu"}
_VN_LETTERS = re.compile(r"[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]", _I)
PROVINCES = {fold(p) for p in (
    "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương",
    "Bình Phước", "Bình Thuận", "Cà Mau", "Cần Thơ", "Cao Bằng", "Đà Nẵng", "Đắk Lắk", "Đắk Nông", "Điện Biên", "Đồng Nai",
    "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam", "Hà Nội", "Hà Tĩnh", "Hải Dương", "Hải Phòng", "Hậu Giang", "Hòa Bình",
    "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An", "Nam Định",
    "Nghệ An", "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh",
    "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", "Thanh Hóa", "Thừa Thiên Huế", "Huế",
    "Tiền Giang", "TP.HCM", "TPHCM", "Hồ Chí Minh", "Trà Vinh", "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc", "Yên Bái",
    "Hồng Công", "Hồng Kông", "Đông Nam Á", "Việt Nam", "Trung Quốc", "Nhật Bản", "Hàn Quốc", "Singapore", "Thái Lan",
    "Campuchia", "Lào", "Mỹ", "Châu Âu", "Châu Á", "Ấn Độ", "Đài Loan", "Malaysia", "Indonesia", "Philippines", "Úc", "Nga")}


def person_name_problem(name: str) -> str:
    """Vietnamese full names start with a surname; 'Nhật Huy', 'Huệ Vân', 'BĐS Tô Anh Hùng' are truncated/prefixed spans."""
    tokens = name.split()
    if tokens and tokens[0].isupper() and len(tokens[0]) >= 2 and len(tokens) >= 3:
        return "PERSON_NAME_PREFIXED"
    if (len(tokens) == 2 and any(_VN_LETTERS.search(t) for t in tokens)
            and not any(fold(t) in VN_SURNAMES for t in tokens)):
        return "PERSON_NAME_NO_SURNAME"  # 'Nhật Huy', 'Huệ Vân'; 'Miu Lê' (surname last) and 3+ syllable names pass
    return ""


_TITLE_WORDS = {"ông", "bà", "anh", "chị", "chủ", "tổng", "giám", "phó", "thành", "ủy", "cựu", "nguyên", "tân", "ceo", "ts", "ths", "gs", "pgs"}


def right_truncated(text: str, surface: str, node_name: str = "") -> bool:
    """Every occurrence of an organisation surface is glued to a following capitalised name token ('VietinBank Capital').

    A token that already belongs to the displayed node name is not a truncation (the QA span may be shorter than the node)."""
    hits = _positions(text, surface)
    node_tokens = {fold(t) for t in node_name.split()}
    if not hits:
        return False
    for i in hits:
        m = re.match(r"\s(\S+)", text[i + len(surface): i + len(surface) + 40])
        if not m:
            return False
        token = m.group(1).rstrip(".,;:!?)\"”’")
        if not token or not token[:1].isupper() or token[:1] in "(\"“":
            return False
        if token.upper() in _ABBREV or token.lower() in _TITLE_WORDS or token.lower() in _LEGAL_FORM:
            return False
        if fold(token) in VN_SURNAMES:  # 'HĐQT Vinamilk Lê Thành Liêm': a person name follows the organisation
            return False
        if token.isupper() and len(token) <= 5:  # ticker/acronym in apposition, e.g. 'Hòa Phát HPG'
            return False
        if fold(token) in node_tokens:
            return False
    return True


_CHAIR_CUE = re.compile(r"chủ tịch", _I)
_REGIONAL = re.compile(r"(?:tổng giám đốc|giám đốc|\bceo\b)(?:\s+\S+){0,6}?\s+(?:tại|khu vực|ở)\s+(?:việt nam|châu á|đông nam á|"
                       r"nhật bản|apac|châu á - thái bình dương|đông dương)", _I)
_APPOINT_INTENT = re.compile(r"đề cử|ứng cử|ứng viên|dự kiến (?:bổ nhiệm|bầu|đảm nhiệm|giữ)|sẽ (?:giữ|đảm nhiệm|được bổ nhiệm|được bầu|"
                             r"tiếp quản|trở thành|ngồi)|tờ trình|kế nhiệm|chờ phê duyệt|được đề xuất", _I)


_GD = re.compile(r"(?<!tổng )(?<!phó )\bgiám đốc\b", _I)
_CEO_STRONG = re.compile(r"tổng giám đốc|\bceo\b|giám đốc điều hành|\btgđ\b", _I)
_FUNCTION_TITLE = re.compile(r"giám đốc\s+(?:quốc gia|phụ trách|phát triển|kinh doanh|sàn|tài chính|marketing|nhân sự|công nghệ|"
                             r"vận hành|chiến lược|khối|mảng|bộ phận|khu vực|chi nhánh|ban|phòng|nhà máy|dự án|vùng|miền|"
                             r"đối ngoại|truyền thông|thương mại|đầu tư|pháp chế|kỹ thuật|sản xuất|chất lượng|quan hệ|cấp cao|"
                             r"trung tâm|chương trình|thị trường|mua hàng|bán hàng|dịch vụ|hành chính|an ninh|quỹ|danh mục|"
                             r"nghiên cứu|chuyên môn|đào tạo|tín dụng|rủi ro|kiểm soát|hoạt động|quản lý|sáng tạo|sản phẩm|"
                             r"điều phối|khách hàng|ngân hàng (?:bán lẻ|doanh nghiệp|đầu tư)|sở|bệnh viện|trường)\b", _I)
_BOARD_CUE = re.compile(r"hđqt|hđtv|hội đồng quản trị|hội đồng thành viên|thành viên hội đồng|\bboard\b|thành viên độc lập|ủy viên", _I)
_HOLDING = re.compile(r"(?:đang|hiện|vẫn)\s+(?:sở hữu|nắm giữ|nắm)|(?:sở hữu|nắm giữ|nắm)\s+(?:hơn|gần|trên|khoảng)?\s*\d|"
                      r"tỷ lệ sở hữu|từ\s+[\d.,]+\s*%\s+lên|nâng (?:tỷ lệ )?sở hữu|lên\s+[\d.,]+\s*%|cổ đông lớn|"
                      r"tương (?:ứng|đương)\s+[\d.,]+\s*%", _I)
_NOT_OWNER_CONTEXT = re.compile(r"(?:\bcp|cổ phiếu|cổ phần|\bcủa|\btại|hđqt|hđtv|giám đốc|chủ tịch|thành viên|"
                                r"\btgđ|\bceo|kế toán trưởng|\bmã|hose:|hnx:|upcom:)\s*(?:\([^()]{0,20}\)\s*)?$", _I)
_OWN_NOUN = re.compile(r"(?:tỷ lệ|nâng|tăng|giảm|lượng|mức|quyền|hình thức|cơ cấu)\s*$", _I)
_OWNER_GAP = re.compile(r"\s*(?:\([^()]{0,40}\)\s*)?(?:[,–-]\s*)?(?:(?:đơn vị|công ty|hiện|đang|chính|vẫn|cũng|trực tiếp|là|đã)\s+)*", _I)
_OWN_VERB = re.compile(r"(?:đang\s+|hiện\s+)?(?:nắm giữ|sở hữu|nắm)\s", _I)
_ROLE_HOLDER = re.compile(r"(?:ông|bà)\s+([A-ZÀ-Ỹ][^\s,;()]*(?:\s+[A-ZÀ-Ỹ][^\s,;()]*){1,4})\s*,\s*"
                          r"((?:phó\s+)?(?:chủ tịch|tổng giám đốc|giám đốc|ceo|thành viên|ủy viên)[^,;()]{0,60})$", _I)
_RESIGN_LETTER = re.compile(r"đơn (?:xin )?(?:từ nhiệm|thôi|nghỉ)|nhận được đơn|gửi đơn|nộp đơn|xin từ nhiệm", _I)
_RESIGN_EFFECT = re.compile(r"chấp thuận|thông qua việc miễn nhiệm|đã miễn nhiệm|chính thức (?:rời|thôi)|có hiệu lực từ", _I)
_EVENT_DONE = re.compile(r"bị (?:khởi tố|bắt|truy tố|tạm giam|xử phạt|phạt)|đã (?:khởi tố|bắt|truy tố|xử phạt|ra quyết định)|"
                         r"quyết định (?:khởi tố|xử phạt)|ra quyết định", _I)
_EXIT = re.compile(r"thoái (?:toàn bộ|hết|sạch)|bán (?:toàn bộ|hết|sạch)|rời ghế cổ đông|rút (?:toàn bộ|hết) vốn|chuyển nhượng (?:toàn bộ|hết)|"
                   r"không còn (?:sở hữu|nắm giữ|là cổ đông)", _I)
_EXIT_INTENT = re.compile(r"(?:đăng ký|dự kiến|kế hoạch|sẽ|muốn|chủ trương|phương án|đề xuất|xin)\s*(?:\S+\s+){0,2}$", _I)


def _window(text: str, surface: str, left: int = 80, right: int = 140) -> str:
    hits = _positions(text, surface)
    if not hits:
        return text
    i = hits[0]
    return text[max(0, i - left): i + len(surface) + right]


ROLE_PREDICATES = ("CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF")


def _same_person(a: str, b: str) -> bool:
    """Loose name match: spelling variants, missing or swapped tokens of one person's name."""
    a, b = fold(a), fold(b)
    ta, tb = set(a.split()), set(b.split())
    if not ta or not tb or ta <= tb or tb <= ta or a.replace(" ", "") == b.replace(" ", ""):
        return True
    if len(a) == len(b):
        return sum(x != y for x, y in zip(a, b, strict=True)) <= 2
    return False


def role_of_other_person(text: str, subject: str, object_: str) -> bool:
    """Every mention of the organisation is the title of another named person ('bà A, Phó Chủ tịch HĐQT Vingroup,
    ông B, Chủ tịch HĐQT Hòa Phát' must not give B a role at Vingroup)."""
    hits = _positions(text, object_) if object_ else []
    if not hits or not subject:
        return False
    for i in hits:
        holder = _ROLE_HOLDER.search(text[max(0, i - 120):i])
        if holder is None or _same_person(holder.group(1), subject):
            return False
    return True


def evidence_rule(predicate: str, text: str, subject: str, object_: str, subject_kind: str, object_kind: str,
                  subject_name: str = "", object_name: str = "") -> str:
    """Evidence-sentence checks the QA regexes miss; each one encodes an error seen in the dev sample."""
    for surface, kind, node_name in ((subject, subject_kind, subject_name), (object_, object_kind, object_name)):
        if kind not in ("BOND_ISSUE", "PERSON") and surface and left_truncated(text, surface, False):
            return "RULE_LEFT_TRUNCATED_NAME"
        if kind not in ("PERSON", "BOND_ISSUE") and fold(surface or "") in _GENERIC_TOKEN_ORG:
            return "RULE_GENERIC_SINGLE_WORD_ORG"
        if kind not in ("PERSON", "BOND_ISSUE") and surface and right_truncated(text, surface, node_name):
            return "RULE_RIGHT_TRUNCATED_NAME"
    window = _window(text, subject)
    if predicate == "CEO_OF":
        strong = [m for m in _CEO_STRONG.finditer(window)
                  if not re.search(r"\b(?:phó|p\.)\s*$", window[max(0, m.start() - 6):m.start()], _I)]
        plain = [m for m in _GD.finditer(window)
                 if not re.search(r"\b(?:phó|p\.)\s*$", window[max(0, m.start() - 6):m.start()], _I)
                 and not _FUNCTION_TITLE.match(window, m.start())]
        if not strong and not plain:
            return "RULE_NO_HEAD_EXECUTIVE_CUE"
        if _SUB_UNIT.search(window) and not re.search(r"tổng giám đốc\s+(?:công ty|ctcp|tập đoàn|ngân hàng)", window, _I):
            return "RULE_SUB_UNIT_HEAD"
        if _REGIONAL.search(window) and not re.search(r"việt nam|châu á|đông nam á|vietnam|asia", object_ or "", _I):
            return "RULE_REGIONAL_HEAD"
    if predicate == "CHAIR_OF":
        cues = [m for m in _CHAIR_CUE.finditer(window)
                if not re.search(r"\b(?:phó|p\.)\s*$", window[max(0, m.start() - 6):m.start()], _I)]
        if not cues:
            return "RULE_NO_CHAIR_CUE"
    if predicate == "BOARD_MEMBER_OF" and not _BOARD_CUE.search(window):
        return "RULE_BOARD_CUE_MISSING"
    if predicate in ROLE_PREDICATES and subject_kind == "PERSON" and role_of_other_person(text, subject, object_):
        return "RULE_ROLE_OF_OTHER_PERSON"
    if predicate == "OWNS_SHARES_IN" and subject and object_:
        spans = [(i, i + len(subject), "S") for i in _positions(text, subject)]
        spans += [(i, i + len(object_), "O") for i in _positions(text, object_)]
        owners = set()
        for verb in _OWN_VERB.finditer(text):
            if _OWN_NOUN.search(text[max(0, verb.start() - 12):verb.start()]):
                continue  # 'tỷ lệ sở hữu', 'nâng sở hữu': not a clause verb
            for start, end, side in spans:
                if (end <= verb.start() and _OWNER_GAP.fullmatch(text[end:verb.start()])
                        and not _NOT_OWNER_CONTEXT.search(text[max(0, start - 30):start])):
                    owners.add(side)
        if owners == {"O"}:
            return "RULE_OWNERSHIP_REVERSED"
    return ""


def status_rule(predicate: str, text: str, subject: str, status: str) -> str:
    """Status fixes for patterns the QA modality window mislabels (dev sample)."""
    window = _window(text, subject)
    if predicate == "OWNS_SHARES_IN":
        k = window.find(subject) if subject else -1
        after = window[k + len(subject):] if k >= 0 else window
        for cue in _EXIT.finditer(after[:90]):
            if not _EXIT_INTENT.search(after[:cue.start()]) and " cho " not in after[:cue.start()]:
                return "ENDED"
        if status in ("PLANNED", "HISTORICAL") and _HOLDING.search(window):
            return "FACT"
    if predicate in ("CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF") and status == "PLANNED" and not _APPOINT_INTENT.search(window):
        return "FACT"  # PLANNED leaked from a share-registration clause in the same sentence
    if (predicate in ("CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF") and status in ("ENDED", "HISTORICAL")
            and _RESIGN_LETTER.search(window) and not _RESIGN_EFFECT.search(window)):
        return "FACT"
    if predicate in ("PROSECUTED_BY", "SANCTIONED_BY"):
        if status == "HISTORICAL":
            return "FACT"
        if status == "ALLEGED" and _EVENT_DONE.search(window):
            return "FACT"
    return status


EVENT_PREDICATES = {"SANCTIONED_BY", "PROSECUTED_BY"}
TIERS = ("A_CORROBORATED", "B_SINGLE_EVENT", "B_SINGLE_RULE", "C_SINGLE_LLM")


def support_tier(predicate: str, kept: list[dict], source_articles: int) -> str:
    """Corroboration tier of an edge (precision differs strongly by tier in the blind samples).

    A: the triple is stated in >=2 articles (before or after the gate) or a rule and the LLM both extracted it;
    B: one statement, but an event predicate with a named authority, or extracted by a structural rule;
    C: one LLM-only statement."""
    methods = {k["method"] for k in kept}
    articles = {k["article_id"] for k in kept}
    rule = bool(methods & {"RULE", "pattern+qwen3.5:9b"})
    if len(articles) >= 2 or source_articles >= 2 or (rule and "LLM" in methods) or "pattern+qwen3.5:9b" in methods:
        return "A_CORROBORATED"
    if predicate in EVENT_PREDICATES:
        return "B_SINGLE_EVENT"
    if rule:
        return "B_SINGLE_RULE"
    return "C_SINGLE_LLM"


STATUS_PRECEDENCE = ("ENDED", "FACT", "HISTORICAL", "PLANNED", "ALLEGED", "UNKNOWN")


def _pick(statuses) -> str:
    present = set(statuses)
    return next((st for st in STATUS_PRECEDENCE if st in present), min(present))


def latest_status(rows: list[dict]) -> str:
    """One status per article (explicit ENDED > FACT > HISTORICAL > PLANNED > ALLEGED), then the newest dated article wins.

    Undated articles only decide when nothing is dated. MIXED is never displayed: the annotators judged it wrong
    whenever the passages did not really disagree, and the per-evidence statuses stay in `factual_statuses`."""
    per_article: dict[str, dict] = {}
    for row in rows:
        item = per_article.setdefault(row.get("article_id") or row.get("evidence_id") or str(id(row)), {"date": row["date"], "statuses": []})
        item["statuses"].append(row["status"])
        item["date"] = max(item["date"], row["date"])
    articles = [(a["date"], _pick(a["statuses"])) for a in per_article.values()]
    dated = [x for x in articles if x[0]]
    if dated:
        newest = max(day for day, _ in dated)
        return _pick(st for day, st in dated if day == newest)
    return _pick(st for _, st in articles)


# ----------------------------------------------------------------------------- gate
def gate(snapshot: Path, policy: str = "clean", pipeline: Path = PIPELINE, er_db: Path = ER_DB,
         post_rules: bool = True, tiers: set[str] | None = None) -> dict:
    snapshot = snapshot.resolve()
    active = OUT / "ACTIVE.txt"
    if active.exists() and Path(active.read_text(encoding="utf-8-sig").strip()).resolve() == snapshot:
        raise ValueError("Refusing to gate the active final-project snapshot; copy it first")
    if "frozen" in snapshot.parts:
        raise ValueError("Refusing to modify a frozen snapshot; copy it first")
    target = snapshot / "derived" / "unified.sqlite"
    if not target.exists():
        raise FileNotFoundError(target)
    tolerated = POLICIES[policy]
    with closing(_ro(target)) as db:
        db.row_factory = sqlite3.Row
        if db.execute("SELECT 1 FROM sqlite_master WHERE name='evidence_gate_log'").fetchone():
            raise ValueError("This copy has already been gated; start from a fresh copy")
        # Snapshots assembled by vckg.kg carry each sentence's QA verdicts (joined exactly before any endpoint rewrite);
        # older snapshots fall back to re-matching verdicts by span and names.
        exact = "qa_verdicts" in {r[1] for r in db.execute("PRAGMA table_info(evidence)")}
    index = {} if exact else load_qa_index(pipeline)
    with closing(_ro(target)) as db:
        db.row_factory = sqlite3.Row
        canon = Canon(db, er_db)
        nodes = {row["node_id"]: dict(row) for row in db.execute("SELECT * FROM nodes")}
        edges = {row["edge_uid"]: dict(row) for row in db.execute("SELECT * FROM edges")}
        evidence = [dict(row) for row in db.execute("SELECT * FROM evidence")]
        before = {"nodes": len(nodes), "edges": len(edges), "evidence": len(evidence),
                  "relation_types": len({e["predicate"] for e in edges.values()})}

    ev_log, kept_by_edge = [], defaultdict(list)
    match_stats, reason_stats = Counter(), Counter()
    for row in evidence:
        edge = edges[row["edge_uid"]]
        legacy = any(t in (row.get("source_edge_uids") or "") for t in LEGACY_TIERS)
        if exact:
            verdicts = json.loads(row["qa_verdicts"] or "[]")
            how = "EXACT" if verdicts else "NO_QA_VERDICT"
        else:
            verdicts, how = match_verdicts(index, (row["article_id"], int(row["evidence_start"]), int(row["evidence_end"])),
                                           edge["predicate"], nodes[edge["subject_id"]], nodes[edge["object_id"]], canon)
        match_stats[how] += 1
        if legacy and not verdicts:
            reason = ""
            how = "LEGACY_OFFICIAL"
        elif not verdicts:
            reason = how
        else:
            reasons = [verdict_reason(q, tolerated, edge, canon) for q in verdicts]
            reason = next((r for r in reasons if r), "")
        status = row["factual_status"] or edge["factual_status"]
        if not reason and verdicts:
            corrected = [q["corrections"].get("factual_status") for q in verdicts if q["corrections"].get("factual_status")]
            if corrected:
                status = corrected[0]
        if not reason and status == "MIXED" and verdicts:
            status = next((q["final_status"] for q in verdicts if q["final_status"]), verdicts[0]["label"]) or status
        if not reason and status == "DENIED":
            reason = "DENIED_STATUS"
        if not reason and post_rules:
            subject_node, object_node = nodes[edge["subject_id"]], nodes[edge["object_id"]]
            q0 = verdicts[0] if verdicts else {}
            # QA surfaces follow the candidate orientation; map them onto the edge orientation
            if q0 and edge["predicate"] not in SYMMETRIC and (canon(q0["subject_id"]) == edge["object_id"]
                                                               or q0["corrections"].get("direction") == "SWAP"):
                subject_surface, object_surface = q0["object"], q0["subject"]
            else:
                subject_surface = q0.get("subject") or subject_node["name"]
                object_surface = q0.get("object") or object_node["name"]
            text = row["evidence_text"] or ""
            reason = evidence_rule(edge["predicate"], text, subject_surface, object_surface,
                                   subject_node["entity_type"], object_node["entity_type"],
                                   subject_node["name"], object_node["name"])
            if not reason:
                status = status_rule(edge["predicate"], text, subject_surface, status)
        reason_stats[reason or "KEPT"] += 1
        day = best_date(row.get("published_at"), row.get("source_url"))
        ev_log.append((row["evidence_id"], row["edge_uid"], int(not reason), reason, how,
                       json.dumps([{k: q[k] for k in ("decision", "qclass", "semantic_code", "hard_failed", "chunk")}
                                   for q in verdicts], ensure_ascii=False)))
        if not reason:
            kept_by_edge[row["edge_uid"]].append({"evidence_id": row["evidence_id"], "status": status,
                                                  "date": day.isoformat() if day else "",
                                                  "article_id": row["article_id"],
                                                  "method": row.get("extraction_method") or ""})

    edge_log, edge_reason_stats = [], Counter()
    final_edges: dict[str, dict] = {}
    for uid, edge in edges.items():
        kept = kept_by_edge.get(uid, [])
        reason = "" if kept else "NO_SUPPORTING_EVIDENCE"
        if not reason and post_rules:
            for side in ("subject_id", "object_id"):
                authority = side == "object_id" and edge["predicate"] in AUTHORITY_OBJECT
                problem = endpoint_problem(nodes[edge[side]], authority)
                if problem:
                    reason = f"ENDPOINT_{problem}"
                    break
        if not reason and edge["subject_id"] == edge["object_id"]:
            reason = "SELF_LOOP"
        new_status = latest_status(kept) if kept else edge["factual_status"]
        tier = support_tier(edge["predicate"], kept, int(edge["article_count"] or 0)) if kept else ""
        if not reason and tiers is not None and tier not in tiers:
            reason = f"TIER_{tier}"
        edge_reason_stats[reason or "KEPT"] += 1
        edge_log.append((uid, int(not reason), reason, edge["factual_status"], new_status,
                         len(kept), edge["evidence_count"]))
        if not reason:
            final_edges[uid] = {"status": new_status, "kept": kept, "tier": tier}

    stamp = datetime.now().astimezone().isoformat(timespec="seconds")
    temporary = target.with_name("unified.gate-building.sqlite")
    if temporary.exists():
        raise FileExistsError(temporary)
    shutil.copy2(target, temporary)
    try:
        with closing(sqlite3.connect(temporary)) as db:
            db.execute("CREATE TABLE evidence_gate_log(evidence_id TEXT PRIMARY KEY, edge_uid TEXT NOT NULL, kept INTEGER NOT NULL,"
                       " reason TEXT NOT NULL, match TEXT NOT NULL, qa_verdicts TEXT NOT NULL)")
            db.execute("CREATE TABLE edge_gate_log(edge_uid TEXT PRIMARY KEY, kept INTEGER NOT NULL, reason TEXT NOT NULL,"
                       " old_status TEXT, new_status TEXT, kept_evidence INTEGER, old_evidence INTEGER)")
            db.execute("CREATE TABLE gate_meta(key TEXT PRIMARY KEY, value TEXT)")
            db.executemany("INSERT INTO evidence_gate_log VALUES(?,?,?,?,?,?)", ev_log)
            db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
            db.executemany("INSERT INTO edge_gate_log VALUES(?,?,?,?,?,?,?)", edge_log)
            db.executemany("INSERT INTO gate_meta VALUES(?,?)", [("version", VERSION), ("policy", policy),
                                                                ("post_rules", str(post_rules)), ("built_at", stamp),
                                                                ("tiers", ",".join(sorted(tiers)) if tiers else "ALL")])
            db.execute("CREATE TEMP TABLE keep_ev(evidence_id TEXT PRIMARY KEY)")
            db.executemany("INSERT INTO keep_ev VALUES(?)", [(item["evidence_id"],) for e in final_edges.values() for item in e["kept"]])
            db.execute("CREATE TEMP TABLE keep_edge(edge_uid TEXT PRIMARY KEY)")
            db.executemany("INSERT INTO keep_edge VALUES(?)", [(uid,) for uid in final_edges])
            db.execute("DELETE FROM evidence WHERE evidence_id NOT IN (SELECT evidence_id FROM keep_ev)")
            db.execute("DELETE FROM edges WHERE edge_uid NOT IN (SELECT edge_uid FROM keep_edge)")
            status_of = {item["evidence_id"]: item["status"] for e in final_edges.values() for item in e["kept"]}
            db.executemany("UPDATE evidence SET factual_status=? WHERE evidence_id=?", [(s, i) for i, s in status_of.items()])
            db.executemany("UPDATE edges SET factual_status=?, evidence_count=?, article_count=?, factual_statuses=? WHERE edge_uid=?", [
                (e["status"], len(e["kept"]), len({k["article_id"] for k in e["kept"]}),
                 json.dumps(sorted({k["status"] for k in e["kept"]})), uid) for uid, e in final_edges.items()])
            db.executemany("UPDATE edges SET support_tier=? WHERE edge_uid=?", [(e["tier"], uid) for uid, e in final_edges.items()])
            db.execute("DELETE FROM nodes WHERE NOT EXISTS (SELECT 1 FROM edges WHERE subject_id=nodes.node_id OR object_id=nodes.node_id)")
            analysis = _network_metrics(db)
            after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                     "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                     "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                     "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                     "by_predicate": dict(db.execute("SELECT predicate,count(*) FROM edges GROUP BY 1 ORDER BY 2 DESC").fetchall()),
                     "by_status": dict(db.execute("SELECT factual_status,count(*) FROM edges GROUP BY 1 ORDER BY 2 DESC").fetchall()),
                     "by_identity": dict(db.execute("SELECT identity_status,count(*) FROM nodes GROUP BY 1 ORDER BY 2 DESC").fetchall())}
            db.commit()
        os.replace(temporary, target)
    finally:
        if temporary.exists():
            temporary.unlink()

    summary = {"version": VERSION, "policy": policy, "post_rules": post_rules, "built_at": stamp,
               "tiers": sorted(tiers) if tiers else "ALL",
               "by_tier": dict(Counter(e["tier"] for e in final_edges.values()).most_common()),
               "before": before, "after": after, "analysis": analysis,
               "evidence_match": dict(match_stats), "evidence_reasons": dict(reason_stats.most_common()),
               "edge_reasons": dict(edge_reason_stats.most_common()),
               "quality_note": "Gate output only; precision must be measured on an independent labelled sample."}
    folder = snapshot / "derived"
    metrics_path = folder / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8")) if metrics_path.exists() else {}
    metrics.update({"snapshot_id": f"{snapshot.name}-unified", "node_count": after["nodes"], "edge_count": after["edges"],
                    "display_edge_count": after["edges"], "evidence_count": after["evidence"],
                    "relation_types": after["relation_types"], "analysis": analysis,
                    "evidence_gate": {"version": VERSION, "policy": policy, "post_rules": post_rules,
                                      "tiers": sorted(tiers) if tiers else "ALL"}})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "evidence_gate_metrics.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def copy_snapshot(source: Path, name: str) -> Path:
    destination = OUT / name
    if destination.exists():
        raise FileExistsError(destination)
    shutil.copytree(source, destination, ignore=shutil.ignore_patterns("*.sqlite-wal", "*.sqlite-shm", "_app_copy"))
    for stale in ("lowercase_prune_edges.csv", "lowercase_prune_nodes.csv", "lowercase_prune_orphans.csv"):
        (destination / "derived" / stale).unlink(missing_ok=True)
    return destination


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="snapshot to copy (never modified)")
    parser.add_argument("--name", required=True, help="new snapshot folder name under data/final_project")
    parser.add_argument("--policy", choices=sorted(POLICIES), default="clean")
    parser.add_argument("--no-post-rules", action="store_true")
    parser.add_argument("--tiers", help="comma list of support tiers to keep, e.g. A_CORROBORATED,B_SINGLE_EVENT,B_SINGLE_RULE")
    parser.add_argument("--er-db", type=Path, default=ER_DB, help="ER v2 er_v2.sqlite that built the source snapshot")
    args = parser.parse_args()
    if not args.er_db.exists():
        raise SystemExit(f"ER database not found: {args.er_db}")
    copy = copy_snapshot(args.source, args.name)
    tiers = set(args.tiers.split(",")) if args.tiers else None
    if tiers and not tiers <= set(TIERS):
        raise SystemExit(f"unknown tier in {sorted(tiers)}; choose from {TIERS}")
    print(json.dumps(gate(copy, args.policy, er_db=args.er_db, post_rules=not args.no_post_rules, tiers=tiers), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
