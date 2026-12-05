"""Graph retrieval for cited answers (GraphRAG) over the unified snapshot.

Two uses, both answered by the local small language model from retrieved graph facts only:

* node summary: the edges around one node (ranked by support tier, article count and status) plus its place in
  the network (PageRank rank, Louvain community and its leading members, k-core);
* free question: entities named in the question are found by exact name/alias matching (never by the model),
  the relation types asked for come from keywords, then the facts are the node's neighbourhood (one entity) or
  the shortest paths between the first two entities.

Every fact carries a number; the answer must cite only those numbers and may only use numbers (years, amounts,
counts) that occur in the retrieved context. When the model is off or the answer fails these checks, a plain
answer is built from the facts instead. Nothing here is a measured accuracy.
"""
from __future__ import annotations

import json
import re
import unicodedata
from bisect import bisect_right
from collections import Counter, defaultdict
from collections.abc import Callable
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from vckg.final_project.relation_paths import SnapshotGraph, find_relation

PROMPT_VERSION = "graphrag-v2"
MAX_FACTS = 12
MAX_ALIAS_TOKENS = 12

PREDICATE_VI = {
    "CHAIR_OF": "là chủ tịch của", "CEO_OF": "là tổng giám đốc của", "BOARD_MEMBER_OF": "là thành viên HĐQT của",
    "FOUNDED": "sáng lập", "OWNS_SHARES_IN": "sở hữu cổ phần tại", "SUBSIDIARY_OF": "là công ty con của",
    "ACQUIRED": "mua lại", "LENDS_TO": "cho vay", "ISSUED_BOND": "phát hành lô trái phiếu",
    "JOINT_VENTURE_WITH": "liên doanh với", "PARTNERS_WITH": "hợp tác với", "SANCTIONED_BY": "bị xử phạt bởi",
    "PROSECUTED_BY": "bị khởi tố/truy tố bởi"}
PREDICATE_SHORT = {
    "CHAIR_OF": "chủ tịch", "CEO_OF": "tổng giám đốc", "BOARD_MEMBER_OF": "thành viên HĐQT", "FOUNDED": "sáng lập",
    "OWNS_SHARES_IN": "sở hữu cổ phần", "SUBSIDIARY_OF": "công ty con", "ACQUIRED": "mua lại", "LENDS_TO": "cho vay",
    "ISSUED_BOND": "phát hành trái phiếu", "JOINT_VENTURE_WITH": "liên doanh", "PARTNERS_WITH": "hợp tác",
    "SANCTIONED_BY": "bị xử phạt", "PROSECUTED_BY": "bị khởi tố/truy tố"}
STATUS_VI = {"FACT": "đang hiệu lực", "HISTORICAL": "trước đây", "ENDED": "đã kết thúc", "PLANNED": "dự kiến",
             "ALLEGED": "bị cáo buộc"}
TYPE_VI = {"PERSON": "người", "ORGANIZATION": "tổ chức", "BANK": "ngân hàng", "REGULATOR": "cơ quan quản lý",
           "GOVERNMENT_AGENCY": "cơ quan nhà nước", "BOND_ISSUE": "lô trái phiếu", "BOND": "lô trái phiếu"}
