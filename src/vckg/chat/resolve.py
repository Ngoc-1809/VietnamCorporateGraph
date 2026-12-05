"""Which graph entities a message is about.

Order: a pending clarification answered ("1", "người thứ hai", a name), exact names and aliases (graph_rag), pronouns
and "this company" phrases from the session focus, a person's given name alone ("Vượng là ai?") and close spellings
("Pham Nhat Vuong", "Vin group"). A short name with several plausible owners is never guessed: the caller asks back.
"""
from __future__ import annotations

import os
import re
import sqlite3
import unicodedata
from collections import defaultdict
from contextlib import closing
from dataclasses import dataclass, field
from pathlib import Path

from rapidfuzz import fuzz, process

from vckg.chat.session import Focus, State
from vckg.final_project import graph_rag as rag
from vckg.final_project.relation_paths import SnapshotGraph

ORG_TYPES = ("ORGANIZATION", "BANK")
AUTHORITY_TYPES = ("GOVERNMENT_AGENCY", "REGULATOR")

# accent-free phrase -> wanted kind of the referenced entity
PRONOUNS: list[tuple[re.Pattern, tuple[str, ...]]] = [
    (re.compile(r"\b(ong ay|ong ta|ong nay|ba ay|ba ta|ba nay|anh ay|chi ay|nguoi nay|nguoi do|nguoi ay|vi nay|"
                r"vi ay|doanh nhan nay|ty phu nay|nhan vat nay)\b"), ("PERSON",)),
    (re.compile(r"\b(ngan hang nay|ngan hang do|ngan hang ay|nha bang nay)\b"), ("BANK", "ORGANIZATION")),
    (re.compile(r"\b(cong ty nay|cong ty do|cong ty ay|doanh nghiep nay|doanh nghiep do|tap doan nay|tap doan do|"
                r"don vi nay|hang nay|to chuc nay|to chuc do|cty nay|dn nay)\b"), ORG_TYPES),
    (re.compile(r"\b(co quan nay|co quan do|co quan ay)\b"), AUTHORITY_TYPES),
    (re.compile(r"\b(o do|tai do|ben do|cho do|o noi do|o cong ty do)\b"), ORG_TYPES),   # "ai đang là TGĐ ở đó?"
    (re.compile(r"\b(no|ho|ben do|ben nay|doi tuong nay|thuc the nay|cai do|cai nay)\b"), ()),
]
# "còn ông?", "ông có giữ chức gì khác?": a bare honorific with no name after it
BARE = re.compile(r"\b(ong|ba)\b(?!\s+[a-z]+\s+(?:la ai|ay))")
BOTH = re.compile(r"\b(hai ben|ca hai|hai nguoi|hai cong ty|hai doanh nghiep|hai ngan hang|hai thuc the|giua ho)\b")
ORDINAL = {"1": 0, "mot": 0, "dau": 0, "dau tien": 0, "thu nhat": 0, "2": 1, "hai": 1, "thu hai": 1, "thu 2": 1,
           "3": 2, "ba": 2, "thu ba": 2, "thu 3": 2, "4": 3, "bon": 3, "thu tu": 3, "thu 4": 3, "5": 4, "nam": 4,
           "thu nam": 4, "thu 5": 4, "sau": 5, "thu sau": 5, "bay": 6, "thu bay": 6, "tam": 7, "thu tam": 7,
           "cuoi": -1, "cuoi cung": -1}
# "ông Vượng", "Vượng là ai": the slot words in front of / after a bare given name.
HONORIFIC = {"ong", "ba", "anh", "chi", "co", "chu", "bac", "phu", "nhan", "tich", "doc", "ceo", "sep", "bau"}
WHO_TAIL = re.compile(r"^(la ai|la nguoi nao|lam gi|giu chuc gi|la sep|o dau|co vai tro|nam giu|so huu|dang|lam o|tung lam|hien lam|con lam|"
                      r"lam (chu tich|tong giam doc|ceo|tgd))\b")
WHO_PERSON = re.compile(r"\b(la ai|la nguoi nao|ong nao|ba nao)\b")
_OLD_TONE = {"oà": "òa", "oá": "óa", "oả": "ỏa", "oã": "õa", "oạ": "ọa", "oè": "òe", "oé": "óe", "oẻ": "ỏe",
             "oẽ": "õe", "oẹ": "ọe", "uỳ": "ùy", "uý": "úy", "uỷ": "ủy", "uỹ": "ũy", "uỵ": "ụy"}
_OLD_TONE_RE = re.compile("|".join(_OLD_TONE) + r"(?![a-zàáảãạăắằẳẵặâấầẩẫậ])")


def tone(text: str) -> str:
    """Lower case with one tone placement: "Hoà"/"Hòa", "Thuỷ"/"Thủy" compare equal; other accents still differ."""
    text = unicodedata.normalize("NFC", text).lower()
    return _OLD_TONE_RE.sub(lambda m: _OLD_TONE[m.group(0)], text)


COMPOUND_NOUNS = {"ngan hang", "cong ty", "tap doan", "tong cong ty", "quy dau", "chung khoan", "bat dong", "uy ban",
                  "bo tai", "bo cong", "thanh tra", "cong an", "toa an", "vien kiem", "doanh nghiep"}
NOT_GIVEN = {"ay", "ta", "nay", "do", "kia", "ha", "noi", "viet", "nam", "sai", "gon", "cong", "ty", "nha", "nuoc"}


