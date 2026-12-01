"""Edge rules of ``precision-filter-v2`` that look at endpoint names and a few weak relation types.

Written from the error notes of the labelled samples test3-test6 (all DEV now), so the effect must be measured on a
fresh sample. Each rule returns a reason code, or '' when the edge passes:

* ``PF_AGENCY_WITHOUT_PLACE``   a local authority with no place in its name ("Sở Xây dựng", "Văn phòng cơ quan cảnh sát
  điều tra", "HĐND tỉnh"): it cannot identify one agency. National bodies ("tối cao", "Nhà nước", "Bộ ...") pass.
* ``PF_GENERIC_ORG_NAME_V2``    an organisation named only by generic sector or region words ("Công ty BĐS", "Tập đoàn
  Công nghiệp", "CTCP Thiết bị", "Uỷ ban", "ngân hàng thương mại Việt Nam"); national groups "Tập đoàn ... Việt Nam" pass.
* ``PF_BOND_ISSUER_IS_PERSON``  a person cannot issue a bond lot.
* ``PF_BOND_FACE_VALUE_AS_LOT`` a bond "lot" under 10 billion VND without a lot code: the amount is the face value of one
  bond (100 triệu đồng), not a lot.
* ``PF_PERSON_NAME_ABBREVIATED`` a person written with an initial ("Nguyễn Đình H", "Christopher E").
* ``PF_PERSON_AS_ORG``          an organisation node that is a cut person name ("Nguyễn Thị").
* ``PF_AUTHORITY_IS_GOVERNMENT_OR_DECREE`` the sanctioning side is "Chính phủ" or a legal document, not the agency.
* ``PF_C_ACQUIRED``             an acquisition stated only by the LLM in one sentence (in the labelled samples most
  of them were share purchases of a project or a product, or the seller read as the buyer).
"""
from __future__ import annotations

import re

from vckg.kg.gate import PROVINCES
from vckg.kg.precision import fold

AGENCY = {"GOVERNMENT_AGENCY", "REGULATOR"}
COMPANY = {"ORGANIZATION", "BANK"}
AUTHORITY_ROLE = {"SANCTIONED_BY", "PROSECUTED_BY"}
_I = re.IGNORECASE

_LOCAL_HEAD = re.compile(r"^(?:sở|chi cục|công an|văn phòng cơ quan cảnh sát|cơ quan cảnh sát|cơ quan csđt|phòng cảnh sát|"
                         r"phòng|ubnd|hđnd|ủy ban nhân dân|uỷ ban nhân dân|hội đồng nhân dân|tand|tòa án nhân dân|"
                         r"toà án nhân dân|vksnd|viện ksnd|viện kiểm sát nhân dân|thanh tra sở|thanh tra tỉnh|đội|"
                         r"ban quản lý|cục thuế|thuế|cục hải quan|kho bạc|uỷ ban|ủy ban|văn phòng)\b", _I)
_NATIONAL = re.compile(r"tối cao|trung ương|nhà nước|chính phủ|quốc gia|bộ công an|bộ tài chính|chứng khoán|\bc0\d|"
                       r"doanh nghiệp lớn", _I)
_PLACE_WORD = re.compile(r"\b(?i:tỉnh|thành phố|tp\.?|huyện|quận|thị xã|thị trấn|phường|xã|khu vực|tx\.?|số)\s*[A-ZĐÀ-Ỹ0-9]")
_PLACES = PROVINCES | {fold(x) for x in ("hcm", "tphcm", "hà nội", "đà nẵng", "hải phòng", "cần thơ", "sài gòn", "thủ đức")}

_HEAD = re.compile(r"^(?:công ty cổ phần|công ty tnhh mtv|công ty tnhh|công ty cp|công ty|ctcp|tập đoàn|tổng công ty|"
                   r"ngân hàng tmcp|ngân hàng thương mại|ngân hàng|doanh nghiệp|dn|nhà thầu|quỹ|uỷ ban|ủy ban|hiệp hội|"
                   r"quốc gia|các|một)\b\s*", _I)
