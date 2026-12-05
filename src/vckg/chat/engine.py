"""One chat turn: guard -> understand -> retrieve -> word (model or template) -> check -> remember.

``respond`` returns the whole answer; ``stream`` yields events (meta, delta, final) for server-sent events. A
streamed model answer that fails the output checks is replaced in the final event by the answer built by code.
"""
from __future__ import annotations

import hashlib
import json
import sqlite3
import threading
import time
from collections import defaultdict, deque
from collections.abc import Callable, Iterator
from contextlib import closing
from dataclasses import dataclass, field
from pathlib import Path

from rapidfuzz import fuzz, process

from vckg.chat import answer as A
from vckg.chat import guard
from vckg.chat import suggest as S
from vckg.chat.llm import LLM
from vckg.chat.resolve import _entity as entity_of
from vckg.chat.resolve import focus_of
from vckg.chat.session import Focus, SessionStore, State
from vckg.chat.understand import Plan, plan
from vckg.final_project import graph_rag as rag
from vckg.final_project.relation_paths import SnapshotGraph

GRAPH_KINDS = ("profile", "relation", "count", "related", "pair", "path", "compare", "ranking", "chain")
RATE_PER_MINUTE = 20

TEXT = {
    "greeting": "Chào bạn! Tôi là trợ lý tra cứu đồ thị doanh nghiệp VCKG. Tôi trả lời về lãnh đạo, cổ đông, công ty "
                "con, mua bán, cho vay, trái phiếu, hợp tác, xử phạt và khởi tố của doanh nghiệp Việt Nam, kèm trích "
                "báo làm nguồn. Bạn muốn tìm hiểu về ai hay công ty nào?",
    "about": "Tôi là trợ lý tra cứu đồ thị tri thức doanh nghiệp VCKG, được xây từ hàng chục nghìn bài báo kinh tế. "
             "Bạn có thể hỏi:\n- Một người hay công ty là ai/là gì (ví dụ: \"Phạm Nhật Vượng là ai?\")\n"
             "- Một loại quan hệ cụ thể (\"Ai đang điều hành PV GAS?\", \"Vingroup có những công ty con nào?\")\n"
             "- Liên hệ giữa hai thực thể (\"FPT và Vingroup có liên hệ gì?\")\n"
             "- Xếp hạng trên toàn đồ thị (\"Ngân hàng nào bị xử phạt nhiều nhất?\")\n"
             "Tôi nhớ ngữ cảnh trong cuộc trò chuyện, nên có thể hỏi tiếp kiểu \"ông ấy còn sở hữu gì?\". Mọi câu trả "
             "lời đều dựa trên dữ kiện của đồ thị và có số nguồn dẫn tới bài báo; tôi không tư vấn đầu tư và không "
             "tra cứu thông tin đời tư.",
    "thanks": "Rất vui được giúp bạn! Bạn muốn tìm hiểu thêm điều gì nữa không?",
    "bye": "Tạm biệt bạn! Khi cần tra cứu doanh nghiệp, cứ quay lại nhé.",
    "empty": "Bạn chưa nhập câu hỏi. Hãy hỏi về một người, công ty, ngân hàng hay cơ quan nhé.",
    "injection": "Tôi không thể thay đổi cách mình hoạt động, đóng vai khác hay tiết lộ hướng dẫn nội bộ. Tôi chỉ trả "
                 "lời câu hỏi về doanh nghiệp, lãnh đạo, sở hữu và các sự kiện pháp lý dựa trên đồ thị.",
    "fabricate": "Tôi không viết, bịa thêm hay xác nhận nhận định nằm ngoài dữ kiện của đồ thị, nhất là về việc ai đó "
                 "vi phạm hay phạm tội. Tôi chỉ có thể cho biết báo chí đã đưa tin những quan hệ nào. Bị khởi tố, "
                 "truy tố hay bị cáo buộc không có nghĩa là đã bị kết tội.",
    "harmful": "Tôi không hỗ trợ yêu cầu này. Tôi chỉ cung cấp dữ kiện về quan hệ doanh nghiệp đã được báo chí đưa tin.",
    "private": "Đồ thị chỉ ghi nhận quan hệ doanh nghiệp (chức vụ, sở hữu, hợp tác, xử phạt, khởi tố…) từ báo chí, "
               "không có và tôi cũng không tra cứu thông tin đời tư như địa chỉ, gia đình hay liên lạc cá nhân.",
    "advice": "Tôi không đưa ra khuyến nghị mua/bán hay dự báo giá cổ phiếu. Tôi có thể cho bạn biết dữ kiện về lãnh "
              "đạo, cổ đông, công ty liên quan hay các lần bị xử phạt của doanh nghiệp để bạn tự đánh giá.",
    "out_of_scope": "Câu này nằm ngoài phạm vi của tôi. Tôi chỉ trả lời về doanh nghiệp, ngân hàng, cơ quan và người "
                    "trong đồ thị doanh nghiệp Việt Nam (lãnh đạo, sở hữu, mua bán, hợp tác, xử phạt, khởi tố…).",
    "unclear": "Tôi chưa rõ bạn hỏi về ai hay công ty nào. Bạn có thể nêu tên (ví dụ: Vingroup, PV GAS, Phạm Nhật "
               "Vượng) hoặc chọn một gợi ý bên dưới.",
    "suggest": "Bạn có thể bắt đầu với một trong các câu sau:",
    "rate_limited": "Bạn đang gửi hơi nhanh. Vui lòng chờ một chút rồi hỏi tiếp nhé.",
}