@dataclass
class Resolution:
    entities: list[dict] = field(default_factory=list)   # {node_id, name, entity_type, how}
    clarify: list[dict] = field(default_factory=list)    # candidates when a short name is ambiguous
    clarify_term: str = ""
    from_focus: bool = False
    picked: bool = False                                  # the message answered a clarification
    alternatives: list[dict] = field(default_factory=list)  # other readings offered after the answer
    alt_reason: str = "pronoun"                             # "pronoun" | "acronym"
    alt_term: str = ""


@dataclass(frozen=True)
class NameIndex:
    given: dict[str, tuple[str, ...]]      # "vuong" -> person ids; "nhat vuong" -> ids
    org_words: dict[str, tuple[str, ...]]  # a distinctive org word ("vingroup") -> ids
    nospace: dict[str, str]                # key without spaces -> key, for close spellings


def _rank(g: SnapshotGraph, node_id: str) -> tuple:
    node = g.nodes[node_id]
    return (-(node.get("degree") or 0), -(node.get("pagerank") or 0), node_id)


_CACHE: dict[tuple[int, int], NameIndex] = {}
# English/legal words that appear in many company names and identify none of them
BRAND_GENERIC = {"group", "holdings", "holding", "corporation", "company", "limited", "invest", "investment",
                 "capital", "partners", "international", "global", "vietnam", "asset", "securities", "energy",
                 "technology", "development", "services", "industries", "construction", "property", "properties",
                 "trading", "finance", "financial", "management", "consulting", "solutions", "logistics", "media",
                 "foods", "pharma", "power", "petro", "resources", "ventures", "fund", "insurance", "airlines"}


def brand_entities(g: SnapshotGraph, names: NameIndex, message: str) -> list[dict]:
    """"Imexpharm", "Seedcom": a distinctive word of exactly one company's name, typed capitalised (or in an
    all-lower-case message)."""
    lower = not any(c.isupper() for c in message)
    found = []
    for word in rag.WORD.findall(message):
        if not (word[:1].isupper() or lower):
            continue
        ids = names.org_words.get(rag.normalize(word))
        if ids and ids[0] in g.nodes and ids[0] not in {e["node_id"] for e in found}:
            found.append(_entity(g, ids[0], "brand_word"))
    return found[:3]


def name_index(g: SnapshotGraph, index: rag.EntityIndex) -> NameIndex:
    key = (id(g), id(index))
    if key not in _CACHE:
        given: dict[str, set[str]] = defaultdict(set)
        for node_id, node in g.nodes.items():
            if node["entity_type"] != "PERSON":
                continue
            words = rag.normalize(node["name"]).split()
            if len(words) < 2:
                continue
            given[words[-1]].add(node_id)
            if len(words) >= 3:
                given[" ".join(words[-2:])].add(node_id)
        brand: dict[str, set[str]] = defaultdict(set)
        for node_id, node in g.nodes.items():
            if node["entity_type"] not in ORG_TYPES:
                continue
            for word in rag.WORD.findall(node["name"]):
                key_word = rag.normalize(word)
                if (word[:1].isupper() and not word.isupper() and len(key_word) >= 5 and key_word.isascii()
                        and not VI_SYLLABLE.match(key_word) and key_word not in rag.STOPWORDS
                        and key_word not in BRAND_GENERIC):
                    brand[key_word].add(node_id)
        org_words = {}
        for word, ids in brand.items():
            ranked = sorted(ids, key=lambda n: _rank(g, n))
            top = g.nodes[ranked[0]].get("degree") or 0
            second = g.nodes[ranked[1]].get("degree") or 0 if len(ranked) > 1 else 0
            if len(ranked) == 1 or top >= 3 * max(second, 1):
                org_words[word] = (ranked[0],)
        _CACHE.clear()
        _CACHE[key] = NameIndex({k: tuple(sorted(v, key=lambda n: _rank(g, n))) for k, v in given.items()}, org_words,
                                {k.replace(" ", ""): k for k in index.keys if len(k.replace(" ", "")) >= 5})
    return _CACHE[key]


def _entity(g: SnapshotGraph, node_id: str, how: str) -> dict:
    node = g.nodes[node_id]
    return {"node_id": node_id, "name": node["name"], "entity_type": node["entity_type"], "how": how}


def _neighbours(g: SnapshotGraph, node_ids: list[str]) -> set[str]:
    adjacency = rag._adjacency(g)
    out = set()
    for node_id in node_ids:
        for uid in adjacency.get(node_id, []):
            out.add(rag._other(g.edges[uid], node_id))
    return out


def pick_clarification(message: str, state: State) -> dict | None:
    """The candidate chosen in reply to "Bạn hỏi ai: 1) … 2) …"."""
    if not state.clarify:
        return None
    norm = rag.normalize(message)
    norm = re.sub(r"^(toi hoi|minh hoi|y toi la|y minh la|la|chon|cau|so|nguoi|cai|ong|ba|cong ty|ngan hang)\s+", "", norm)
    norm = re.sub(r"\s+(nhe|a|nha|do|ay|nhe ban)$", "", norm).strip()
    bare = norm.removeprefix("thu ")
    i = ORDINAL.get(norm, ORDINAL.get(bare))
    if i is None and bare.isdigit() and 0 < int(bare) <= len(state.clarify):   # lists can be longer than five
        i = int(bare) - 1
    if i is not None and -len(state.clarify) <= i < len(state.clarify):
        return state.clarify[i]
    hits = [c for c in state.clarify if norm and (norm == rag.normalize(c["name"]) or norm in rag.normalize(c["name"]))]
    return hits[0] if len(hits) == 1 else None