TIER_SCORE = {"A_CORROBORATED": 2.0, "B_SINGLE_EVENT": 1.5, "B_SINGLE_RULE": 1.0, "C_SINGLE_LLM": 0.5}
LEADERSHIP = ("CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED")
# Phrases are matched on the accent-free, lower-case question, on word boundaries.
INTENTS: dict[str, tuple[str, ...]] = {
    "chu tich": ("CHAIR_OF",), "tong giam doc": ("CEO_OF",), "ceo": ("CEO_OF",), "giam doc": ("CEO_OF",),
    "hdqt": ("BOARD_MEMBER_OF", "CHAIR_OF"), "hoi dong quan tri": ("BOARD_MEMBER_OF", "CHAIR_OF"),
    "lanh dao": LEADERSHIP, "dieu hanh": ("CEO_OF", "CHAIR_OF"), "dung dau": ("CHAIR_OF", "CEO_OF"),
    "sang lap": ("FOUNDED",), "thanh lap": ("FOUNDED",),
    "co dong": ("OWNS_SHARES_IN",), "so huu": ("OWNS_SHARES_IN", "SUBSIDIARY_OF"), "nam giu": ("OWNS_SHARES_IN",),
    "gop von": ("OWNS_SHARES_IN",), "rot von": ("OWNS_SHARES_IN",),
    "cong ty con": ("SUBSIDIARY_OF", "OWNS_SHARES_IN"), "cong ty me": ("SUBSIDIARY_OF", "OWNS_SHARES_IN"),
    "mua lai": ("ACQUIRED",), "thau tom": ("ACQUIRED",), "sap nhap": ("ACQUIRED",),
    "cho vay": ("LENDS_TO",), "khoan vay": ("LENDS_TO",), "tin dung": ("LENDS_TO",),
    "trai phieu": ("ISSUED_BOND",), "lien doanh": ("JOINT_VENTURE_WITH",),
    "hop tac": ("PARTNERS_WITH", "JOINT_VENTURE_WITH"), "doi tac": ("PARTNERS_WITH", "JOINT_VENTURE_WITH"),
    "xu phat": ("SANCTIONED_BY",), "bi phat": ("SANCTIONED_BY",), "phat tien": ("SANCTIONED_BY",),
    "vi pham": ("SANCTIONED_BY", "PROSECUTED_BY"), "khoi to": ("PROSECUTED_BY",), "truy to": ("PROSECUTED_BY",),
    "bi bat": ("PROSECUTED_BY",), "dieu tra": ("PROSECUTED_BY",)}
TICKER_CONTEXT = {"ma", "phieu", "hose", "hnx", "upcom"}
# Common words of a question; a one-word name equal to one of them is never taken as an entity.
STOPWORDS = frozenset(re.findall(r"\w+", "ai nao nhung cac co la gi ve cua va voi trong nam cong ty ngan hang tap "
                                 "doan ong ba nguoi khi sau truoc tai o dau bao nhieu the nhu hay hoac thi se da "
                                 "dang duoc bi cho tu den theo mot hai moi nhat lon chu tich giam doc so huu lien quan he"))
# Legal forms dropped to get the name people say ("CTCP Tập đoàn Hòa Phát" -> "hoa phat"); banks keep theirs.
LEGAL_PREFIX = re.compile(r"^(?:(?:ctcp|cong ty co phan|cong ty tnhh(?: mtv| mot thanh vien)?|cong ty|tong cong ty|"
                          r"tap doan)\s+)+")
LEGAL_SUFFIX = re.compile(r"(?:\s+(?:ctcp|jsc|group|holdings?|corporation|corp))+$")
# Words that restrict a question without entity to one kind of node.
TYPE_WORDS = {"ngan hang": ("BANK",), "nguoi": ("PERSON",), "ai": ("PERSON",), "ong": ("PERSON",), "ba": ("PERSON",),
              "doanh nhan": ("PERSON",), "cong ty": ("ORGANIZATION", "BANK"), "doanh nghiep": ("ORGANIZATION", "BANK"),
              "tap doan": ("ORGANIZATION",), "co quan": ("GOVERNMENT_AGENCY", "REGULATOR")}
# Which end of a relation the question ranks ("which bank issued ...": the subject; "who sanctioned ...": the object).
RANKED_END = {"SANCTIONED_BY": "subject_id", "PROSECUTED_BY": "subject_id"}
NUMBER = re.compile(r"\d+(?:[.,]\d+)*")
CITATION = re.compile(r"\[(\d+)\]")
WORD = re.compile(r"\w+")


def normalize(text: str) -> str:
    """Lower case, no accents (đ -> d), letters and digits only, single spaces."""
    text = unicodedata.normalize("NFD", (text or "").replace("đ", "d").replace("Đ", "D"))
    text = "".join(char for char in text if unicodedata.category(char) != "Mn").lower()
    return " ".join(WORD.findall(text.replace("_", " ")))