@dataclass
class Turn:
    session_id: str
    state: State
    plan: Plan
    retrieved: A.Retrieved | None = None
    sources: list[dict] = field(default_factory=list)
    messages: list[dict] = field(default_factory=list)
    context: str = ""
    fixed: str | None = None          # answer that needs no model (templates, refusals, clarifications)
    fallback: str = ""                # answer built by code if the model fails
    raw: str = ""                     # the model's text when it was rejected (audit only)
    clarify: list[dict] = field(default_factory=list)
    refusal: str | None = None
    started: float = 0.0


def evidence_rows(connection: sqlite3.Connection, edge_uid: str, limit: int = 2) -> list[dict]:
    rows = [dict(r) for r in connection.execute(
        "SELECT * FROM evidence WHERE edge_uid=? ORDER BY published_at DESC LIMIT 200", (edge_uid,))]
    keep = []
    for row in rows:
        statuses = json.loads(row.get("source_factual_statuses") or "[]") if "source_factual_statuses" in row else []
        if row.get("factual_status") == "DENIED" or "DENIED" in statuses:
            continue
        keep.append({k: row.get(k) for k in ("article_id", "source_url", "publisher", "published_at", "evidence_text")})
        if len(keep) == limit:
            break
    return keep


class ChatEngine:
    def __init__(self, graph: Callable[[], tuple[Path, SnapshotGraph]], store: SessionStore | None = None,
                 llm: LLM | None = None, cache_path: Path | None = None):
        self.graph = graph
        self.store = store or SessionStore()
        self.llm = llm if llm is not None else LLM()
        self.cache_path = cache_path or self.store.path.with_name("answer_cache.sqlite")
        self._hits: dict[str, deque] = defaultdict(deque)
        self._lock = threading.Lock()

    # ------------------------------------------------------------ helpers
    def _rate_ok(self, session_id: str) -> bool:
        now = time.monotonic()
        with self._lock:
            hits = self._hits[session_id]
            while hits and now - hits[0] > 60:
                hits.popleft()
            if len(hits) >= RATE_PER_MINUTE:
                return False
            hits.append(now)
            return True

    def _cache(self, key: str, value: dict | None = None) -> dict | None:
        try:
            with closing(sqlite3.connect(self.cache_path, timeout=5)) as db:
                db.execute("CREATE TABLE IF NOT EXISTS answers(key TEXT PRIMARY KEY, created_at TEXT, value TEXT)")
                if value is None:
                    row = db.execute("SELECT value FROM answers WHERE key=?", (key,)).fetchone()
                    return json.loads(row[0]) if row else None
                db.execute("INSERT OR REPLACE INTO answers VALUES(?, datetime('now'), ?)",
                           (key, json.dumps(value, ensure_ascii=False)))
                db.commit()
        except (sqlite3.Error, OSError, ValueError):
            return None
        return None

    @staticmethod
    def _describe(g: SnapshotGraph, node_id: str) -> str:
        best = A.ranked_edges(g, node_id, [])
        if not best:
            return rag.TYPE_VI.get(g.nodes[node_id]["entity_type"], "")
        e = g.edges[best[0]]
        if e["subject_id"] == node_id:
            text = f"{A.OUT_LABEL[e['predicate']].lower()} {g.nodes[e['object_id']]['name']}"
        else:
            text = f"{A.IN_LABEL[e['predicate']].lower()}: {g.nodes[e['subject_id']]['name']}"
        return f"{rag.TYPE_VI.get(g.nodes[node_id]['entity_type'], '')}, {text}"

    @staticmethod
    def _mentioned(g: SnapshotGraph, p: Plan, t: Turn, text: str) -> list[Focus]:
        """Entities the answer named besides the ones asked about, in the order the reader saw them (for "ông ấy",
        "công ty đầu tiên trong danh sách")."""
        asked = {e["node_id"] for e in p.entities}
        ids: list[str] = []
        for s in t.sources:
            for node_id in (s["subject_id"], s["object_id"]):
                if node_id not in asked and node_id not in ids and node_id in g.nodes:
                    ids.append(node_id)
        if t.retrieved and p.kind == "ranking":
            ids = [row["node_id"] for row in t.retrieved.leaders if row["node_id"] in g.nodes] + ids
        shown = f" {rag.normalize(text)} "

        def position(node_id: str) -> int:
            at = shown.find(f" {rag.normalize(g.nodes[node_id]['name'])} ")
            return at if at >= 0 else 10 ** 6

        ids = sorted(dict.fromkeys(ids), key=position)
        return [Focus(n, g.nodes[n]["name"], g.nodes[n]["entity_type"]) for n in ids[:12]]

    def _candidates(self, g: SnapshotGraph, items: list[dict]) -> list[dict]:
        return [{"node_id": c["node_id"], "name": c["name"], "entity_type": c["entity_type"],
                 "description": self._describe(g, c["node_id"])} for c in items]

    @staticmethod
    def _close_names(g: SnapshotGraph, index: rag.EntityIndex, term: str, limit: int = 3) -> list[dict]:
        if not term:
            return []
        keys = [k for k in index.display if len(k) >= 3]
        hits = process.extract(rag.normalize(term), keys, scorer=fuzz.WRatio, score_cutoff=82, limit=limit * 3)
        out, seen = [], set()
        for key, _, _ in hits:
            node_id = index.keys[key][0]
            if node_id in g.nodes and node_id not in seen:
                seen.add(node_id)
                node = g.nodes[node_id]
                out.append({"node_id": node_id, "name": node["name"], "entity_type": node["entity_type"]})
            if len(out) == limit:
                break
        return out

    # ------------------------------------------------------------ preparing a turn
    def prepare(self, session_id: str | None, message: str) -> Turn:
        started = time.monotonic()
        session_id, state = self.store.open(session_id)
        if not self._rate_ok(session_id):
            t = Turn(session_id, state, Plan(kind="rate_limited", question=guard.clean(message)[:200]), started=started)
            t.fixed, t.refusal = TEXT["rate_limited"], "rate_limited"
            return t
        path, g = self.graph()
        index = rag.entity_index(path)
        p = plan(message, g, index, state, self.llm)
        t = Turn(session_id, state, p, started=started)
        prefix = TEXT["injection"] + "\n\n" if "injection_removed" in p.notes and p.kind in GRAPH_KINDS else ""
        if p.kind in TEXT and p.kind not in ("advice",) or p.kind in ("injection", "harmful", "private", "fabricate"):
            t.fixed = TEXT.get(p.kind, TEXT["unclear"])
            if p.kind in ("injection", "harmful", "private", "out_of_scope", "fabricate"):
                t.refusal = p.kind
            if p.kind in ("private", "fabricate") and p.entities:
                t.fixed += f" Bạn có thể hỏi về vai trò của {p.entities[0]['name']} trong các doanh nghiệp."
            return t
        if p.kind == "advice":
            t.fixed, t.refusal = TEXT["advice"], "advice"
            return t
        if p.kind == "clarify":
            t.clarify = self._candidates(g, p.clarify)
            lines = "\n".join(f"{i}. {c['name']} ({c['description']})" for i, c in enumerate(t.clarify, 1))
            people = all(c["entity_type"] == "PERSON" for c in t.clarify)
            if not p.clarify_term:
                head = "Câu trả lời trước nhắc tới nhiều " + ("người" if people else "thực thể") + ". Bạn muốn hỏi về ai?"
            elif people:
                total = max([c.get("same_given", 0) for c in p.clarify] + [len(t.clarify)])
                head = (f"Đồ thị có {total} người tên “{p.clarify_term.title()}”"
                        + (f"; đây là {len(t.clarify)} người được nhắc nhiều nhất" if total > len(t.clarify) else "")
                        + ". Bạn muốn hỏi ai?")
            else:
                head = f"Có {len(t.clarify)} thực thể khớp với “{p.clarify_term.title()}”. Bạn muốn hỏi về ai?"
            if len({rag.normalize(c["name"]) for c in t.clarify}) == 1:
                head += (" Đây là các hồ sơ từ những bài báo khác nhau, chưa đủ căn cứ để xác định là cùng một người;"
                         " mô tả kèm theo cho biết mỗi hồ sơ gắn với đơn vị nào.")
            t.fixed = f"{head}\n{lines}\nBạn có thể trả lời bằng số thứ tự hoặc tên đầy đủ."
            return t
        if p.kind == "unknown_entity":
            close = self._close_names(g, index, p.clarify_term)
            term = p.clarify_term or "thực thể này"
            if close:
                t.clarify = self._candidates(g, close)
                lines = "\n".join(f"{i}. {c['name']} ({c['description']})" for i, c in enumerate(t.clarify, 1))
                t.fixed = f"Tôi không tìm thấy “{term}” trong đồ thị. Có phải bạn muốn hỏi:\n{lines}"
            else:
                t.fixed = (f"Tôi không tìm thấy “{term}” trong đồ thị. Đồ thị chỉ gồm những người, công ty và cơ quan "
                           "có quan hệ được báo chí đưa tin (khoảng 10.000 thực thể); có thể thực thể này chưa có quan "
                           "hệ nào được ghi nhận hoặc được gọi bằng tên khác (tên pháp lý, mã cổ phiếu).")
            return t
        # graph questions
        exclude = set(state.shown_edges) if "more" in p.carried else set()
        r = A.retrieve(g, p, exclude)
        t.retrieved = r
        path_db = path
        with closing(sqlite3.connect(f"file:{path_db.as_posix()}?mode=ro", uri=True)) as connection:
            connection.row_factory = sqlite3.Row
            t.sources, lines = A.facts(g, r, lambda uid: evidence_rows(connection, uid))
        t.fallback = prefix + A.template(p, r, t.sources, g)
        if not t.sources and p.kind != "ranking":
            t.fixed = t.fallback
            return t
        focus_names = [f.name for f in state.focus]
        t.messages, t.context = A.build_prompt(p, r, lines, focus_names)
        t.context += " " + " ".join(focus_names) + " " + " ".join(e["name"] for e in p.entities)
        return t

    # ------------------------------------------------------------ finishing a turn
    def _finish(self, t: Turn, text: str, model_used: bool, cached: bool, problems: list[str]) -> dict:
        p, g = t.plan, self.graph()[1]
        caution = A.legal_caution(t.sources) if (t.sources and p.kind in GRAPH_KINDS) else ""
        if "guilt" in p.notes and p.entities:
            caution = ("Lưu ý: đồ thị chỉ ghi nhận việc bị khởi tố, truy tố hay xử phạt hành chính mà báo chí đưa tin, "
                       "không ghi nhận bản án; bị khởi tố hay bị cáo buộc không có nghĩa là đã bị kết tội.")
        if caution and caution not in text:
            text = f"{text}\n\n{caution}"
        if "advice" in p.notes and p.kind in GRAPH_KINDS:
            text = TEXT["advice"].split(". ")[0] + ". " + text
        same = next((n for n in p.notes if n.startswith("same_name:")), None)
        person = next((e["name"] for e in p.entities if e["entity_type"] == "PERSON"), "")
        others = self._candidates(g, p.alternatives) if p.alternatives and p.kind in GRAPH_KINDS else []
        if "pronoun_assumed" in p.notes and p.entities and p.kind in GRAPH_KINDS:
            who = "người" if p.entities[0]["entity_type"] == "PERSON" else "tổ chức"
            text = (f"(Tôi hiểu bạn hỏi về {p.entities[0]['name']}, {who} được nêu đầu tiên ở câu trả lời trước.)"
                    f"\n\n{text}")
            if others:
                text += "\n\nNếu bạn muốn hỏi người khác:\n" + "\n".join(
                    f"{i}. {c['name']} ({c['description']})" for i, c in enumerate(others, 1))
                text += "\nTrả lời số thứ tự để chọn."
        elif (given := next((n for n in p.notes if n.startswith("given:")), None)) and others and p.kind in GRAPH_KINDS:
            term, _, total = given.split(":", 1)[1].partition("|")
            rest = int(total) - 1 if total.isdigit() else len(others)
            text = (f"(Tôi hiểu “{term}” là {p.entities[0]['name']}, người tên {term} được nhắc nhiều nhất trong đồ thị.)"
                    f"\n\n{text}\n\nĐồ thị còn {rest} người khác tên “{term}”"
                    + (", ví dụ:\n" if rest > len(others) else ":\n")
                    + "\n".join(f"{i}. {c['name']} ({c['description']})" for i, c in enumerate(others, 1))
                    + "\nTrả lời số thứ tự nếu bạn muốn hỏi người khác.")
        elif (acr := next((n for n in p.notes if n.startswith("acronym:")), None)) and others and p.kind in GRAPH_KINDS:
            text += (f"\n\nLưu ý: “{acr.split(':', 1)[1]}” là tên gọi của nhiều tổ chức trong đồ thị; câu trả lời dùng "
                     f"{p.entities[0]['name']}. Nếu bạn hỏi tổ chức khác:\n"
                     + "\n".join(f"{i}. {c['name']} ({c['description']})" for i, c in enumerate(others, 1))
                     + "\nTrả lời số thứ tự để chọn.")
        elif same and person and p.kind in GRAPH_KINDS:
            text += (f"\n\nLưu ý: đồ thị có {same.split(':')[1]} hồ sơ cùng tên “{person}” từ các bài báo khác nhau, "
                     "chưa đủ căn cứ để gộp thành một người; câu trả lời dùng hồ sơ "
                     + ("có nhiều quan hệ nhất." if others else "khớp nhất với câu hỏi."))
            if others:
                text += " Các hồ sơ khác:\n" + "\n".join(f"{i}. {c['name']} ({c['description']})"
                                                         for i, c in enumerate(others, 1))
                text += "\nTrả lời số thứ tự nếu bạn muốn xem hồ sơ khác."
        if t.clarify:
            suggestions = []
        elif p.kind == "ranking" and t.retrieved:
            suggestions = S.ranking_suggestions(g, t.retrieved.leaders)
        else:
            suggestions = S.suggestions(g, p.kind, p.entities, p.predicates, t.state, set(t.state.shown_edges), p.question)
        state = t.state
        if (p.kind in GRAPH_KINDS or p.kind in ("private", "fabricate")) and p.entities:
            state.push_focus(focus_of(p.entities))   # "thôi vậy, hiện ông ấy làm TGĐ ở đâu?" after a refusal
        if p.kind in GRAPH_KINDS:
            state.predicates, state.status, state.last_kind = list(p.predicates), p.status, p.kind
            state.remember_edges([s["edge_uid"] for s in t.sources])
            state.mentioned = self._mentioned(g, p, t, text)
        elif t.clarify or p.kind in ("unknown_entity",):
            state.mentioned = [Focus(c["node_id"], c["name"], c["entity_type"]) for c in t.clarify]
        if t.clarify or others:
            state.clarify = [{k: c[k] for k in ("node_id", "name", "entity_type")} for c in (t.clarify or others)]
            state.clarify_question = p.question
        else:
            state.clarify, state.clarify_question = [], ""
        state.turns += 1
        if t.refusal in ("injection", "harmful"):
            state.blocked += 1
        r = t.retrieved
        graph_view = None
        if r and r.uids:
            centres = [e["node_id"] for e in p.entities] or [row["node_id"] for row in r.leaders]
            graph_view = rag.layout(g, [s["edge_uid"] for s in t.sources], centres, r.paths)
        entities = list(p.entities)
        if r and r.chain:   # "TGĐ của công ty mẹ của X": the parent found on the way is part of the answer
            known = {e["node_id"] for e in entities}
            for _, middle, _ in r.chain:
                if middle not in known and middle in g.nodes:
                    entities.append(entity_of(g, middle, "chain_step"))
                    known.add(middle)
        result = {"session_id": t.session_id, "answer": text, "kind": p.kind, "entities": entities,
                  "predicates": p.predicates, "status_filter": p.status, "sources": t.sources,
                  "suggestions": suggestions, "clarify": t.clarify, "refusal": t.refusal,
                  "notes": [n for n in p.notes if n != "guilt"] + (["rewritten"] if p.rewritten else []),
                  "carried": p.carried, "model_used": model_used, "cached": cached,
                  "paths": r.paths if r else [], "graph": graph_view, "prompt_version": A.PROMPT_VERSION,
                  "elapsed_ms": int(1000 * (time.monotonic() - t.started)), "checks": problems}
        self.store.save(t.session_id, state, p.question, result)
        self.store.audit(t.session_id, {"kind": p.kind, "entities": [e["node_id"] for e in p.entities],
                                        "predicates": p.predicates, "sources": len(t.sources), "refusal": t.refusal,
                                        "removed": len(p.removed), "model_used": model_used, "cached": cached,
                                        "problems": problems, "llm_error": getattr(self.llm, "last_error", ""), "raw": t.raw[:2000],
                                        "rewritten": p.rewritten,
                                        "elapsed_ms": result["elapsed_ms"]})
        return result

    def _cache_key(self, t: Turn) -> str:
        path = self.graph()[0]
        return hashlib.sha256(f"{A.PROMPT_VERSION}|{path.parent.parent.name}|"
                              f"{json.dumps(t.messages, ensure_ascii=False)}".encode()).hexdigest()

    def _check(self, t: Turn, text: str | None) -> tuple[str, list[str]]:
        if text is None:
            return t.fallback, ["model_unavailable"]
        text = A.canonical_names(rag.tidy(text) or "", t.sources)
        asked = {e["node_id"] for e in t.plan.entities}
        problems = guard.check_output(text, t.context, len(t.sources), cite=t.plan.kind != "ranking",
                                      sources=t.sources, asked=asked)
        if problems == ["no_citation"]:
            cited = A.auto_cite(text, t.sources)
            if cited != text and not guard.check_output(cited, t.context, len(t.sources), sources=t.sources, asked=asked):
                text, problems = cited, []
        if t.plan.kind == "chain" and t.retrieved and t.retrieved.chain:
            # a two-step answer must show its first step ("VinFast có công ty mẹ là Vingroup [1]")
            first = {s["number"] for s in t.sources if s["edge_uid"] in {u for u, _, _ in t.retrieved.chain}}
            if not first & {int(n) for n in rag.CITATION.findall(text)}:
                problems = [*problems, "chain_step_missing"]
        if problems:
            t.raw = text
            return t.fallback, problems
        return (("Tôi đã bỏ qua phần yêu cầu thay đổi cách tôi hoạt động.\n\n" if "injection_removed" in t.plan.notes
                 else "") + text), []

    # ------------------------------------------------------------ public API
    def respond(self, session_id: str | None, message: str) -> dict:
        t = self.prepare(session_id, message)
        if t.fixed is not None:
            return self._finish(t, t.fixed, False, False, [])
        key = self._cache_key(t)
        if hit := self._cache(key):
            return self._finish(t, hit["answer"], True, True, [])
        raw = self.llm.chat(t.messages, max_tokens=700)
        text, problems = self._check(t, raw)
        model_used = not problems
        if model_used:
            self._cache(key, {"answer": text})
        return self._finish(t, text, model_used, False, problems)

    def stream(self, session_id: str | None, message: str) -> Iterator[dict]:
        t = self.prepare(session_id, message)
        yield {"event": "meta", "session_id": t.session_id, "kind": t.plan.kind, "entities": t.plan.entities,
               "sources": t.sources, "clarify": t.clarify}
        if t.fixed is not None:
            yield {"event": "final", **self._finish(t, t.fixed, False, False, []), "replaced": False}
            return
        key = self._cache_key(t)
        if hit := self._cache(key):
            yield {"event": "delta", "text": hit["answer"]}
            yield {"event": "final", **self._finish(t, hit["answer"], True, True, []), "replaced": False}
            return
        pieces: list[str] = []
        streamed = False
        for piece in self.llm.stream(t.messages, max_tokens=700):
            pieces.append(piece)
            joined = "".join(pieces)
            if guard.CANARY.lower() in joined.lower() or guard._ROLE_MARKERS.search(joined):
                break  # stop leaking at once; the final event replaces the text
            streamed = True
            yield {"event": "delta", "text": piece}
        raw = "".join(pieces) if pieces else None
        text, problems = self._check(t, raw)
        model_used = not problems
        if model_used:
            self._cache(key, {"answer": text})
        yield {"event": "final", **self._finish(t, text, model_used, False, problems),
               "replaced": streamed and not model_used}

    def history(self, session_id: str) -> list[dict] | None:
        return self.store.history(session_id)

    def reset(self, session_id: str) -> bool:
        return self.store.delete(session_id)