def _pronoun_entities(norm: str, state: State) -> tuple[list[dict], list[dict]]:
    """Entities a pronoun points to, or (when the last answer named several that fit) the candidates to ask about."""
    if not state.focus and not state.mentioned:
        return [], []
    padded = f" {norm} "
    if BOTH.search(padded) and len(state.focus) >= 2:
        return [{**vars(f), "how": "focus"} for f in state.focus[:2]], []
    matched = [kinds for pattern, kinds in PRONOUNS if pattern.search(padded)]
    if not matched:
        return [], []
    picked, ask = _pick_referent(state, matched[0])
    # "ông ấy bây giờ còn giữ chức gì ở đó": the person and the company the conversation was about
    for kinds in matched[1:]:
        more, _ = _pick_referent(state, kinds)
        picked += [m for m in more if m["node_id"] not in {p["node_id"] for p in picked}]
    return picked, ask


def _pick_referent(state: State, kinds: tuple[str, ...]) -> tuple[list[dict], list[dict]]:
    """"ông ấy" after "Ai điều hành TCB?" is a person of the answer, not TCB: the current topic when it has the
    wanted kind; else the one entity of that kind the last answer named; else an older topic; several named in the
    last answer and no topic of that kind -> ask which one."""
    def fits(f) -> bool:
        return not kinds or f.entity_type in kinds
    if state.focus and fits(state.focus[0]):
        return [{**vars(state.focus[0]), "how": "pronoun"}], []
    named = [f for f in state.mentioned if fits(f)]
    if len(named) == 1:
        return [{**vars(named[0]), "how": "pronoun_answer"}], []
    for f in state.focus[1:]:
        if fits(f):
            return [{**vars(f), "how": "pronoun"}], []
    if named:
        return [], [{**vars(f), "how": "candidate"} for f in named[:6]]
    return [], []


LIST_REF = re.compile(r"\b(?:(cong ty|ngan hang|doanh nghiep|nguoi|ong|ba|co quan|ten|cai|muc|so)\s+)?"
                      r"(dau tien|thu nhat|thu hai|thu ba|thu tu|thu nam|thu [1-9]|so [1-9]|cuoi cung)\b")
LIST_CONTEXT = re.compile(r"\b(danh sach|o tren|vua (roi|neu|ke|noi|liet ke)|ben tren|vua xong|trong so (do|nay|tren))\b")
LIST_KIND = {"cong ty": ORG_TYPES, "doanh nghiep": ORG_TYPES, "ngan hang": ("BANK",), "nguoi": ("PERSON",),
             "ong": ("PERSON",), "ba": ("PERSON",), "co quan": AUTHORITY_TYPES}


def list_reference(norm: str, state: State) -> dict | None:
    """"công ty đầu tiên trong danh sách đó", "người thứ hai": an item of the last answer's list."""
    if not state.mentioned:
        return None
    m = LIST_REF.search(f" {norm} ")
    if not m or not (m.group(1) or LIST_CONTEXT.search(norm)):
        return None
    word = m.group(2).replace("so ", "thu ")
    i = ORDINAL.get(word, ORDINAL.get(word.removeprefix("thu ")))
    if i is None:
        return None
    kinds = LIST_KIND.get(m.group(1) or "", ())
    items = [f for f in state.mentioned if not kinds or f.entity_type in kinds]
    if not -len(items) <= i < len(items):
        return None
    return {**vars(items[i]), "how": "list_item"}


def bare_honorific(message: str) -> bool:
    """"hiện ông còn là chủ tịch …?": ông/bà with no name after it (a name would be capitalised)."""
    words = rag.WORD.findall(message)
    for i, w in enumerate(words):
        if w.lower() in ("ông", "bà", "ong"):
            nxt = words[i + 1] if i + 1 < len(words) else ""
            if not nxt or not nxt[:1].isupper() and rag.normalize(nxt) not in ("ay", "ta", "nay", "nao", "do"):
                return True
    return False


def _plausible(g: SnapshotGraph, index: rag.EntityIndex, message: str, hit: dict) -> bool:
    """Drop one-word matches that are really something else: a role word ("CEO của TCB" is not "CEO Group"), the
    first word of a longer proper name ("Việt Nam"), or a different word once accents are read ("Viết" ≠ "Việt")."""
    matched = hit["matched"]
    if " " in matched.strip():
        if _common_phrase(message, matched):
            return False
        node = g.nodes[hit["node_id"]]
        if node["entity_type"] != "PERSON" and any(ord(c) > 127 for c in matched):
            name_words = {rag.normalize(w): tone(w) for w in rag.WORD.findall(node["name"])}
            if any(rag.normalize(w) in name_words and name_words[rag.normalize(w)] != tone(w)
                   for w in rag.WORD.findall(matched)):
                return False   # "Hoa làm" is not "Hoa Lâm"
        return _plausible_person(g, index, message, hit)
    key = rag.normalize(matched)
    if key in rag.INTENTS or key in EN_ROLE_WORDS:
        return False
    words = rag.WORD.findall(message)
    for i, w in enumerate(words):
        if w == matched and i + 1 < len(words) and words[i + 1][:1].isupper() and not words[i + 1].isupper():
            following = [rag.normalize(x) for x in words[i + 1:i + 5]]
            if not any(" ".join(following[:k]) in index.keys for k in range(2, len(following) + 1)):
                return False   # "Việt Nam" - but "Vingroup Phạm Nhật Vượng" is two names
    if matched != rag.normalize(matched) and not matched.isupper():   # typed with accents: they must agree
        name = g.nodes[hit["node_id"]]["name"]
        same_word = [w for w in rag.WORD.findall(name) if rag.normalize(w) == key]
        if same_word and all(tone(w) != tone(matched) for w in same_word):
            return False
    return True


