"""Graph stage ``bonds``: every ISSUED_BOND edge rebuilt from the article text, one node per bond lot.

The old bond edges came from the general relation pipeline and named a lot by gluing its facts together ("Trái phiếu
Thái Sơn 4.000tỷđồng kỳ hạn 24 tháng rate12 ..."), took the face value of one bond for the size of the lot, split one
code over several nodes and kept repurchases, conversions and market totals. This stage replaces them:

1. drop every ISSUED_BOND edge, its evidence and the BondIssue nodes (issuers left with no edge go too);
2. read the cleared-source articles in staging that mention a bond (``bond_text``) and keep a sentence only when it
   says that a named company issues, offers or raises a bond (not a repurchase, maturity, conversion, adviser, market
   total, government or foreign sovereign bond);
3. the issuer is the organisation written right before the verb (``X đã phát hành``, ``được X phát hành``) or after
   ``trái phiếu ... của X``: an existing graph organisation (a bare ticker only with ticker context or the full name
   in the same article), or a legal name printed in the article (``CTCP ...``, ``Công ty TNHH ...``), also when the
   sentence uses its short form. Pronouns (``doanh nghiệp này``) are never resolved;
4. a lot with a printed code is one node for every article that prints the code; a lot without a code needs a size
   plus a term, rate or date (AGENTS rule) and is merged across articles only by issuer + size + full issue date;
5. lot facts go to ``bond_issues`` (size, face value, term, rate, dates, kind); every decision goes to ``bond_log``.

Status: FACT when a sentence reports the issue as done, PLANNED when it is only a plan. Tier: A_CORROBORATED when two
or more articles support the edge, else B_SINGLE_EVENT.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path

from vckg.entity_linking.generic import is_generic_entity
from vckg.entity_linking.normalize import fold, normalize_name, slugify
from vckg.entity_resolution.core import best_date
from vckg.kg import bond_text as bt
from vckg.kg.schema import OUT, copy_snapshot
from vckg.kg.schema import network_metrics as _network_metrics

VERSION = "bond-issue-v1"
METHOD = "RULE:bond-issue-v1"
ROOT = Path(__file__).resolve().parents[3]
STAGING = ROOT / "data" / "staging" / "staging.sqlite"
SOURCES = ("cafef", "vietstock")
ISSUER_TYPES = {"ORGANIZATION", "BANK"}
GROUNDED = {"VERIFIED", "EXTERNAL_VERIFIED", "ARTICLE_GROUNDED"}
NOT_ISSUERS = {fold(x) for x in (
    "HNX", "HOSE", "UPCoM", "VBMA", "Sở Giao dịch Chứng khoán Hà Nội", "Sở Giao dịch Chứng khoán TP.HCM", "VSDC", "VSD",
    "Ủy ban Chứng khoán Nhà nước", "Kho bạc Nhà nước", "Bộ Tài chính", "Chính phủ", "Ngân hàng Nhà nước", "FiinRatings",
    "VIS Rating", "Moody's", "S&P", "Fitch", "Pakistan", "Trung Quốc", "Mỹ", "Nhật Bản", "Hàn Quốc", "Sri Lanka", "Ấn Độ",
    "Indonesia", "Thái Lan", "Philippines", "Malaysia", "Ukraine", "Nga", "Argentina", "Ai Cập", "Thổ Nhĩ Kỳ", "Hy Lạp",
    "Italy", "Anh", "Pháp", "Đức", "Việt Nam", "Evergrande", "Hà Nội", "TP.HCM", "Thành phố Hồ Chí Minh")}

_TOKEN = re.compile(r"[^\W_]+(?:[&.'][^\W_]+)*")
_LEGAL = re.compile(r"(?:Tổng [Cc]ông ty(?: [Cc]ổ phần| CP)?|Công ty [Cc]ổ phần|Công ty CP|Công ty TNHH(?: MTV| Một thành viên| Hai thành viên trở lên)?|"
                    r"Công ty [Tt]ài chính(?: TNHH)?|CTCP|Cty CP|Ngân hàng TMCP|Ngân hàng Thương mại Cổ phần|Ngân hàng|Tập đoàn)\s+")
_STOP_LOWER = {"đã", "vừa", "có", "là", "được", "với", "cho", "tại", "của", "trong", "từ", "vào", "ngày", "để", "khi", "mới",
               "cũng", "này", "cùng", "sau", "trước", "theo", "lô", "trái", "mã", "hơn", "gần", "thì", "đang", "sẽ", "còn",
               "dự", "kế", "muốn", "chuẩn", "lên", "tiếp", "liên",
               "thuộc", "do", "bởi", "về", "trên", "dưới", "nhằm", "qua", "tổng", "giá", "quy", "kỳ", "lãi", "năm", "tháng",
               "mua", "bán", "nắm", "sở", "góp", "vốn", "đầu", "rót", "hút", "chính", "báo", "lần", "đợt", "riêng", "ra"}
_STOP_PAIRS = {("thông", "báo"), ("thông", "qua"), ("công", "bố"), ("phát", "hành"), ("huy", "động"), ("chào", "bán"),
               ("hoàn", "tất"), ("thành", "công"), ("vừa", "qua"), ("cho", "biết"), ("kinh", "doanh")}


def _stop_pair(text: str, tok: re.Match) -> bool:
    nxt = re.match(r"\s+([^\W_]+)", text[tok.end():tok.end() + 20])
    return bool(nxt) and (tok.group(), nxt.group(1)) in _STOP_PAIRS


_TAIL_OK = {"tư", "tế", "vụ", "mại", "triển", "sản", "xuất", "dựng", "lượng", "hội", "khoán", "nghiệp", "nghệ", "thị", "lịch",
            "sạn", "tải", "khẩu", "lực", "khí", "phẩm", "liệu", "dụng", "hiểm", "dưỡng", "trúc", "hợp", "thác", "hóa", "chính"}
_KEEP_LOWER = {"tư", "tế", "vụ", "mại", "triển", "động", "sản", "xuất", "dựng", "lượng", "hội", "ở", "và", "khoán", "nghiệp",
               "nghệ", "thị", "lịch", "sạn", "tải", "khẩu", "nhập", "điện", "phẩm", "thông", "lực", "khí", "dầu", "sắt", "thép",
               "máy", "nước", "phố", "cảng", "biển", "hàng", "không", "phần", "hạn", "nhiệm", "hữu", "doanh", "kinh", "mỏ",
               "chất", "liệu", "dụng", "trí", "học", "y", "dược", "nghỉ", "dưỡng", "sinh", "thái", "trúc", "kiến", "an",
               "ninh", "quốc", "gia", "bảo", "hiểm", "chính", "xanh", "mới", "lớn", "nhỏ", "đô"}
_GAP_BAD = re.compile(r"[.;:,]|\b(?:này|đó|mua|nắm giữ|sở hữu|tư vấn|thu xếp|đại lý|bảo lãnh|lưu ký|cho|của|và|trong khi|"
                      r"sau khi|khi|nhưng|còn lại|trong đó|cùng với|thay|giúp|hỗ trợ|đầu tư vào|góp vốn)\b", re.IGNORECASE)
_BEFORE_BAD = re.compile(r"(?:của|cho|từ|với|và|mua|bởi|tại|thay|giúp|công ty con|công ty mẹ|cổ đông)\s*$", re.IGNORECASE)
_AUTHORITY = re.compile(r"Ngân hàng (?:Nhà nước|Thế giới|Trung ương|Phát triển Châu Á)|Ngân hàng Chính sách", re.IGNORECASE)
RELATED_LINK = re.compile(r"^\s*[-–•]?\s*\d{2}-\d{2}-\d{4}")   # CafeF "tin liên quan" lines: another article's title
_TICKER_CONTEXT = r"(?:HOSE|HNX|UPCoM|UPCOM|mã|cổ phiếu|mã chứng khoán|mã CK)\s*:?\s*{t}\b"


# ---------------------------------------------------------------------------------------------- sentences
def sentences(text: str) -> list[tuple[int, int, str]]:
    """Paragraphs, then sentence ends followed by an upper-case letter, quote or bracket (str.isupper, not a range)."""
    out = []
    for para in re.finditer(r"[^\n]+", text):
        start, body = para.start(), para.group()
        cut = 0
        for m in re.finditer(r"[.!?…]+\s+", body):
            nxt = body[m.end():m.end() + 1]
            prev = body[max(0, m.start() - 3):m.start()]
            if nxt and (nxt.isupper() or nxt in "\"“(") and not re.search(r"\b(?:TP|Tp|St|Mr|Ms|Dr|ThS|TS|PGS|GS)$", prev):
                out.append((start + cut, start + m.start() + 1, body[cut:m.start() + 1].strip()))
                cut = m.end()
        if body[cut:].strip():
            out.append((start + cut, start + len(body), body[cut:].strip()))
    return out


# ---------------------------------------------------------------------------------------------- names
def legal_names(text: str) -> list[tuple[int, int, str]]:
    """``CTCP Đầu tư Nam Long``, ``Công ty TNHH Dịch vụ và Tư vấn Xây dựng Anh Quân``: legal form + capitalised name
    (Vietnamese words of a name may be lower case after a capitalised one; the name ends on a capitalised word)."""
    out = []
    for m in _LEGAL.finditer(text):
        tokens = list(_TOKEN.finditer(text, m.end(), min(len(text), m.end() + 160)))
        end, last_cap, lower_run, prev_end = None, None, 0, m.end()
        for tok in tokens:
            between = text[prev_end:tok.start()]
            if between.strip() not in ("", "-", "–", "&") or "\n" in between:
                break
            w = tok.group()
            if w[0].isupper() or w[0].isdigit():
                last_cap, lower_run = tok, 0
            elif (w in _STOP_LOWER and w not in _KEEP_LOWER) or _stop_pair(text, tok):
                break
            elif last_cap is not None and lower_run < 3 and (w in _KEEP_LOWER or len(w) <= 5):
                lower_run += 1
            else:
                break
            prev_end = tok.end()
            if last_cap is not None and len(text[m.start():last_cap.end()].split()) > 14:
                break
        if last_cap is not None:
            end = last_cap.end()
            tail = re.match(r"\s+([^\W\d_]+)", text[end:end + 20])
            if tail and tail.group(1) in _TAIL_OK:   # "Điện lực", "Đầu tư": a name may end on the second syllable
                end += tail.end()
            nxt = re.match(r"\s+([^\W\d_]+)(?:\s+([^\W\d_]+))?", text[end:end + 40])
            if nxt and nxt.group(1).islower() and nxt.group(1) not in _STOP_LOWER and (nxt.group(1), nxt.group(2)) not in _STOP_PAIRS:
                continue   # "CTCP Tổng hợp Thế giới xanh": the name goes on in lower case, its end is unknown
            surface = " ".join(text[m.start():end].split())
            if normalize_name(surface) and not is_generic_entity(surface):
                out.append((m.start(), end, surface))
    return out


def _parse_aliases(raw: str | None) -> list[str]:
    if not raw:
        return []
    try:
        values = json.loads(raw)
        return [v for v in values if isinstance(v, str)] if isinstance(values, list) else []
    except json.JSONDecodeError:
        return [x for x in raw.split("|") if x.strip()]


_FORMS = (("tong cong ty", "TCT"), ("cong ty tnhh", "TNHH"), ("cong ty co phan", "CP"), ("cong ty cp", "CP"), ("ctcp", "CP"),
          ("cty cp", "CP"), ("ngan hang", "NH"), ("tap doan", "TD"), ("cong ty tai chinh", "TC"))


def form_class(surface: str) -> set[str]:
    key = " " + fold(surface) + " "
    return {label for word, label in _FORMS if f" {word} " in key}


def _has_marks(text: str) -> bool:
    return fold(text) != " ".join(re.sub(r"[^\w\s&]", " ", text.lower()).split())


def accent_compatible(span: str, g: Gazetteer, key: tuple[str, ...], node: str) -> bool:
    """Folding drops the marks, so "Hưng Vượng" and "Hùng Vương" share a key: a marked span must equal a marked surface."""
    if not _has_marks(span):
        return True
    return " ".join(span.lower().split()) in g.accented.get((key, node), set())


_CLAUSE_OPENERS = {"Tập", "Đoàn", "Ngân", "Hàng", "Công", "Ty", "Tổng", "Nhóm", "Hãng", "Quỹ", "Chủ", "Theo", "Trong", "Ngoài",
                   "Cụ", "Tại", "Sau", "Trước", "Còn", "Đồng", "Với", "Riêng", "Ngày", "Tháng", "Năm", "Đến", "Từ", "Khi", "Hiện",
                   "Mới", "Gần", "Cũng", "Đáng", "Về", "Do", "Bên", "Phía", "Ông", "Bà", "Nhưng", "Như", "Song", "Vậy", "Nay"}


def part_of_longer_name(sentence: str, s: int, e: int) -> bool:
    """"WorldWide Capital" is not the organisation "Capital": a capitalised word glued on either side extends the name."""
    before = re.search(r"([^\W_]+)\s+$", sentence[max(0, s - 30):s])
    after = re.match(r"\s*[-–]?\s+([^\W_]+)", sentence[e:e + 30])
    for m in (before, after):
        if m:
            w = m.group(1)
            if w[0].isupper() and not w.isupper() and w not in _CLAUSE_OPENERS:
                return True
    return False


_TICKER_BRACKET = re.compile(r"\s*\((?:(?:[^()]*?[,;]\s*)?(?:HOSE|HoSE|HNX|UPCoM|UPCOM|mã(?: CK| chứng khoán)?)\s*:\s*([A-Z0-9]{3,5})|"
                             r"\s*([A-Z][A-Z0-9]{2})\s*)\)")


@dataclass
class Gazetteer:
    by_tokens: dict[tuple[str, ...], set[str]] = field(default_factory=lambda: defaultdict(set))
    by_norm: dict[str, set[str]] = field(default_factory=lambda: defaultdict(set))
    surfaces: dict[str, set[tuple[str, ...]]] = field(default_factory=lambda: defaultdict(set))
    accented: dict[tuple[tuple[str, ...], str], set[str]] = field(default_factory=lambda: defaultdict(set))
    nodes: dict[str, dict] = field(default_factory=dict)
    longest: int = 1

    def add(self, node_id: str, surface: str) -> None:
        key = tuple(fold(surface).split())
        if not key or len("".join(key)) < 3 or is_generic_entity(surface) or fold(surface) in NOT_ISSUERS:
            return
        self.by_tokens[key].add(node_id)
        self.surfaces[node_id].add(key)
        if _has_marks(surface):
            self.accented[(key, node_id)].add(" ".join(surface.lower().split()))
        self.longest = max(self.longest, len(key))
        norm = normalize_name(surface)
        if norm and len(norm) >= 3:
            self.by_norm[norm].add(node_id)

    def unique(self, key: tuple[str, ...]) -> str | None:
        ids = self.by_tokens.get(key, set())
        return next(iter(ids)) if len(ids) == 1 else None

    def by_legal(self, surface: str) -> str | None:
        """Same name once legal forms are removed, and no clash of legal form (Công ty TNHH X is not Tổng công ty X)."""
        ids = self.by_norm.get(normalize_name(surface), set())
        if len(ids) != 1:
            return None
        node = next(iter(ids))
        mine = form_class(surface)
        theirs = set().union(*(form_class(" ".join(k)) for k in self.surfaces.get(node, ())))
        if mine and theirs and not (mine & theirs):
            return None
        return node


def load_gazetteer(db: sqlite3.Connection) -> Gazetteer:
    g = Gazetteer()
    for node_id, name, kind, status, aliases in db.execute(
            "SELECT node_id, name, entity_type, identity_status, aliases FROM nodes WHERE entity_type IN ('ORGANIZATION','BANK')"):
        g.nodes[node_id] = {"name": name, "entity_type": kind, "identity_status": status}
        for surface in [name, *_parse_aliases(aliases)]:
            g.add(node_id, surface)
    return g


@dataclass
class Mention:
    start: int
    end: int
    surface: str
    node_id: str | None          # existing node
    legal: str | None = None     # legal name printed in the article, when the issuer is new to the graph
    how: str = ""


def _is_acronym(surface: str) -> bool:
    flat = surface.replace(" ", "").replace(".", "").replace("&", "")
    return flat.isupper() and len(flat) <= 6 or bool(re.fullmatch(r"[A-Z0-9]{2,6}", flat))


class ArticleNames:
    """Organisation names one article supports: graph names it prints, legal names it prints, ticker context."""

    def __init__(self, text: str, g: Gazetteer):
        self.text, self.g = text, g
        self.legal = legal_names(text)
        self.folded = " " + fold(text) + " "
        self._present: dict[str, bool] = {}

    def full_name_present(self, node_id: str) -> bool:
        """Some non-acronym surface of the node is printed in the article (licenses a bare ticker/acronym, AGENTS rule)."""
        if node_id not in self._present:
            self._present[node_id] = any((len(k) >= 2 or len(k[0]) > 6) and f" {' '.join(k)} " in self.folded
                                         for k in self.g.surfaces.get(node_id, ()))
        return self._present[node_id]

    def ticker_context(self, ticker: str) -> bool:
        return bool(re.search(_TICKER_CONTEXT.format(t=re.escape(ticker)), self.text))

    def resolve_legal(self, surface: str, after: str = "") -> tuple[str | None, str]:
        """A legal name is the graph organisation with that legal name, or the one its bracket names:
        ``Ngân hàng TMCP Kiên Long (KienlongBank, HOSE: KLB)``."""
        node = self.g.by_legal(surface)
        if node is None:
            m = re.match(r"\s*\(([^()]{2,60})\)", after)
            if m:
                hits = set()
                for part in re.split(r"[,;]", m.group(1)):
                    part = re.sub(r"^\s*(?:HOSE|HoSE|HNX|UPCoM|UPCOM|mã(?: CK| chứng khoán)?|gọi tắt là|sau đây gọi là)\s*:?\s*", "", part).strip()
                    found = self.g.unique(tuple(fold(part).split())) if part else None
                    if found:
                        hits.add(found)
                node = hits.pop() if len(hits) == 1 else None
        return node, surface

    def expand_short(self, words: tuple[str, ...]) -> str | None:
        """A short form whose words appear, in order and contiguous, at the end of exactly one legal name in the article."""
        hits = {s for _, _, s in self.legal if tuple(fold(s).split())[-len(words):] == words}
        return hits.pop() if len(hits) == 1 else None


def mentions_in(sentence: str, names: ArticleNames) -> list[Mention]:
    g = names.g
    tokens = list(_TOKEN.finditer(sentence))
    folded = [fold(t.group()) for t in tokens]
    found: list[Mention] = []
    taken: set[int] = set()
    # 1. legal names printed in the sentence (longest, most explicit form first)
    for s, e, surface in legal_names(sentence):
        node, legal = names.resolve_legal(surface, sentence[e:e + 70])
        found.append(Mention(s, e, surface, node, None if node else legal, "legal-name"))
        taken |= {i for i, t in enumerate(tokens) if t.start() < e and t.end() > s}
    # 2. graph organisation names / aliases
    i = 0
    while i < len(tokens):
        if i in taken:
            i += 1
            continue
        hit = None
        for n in range(min(g.longest, len(tokens) - i), 0, -1):
            key = tuple(folded[i:i + n])
            if any(j in taken for j in range(i, i + n)):
                continue
            node = g.unique(key)
            if node:
                hit = (n, node)
                break
        if not hit:
            i += 1
            continue
        n, node = hit
        s, e = tokens[i].start(), tokens[i + n - 1].end()
        surface = sentence[s:e]
        ok = (surface[0].isupper() or surface[0].isdigit()) and accent_compatible(surface, g, tuple(folded[i:i + n]), node)
        if ok and _is_acronym(surface):
            ok = names.ticker_context(surface) or names.full_name_present(node)
        elif ok:
            ok = not part_of_longer_name(sentence, s, e)
        if ok and (tick := _TICKER_BRACKET.match(sentence[e:e + 60])):   # "Hải An (HOSE: HAH)": the ticker names the company
            other = g.unique(((tick.group(1) or tick.group(2)).lower(),))
            if other and other != node:
                node = other
        if ok:
            found.append(Mention(s, e, surface, node, None, "graph-name"))
            taken |= set(range(i, i + n))
        i += n if ok else 1
    return sorted(found, key=lambda m: m.start)


def _amount_in_issuer_clause(sentence: str, mention: Mention, facts: bt.LotFacts) -> bool:
    """"Vinhomes phát hành lô 2.000 tỷ đồng, còn Tandoland huy động 258 tỷ đồng": the size must follow the issuer
    without another clause (còn / trong khi / ;) in between."""
    at = sentence.find(facts.amount_text or "", mention.end)
    if at < 0:
        at = sentence.find(facts.amount_text or "")
        return 0 <= at < mention.start and mention.start - at < 120   # "Trái phiếu 450 tỷ đồng được Crystal Bay phát hành"
    return not re.search(r";|\bcòn\b|\btrong khi\b|\bngoài ra\b|\bbên cạnh\b", sentence[mention.end:at], re.IGNORECASE)


def _strip_brackets(text: str) -> str:
    return re.sub(r"\([^()]*\)", " ", text)


def _short_subject(sentence: str, verb_start: int, names: ArticleNames) -> Mention | None:
    """Capitalised words right before the verb (after the usual adverbs) that are the short form of a legal name
    printed elsewhere in the article: ``Tandoland đã hoàn tất huy động`` -> CTCP Tandoland."""
    head = _strip_brackets(sentence[:verb_start])
    head = re.sub(r"(?:\s+(?:đã|vừa|mới|cũng|còn|tiếp tục|chính thức|thông báo|công bố|kết quả|hoàn tất|hoàn thành|dự kiến|sẽ|"
                  r"muốn|chuẩn bị|lên kế hoạch|có kế hoạch|thành công|lần đầu|vừa qua|mới đây|đăng ký|tiến hành|quyết định|"
                  r"được|cho biết|đợt này))+\s*$", "", head)
    words = list(_TOKEN.finditer(head))
    run = []
    for w in reversed(words):
        t = w.group()
        if t[0].isupper() or t[0].isdigit() or run and t in _KEEP_LOWER and len(run) < 6:
            run.insert(0, w)
        else:
            break
        if len(run) >= 7:
            break
    while run and not (run[0].group()[0].isupper() or run[0].group()[0].isdigit()):
        run.pop(0)
    if not run or head[run[-1].end():].strip():
        return None
    for k in range(len(run)):
        part = run[k:]
        words_f = tuple(fold(w.group()) for w in part)
        if len(words_f) == 1 and (len(words_f[0]) < 4 or is_generic_entity(part[0].group())):
            continue
        legal = names.expand_short(words_f)
        if legal:
            node, _ = names.resolve_legal(legal)
            s, e = part[0].start(), part[-1].end()
            return Mention(s, e, sentence[s:e], node, None if node else legal, "short-form")
    return None


def issuer_of(sentence: str, names: ArticleNames) -> tuple[Mention | None, str]:
    """The issuer of the bond the sentence talks about, or a reason why there is none / more than one."""
    found = mentions_in(sentence, names)
    picks: dict[str, Mention] = {}
    for verb in bt.issuance_verbs(sentence):
        window = sentence[verb.start():verb.end() + 140]
        if not (bt.BOND.search(window) or bt.CODE.search(window) or bt.BOND.search(sentence[max(0, verb.start() - 60):verb.start()])):
            continue
        brackets = [(b.start(), b.end()) for b in re.finditer(r"\([^()]*\)", sentence)]
        before = [m for m in found if m.end <= verb.start() and not any(a < m.start and m.end <= b for a, b in brackets)]
        chosen = None
        if before:
            m = before[-1]
            gap = _strip_brackets(sentence[m.end:verb.start()])
            if len(gap) <= 80 and not _GAP_BAD.search(gap) and not _BEFORE_BAD.search(sentence[max(0, m.start - 14):m.start]):
                chosen = m
        if chosen is None:
            chosen = _short_subject(sentence, verb.start(), names)
        if chosen is not None:
            picks[chosen.node_id or fold(chosen.legal or chosen.surface)] = chosen
    for m in found:   # "lô trái phiếu ABC123456 của CTCP X", "trái phiếu do X phát hành" is covered above
        if re.search(r"(?:trái phiếu|lô)\b[^,.;()]{0,30}\bcủa\s*$", sentence[max(0, m.start - 45):m.start], re.IGNORECASE):
            picks.setdefault(m.node_id or fold(m.legal or m.surface), m)
    if not picks:
        if re.search(r"\b(?:doanh nghiệp|công ty|ngân hàng|đơn vị|tập đoàn|nhà phát hành)(?: này| trên| nói trên| đó)?\s+(?:đã |vừa |cũng |còn )?"
                     r"(?:phát hành|chào bán|huy động)", sentence, re.IGNORECASE):
            return None, "PRONOUN_SUBJECT"
        return None, "NO_ISSUER"
    if len(picks) > 1:
        return None, "SEVERAL_ISSUERS"
    return next(iter(picks.values())), "OK"


# ---------------------------------------------------------------------------------------------- lots
@dataclass
class Sighting:
    article_id: str
    url: str
    publisher: str
    published_at: str | None
    date: str | None
    start: int
    end: int
    sentence: str
    issuer: str
    facts: bt.LotFacts


def _uid(*parts: str, n: int = 24) -> str:
    return hashlib.sha1("|".join(parts).encode("utf-8")).hexdigest()[:n]


def _vn_number(value: float) -> str:
    """4000 -> 4.000, 899.5 -> 899,5 (Vietnamese grouping)."""
    text = f"{value:,.0f}" if abs(value - round(value)) < 1e-9 else f"{value:,.2f}".rstrip("0").rstrip(".")
    return text.translate(str.maketrans({",": ".", ".": ","}))


def _fmt_amount(value: float | None, currency: str | None) -> str:
    if value is None:
        return ""
    if currency == "USD":
        return f"{_vn_number(value / 1000)} tỷ USD" if value >= 1000 else f"{_vn_number(value)} triệu USD"
    if value >= 1:
        return f"{_vn_number(value)} tỷ đồng"
    return f"{_vn_number(value * 1000)} triệu đồng"


def lot_name(code: str | None, amount: float | None, currency: str | None, term: int | None, issue_date: str | None,
             issuer_name: str) -> str:
    size = _fmt_amount(amount, currency)
    if code:
        return f"Trái phiếu {code}" + (f" ({size})" if size else "")
    bits = [size] if size else []
    if term:
        bits.append(f"kỳ hạn {term // 12} năm" if term % 12 == 0 else f"kỳ hạn {term} tháng")
    if issue_date:
        y, m, d = issue_date.split("-")
        bits.append(f"phát hành {int(d)}/{int(m)}/{y}")
    return f"Lô trái phiếu {short_name(issuer_name)}" + (f" · {' · '.join(bits)}" if bits else "")


def short_name(name: str) -> str:
    """Issuer name without its legal form, for a lot label: "CTCP Tập đoàn Công nghệ CMC" -> "Tập đoàn Công nghệ CMC"."""
    short = re.sub(r"\s*[-–]\s*CTCP$", "", name)
    short = re.sub(r"^(?:Công ty [Cc]ổ phần|Công ty CP|Công ty TNHH(?: MTV| Một thành viên)?|CTCP|Cty CP)\s+", "", short)
    return short or name


def _mode(values: list) -> object | None:
    values = [v for v in values if v is not None]
    if not values:
        return None
    counts = Counter(values)
    top = counts.most_common()
    return top[0][0] if len(top) == 1 or top[0][1] > top[1][1] else None


# ---------------------------------------------------------------------------------------------- stage
def apply(snapshot: Path, staging: Path = STAGING, sources: tuple[str, ...] = SOURCES) -> dict:
    snapshot = snapshot.resolve()
    active = OUT / "ACTIVE.txt"
    if active.exists() and Path(active.read_text(encoding="utf-8-sig").strip()).resolve() == snapshot:
        raise ValueError("Refusing to modify the active snapshot; run on a copy")
    target = snapshot / "derived" / "unified.sqlite"
    log: list[tuple] = []
    reasons: Counter = Counter()
    with closing(sqlite3.connect(target)) as db:
        db.row_factory = sqlite3.Row
        # 1. remove the old bond layer
        old_issuers = {r[0] for r in db.execute("SELECT DISTINCT subject_id FROM edges WHERE predicate='ISSUED_BOND'")}
        old = {"edges": db.execute("SELECT count(*) FROM edges WHERE predicate='ISSUED_BOND'").fetchone()[0],
               "nodes": db.execute("SELECT count(*) FROM nodes WHERE entity_type='BOND_ISSUE'").fetchone()[0]}
        db.execute("DELETE FROM evidence WHERE edge_uid IN (SELECT edge_uid FROM edges WHERE predicate='ISSUED_BOND')")
        db.execute("DELETE FROM edges WHERE predicate='ISSUED_BOND'")
        db.execute("DELETE FROM nodes WHERE entity_type='BOND_ISSUE'")
        connected = {r[0] for r in db.execute("SELECT subject_id FROM edges UNION SELECT object_id FROM edges")}
        dropped_issuers = sorted(old_issuers - connected)
        db.executemany("DELETE FROM nodes WHERE node_id=?", [(n,) for n in dropped_issuers])
        old["issuers_left_without_edges"] = len(dropped_issuers)
        g = load_gazetteer(db)

        # 2-3. sentences that report an issue, with their issuer
        sightings: list[Sighting] = []
        new_orgs: dict[str, dict] = {}       # normalised legal name -> node
        code_only: dict[str, list[bt.LotFacts]] = defaultdict(list)   # one code, issuer named in another sentence
        with closing(sqlite3.connect(f"file:{staging.resolve().as_posix()}?mode=ro", uri=True)) as st:
            rows = st.execute(f"SELECT article_id, url, source, published_at, text FROM articles WHERE source IN "
                              f"({','.join('?' * len(sources))}) AND text LIKE '%trái phiếu%'", sources).fetchall()
        articles = len(rows)
        for article_id, url, source, published_at, text in rows:
            names = None
            day = best_date(published_at, url)
            for start, end, sentence in sentences(text):
                if not bt.BOND.search(sentence) or len(sentence) > 600 or RELATED_LINK.match(sentence):
                    continue
                reason = bt.skip_reason(sentence)
                if reason == "NO_BOND":
                    continue
                if reason:
                    reasons[reason.split(":")[0]] += 1
                    log.append((article_id, start, reason, None, None))
                    continue
                facts = bt.read_lot(sentence)
                if not facts.codes and not facts.grounded:
                    reasons["LOT_NOT_GROUNDED"] += 1
                    log.append((article_id, start, "LOT_NOT_GROUNDED", None, None))
                    continue
                if not facts.codes and facts.multi_lot:
                    reasons["SEVERAL_LOTS_NO_CODE"] += 1
                    log.append((article_id, start, "SEVERAL_LOTS_NO_CODE", None, None))
                    continue
                if names is None:
                    names = ArticleNames(text, g)
                mention, why = issuer_of(sentence, names)
                if mention is None:
                    if len(facts.codes) == 1:
                        code_only[facts.codes[0]].append(facts)
                    reasons[why] += 1
                    log.append((article_id, start, why, None, json.dumps(facts.codes)))
                    continue
                issuer = mention.node_id
                if issuer is None:
                    norm = normalize_name(mention.legal)
                    if not norm or fold(mention.legal) in NOT_ISSUERS or norm in NOT_ISSUERS or _AUTHORITY.match(mention.legal):
                        reasons["NOT_AN_ISSUER"] += 1
                        continue
                    node = new_orgs.setdefault(norm, {"node_id": None, "names": Counter(), "articles": set()})
                    node["names"][mention.legal] += 1
                    node["articles"].add(article_id)
                    issuer = "new:" + norm
                else:
                    info = g.nodes[issuer]
                    if info["entity_type"] not in ISSUER_TYPES or fold(info["name"]) in NOT_ISSUERS:
                        reasons["NOT_AN_ISSUER"] += 1
                        continue
                    if info["identity_status"] not in GROUNDED and mention.how != "legal-name":
                        reasons["ISSUER_NOT_GROUNDED"] += 1
                        log.append((article_id, start, "ISSUER_NOT_GROUNDED", issuer, json.dumps(facts.codes)))
                        continue
                near = [c for c, at in bt.codes(sentence) if mention.start - 100 <= at <= mention.end + 220
                        and ";" not in sentence[min(at, mention.end):max(at, mention.start)]]   # same clause as the issuer
                if facts.codes and not near:
                    reasons["CODE_FAR_FROM_ISSUER"] += 1
                    log.append((article_id, start, "CODE_FAR_FROM_ISSUER", issuer, json.dumps(facts.codes)))
                    continue
                if len(near) < len(facts.codes):
                    facts.codes = [c for c in facts.codes if c in near]
                    facts.by_code = {c: v for c, v in facts.by_code.items() if c in near}
                if not facts.codes and not _amount_in_issuer_clause(sentence, mention, facts):
                    reasons["SIZE_IN_ANOTHER_CLAUSE"] += 1
                    log.append((article_id, start, "SIZE_IN_ANOTHER_CLAUSE", issuer, None))
                    continue
                reasons["KEPT"] += 1
                log.append((article_id, start, "KEPT:" + mention.how, issuer, json.dumps(facts.codes)))
                sightings.append(Sighting(article_id, url, source, published_at, day.isoformat() if day else None,
                                          start, end, sentence, issuer, facts))

        # 4. lots
        issuer_votes: dict[str, Counter] = defaultdict(Counter)
        for s in sightings:
            for c in s.facts.codes:
                issuer_votes[c][s.issuer] += 1
        code_issuer: dict[str, str] = {}
        for c, votes in issuer_votes.items():
            top = votes.most_common()
            if len(top) == 1 or top[0][1] > top[1][1]:
                code_issuer[c] = top[0][0]
            else:
                reasons["CODE_ISSUER_CONFLICT"] += 1
        lots: dict[str, dict] = {}

        def lot(key: str, code: str | None, issuer: str) -> dict:
            return lots.setdefault(key, {"code": code, "issuer": issuer, "sightings": [], "amount": [], "face": [], "term": [],
                                         "rate": [], "issue": [], "maturity": [], "kinds": Counter(), "status": []})

        for s in sightings:
            f = s.facts
            if f.codes:
                for c in f.codes:
                    if code_issuer.get(c) != s.issuer:
                        continue
                    item = lot("code:" + c, c, s.issuer)
                    item["sightings"].append(s)
                    item["status"].append(f.status)
                    if c in f.by_code:
                        value, currency, _ = f.by_code[c]
                        item["amount"].append((round(value, 3), currency))
                    elif len(f.codes) == 1:
                        if f.amount is not None and f.planned_cap is None:
                            item["amount"].append((round(f.amount, 3), f.currency))
                        item["face"].append(f.face_value)
                        item["term"].append(f.term_months)
                        item["rate"].append(f.rate)
                        item["issue"].append(f.issue_date)
                        item["maturity"].append(f.maturity_date)
                        item["kinds"].update(f.kinds)
                continue
            if f.amount is None or (f.currency == "VND" and f.amount < 10) or f.amount > 100_000:
                reasons["LOT_SIZE_IMPLAUSIBLE"] += 1
                continue
            key = (f"date:{s.issuer}|{round(f.amount, 3)}|{f.issue_date}" if f.issue_date
                   else f"art:{s.article_id}|{s.issuer}|{round(f.amount, 3)}")
            item = lot(key, None, s.issuer)
            item["sightings"].append(s)
            item["status"].append(f.status)
            item["amount"].append((round(f.amount, 3), f.currency))
            item["face"].append(f.face_value)
            item["term"].append(f.term_months)
            item["rate"].append(f.rate)
            item["issue"].append(f.issue_date)
            item["maturity"].append(f.maturity_date)
            item["kinds"].update(f.kinds)
        # a no-code lot that matches a coded lot of the same issuer on size + full issue date is that lot
        coded = {(v["issuer"], _mode(v["amount"]), _mode(v["issue"])): k for k, v in lots.items() if v["code"]}
        for key in [k for k in lots if k.startswith("date:")]:
            v = lots[key]
            target_key = coded.get((v["issuer"], _mode(v["amount"]), _mode(v["issue"])))
            if target_key and _mode(v["issue"]):
                for field_name in ("sightings", "amount", "face", "term", "rate", "issue", "maturity", "status"):
                    lots[target_key][field_name].extend(v[field_name])
                lots[target_key]["kinds"].update(v["kinds"])
                del lots[key]
                reasons["NO_CODE_LOT_JOINED_CODE"] += 1
        # a sentence printing exactly one code whose issuer is named in another sentence ("Được biết, lô KNVCH2131001 phát
        # hành ngày 29/7/2021, giá trị phát hành 595,2 tỷ đồng") adds facts to that lot, never an edge
        for c, facts_list in code_only.items():
            item = lots.get("code:" + c)
            if item is None:
                continue
            for f in facts_list:
                if f.amount is not None and f.planned_cap is None:
                    item["amount"].append((round(f.amount, 3), f.currency))
                for name, value in (("face", f.face_value), ("term", f.term_months), ("rate", f.rate),
                                    ("issue", f.issue_date), ("maturity", f.maturity_date)):
                    item[name].append(value)
                item["kinds"].update(f.kinds)

        # 5. write
        new_ids: dict[str, str] = {}
        existing_ids = {r[0] for r in db.execute("SELECT node_id FROM nodes")}
        for norm, node in new_orgs.items():
            if not any(v["issuer"] == "new:" + norm for v in lots.values()):
                continue
            base = "org:bond-" + slugify(norm)[:60]
            node_id, k = base, 2
            while node_id in existing_ids:
                node_id, k = f"{base}-{k}", k + 1
            existing_ids.add(node_id)
            new_ids["new:" + norm] = node_id
            name = node["names"].most_common(1)[0][0]
            kind = "BANK" if fold(name).startswith("ngan hang") else "ORGANIZATION"
            db.execute("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) VALUES(?,?,?,?,?)",
                       (node_id, name, kind, "ARTICLE_GROUNDED", json.dumps(sorted({fold(n) for n in node["names"]} - {fold(name)}),
                                                                            ensure_ascii=False)))
        db.execute("DROP TABLE IF EXISTS bond_issues")
        db.execute("""CREATE TABLE bond_issues(node_id TEXT PRIMARY KEY, code TEXT, issuer_id TEXT NOT NULL, amount REAL,
                      currency TEXT, face_value REAL, term_months INTEGER, rate REAL, issue_date TEXT, maturity_date TEXT,
                      kinds TEXT, status TEXT, first_reported TEXT, last_reported TEXT, article_count INTEGER)""")
        edges_written = 0
        for key, v in lots.items():
            issuer = new_ids.get(v["issuer"], v["issuer"])
            if issuer.startswith("new:"):
                continue
            amount = _mode(v["amount"])
            value, currency = amount if amount else (None, None)
            term, rate = _mode(v["term"]), _mode(v["rate"])
            issue, maturity = _mode(v["issue"]), _mode(v["maturity"])
            if not v["code"] and value is None:
                continue
            issuer_name = db.execute("SELECT name FROM nodes WHERE node_id=?", (issuer,)).fetchone()[0]
            node_id = "bond:" + (v["code"] if v["code"] else _uid(key, n=12))
            status = "FACT" if "FACT" in v["status"] else "PLANNED"
            articles_of = sorted({s.article_id for s in v["sightings"]})
            dates = sorted(s.date for s in v["sightings"] if s.date)
            db.execute("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) VALUES(?,?,?,?,?)",
                       (node_id, lot_name(v["code"], value, currency, term, issue, issuer_name), "BOND_ISSUE", "ARTICLE_GROUNDED",
                        json.dumps([v["code"].lower()] if v["code"] else [], ensure_ascii=False)))
            db.execute("INSERT INTO bond_issues VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                       (node_id, v["code"], issuer, value, currency, _mode(v["face"]), term, rate, issue, maturity,
                        json.dumps(sorted(v["kinds"]), ensure_ascii=False), status, dates[0] if dates else None,
                        dates[-1] if dates else None, len(articles_of)))
            uid = "bond:" + _uid(issuer, node_id)
            db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,valid_from,valid_to,"
                       "evidence_count,article_count,source_edge_uids,factual_statuses,validity_windows,support_tier,merge_changed)"
                       " VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                       (uid, uid, "UNIFIED", issuer, "ISSUED_BOND", node_id, status, issue or "", "", len(v["sightings"]),
                        len(articles_of), "[]", json.dumps(sorted(set(v["status"]))), json.dumps([[issue or "", ""]]),
                        "A_CORROBORATED" if len(articles_of) >= 2 else "B_SINGLE_EVENT", 0))
            seen = set()
            for s in v["sightings"]:
                if (s.article_id, s.start) in seen:
                    continue
                seen.add((s.article_id, s.start))
                db.execute("INSERT INTO evidence(evidence_id,edge_uid,article_id,source_url,publisher,published_at,evidence_text,"
                           "extraction_method,evidence_start,evidence_end,factual_status) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
                           ("bond:" + _uid(uid, s.article_id, str(s.start)), uid, s.article_id, s.url,
                            s.url.split("/")[2].removeprefix("www."), s.published_at or "", s.sentence, METHOD, s.start,
                            s.end, s.facts.status))
            edges_written += 1
        db.execute("DROP TABLE IF EXISTS bond_log")
        db.execute("CREATE TABLE bond_log(article_id TEXT, sentence_start INTEGER, decision TEXT, issuer TEXT, codes TEXT)")
        db.executemany("INSERT INTO bond_log VALUES(?,?,?,?,?)", log)
        db.execute("CREATE TABLE IF NOT EXISTS gate_meta(key TEXT PRIMARY KEY, value TEXT)")
        stamp = datetime.now().astimezone().isoformat(timespec="seconds")
        db.executemany("INSERT OR REPLACE INTO gate_meta VALUES(?,?)", [("bonds", VERSION), ("bonds_at", stamp)])
        analysis = _network_metrics(db)
        after = {"nodes": db.execute("SELECT count(*) FROM nodes").fetchone()[0],
                 "edges": db.execute("SELECT count(*) FROM edges").fetchone()[0],
                 "evidence": db.execute("SELECT count(*) FROM evidence").fetchone()[0],
                 "relation_types": db.execute("SELECT count(DISTINCT predicate) FROM edges").fetchone()[0],
                 "bond_lots": db.execute("SELECT count(*) FROM bond_issues").fetchone()[0],
                 "bond_lots_with_code": db.execute("SELECT count(*) FROM bond_issues WHERE code IS NOT NULL").fetchone()[0],
                 "bond_issuers": db.execute("SELECT count(DISTINCT issuer_id) FROM bond_issues").fetchone()[0],
                 "bond_status": dict(db.execute("SELECT status, count(*) FROM bond_issues GROUP BY 1").fetchall()),
                 "new_issuer_nodes": len(new_ids)}
        db.commit()
    summary = {"version": VERSION, "built_at": stamp, "removed": old, "articles_read": articles, "sentences": dict(reasons.most_common()),
               "edges_written": edges_written, "after": after, "analysis": analysis}
    folder = snapshot / "derived"
    metrics_path = folder / "unified_metrics.json"
    metrics = json.loads(metrics_path.read_text(encoding="utf-8")) if metrics_path.exists() else {}
    metrics.update({"node_count": after["nodes"], "edge_count": after["edges"], "display_edge_count": after["edges"],
                    "evidence_count": after["evidence"], "relation_types": after["relation_types"], "analysis": analysis,
                    "bonds": VERSION})
    metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (folder / "bonds_metrics.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="snapshot to copy (never modified)")
    parser.add_argument("--name", required=True, help="new snapshot folder name under data/final_project")
    args = parser.parse_args()
    print(json.dumps(apply(copy_snapshot(args.source, args.name)), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