def _aliases(raw: str | None) -> list[str]:
    raw = (raw or "").strip()
    if not raw:
        return []
    if raw.startswith("["):
        try:
            return [str(item) for item in json.loads(raw)]
        except json.JSONDecodeError:
            return []
    return raw.split("|")


@dataclass(frozen=True)
class EntityIndex:
    keys: dict[str, tuple[str, ...]]   # normalized name/alias -> node ids, best first
    display: frozenset[str]            # keys that are a node's own display name (not only an alias)
    longest: int


@dataclass
class Retrieval:
    kind: str
    entities: list[dict]
    predicates: list[str]
    edge_uids: list[str]
    hops: dict[str, int] = field(default_factory=dict)
    paths: list[dict] = field(default_factory=list)
    note: str = ""


def short_name(key: str) -> str:
    """Name without a leading company form or a trailing group word; empty when nothing usable is left."""
    short = LEGAL_SUFFIX.sub("", LEGAL_PREFIX.sub("", key)).strip()
    if short == key or len(short) < 3 or (" " not in short and short in STOPWORDS):
        return ""
    return short


def build_index(nodes: dict[str, dict], curated: list[list[str]] | None = None) -> EntityIndex:
    """Exact names and aliases first; a name without its legal form only where no exact key says otherwise.

    ``curated`` groups (config/identity_aliases.yaml: legal name, brand, ticker of one company) lend their other names
    to the node whose whole name is one of them, unless that key already names another node."""
    keys: dict[str, set[str]] = defaultdict(set)
    shorts: dict[str, set[str]] = defaultdict(set)
    display: set[str] = set()
    for node_id, node in nodes.items():
        name = normalize(node["name"])
        person = node.get("entity_type") == "PERSON"
        if " " not in name and person:
            continue  # a one-word person name ("Nhung") is not an identity
        if len(name) >= 2:
            keys[name].add(node_id)
            display.add(name)
        for alias in _aliases(node.get("aliases")):
            key = normalize(alias)
            if len(key) >= 2:
                keys[key].add(node_id)
        if not person:
            for key in [name, *map(normalize, _aliases(node.get("aliases")))]:
                if short := short_name(key):
                    shorts[short].add(node_id)
    for group in curated or []:
        names = [normalize(alias) for alias in group]
        owners = {node_id for key in names for node_id in keys.get(key, ()) if normalize(nodes[node_id]["name"]) == key}
        if len(owners) == 1:
            for key in names:
                keys.setdefault(key, set(owners))
    for short, ids in shorts.items():
        if short not in keys:
            keys[short] = ids
            display.add(short)
    rank = lambda node_id: (-(nodes[node_id].get("degree") or 0), -(nodes[node_id].get("pagerank") or 0), node_id)
    ordered = {key: tuple(sorted(ids, key=rank)) for key, ids in keys.items()}
    longest = min(MAX_ALIAS_TOKENS, max((len(key.split()) for key in ordered), default=1))
    return EntityIndex(ordered, frozenset(display), longest)


@lru_cache(maxsize=4)
def _index_for(path: str, mtime: float) -> EntityIndex:
    import sqlite3
    from contextlib import closing

    with closing(sqlite3.connect(f"file:{Path(path).as_posix()}?mode=ro", uri=True)) as db:
        db.row_factory = sqlite3.Row
        nodes = {r["node_id"]: dict(r) for r in db.execute(
            "SELECT node_id,name,entity_type,aliases,degree,pagerank FROM nodes")}
    return build_index(nodes, _curated())


def _curated() -> list[list[str]]:
    import yaml

    from vckg.kg.schema import ROOT

    path = ROOT / "config" / "identity_aliases.yaml"
    return yaml.safe_load(path.read_text(encoding="utf-8")).get("groups", []) if path.exists() else []


def entity_index(path: Path) -> EntityIndex:
    return _index_for(str(path), path.stat().st_mtime)