def _common_phrase(message: str, matched: str) -> bool:
    """"tư vấn giúp mình" in a message that capitalises "HPG": a lower-case run of ordinary Vietnamese words
    typed with accents is a phrase, not the organisation named "Tư vấn"."""
    words = rag.WORD.findall(message)
    cased = any(w[:1].isupper() for w in words[1:])
    span = matched.split()
    return (cased and matched == matched.lower() and any(ord(c) > 127 for c in matched)
            and all(VI_SYLLABLE.match(rag.normalize(w)) for w in span))


def _plausible_person(g: SnapshotGraph, index: rag.EntityIndex, message: str, hit: dict) -> bool:
    """A person's name found inside a longer capitalised name ("Lê Văn Không Có" is not "Lê Vân") or typed with
    other accents is not that person - unless it is a slip in one word of a longer name ("Nguyển Đức Tài") and no
    other person has exactly the typed name."""
    node = g.nodes[hit["node_id"]]
    if node["entity_type"] != "PERSON":
        return True
    matched = hit["matched"]
    at = message.find(matched)
    if at >= 0:
        rest = rag.WORD.findall(message[at + len(matched):])
        if rest and rest[0][:1].isupper() and not rest[0].isupper():
            return False
    typed_accents = any(ord(c) > 127 for c in matched)
    if not typed_accents or tone(matched) == tone(node["name"]):
        return True
    same_key = [n for n in index.keys.get(rag.normalize(matched), ()) if n in g.nodes]
    if any(tone(g.nodes[n]["name"]) == tone(matched) for n in same_key):
        return True   # another profile has exactly this spelling; resolve() picks it
    typed, real = tone(matched).split(), tone(node["name"]).split()
    return len(typed) == len(real) >= 3 and sum(a != b for a, b in zip(typed, real, strict=True)) == 1


def _caps_spans(message: str) -> list[list[tuple[int, int, str]]]:
    """Runs of capitalised words (first letter upper case), each word as (start, end, text)."""
    runs: list[list[tuple[int, int, str]]] = []
    prev_end = -1
    for m in rag.WORD.finditer(message):
        w = m.group(0)
        if not w[:1].isupper():
            prev_end = -1
            continue
        if runs and prev_end >= 0 and not message[prev_end:m.start()].strip():
            runs[-1].append((m.start(), m.end(), w))
        else:
            runs.append([(m.start(), m.end(), w)])
        prev_end = m.end()
    return runs


RUN_GENERIC = {"tmcp", "ctcp", "hdqt", "hdtv", "tgd", "ceo", "chu", "tich", "ong", "ba", "anh", "chi", "ngan", "hang",
               "cong", "ty", "tap", "doan", "tong"}


OPENERS = {"con", "thi", "vay", "the", "va", "nhung", "ma", "neu", "cho", "xin", "hoi", "ok", "a", "u", "uh", "da", "vang",
           "ban", "minh", "toi", "em", "anh", "chi", "giup", "hay", "liet", "tim", "noi", "ke", "biet"}


def _run_name_words(message: str, run: list) -> list:
    """Words of a capitalised run that can be part of a name: not generic words, and not a sentence-opening word that
    is only capitalised because it starts the sentence ("Còn Trần Đình Long?")."""
    words = [w for w in run if rag.normalize(w[2]) not in RUN_GENERIC]
    before = message[:run[0][0]].strip(" \"'(")
    starts = not before or before[-1] in ".?!:\n"
    if words and words[0] is run[0] and starts and (
            rag.normalize(run[0][2]) in OPENERS or rag.normalize(run[0][2]) in rag.STOPWORDS):
        words = words[1:]
    return words


def drop_partial_names(g: SnapshotGraph, message: str, found: list[dict]) -> list[dict]:
    """A match that is only part of a longer capitalised name nobody matched is not that entity: "Ông Nguyễn Hoàng
    Phúc Thịnh" is neither "Nguyễn Hoàng" nor "Thịnh"; "Ngân hàng TMCP Hưng Phú Đông Á" is not "Hưng Phú"."""
    spans = []
    for hit in found:
        at = message.find(hit["matched"])
        spans.append((at, at + len(hit["matched"])) if at >= 0 else None)
    drop = set()
    for run in _caps_spans(message):
        words = _run_name_words(message, run)
        if len(words) < 3:
            continue
        inside = [i for i, sp in enumerate(spans) if sp and run[0][0] <= sp[0] and sp[1] <= run[-1][1]]
        if not inside:
            continue
        uncovered = [w for w in words if not w[2].isupper()
                     and not any(spans[i][0] <= w[0] and w[1] <= spans[i][1] for i in inside)]
        legal_start = rag.normalize(run[0][2]) in ("tmcp", "ctcp") or rag.normalize(
            message[:run[0][0]]).endswith(("ngan hang", "cong ty", "tap doan", "tong cong ty"))
        orgs_inside = sum(1 for i in inside if g.nodes[found[i]["node_id"]]["entity_type"] != "PERSON")
        if uncovered or (legal_start and orgs_inside >= 2):   # "Ngân hàng TMCP Hưng Phú Đông Á": one unknown name
            drop.update(inside)
    return [h for i, h in enumerate(found) if i not in drop]


# A ticker typed in lower case ("kdh", "ssi"): letters that cannot form a Vietnamese syllable.
VI_SYLLABLE = re.compile(r"^(ngh|ng|nh|ch|tr|th|kh|ph|gh|gi|qu|[bcdghklmnpqrstvx])?[aeiouy]+(ng|nh|ch|[cmnpt])?$")