_GENERIC_WORDS = {"bds", "thep", "nhua", "duoc", "dien", "nuoc", "logistics", "ceo", "my", "lon", "nho", "con", "me", "tmcp"}
_GENERIC_PHRASES = sorted({fold(p) for p in (
    "bất động sản", "xây dựng", "đầu tư", "thương mại", "dịch vụ", "sản xuất", "năng lượng", "dầu khí", "tài chính",
    "chứng khoán", "bảo hiểm", "du lịch", "công nghệ", "thực phẩm", "khoáng sản", "vận tải", "viễn thông", "nông nghiệp",
    "thủy sản", "xi măng", "cao su", "dệt may", "giáo dục", "y tế", "truyền thông", "quảng cáo", "phân phối", "bán lẻ",
    "xuất nhập khẩu", "hàng không", "cảng biển", "điện lực", "môi trường", "phát triển", "quản lý", "tư vấn", "kỹ thuật",
    "hạ tầng", "đô thị", "nhà ở", "cổ phần", "doanh nghiệp", "tư nhân", "nước ngoài", "quốc tế", "châu á", "châu âu",
    "châu phi", "đông nam á", "tây á", "đông phi", "nhật bản", "hàn quốc", "trung quốc", "việt nam", "khu vực",
    "địa phương", "liên quan", "thành viên", "chuyên gia", "đối tác", "thiết bị", "công nghiệp", "ngân hàng")},
    key=len, reverse=True)
_NATIONAL_GROUP_HEADS = ("tập đoàn", "tổng công ty", "ngân hàng tmcp")
_AMOUNT = re.compile(r"(\d[\d.,]*)\s*(triệu|tỷ)\s*đồng", _I)
_BOND_CODE = re.compile(r"\b[A-Z]{2,5}\d{4,6}\b")
_SURNAMES = {fold(s) for s in ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý", "Đinh", "Trịnh", "Mai", "Trương", "Đoàn", "Lâm"]}
_MIDDLE = {fold(s) for s in ["Văn", "Thị", "Hữu", "Đức", "Ngọc", "Quang", "Xuân", "Minh", "Thanh", "Thành", "Đình", "Công", "Duy"]}
_DOCUMENT = re.compile(r"^(?:chính phủ|nghị định|quyết định|thông tư|luật)\b", _I)


def has_place(name: str) -> bool:
    if _PLACE_WORD.search(name):
        return True
    key = f" {fold(name)} "
    return any(f" {place} " in key for place in _PLACES)


def only_generic_words(text: str) -> bool:
    """True when the text is nothing but sector/region phrases ("Công nghiệp", "thương mại Việt Nam")."""
    key = fold(text)
    for phrase in _GENERIC_PHRASES:
        key = re.sub(rf"\b{re.escape(phrase)}\b", " ", key)
    return all(word in _GENERIC_WORDS for word in key.split())


def generic_org(name: str) -> bool:
    name = name.strip()
    head = _HEAD.match(name)
    rest = name[head.end():] if head else name
    if not rest.strip():
        return bool(head)
    national = (head is not None and head.group(0).lower().startswith(_NATIONAL_GROUP_HEADS) and name[:1].isupper()
                and re.search(r"việt nam$", name, _I) is not None)
    return bool(head or name[:1].islower()) and only_generic_words(rest) and not national


def name_reason(predicate: str, tier: str, subject: dict, object_: dict) -> str:
    for side, node in (("subject", subject), ("object", object_)):
        name, kind, identity = (node.get("name") or "").strip(), node.get("entity_type") or "", node.get("identity_status")
        authority = side == "object" and predicate in AUTHORITY_ROLE
        if (kind in AGENCY or authority) and _LOCAL_HEAD.match(name) and not _NATIONAL.search(name) and not has_place(name):
            return "PF_AGENCY_WITHOUT_PLACE"
        if kind in COMPANY and identity != "VERIFIED" and generic_org(name):
            return "PF_GENERIC_ORG_NAME_V2"
        tokens = name.replace(".", " ").split()
        if kind == "PERSON" and len(tokens) >= 2 and len(tokens[-1]) == 1 and tokens[-1].isupper():
            return "PF_PERSON_NAME_ABBREVIATED"
        if kind in COMPANY and identity != "VERIFIED" and len(tokens) == 2 and fold(tokens[0]) in _SURNAMES \
                and fold(tokens[1]) in _MIDDLE:
            return "PF_PERSON_AS_ORG"
    if predicate == "ISSUED_BOND":
        if subject.get("entity_type") == "PERSON":
            return "PF_BOND_ISSUER_IS_PERSON"
        amount = _AMOUNT.search(object_.get("name") or "")
        if amount and not _BOND_CODE.search(object_["name"]):
            value = float(amount.group(1).replace(".", "").replace(",", "."))
            if (value if amount.group(2).lower() == "tỷ" else value / 1000) < 10:
                return "PF_BOND_FACE_VALUE_AS_LOT"
    if predicate in AUTHORITY_ROLE and _DOCUMENT.match((object_.get("name") or "").strip()):
        return "PF_AUTHORITY_IS_GOVERNMENT_OR_DECREE"
    if predicate == "ACQUIRED" and tier == "C_SINGLE_LLM":
        return "PF_C_ACQUIRED"
    return ""