def find_entities(index: EntityIndex, question: str, limit: int = 3) -> list[dict]:
    """Longest exact name/alias matches, left to right. A one-word match must be capitalised in the question and
    not a common word; a short alias that is not the node's own name (a bare ticker) must be typed in capitals or
    follow a ticker word ("mã", "cổ phiếu")."""
    words = WORD.findall(question or "")
    tokens = [normalize(word) for word in words]
    found, seen, i = [], set(), 0
    while i < len(tokens) and len(found) < limit:
        for size in range(min(index.longest, len(tokens) - i), 0, -1):
            key = " ".join(tokens[i:i + size])
            ids = index.keys.get(key)
            if not ids:
                continue
            if size == 1:
                typed_code = len(words[i]) >= 3 and words[i].isupper()  # the user typed a code such as FPT, MSN
                ticker_word = i > 0 and tokens[i - 1] in TICKER_CONTEXT
                if key in STOPWORDS or not (words[i][:1].isupper() or ticker_word):
                    continue
                if key not in index.display and len(key) <= 4 and not (typed_code or ticker_word):
                    continue
            if ids[0] not in seen:
                found.append({"node_id": ids[0], "matched": " ".join(words[i:i + size]), "alternatives": len(ids) - 1})
                seen.add(ids[0])
            i += size
            break
        else:
            i += 1
    return found


def detect_predicates(question: str) -> list[str]:
    text = f" {normalize(question)} "
    wanted: list[str] = []
    for phrase, predicates in INTENTS.items():
        if f" {phrase} " in text:
            wanted.extend(p for p in predicates if p not in wanted)
    return wanted


def _adjacency(g: SnapshotGraph) -> dict[str, list[str]]:
    adjacency = g.__dict__.get("_rag_adjacency")
    if adjacency is None:
        adjacency = defaultdict(list)
        for uid, edge in g.edges.items():
            adjacency[edge["subject_id"]].append(uid)
            adjacency[edge["object_id"]].append(uid)
        g.__dict__["_rag_adjacency"] = adjacency
    return adjacency


def _other(edge: dict, node_id: str) -> str:
    return edge["object_id"] if edge["subject_id"] == node_id else edge["subject_id"]


def edge_score(g: SnapshotGraph, uid: str, wanted: set[str], anchor: str) -> float:
    edge = g.edges[uid]
    other = g.nodes[_other(edge, anchor)]
    return (3.0 * (edge["predicate"] in wanted) + TIER_SCORE.get(edge.get("support_tier") or "", 0.5)
            + 0.3 * min(edge.get("article_count") or 1, 5) + 0.3 * (edge["factual_status"] == "FACT")
            + min(1.0, 200 * (other.get("pagerank") or 0)))


def neighbourhood(g: SnapshotGraph, node_id: str, predicates: list[str] | None = None,
                  limit: int = MAX_FACTS, types: list[str] | None = None) -> tuple[list[str], dict[str, int], str]:
    """Best edges around a node. When no relation type is asked and the first hop is thin, the neighbours' best
    edges are added (marked as second hop); a typed question stays on the node's own edges."""
    adjacency, wanted, note = _adjacency(g), set(predicates or ()), ""
    ranked = sorted(adjacency.get(node_id, []), key=lambda uid: (-edge_score(g, uid, wanted, node_id), uid))
    if wanted:
        matching = [uid for uid in ranked if g.edges[uid]["predicate"] in wanted]
        typed = [uid for uid in matching if g.nodes[_other(g.edges[uid], node_id)]["entity_type"] in (types or ())]
        matching = typed or matching  # "Ngân hàng nào bị UBCK phạt?": keep the banks when there are any
        if matching:
            ranked = matching
            if len(matching) > limit:
                note = (f"Có {len(matching)} quan hệ đúng loại được hỏi quanh {g.nodes[node_id]['name']}; dưới đây là "
                        f"{limit} quan hệ có nhiều bằng chứng nhất.")
        else:
            note = "Đồ thị không có quan hệ đúng loại được hỏi quanh thực thể này; dưới đây là các quan hệ gần nhất."
    chosen = ranked[:limit]
    hops = dict.fromkeys(chosen, 1)
    if len(chosen) < 5 and not wanted:
        neighbours = sorted({_other(g.edges[uid], node_id) for uid in chosen},
                            key=lambda n: (-(g.nodes[n].get("pagerank") or 0), n))
        for neighbour in neighbours:
            for uid in sorted(adjacency.get(neighbour, []), key=lambda u: (-edge_score(g, u, wanted, neighbour), u)):
                if len(chosen) >= min(limit, 8):
                    break
                if uid not in hops and node_id not in (g.edges[uid]["subject_id"], g.edges[uid]["object_id"]):
                    chosen.append(uid)
                    hops[uid] = 2
    return chosen, hops, note