def lower_case_tickers(g: SnapshotGraph, index: rag.EntityIndex, message: str) -> list[dict]:
    if any(c.isupper() for c in message):
        return []
    found = []
    for word in rag.WORD.findall(message):
        if not 3 <= len(word) <= 4 or not word.isascii() or VI_SYLLABLE.match(word) or word in rag.STOPWORDS:
            continue
        ids = index.keys.get(word)
        if ids and ids[0] in g.nodes and g.nodes[ids[0]]["name"].isupper():
            found.append(_entity(g, ids[0], "ticker_lower"))
    return found[:3]


REGISTRY = Path(os.environ.get("VCKG_CHAT_REGISTRY")
                or Path(__file__).resolve().parents[3] / "data" / "campaign" / "mass" / "registry_cumulative.sqlite")
NOT_TICKER = {"ceo", "cfo", "cto", "coo", "ctcp", "tmcp", "hdqt", "hdtv", "vnd", "usd", "gdp", "ipo", "esg", "ubnd"}
_TICKERS: dict[int, dict[str, str]] = {}


def ticker_map(g: SnapshotGraph) -> dict[str, str]:
    """Stock ticker -> graph node, from the identity registry (identity-only rows; read-only)."""
    if id(g) not in _TICKERS:
        found: dict[str, set[str]] = defaultdict(set)
        if REGISTRY.exists():
            with closing(sqlite3.connect(f"file:{REGISTRY.as_posix()}?mode=ro", uri=True)) as db:
                for entity_id, ticker in db.execute("SELECT entity_id, ticker FROM entities WHERE ticker <> ''"):
                    if entity_id in g.nodes and ticker:
                        found[ticker.lower()].add(entity_id)
        _TICKERS.clear()
        _TICKERS[id(g)] = {t: next(iter(ids)) for t, ids in found.items() if len(ids) == 1 and t not in NOT_TICKER}
    return _TICKERS[id(g)]


_SHORT: dict[int, dict[str, tuple[str, ...]]] = {}
LEGAL_INSIDE = re.compile(r"\b(tmcp|thuong mai co phan|co phan)\b")


def short_bank_names(g: SnapshotGraph, index: rag.EntityIndex) -> list[dict]:
    """Keys without the legal form inside the name: "ngân hàng Đại Chúng Việt Nam" -> "Ngân hàng TMCP Đại Chúng
    Việt Nam"."""
    if id(index) not in _SHORT:
        short: dict[str, set[str]] = defaultdict(set)
        for key, ids in index.keys.items():
            if LEGAL_INSIDE.search(key):
                bare = " ".join(LEGAL_INSIDE.sub(" ", key).split())
                if len(bare.split()) >= 3 and bare not in index.keys:
                    short[bare].update(i for i in ids if i in g.nodes)
        _SHORT.clear()
        _SHORT[id(index)] = {k: tuple(v) for k, v in short.items() if len(v) == 1}
    return _SHORT[id(index)]


def short_name_entities(g: SnapshotGraph, index: rag.EntityIndex, message: str) -> list[dict]:
    short = short_bank_names(g, index)
    padded = f" {' '.join(rag.normalize(message).split())} "
    found = []
    for key in sorted(short, key=len, reverse=True):
        if f" {key} " in padded:
            found.append(_entity(g, short[key][0], "name_without_legal_form"))
            padded = padded.replace(f" {key} ", " | ")
    return found[:3]


def registry_tickers(g: SnapshotGraph, message: str) -> list[dict]:
    """"Chủ tịch HPG", "chu tich hpg": a ticker typed in capitals, or in an all-lower-case message."""
    tickers = ticker_map(g)
    lower = not any(c.isupper() for c in message)
    found = []
    for word in rag.WORD.findall(message):
        if len(word) != 3 or not word.isascii() or not word.isalpha():
            continue
        if not (word.isupper() or lower and not VI_SYLLABLE.match(word) and word not in rag.STOPWORDS):
            continue
        node_id = tickers.get(word.lower())
        if node_id and node_id not in {e["node_id"] for e in found}:
            found.append({**_entity(g, node_id, "ticker"), "word": word})
    return found[:3]


EN_ROLE_WORDS = {"chairman", "chairwoman", "chair", "chairs", "director", "board", "founder", "owner", "partner", "bank"}


def given_name_terms(message: str) -> list[str]:
    """Bare given names: a capitalised word standing alone (not inside a longer capitalised name such as "Hà Nội"),
    after an honorific ("ông Vượng", "chủ tịch Long"), or opening a who-is question ("Vượng là ai?")."""
    matches = list(rag.WORD.finditer(message))
    words = [m.group(0) for m in matches]
    norm = [rag.normalize(w) for w in words]
    caps = [w[:1].isupper() for w in words]
    # a word opening a sentence is capitalised anyway ("Chủ tịch VNS là ai? Trả lời xong thì …")
    starts = [i == 0 or message[:m.start()].rstrip()[-1:] in ".?!:" for i, m in enumerate(matches)]
    terms = []
    for i, (w, nw) in enumerate(zip(words, norm, strict=True)):
        titled = not starts[i] and norm[i - 1] in HONORIFIC and caps[i]   # "Bà Hằng": not the stopword "hàng"
        asks_who = starts[i] and bool(WHO_TAIL.match(" ".join(norm[i + 1:]))) and nw not in ("ai", "ong", "ba")
        common = nw in rag.STOPWORDS or nw in NOT_GIVEN
        if not caps[i] or (common and not titled and not asks_who) or w.isupper() and len(w) > 1:
            continue
        if i + 1 < len(words) and f"{nw} {norm[i + 1]}" in COMPOUND_NOUNS:
            continue   # "Ngân hàng", "Công ty" written with a capital
        if (not starts[i] and caps[i - 1] and norm[i - 1] not in HONORIFIC) or (i + 1 < len(words) and caps[i + 1]):
            continue  # part of a longer capitalised name
        after_honorific = not starts[i] and norm[i - 1] in HONORIFIC
        opens_question = starts[i] and bool(WHO_TAIL.match(" ".join(norm[i + 1:])))
        if after_honorific or opens_question or not starts[i]:
            terms.append(nw)
    return terms


def _given_name(g: SnapshotGraph, names: NameIndex, message: str, state: State) -> tuple[list[dict], list[dict], str]:
    """A bare given name: (resolved, candidates to ask about, the term)."""
    terms = given_name_terms(message)
    focus_ids = [f.node_id for f in state.focus]
    near = _neighbours(g, focus_ids) if focus_ids else set()
    typed = {rag.normalize(w): tone(w) for w in rag.WORD.findall(message) if any(ord(c) > 127 for c in w)}
    for term in dict.fromkeys(terms):
        for cand in (term, term.split()[-1]):
            ids = names.given.get(cand)
            if not ids:
                continue
            ids = list(ids)
            if cand in typed:   # typed with accents: "Hằng" is not "Hàng", "Trả" is not "Trà"
                ids = [n for n in ids if tone(g.nodes[n]["name"].split()[-1]) == typed[cand]]
                if not ids:
                    continue
            close = [n for n in ids if n in near]
            if len(close) == 1:
                return [_entity(g, close[0], "given_name_in_context")], [], _shown(cand, typed)
            if len(ids) == 1:
                return [_entity(g, ids[0], "given_name")], [], _shown(cand, typed)
            top, second = (g.nodes[ids[0]].get("degree") or 0), (g.nodes[ids[1]].get("degree") or 0)
            if top >= 5 and top >= 3 * max(second, 1):
                # "Vượng là ai?": the one the graph knows best, but say so and offer the others
                return [{**_entity(g, ids[0], "given_name_dominant"), "others": ids[1:6], "same_given": len(ids)}],                     [], _shown(cand, typed)
            return [], [{**_entity(g, n, "candidate"), "same_given": len(ids)} for n in ids[:6]], _shown(cand, typed)
    return [], [], ""


SKIP = frozenset(rag.STOPWORDS | {"cong", "ty", "con", "ngan", "hang", "tap", "doan", "nhung", "nao", "gi", "co",
                                   "ai", "la", "cua", "ve", "voi", "va", "khong", "bao", "nhieu", "dang", "dieu",
                                   "hanh", "so", "huu", "chu", "tich", "lien", "he", "quan", "hdqt", "gom", "nam"})


def _fuzzy(g: SnapshotGraph, index: rag.EntityIndex, names: NameIndex, message: str) -> list[dict]:
    """Close spelling of a name ("Vin group", "Hoa Phat grup"): spans that start and end with a content word,
    compared without spaces; exact first, then a near-identical spelling of similar length."""
    tokens = rag.normalize(message).split()
    words = rag.WORD.findall(message.replace("_", " "))
    # a writer who capitalises names elsewhere ("trận Việt Nam") gives lower-case words no near-spelling guesses
    cased = len(words) == len(tokens) and any(w[:1].isupper() for w in words[1:])
    best = None
    for size in range(min(4, len(tokens)), 0, -1):
        for i in range(len(tokens) - size + 1):
            span = tokens[i:i + size]
            if span[0] in SKIP or span[-1] in SKIP:
                continue
            joined = "".join(span)
            if len(joined) < (6 if size == 1 else 5):
                continue
            if cased and i + size < len(words) and words[i + size][:1].isupper() and words[i][:1].isupper():
                continue   # the start of a longer name ("Lê Văn Không Có" is not "Lê Vân")
            if joined in names.nospace:
                return [_entity(g, index.keys[names.nospace[joined]][0], "fuzzy")]
            if cased and not words[i][:1].isupper():
                continue
            pool = [k for k in names.nospace if abs(len(k) - len(joined)) <= 2]
            hit = process.extractOne(joined, pool, scorer=fuzz.ratio, score_cutoff=92)
            if hit and (best is None or hit[1] > best[1]):
                best = hit
    if not best:
        return []
    return [_entity(g, index.keys[names.nospace[best[0]]][0], "fuzzy")]