def detect_types(question: str) -> list[str]:
    text = f" {normalize(question)} "
    return list(dict.fromkeys(t for phrase, types in TYPE_WORDS.items() if f" {phrase} " in text for t in types))


def ranking(g: SnapshotGraph, predicates: list[str], types: list[str], top: int = 6) -> tuple[list[dict], list[str]]:
    """Nodes with the most relations of the asked kinds over the whole graph, and their best edges as examples."""
    counts: Counter = Counter()
    edges: dict[str, list[str]] = defaultdict(list)
    for uid, edge in g.edges.items():
        if edge["predicate"] not in predicates:
            continue
        node_id = edge[RANKED_END.get(edge["predicate"], "subject_id")]
        if types and g.nodes[node_id]["entity_type"] not in types:
            continue
        counts[node_id] += 1
        edges[node_id].append(uid)
    leaders = sorted(counts, key=lambda n: (-counts[n], -(g.nodes[n].get("pagerank") or 0), n))[:top]
    uids = [uid for n in leaders for uid in sorted(edges[n], key=lambda u: (-edge_score(g, u, set(predicates), n), u))[:2]]
    return [{**_brief(g, n), "count": counts[n]} for n in leaders], uids


def retrieve(g: SnapshotGraph, index: EntityIndex, question: str) -> Retrieval:
    entities = [{**e, **_brief(g, e["node_id"])} for e in find_entities(index, question) if e["node_id"] in g.nodes]
    predicates = detect_predicates(question)
    if not entities and predicates:
        leaders, uids = ranking(g, predicates, detect_types(question))
        if leaders:
            kinds = ", ".join(PREDICATE_SHORT.get(p, p) for p in predicates)
            note = (f"Câu hỏi không nêu thực thể cụ thể nên xếp hạng trên toàn đồ thị theo số quan hệ ({kinds}): "
                    + "; ".join(f"{row['name']} ({row['count']})" for row in leaders) + ".")
            return Retrieval("global", leaders, predicates, uids, dict.fromkeys(uids, 1), note=note)
    if not entities:
        return Retrieval("none", [], predicates, [], note="Chưa nhận ra thực thể nào trong câu hỏi. Hãy gõ tên công ty, "
                         "ngân hàng, cơ quan hay người như trong đồ thị (ví dụ: PV GAS, Vingroup, Phạm Nhật Vượng).")
    if len(entities) >= 2:
        a, b = entities[0]["node_id"], entities[1]["node_id"]
        result = find_relation(g, a, b, k=3, max_hops=4, exclude_authorities=False)
        if result["paths"]:
            uids, hops = [], {}
            for path in result["paths"]:
                for step, edge in enumerate(path["edges"], 1):
                    if edge["edge_uid"] not in hops and len(uids) < MAX_FACTS:
                        uids.append(edge["edge_uid"])
                        hops[edge["edge_uid"]] = step
            return Retrieval("path", entities[:2], predicates, uids, hops, result["paths"])
        note = (f"Không có đường liên hệ trong 4 bước giữa {entities[0]['name']} và {entities[1]['name']}; "
                f"dưới đây là các quan hệ quanh {entities[0]['name']}.")
        uids, hops, _ = neighbourhood(g, a, predicates)
        return Retrieval("node", entities[:2], predicates, uids, hops, note=note)
    uids, hops, note = neighbourhood(g, entities[0]["node_id"], predicates, types=detect_types(question))
    return Retrieval("node", entities[:1], predicates, uids, hops, note=note)