def resolve(g: SnapshotGraph, index: rag.EntityIndex, message: str, state: State) -> Resolution:
    res = Resolution()
    if (chosen := pick_clarification(message, state)) and chosen["node_id"] in g.nodes:
        res.entities, res.picked = [_entity(g, chosen["node_id"], "clarified")], True
        return res
    norm = rag.normalize(message)
    found = [e for e in rag.find_entities(index, message, limit=4)
             if e["node_id"] in g.nodes and _plausible(g, index, message, e)]
    found = drop_partial_names(g, message, found)
    if state.clarify and (chosen := _clarified_by_context(g, found, state, name_index(g, index))):
        res.entities, res.picked = [chosen], True
        return res
    if not found and (item := list_reference(norm, state)) and item["node_id"] in g.nodes:
        res.entities = [item]
        return res
    res.entities = [_entity(g, e["node_id"], "name") for e in found]
    for i, (e, hit) in enumerate(zip(res.entities, found, strict=True)):
        if e["entity_type"] == "PERSON":   # people with the same full name are kept apart by entity resolution
            ids = index.keys.get(rag.normalize(hit["matched"]), ())
            exact = [n for n in ids if n in g.nodes and tone(g.nodes[n]["name"]) == tone(hit["matched"])]
            if exact and tone(g.nodes[e["node_id"]]["name"]) != tone(hit["matched"]):
                e = res.entities[i] = _entity(g, exact[0], "name")   # "Nguyễn Văn Thiền", not "Thiện"
            e["same_name"] = [n for n in ids if n != e["node_id"] and n in g.nodes
                              and g.nodes[n]["entity_type"] == "PERSON"]
    if not res.entities:
        res.entities = short_name_entities(g, index, message) or lower_case_tickers(g, index, message)
    known_ids = {e["node_id"] for e in res.entities}
    inside = " ".join(rag.normalize(h["matched"]) for h in found)   # "DIC Corp": DIC is part of a matched name
    res.entities += [{k: v for k, v in e.items() if k != "word"} for e in registry_tickers(g, message)
                     if e["node_id"] not in known_ids and rag.normalize(e["word"]) not in inside.split()
                     and rag.normalize(e["word"]) not in {rag.normalize(x["name"]) for x in res.entities}
                     ][:max(0, 3 - len(res.entities))]
    for i, (e, hit) in enumerate(zip(list(res.entities), found)):
        owners = _acronym_owners(g, hit["matched"], e["node_id"])
        if owners:   # "CMC": the short name of more than one organisation
            res.entities[i] = _entity(g, owners[0], "acronym")
            res.alternatives = [_entity(g, n, "candidate") for n in owners[1:4]]
            res.alt_reason, res.alt_term = "acronym", hit["matched"]
    if found and (WHO_PERSON.search(norm) or _titled_given(message)) and all(g.nodes[e["node_id"]]["entity_type"] != "PERSON"
                                                 and len(e["matched"].split()) == 1 for e in found):
        # "Hương là ai?": a person is meant; a one-word organisation name is only one of the candidates
        people, cands, term = _given_name(g, name_index(g, index), message, state)
        if people or cands:
            res.entities = people
            _offer_other_given(g, res, term)
            res.clarify = (cands + [_entity(g, found[0]["node_id"], "candidate")]) if cands else []
            res.clarify_term = term
    if not res.entities:
        names = name_index(g, index)
        res.entities, res.clarify, res.clarify_term = _given_name(g, names, message, state)
        _offer_other_given(g, res)
        if not res.entities and not res.clarify:
            res.entities = brand_entities(g, names, message)
        if not res.entities and not res.clarify:
            res.entities = camel_case_names(g, index, message) or [
                e for e in spelling_variants(g, index, message) if _accents_agree(g, message, e)]
        if not res.entities and not res.clarify and len(norm.split()) <= 12 and not unknown_long_name(message):
            res.entities = [e for e in _fuzzy(g, index, names, message) if _accents_agree(g, message, e)]
    pronoun, ask = _pronoun_entities(norm, state)
    if ask and not res.entities and not res.clarify:
        # "Tổng giám đốc PG Bank tên gì?" then "ông ấy …": read it as the first person the answer named (the best
        # match of the question), say so, and offer the others - what a person would assume, but stated.
        res.entities = [{**ask[0], "how": "pronoun_assumed"}]
        res.alternatives = ask[1:]
        res.from_focus = True
        return res
    if ask and res.entities:
        # "ông ấy có cổ phần CTD không?" after a list of CTD chairmen: the first one the answer named
        pronoun = [{**ask[0], "how": "pronoun_answer"}]
    bare = BARE.search(f" {norm} ") if not res.entities else bare_honorific(message)
    if not pronoun and not res.clarify and bare and not any(e["entity_type"] == "PERSON" for e in res.entities):
        pronoun, ask = _pick_referent(state, ("PERSON",))
        if ask and not res.entities:
            res.clarify, res.clarify_term = ask, ""
            return res
    if pronoun:
        known = {e["node_id"] for e in res.entities}
        extra = [p for p in pronoun if p["node_id"] not in known]
        if extra:
            res.from_focus = True
            res.entities = res.entities + extra if res.entities else extra
            res.clarify = [] if res.entities else res.clarify
    return res


def focus_of(entities: list[dict]) -> list[Focus]:
    return [Focus(e["node_id"], e["name"], e["entity_type"]) for e in entities]


def _shown(key: str, typed: dict[str, str]) -> str:
    """The given name as the user typed it ("Hằng"), for the clarifying question."""
    return " ".join(typed.get(w, w) for w in key.split()).title()


def _titled_given(message: str) -> bool:
    """"Bà Hoa làm ở công ty nào": an honorific before one capitalised word means a person."""
    words = rag.WORD.findall(message)
    return any(w.lower() in ("ông", "bà", "anh", "chị") and i + 1 < len(words) and words[i + 1][:1].isupper()
               and (i + 2 >= len(words) or not words[i + 2][:1].isupper()) for i, w in enumerate(words))


def _clarified_by_context(g: SnapshotGraph, found: list[dict], state: State, names: NameIndex | None = None
                          ) -> dict | None:
    """"ý mình là ông chủ tịch FDC" after "Hiếu là ai?": the one candidate related to the organisation named - among
    those listed, or else among everyone with that given name (the list shows only the best known few)."""
    orgs = [h["node_id"] for h in found if g.nodes[h["node_id"]]["entity_type"] != "PERSON"]
    if not orgs:
        return None
    near = _neighbours(g, orgs)
    hits = [c["node_id"] for c in state.clarify if c["node_id"] in near and c["node_id"] in g.nodes]
    if not hits and names is not None and state.clarify_question:
        given = {c["name"].split()[-1].lower() for c in state.clarify if c.get("entity_type") == "PERSON"}
        for term in dict.fromkeys(given_name_terms(state.clarify_question)):
            ids = names.given.get(term.split()[-1]) or []
            hits = [n for n in ids if n in near and g.nodes[n]["name"].split()[-1].lower() in given]
            if hits:
                break
    return _entity(g, hits[0], "clarified_by_context") if len(hits) == 1 else None