def _brief(g: SnapshotGraph, node_id: str) -> dict:
    node = g.nodes[node_id]
    return {"node_id": node_id, "name": node["name"], "entity_type": node["entity_type"], "degree": node["degree"],
            "pagerank": node["pagerank"], "community": node["community"], "core_number": node["core_number"]}


def _network(g: SnapshotGraph) -> dict:
    cached = g.__dict__.get("_rag_network")
    if cached is None:
        ranks = sorted(node.get("pagerank") or 0 for node in g.nodes.values())
        members: dict[int, list[str]] = defaultdict(list)
        for node_id, node in g.nodes.items():
            members[node["community"]].append(node_id)
        for ids in members.values():
            ids.sort(key=lambda n: (-(g.nodes[n].get("pagerank") or 0), n))
        cores = Counter(node.get("core_number") or 0 for node in g.nodes.values())
        cached = {"ranks": ranks, "members": members, "max_core": max(cores) if cores else 0}
        g.__dict__["_rag_network"] = cached
    return cached


def network_position(g: SnapshotGraph, node_id: str) -> dict:
    net, node = _network(g), g.nodes[node_id]
    total = len(net["ranks"])
    rank = total - bisect_right(net["ranks"], node.get("pagerank") or 0) + 1
    members = net["members"].get(node["community"], [])
    return {"degree": node["degree"], "pagerank_rank": rank, "node_count": total, "community": node["community"],
            "community_size": len(members), "community_leaders": [g.nodes[n]["name"] for n in members if n != node_id][:5],
            "core_number": node.get("core_number") or 0, "max_core": net["max_core"]}


def network_text(name: str, position: dict) -> str:
    leaders = ", ".join(position["community_leaders"]) or "không có thành viên khác"
    return (f"Chỉ số mạng của {name} (tính trên đồ thị, không phải trích báo): bậc {position['degree']}; "
            f"PageRank xếp hạng {position['pagerank_rank']} trên {position['node_count']} node; thuộc cộng đồng "
            f"Louvain số {position['community']} gồm {position['community_size']} node, nổi bật: {leaders}; "
            f"k-core {position['core_number']} (lõi sâu nhất của mạng là {position['max_core']}).")


def facts(g: SnapshotGraph, uids: list[str], evidence: Callable[[str], list[dict]],
          hops: dict[str, int] | None = None) -> tuple[list[dict], list[str]]:
    """Numbered sources (for the reader) and fact lines (for the model), in the same order. With ``hops``, edges
    that only touch a neighbour are marked so the model does not attach them to the asked node."""
    sources, lines = [], []
    for number, uid in enumerate(uids, 1):
        edge = g.edges[uid]
        subject, object_ = g.nodes[edge["subject_id"]]["name"], g.nodes[edge["object_id"]]["name"]
        quotes = evidence(uid)
        status = STATUS_VI.get(edge["factual_status"], edge["factual_status"])
        successor = g.edges.get(edge.get("superseded_by") or "")
        if successor:
            status += f", bài sau cho biết {g.nodes[successor['subject_id']]['name']} đã được bầu/bổ nhiệm thay"
        cited = " | ".join(f"\"{(q.get('evidence_text') or '')[:420]}\" ({q.get('publisher') or 'báo'}, "
                           f"{(q.get('published_at') or '')[:10]})" for q in quotes)
        lines.append(f"[{number}] {subject} {PREDICATE_VI.get(edge['predicate'], edge['predicate'])} {object_} "
                     f"({status}; {edge.get('article_count') or 1} bài)"
                     + ("; quan hệ của hàng xóm, không trực tiếp" if hops and hops.get(uid, 1) > 1 else "")
                     + f". Trích báo: {cited}")
        sources.append({"number": number, "edge_uid": uid, "subject": subject, "subject_id": edge["subject_id"],
                        "predicate": edge["predicate"], "object": object_, "object_id": edge["object_id"],
                        "factual_status": edge["factual_status"], "support_tier": edge.get("support_tier"),
                        "superseded_by": g.nodes[successor["subject_id"]]["name"] if successor else None,
                        "article_count": edge.get("article_count"), "evidence": quotes})
    return sources, lines


RULES = ("Chỉ dùng dữ kiện được cho. Mỗi mệnh đề về quan hệ hay sự kiện phải gắn số nguồn [1], [2]… đúng với dữ kiện. "
         "Không thêm người, tổ chức, chức danh, con số hay ngày tháng không có trong dữ kiện. Quan hệ 'trước đây' hoặc "
         "'đã kết thúc' phải nói là đã qua; 'bị cáo buộc', 'khởi tố' hay 'truy tố' không có nghĩa là đã bị kết tội. "
         "Nếu dữ kiện không đủ để trả lời thì nói rõ là không đủ.")


def summary_prompt(node: dict, position_text: str, lines: list[str]) -> str:
    kind = TYPE_VI.get(node["entity_type"], node["entity_type"])
    return (f"Viết chân dung ngắn, 4-6 câu tiếng Việt, về {node['name']} ({kind}). Nêu vai trò và các quan hệ chính, "
            "sự kiện pháp lý nếu có, rồi vị trí trong mạng. Phần chỉ số mạng không gắn ngoặc vuông nào nhưng phải nói đó là "
            f"vị trí trên đồ thị, không phải tầm quan trọng ngoài đời. {RULES}\n{position_text}\nDữ kiện:\n"
            + "\n".join(lines))


def ask_prompt(question: str, retrieval: Retrieval, lines: list[str]) -> str:
    scope = {"path": "Các dữ kiện là những cạnh trên các đường ngắn nhất nối hai thực thể; nếu chúng chỉ nối gián "
                     "tiếp qua node trung gian thì nói rõ là liên hệ gián tiếp trên đồ thị, không suy ra quan hệ trực tiếp.",
             "global": "Bảng xếp hạng dưới đây đếm trên toàn đồ thị (không phải trích báo, không cần số nguồn); các "
                       "dữ kiện đánh số là ví dụ tiêu biểu của từng thực thể. Nói rõ đây là số quan hệ ghi nhận trong "
                       "đồ thị, không phải thống kê đầy đủ ngoài đời."}.get(
        retrieval.kind, "Các dữ kiện là những quan hệ quanh thực thể được hỏi.")
    routes = [f"Đường {i}: {p['hops']} bước, " + " → ".join(n["name"] for n in p["nodes"])
              for i, p in enumerate(retrieval.paths, 1)]
    return (f"Trả lời câu hỏi bằng tiếng Việt, ngắn gọn (2-6 câu). {scope} {RULES}\n"
            + "".join(f"{line}\n" for line in [retrieval.note, *routes] if line)
            + f"Câu hỏi: {question}\nDữ kiện:\n" + "\n".join(lines))


def tidy(answer: str | None) -> str | None:
    """Drop bracketed labels that are not source numbers ('[chỉ số mạng]'): only [n] may look like a citation."""
    return re.sub(r"\s*\[(?!\d+\])[^\[\]]{1,30}\]", "", answer).strip() if answer else answer


def grounded(answer: str, source_count: int, context: str, cite: bool = True) -> bool:
    """Citations point at retrieved facts only, and every number in the answer occurs in the context. ``cite=False``
    (whole-graph rankings, whose counts come from the graph rather than a quote) accepts an answer without citations."""
    refs = [int(n) for n in CITATION.findall(answer)]
    if (cite and not refs) or not all(1 <= n <= source_count for n in refs):
        return False
    allowed = {re.sub(r"\D", "", n) for n in NUMBER.findall(context)}
    return all(re.sub(r"\D", "", n) in allowed for n in NUMBER.findall(CITATION.sub(" ", answer)))