_OWNERS: dict[int, dict[str, list[str]]] = {}


def _acronym_owners(g: SnapshotGraph, matched: str, node_id: str) -> list[str]:
    """Organisations whose name ends with the typed acronym ("Tập đoàn Công nghệ CMC" for "CMC"), best first, when
    one of them is better known than the node matched by name; empty otherwise."""
    node = g.nodes[node_id]
    if not (matched.isupper() and 2 <= len(matched) <= 5 and node["entity_type"] in ORG_TYPES
            and node["name"].upper() == matched.upper()):   # only a node that is nothing but the acronym
        return []
    if ticker_map(g).get(matched.lower()) == node_id:   # "SSI", "TCO": the listed company's own ticker
        return []
    if id(g) not in _OWNERS:
        owners: dict[str, list[str]] = defaultdict(list)
        for n, node in g.nodes.items():
            words = node["name"].split()
            if node["entity_type"] in ORG_TYPES and len(words) >= 2 and words[-1].isupper():
                owners[words[-1].lower()].append(n)
        _OWNERS.clear()
        _OWNERS[id(g)] = owners
    others = [n for n in _OWNERS[id(g)].get(matched.lower(), []) if n != node_id]
    if not others:
        return []
    best = sorted(others, key=lambda n: _rank(g, n))
    if (g.nodes[best[0]].get("degree") or 0) <= (node.get("degree") or 0):
        return []
    return [best[0], node_id, *best[1:]]


def camel_case_names(g: SnapshotGraph, index: rag.EntityIndex, message: str) -> list[dict]:
    """"eBay", "iPhone": a name whose capital is not its first letter is still a name."""
    found = []
    for word in rag.WORD.findall(message):
        if word[:1].islower() and any(c.isupper() for c in word[1:]):
            ids = index.keys.get(rag.normalize(word))
            if ids and ids[0] in g.nodes and rag.normalize(word) in index.display:
                found.append(_entity(g, ids[0], "name"))
    return found[:3]


_VARIANTS: dict[int, dict[str, tuple[str, ...]]] = {}
_IY = re.compile(r"y\b")
_LEGAL_HEAD = re.compile(r"^(ctcp|cong ty co phan|cong ty tnhh|cong ty|tap doan|tong cong ty|ngan hang tmcp|ngan hang) ")


def spelling_variants(g: SnapshotGraph, index: rag.EntityIndex, message: str) -> list[dict]:
    """"Sợi Thế Kỉ" for "CTCP Sợi Thế Kỷ": i/y at the end of a syllable and the legal form left out."""
    if id(index) not in _VARIANTS:
        variants: dict[str, set[str]] = defaultdict(set)
        for key, ids in index.keys.items():
            bare = _LEGAL_HEAD.sub("", key)
            for form in {key, bare}:
                # a bare short form ("Sài Gòn" from "Ngân hàng TMCP Sài Gòn") is too often a place or a word
                if len(form.split()) >= (2 if form == key else 3):
                    variants[_IY.sub("i", form)].update(i for i in ids if i in g.nodes)
        _VARIANTS.clear()
        _VARIANTS[id(index)] = {k: tuple(v) for k, v in variants.items() if len(v) == 1}
    table = _VARIANTS[id(index)]
    plain = rag.normalize(message).split()
    words = _IY.sub("i", " ".join(plain)).split()
    for size in range(min(6, len(words)), 1, -1):
        for i in range(len(words) - size + 1):
            key = " ".join(words[i:i + size])
            # an exact name was already tried (and dropped, e.g. inside an invented longer name): not a variant
            if key in table and " ".join(plain[i:i + size]) not in index.keys:
                return [_entity(g, table[key][0], "spelling_variant")]
    return []


def unknown_long_name(message: str) -> bool:
    """A capitalised name of three or more words ("Ngân hàng TMCP Đông Phong Việt") that matched nothing: say it is
    not in the graph rather than guess a near spelling."""
    return any(len(_run_name_words(message, run)) >= 3 for run in _caps_spans(message))


def _accents_agree(g: SnapshotGraph, message: str, entity: dict) -> bool:
    """A near-spelling match must not contradict the accents the user typed ("Sơn làm" is not "Sơn Lâm")."""
    name_words = {rag.normalize(w): tone(w) for w in rag.WORD.findall(g.nodes[entity["node_id"]]["name"])}
    for w in rag.WORD.findall(message):
        key = rag.normalize(w)
        if any(ord(c) > 127 for c in w) and key in name_words and name_words[key] != tone(w):
            return False
    return True


def _offer_other_given(g: SnapshotGraph, res: Resolution, term: str = "") -> None:
    """Move the other people with the same given name of a dominant pick into the alternatives."""
    if res.entities and res.entities[0].get("how") == "given_name_dominant" and "others" in res.entities[0]:
        first = dict(res.entities[0])
        others, total = first.pop("others"), first.pop("same_given", 0)
        res.entities[0] = first
        if others:
            res.alternatives = [_entity(g, n, "candidate") for n in others if n in g.nodes]
            res.alt_reason, res.alt_term = "given_name", f"{term or res.clarify_term}|{total}"