def plain_summary(node: dict, position: dict, sources: list[dict]) -> str:
    kind = TYPE_VI.get(node["entity_type"], node["entity_type"])
    parts = [f"{s['subject']} {PREDICATE_VI.get(s['predicate'], s['predicate'])} {s['object']} "
             f"({STATUS_VI.get(s['factual_status'], s['factual_status'])}) [{s['number']}]" for s in sources[:6]]
    text = f"{node['name']} là {kind} có {position['degree']} quan hệ trong đồ thị."
    if parts:
        text += " Các quan hệ được nhiều bài xác nhận nhất: " + "; ".join(parts) + "."
    return (text + f" Trên đồ thị, node xếp hạng PageRank {position['pagerank_rank']}/{position['node_count']}, "
            f"thuộc cộng đồng {position['community']} ({position['community_size']} node), k-core {position['core_number']}.")


def plain_answer(retrieval: Retrieval, sources: list[dict]) -> str:
    if not sources:
        return retrieval.note or "Không có dữ kiện phù hợp trong đồ thị."
    if retrieval.kind == "global":
        return retrieval.note + f" Ví dụ có câu báo ở các nguồn [1]–[{len(sources)}] bên dưới."
    if retrieval.kind == "path":
        path = retrieval.paths[0]
        route = " → ".join(n["name"] for n in path["nodes"])
        return (f"Liên hệ {path['hops']} bước trên đồ thị: {route}. Chứng cứ từng bước ở các nguồn "
                f"[1]–[{len(sources)}] bên dưới.")
    lines = [f"{s['subject']} {PREDICATE_VI.get(s['predicate'], s['predicate'])} {s['object']} [{s['number']}]"
             for s in sources[:6]]
    return ((retrieval.note + " ") if retrieval.note else "") + "Dữ kiện liên quan: " + "; ".join(lines) + "."


def layout(g: SnapshotGraph, uids: list[str], centres: list[str], paths: list[dict] | None = None) -> dict:
    """Small drawing for the web view: paths left to right in lanes, otherwise centres in the middle and the
    rest on rings."""
    import math

    node_ids = list(dict.fromkeys(centres + [n for uid in uids for n in (g.edges[uid]["subject_id"], g.edges[uid]["object_id"])]))
    placed: dict[str, tuple[float, float]] = {}
    pair = len(centres) == 2
    if pair:
        placed[centres[0]], placed[centres[1]] = (0.0, 0.0), (120.0, 0.0)
        lanes = (0, -1, 1, -2, 2)
        for lane, path in zip(lanes, paths or [], strict=False):
            for step, node in enumerate(path["nodes"][1:-1], 1):
                placed.setdefault(node["node_id"], (120.0 * step / path["hops"], 28.0 * lane + (6 if step % 2 else -6)))
    elif len(centres) == 1:
        placed[centres[0]] = (0.0, 0.0)
    else:  # a ranking: the ranked nodes on an inner ring
        for i, node_id in enumerate(centres):
            angle = 2 * math.pi * i / len(centres)
            placed[node_id] = (40.0 * math.cos(angle), 40.0 * math.sin(angle))
    rest = [n for n in node_ids if n not in placed]
    for i, node_id in enumerate(rest):
        angle = 2 * math.pi * i / max(1, len(rest))
        radius = 70.0 if i % 2 == 0 or len(rest) < 10 else 105.0
        radius += 40.0 if len(centres) > 2 else 0.0
        cx = 60.0 if pair else 0.0
        placed[node_id] = (cx + radius * math.cos(angle), radius * math.sin(angle))
    nodes = [{**_brief(g, n), "x": placed[n][0], "y": placed[n][1], "focus": n in centres} for n in node_ids]
    edges = [{"edge_uid": uid, **{k: g.edges[uid][k] for k in ("subject_id", "object_id", "predicate", "factual_status",
                                                               "article_count")}} for uid in uids]
    return {"nodes": nodes, "edges": edges}
