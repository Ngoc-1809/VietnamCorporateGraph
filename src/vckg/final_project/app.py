"""Local node-profile application with bounded graph retrieval and cited Qwen answers."""
from __future__ import annotations

import hashlib
import json
import logging
import os
import re
import sqlite3
from collections import deque
from collections.abc import Iterator
from contextlib import closing, contextmanager
from datetime import datetime
from pathlib import Path
from typing import Annotated, Literal

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from vckg.chat import api as chat_api
from vckg.final_project import graph_rag as rag
from vckg.final_project import site_api
from vckg.final_project.graph_view import communities as graph_communities
from vckg.final_project.graph_view import options as graph_options
from vckg.final_project.graph_view import overview as graph_overview
from vckg.final_project.graph_view import subgraph as graph_subgraph
from vckg.final_project.relation_paths import SnapshotGraph, find_relation, neo4j_check, snapshot_graph
from vckg.final_project.special_relations import KINDS as SPECIAL_KINDS
from vckg.final_project.special_relations import special_relations
from vckg.kg.schema import OUT, derived_dir

STATIC = Path(__file__).parent / "static"
LOGGER = logging.getLogger(__name__)
SOURCE_REF = re.compile(r"\[(\d+)\]")
Mode = Literal["unified"]  # kept as a query parameter for link compatibility


def _cites_retrieved_sources(answer: str, source_count: int) -> bool:
    refs = [int(number) for number in SOURCE_REF.findall(answer)]
    return bool(refs) and all(1 <= number <= source_count for number in refs)


def snapshot_dir() -> Path:
    configured = os.environ.get("VCKG_FINAL_SNAPSHOT")
    if configured:
        return Path(configured)
    active = OUT / "ACTIVE.txt"
    if active.exists():
        return Path(active.read_text(encoding="utf-8-sig").strip())
    root = OUT / "complete"
    return root / (root / "LATEST.txt").read_text(encoding="utf-8").strip()


def mode_metrics(mode: Mode = "unified") -> dict:
    path = derived_dir(snapshot_dir()) / "unified_metrics.json"
    if not path.exists():
        raise HTTPException(503, "Chưa có đồ thị; chạy python -m vckg.kg build --er <thư mục ER v2>.")
    return json.loads(path.read_text(encoding="utf-8"))


@contextmanager
def db(mode: Mode = "unified") -> Iterator[sqlite3.Connection]:
    path = derived_dir(snapshot_dir()) / "unified.sqlite"
    if not path.exists():
        raise HTTPException(503, "Chưa có đồ thị; chạy python -m vckg.kg build --er <thư mục ER v2>.")
    connection = sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True)
    connection.row_factory = sqlite3.Row
    try:
        yield connection
    finally:
        connection.close()


def _node(connection: sqlite3.Connection, node_id: str) -> dict:
    row = connection.execute("SELECT * FROM nodes WHERE node_id=?", (node_id,)).fetchone()
    if row is None:
        raise HTTPException(404, "Không tìm thấy node trong snapshot đã kiểm định")
    return dict(row)


def _evidence(connection: sqlite3.Connection, edge_uid: str, limit: int = 3,
              mode: Mode = "unified", path_only: bool = False) -> list[dict]:
    columns = {row[1] for row in connection.execute("PRAGMA table_info(evidence)")}
    has_source_status = "source_factual_statuses" in columns
    extra = ",factual_status,source_factual_statuses,source_edge_uids" if has_source_status else ""
    allowed = " AND factual_status!='DENIED'" if has_source_status and path_only else ""
    rows = [dict(row) for row in connection.execute(
        "SELECT article_id,source_url,publisher,published_at,evidence_text,extraction_method" + extra
        + " FROM evidence WHERE edge_uid=?" + allowed + " ORDER BY published_at DESC LIMIT 500", (edge_uid,))]
    if has_source_status and path_only:
        rows = [row for row in rows if "DENIED" not in json.loads(row["source_factual_statuses"] or "[]")]
    if not has_source_status:
        return rows[:limit]
    diverse, seen = [], set()
    for row in rows:
        key = row["factual_status"]
        if key not in seen:
            diverse.append(row)
            seen.add(key)
            if len(diverse) == limit:
                return diverse
    return (diverse + [row for row in rows if row not in diverse])[:limit]


def _path_sqlite(connection: sqlite3.Connection, start: str, target: str) -> tuple[list[str], list[str]] | None:
    if start == target:
        return [start], []
    graph: dict[str, list[tuple[str, str]]] = {}
    for row in connection.execute("SELECT subject_id, object_id, edge_uid FROM edges"):
        graph.setdefault(row["subject_id"], []).append((row["object_id"], row["edge_uid"]))
        graph.setdefault(row["object_id"], []).append((row["subject_id"], row["edge_uid"]))
    queue = deque([(start, [start], [])])
    seen = {start}
    while queue:
        current, nodes, edges = queue.popleft()
        if len(edges) == 3:
            continue
        for neighbor, edge_uid in graph.get(current, []):
            if neighbor in seen:
                continue
            next_nodes, next_edges = [*nodes, neighbor], [*edges, edge_uid]
            if neighbor == target:
                return next_nodes, next_edges
            seen.add(neighbor)
            queue.append((neighbor, next_nodes, next_edges))
    return None


def _path(connection: sqlite3.Connection, start: str, target: str, mode: Mode = "unified") -> dict:
    backend = "SQLite snapshot"
    linked = _path_sqlite(connection, start, target)
    if linked is None:
        return {"found": False, "hops": None, "nodes": [], "edges": [], "retrieval_backend": backend}
    node_ids, edge_ids = linked
    nodes = [_node(connection, node_id) for node_id in node_ids]
    edges = []
    for uid in edge_ids:
        row = connection.execute("SELECT * FROM edges WHERE edge_uid=?", (uid,)).fetchone()
        if row:
            display_uid = row["edge_uid"]
            edges.append({**dict(row), "evidence": _evidence(connection, display_uid,
                                                              mode=mode, path_only=True)})
    return {"found": True, "hops": len(edges), "nodes": nodes, "edges": edges, "retrieval_backend": backend}


class AskRequest(BaseModel):
    question: str = Field(min_length=3, max_length=600)


class SummaryRequest(BaseModel):
    node_id: str = Field(min_length=1, max_length=300)


app = FastAPI(title="VCKG · Bản đồ doanh nghiệp Việt Nam", docs_url="/api/docs")
app.mount("/fonts", StaticFiles(directory=STATIC / "fonts"), name="fonts")


def _qwen(prompt: str, source_count: int, max_tokens: int = 400, check: bool = True) -> str | None:
    """Ask the local Qwen 3.5 9B for a cited answer; None when Ollama is off or the answer cites unknown sources."""
    if os.environ.get("VCKG_DISABLE_OLLAMA") == "1":
        return None
    try:
        response = httpx.post(os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434") + "/api/chat",
                              json={"model": "qwen3.5:9b", "stream": False, "think": False,
                                    "messages": [{"role": "user", "content": prompt}],
                                    "options": {"temperature": 0, "num_predict": max_tokens}}, timeout=120)
        response.raise_for_status()
        answer = response.json()["message"]["content"].strip()
    except (httpx.HTTPError, KeyError, ValueError):
        return None
    return answer if not check or _cites_retrieved_sources(answer, source_count) else None


def _first_source(connection: sqlite3.Connection, edge_uid: str) -> dict:
    row = connection.execute("SELECT source_url,publisher,published_at FROM evidence WHERE edge_uid=? "
                             "ORDER BY published_at DESC LIMIT 1", (edge_uid,)).fetchone()
    return dict(row) if row else {}


@app.get("/api/relation")
def relation(start_id: str, target_id: str, k: int = Query(5, ge=1, le=10), max_hops: int = Query(4, ge=1, le=6),
             exclude_authorities: bool = True, current_only: bool = False, corroborated_only: bool = False,
             predicates: Annotated[list[str] | None, Query()] = None):
    """Several shortest paths between two nodes, with filters, path strength, key intermediaries and shared neighbours."""
    path = derived_dir(snapshot_dir()) / "unified.sqlite"
    if not path.exists():
        raise HTTPException(503, "Chưa có graph hợp nhất.")
    graph = snapshot_graph(path)
    wanted = frozenset(predicates) if predicates else None
    try:
        result = find_relation(graph, start_id, target_id, k=k, max_hops=max_hops, exclude_authorities=exclude_authorities,
                               predicates=wanted, current_only=current_only, corroborated_only=corroborated_only)
    except KeyError as missing:
        raise HTTPException(404, f"Không tìm thấy node {missing}") from None
    with db("unified") as connection:
        for item in result["paths"]:
            for hop in item["edges"]:
                hop["source"] = _first_source(connection, hop["edge_uid"])
    result["backend"] = "NetworkX trên snapshot SQLite"
    if result["paths"] and os.environ.get("VCKG_DISABLE_NEO4J") != "1":
        check = neo4j_check(mode_metrics("unified")["snapshot_id"], start_id, target_id, max_hops,
                            exclude_authorities, wanted)
        if check:
            result["neo4j"] = {**check, "agrees": check["hops"] == result["shortest_hops"]}
            result["backend"] += " · đối chiếu Neo4j"
    return result


@app.get("/api/special")
def special(kind: str = "bridge", include_llm: bool = False, limit: int = Query(30, ge=1, le=100),
            offset: int = Query(0, ge=0)):
    """Unusual relations found from the network structure (bridges, interlocks, multiplex ties, ownership cycles)."""
    if kind not in SPECIAL_KINDS:
        raise HTTPException(422, f"kind phải là một trong {', '.join(SPECIAL_KINDS)}")
    path = derived_dir(snapshot_dir()) / "unified.sqlite"
    if not path.exists():
        raise HTTPException(503, "Chưa có đồ thị.")
    result = special_relations(path, kind, include_llm=include_llm, limit=limit, offset=offset)
    with db("unified") as connection:
        for item in result["items"]:
            for edge in item["edges"]:
                evidence = _evidence(connection, edge["edge_uid"], limit=1, path_only=True)
                edge["evidence"] = evidence[0] if evidence else None
    return result


class ExplainRequest(BaseModel):
    start_id: str
    target_id: str
    edge_uids: list[str] = Field(min_length=1, max_length=8)
    question: str = Field(default="", max_length=600)


@app.post("/api/relation/explain")
def explain_relation(request: ExplainRequest):
    """Explain one chosen path with the local small language model, citing only the evidence on that path."""
    with db("unified") as connection:
        start, target = _node(connection, request.start_id), _node(connection, request.target_id)
        sources, facts = [], []
        for index, uid in enumerate(request.edge_uids, 1):
            row = connection.execute("SELECT e.*, s.name AS subject_name, o.name AS object_name FROM edges e "
                                     "JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
                                     "WHERE e.edge_uid=?", (uid,)).fetchone()
            if row is None:
                raise HTTPException(404, f"Không tìm thấy cạnh {uid}")
            evidence = _evidence(connection, uid, limit=2, mode="unified", path_only=True)
            facts.append(f"[{index}] {row['subject_name']} --{row['predicate']}--> {row['object_name']}; "
                         f"trạng thái {row['factual_status']}; " + " | ".join(e["evidence_text"][:600] for e in evidence))
            sources.append({"number": index, "edge_uid": uid, "subject": row["subject_name"], "predicate": row["predicate"],
                            "object": row["object_name"], "evidence": evidence})
    question = request.question or f"{start['name']} liên hệ với {target['name']} như thế nào?"
    prompt = (f"A = {start['name']}; B = {target['name']}. Đường liên hệ được chọn có {len(facts)} cạnh, theo đúng thứ tự dưới đây. "
              "Giải thích bằng tiếng Việt, 3-5 câu, chỉ dựa vào các cạnh và trích dẫn báo dưới đây: A nối với B qua những ai, "
              "mỗi bước là quan hệ gì. Nói rõ đây là liên hệ gián tiếp trên đồ thị nếu có nhiều bước, không suy ra quan hệ trực "
              "tiếp giữa A và B. Không thêm node hay quan hệ không có trong dữ kiện. Gắn số nguồn [1], [2]... cho từng mệnh đề.\n"
              f"Câu hỏi: {question}\nDữ kiện:\n" + "\n".join(facts))
    answer = _qwen(prompt, len(sources))
    return {"answer": answer or f"Đường {len(sources)} bước. Xem chứng cứ [1]–[{len(sources)}] bên dưới.",
            "model_used": bool(answer), "sources": sources}


NO_CACHE = {"Cache-Control": "no-cache"}   # revalidate (ETag) so a rebuilt page is picked up at once


@app.get("/")
def index():
    return FileResponse(STATIC / "index.html", headers=NO_CACHE)


@app.get("/style.css")
def style():
    return FileResponse(STATIC / "style.css", media_type="text/css", headers=NO_CACHE)


@app.get("/app.js")
def javascript():
    return FileResponse(STATIC / "app.js", media_type="text/javascript", headers=NO_CACHE)


@app.get("/api/health")
def health():
    directory = snapshot_dir()
    return {"ok": (derived_dir(directory) / "unified.sqlite").exists(), "snapshot": directory.name,
            "modes": {"unified": (derived_dir(directory) / "unified.sqlite").exists()}}


@app.get("/api/stats")
def stats(mode: Mode = "unified"):
    return mode_metrics(mode)


@app.get("/api/graph/overview")
def graph_overview_api(mode: Mode = "unified", predicates: Annotated[list[str] | None, Query()] = None,
                       types: Annotated[list[str] | None, Query()] = None,
                       min_incident_edges: int = Query(1, ge=0, le=1000)):
    return graph_overview(str(snapshot_dir()), mode, tuple(predicates or ()), tuple(types or ()),
                          min_incident_edges)


@app.get("/api/graph/options")
def graph_options_api(mode: Mode = "unified"):
    return graph_options(str(snapshot_dir()), mode)


@app.get("/api/graph/communities")
def graph_communities_api(mode: Mode = "unified", predicates: Annotated[list[str] | None, Query()] = None,
                          types: Annotated[list[str] | None, Query()] = None,
                          min_incident_edges: int = Query(1, ge=0, le=1000),
                          q: str = Query("", max_length=40), offset: int = Query(0, ge=0),
                          limit: int = Query(20, ge=1, le=100)):
    return graph_communities(str(snapshot_dir()), mode, tuple(predicates or ()), tuple(types or ()),
                             min_incident_edges, q, limit, offset)


@app.get("/api/graph/subgraph")
def graph_subgraph_api(mode: Mode = "unified", scope: Literal["global", "community", "neighborhood"] = "global",
                       node_id: str | None = None, community_id: int | None = None,
                       hops: int = Query(1, ge=1, le=3), max_nodes: int = Query(300, ge=1, le=100000),
                       max_edges: int = Query(700, ge=0, le=200000),
                       min_incident_edges: int = Query(1, ge=0, le=1000),
                       predicates: Annotated[list[str] | None, Query()] = None,
                       types: Annotated[list[str] | None, Query()] = None):
    try:
        return graph_subgraph(str(snapshot_dir()), mode, scope, max_nodes, max_edges, min_incident_edges,
                              tuple(predicates or ()), tuple(types or ()), node_id, community_id, hops)
    except ValueError as error:
        raise HTTPException(422, str(error)) from error
    except KeyError as error:
        raise HTTPException(404, f"Không tìm thấy node {error.args[0]}") from error


@app.get("/api/graph/edge/{edge_uid:path}")
def graph_edge_api(edge_uid: str, mode: Mode = "unified", offset: int = Query(0, ge=0),
                   limit: int = Query(20, ge=1, le=100)):
    with db(mode) as connection:
        edge = connection.execute("""SELECT e.*, s.name AS subject_name, o.name AS object_name
            FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id
            WHERE e.edge_uid=?""", (edge_uid,)).fetchone()
        if edge is None:
            raise HTTPException(404, "Không tìm thấy cạnh trong snapshot")
        evidence = [dict(row) for row in connection.execute(
            "SELECT * FROM evidence WHERE edge_uid=? ORDER BY published_at DESC,article_id LIMIT ? OFFSET ?",
            (edge_uid, limit, offset))]
        return {"mode": mode, "edge": dict(edge), "evidence": evidence,
                "offset": offset, "limit": limit, "total": edge["evidence_count"]}


@app.get("/api/search")
def search(q: str = Query(min_length=2, max_length=100), limit: int = Query(20, ge=1, le=50),
           mode: Mode = "unified"):
    with db(mode) as connection:
        rows = connection.execute("""
            SELECT node_id,name,entity_type,degree,pagerank,community,core_number FROM nodes
            WHERE name LIKE ? OR aliases LIKE ? ORDER BY degree DESC, pagerank DESC LIMIT ?
        """, (f"%{q}%", f"%{q}%", limit)).fetchall()
        return [dict(row) for row in rows]


@app.get("/api/top")
def top(limit: int = Query(15, ge=1, le=50), mode: Mode = "unified"):
    with db(mode) as connection:
        return [dict(row) for row in connection.execute(
            "SELECT node_id,name,entity_type,degree,pagerank,community,core_number FROM nodes "
            "ORDER BY pagerank DESC LIMIT ?", (limit,))]


@app.get("/api/profile/{node_id:path}")
def profile(node_id: str, limit: int = Query(80, ge=1, le=200), mode: Mode = "unified"):
    with db(mode) as connection:
        node = _node(connection, node_id)
        rows = connection.execute("""
            SELECT e.*,s.name AS subject_name,o.name AS object_name,
                   s.entity_type AS subject_type,o.entity_type AS object_type
            FROM edges e JOIN nodes s ON e.subject_id=s.node_id JOIN nodes o ON e.object_id=o.node_id
            WHERE e.subject_id=? OR e.object_id=?
            ORDER BY e.article_count DESC,e.evidence_count DESC LIMIT ?
        """, (node_id, node_id, limit)).fetchall()
        relations = [{**dict(row), "evidence": _evidence(connection, row["edge_uid"], 6, mode)} for row in rows]
        total = connection.execute("SELECT count(*) FROM edges WHERE subject_id=? OR object_id=?",
                                   (node_id, node_id)).fetchone()[0]
        return {"mode": mode, "node": node, "relations": relations,
                "shown": len(relations), "total": total}


@app.get("/api/path")
def path(start_id: str, target_id: str, mode: Mode = "unified"):
    with db(mode) as connection:
        _node(connection, start_id)
        _node(connection, target_id)
        return _path(connection, start_id, target_id, mode)


def _graph() -> tuple[Path, SnapshotGraph]:
    path = derived_dir(snapshot_dir()) / "unified.sqlite"
    if not path.exists():
        raise HTTPException(503, "Chưa có đồ thị; chạy python -m vckg.kg build --er <thư mục ER v2>.")
    return path, snapshot_graph(path)


def _rag_cache(key: str, value: dict | None = None) -> dict | None:
    """Answers the model wrote and that passed the checks, kept next to the snapshot so a demo replays them fast."""
    path = derived_dir(snapshot_dir()) / "rag_cache.sqlite"
    try:
        with closing(sqlite3.connect(path, timeout=5)) as cache:
            cache.execute("CREATE TABLE IF NOT EXISTS answers(key TEXT PRIMARY KEY, prompt_version TEXT, "
                          "created_at TEXT, response TEXT)")
            if value is None:
                row = cache.execute("SELECT response FROM answers WHERE key=?", (key,)).fetchone()
                return json.loads(row[0]) if row else None
            cache.execute("INSERT OR REPLACE INTO answers VALUES(?,?,?,?)", (key, rag.PROMPT_VERSION,
                          datetime.now().isoformat(timespec="seconds"), json.dumps(value, ensure_ascii=False)))
            cache.commit()
    except (sqlite3.Error, OSError):
        return None
    return None


def _cache_key(kind: str, payload: str) -> str:
    snapshot = snapshot_dir().name.removeprefix("shared-")  # an installed demo copy answers from the same cache
    return hashlib.sha256(f"{rag.PROMPT_VERSION}|{snapshot}|{kind}|{payload}".encode()).hexdigest()


@app.post("/api/summary")
def node_summary(request: SummaryRequest):
    """Portrait of one node written from its best edges and its place in the network, with numbered sources."""
    _, graph = _graph()
    if request.node_id not in graph.nodes:
        raise HTTPException(404, "Không tìm thấy node trong snapshot đã kiểm định")
    key = _cache_key("summary", request.node_id)
    if hit := _rag_cache(key):
        return {**hit, "cached": True}
    node = graph.nodes[request.node_id]
    uids, hops, _ = rag.neighbourhood(graph, request.node_id)
    position = rag.network_position(graph, request.node_id)
    with db() as connection:
        sources, lines = rag.facts(graph, uids, lambda uid: _evidence(connection, uid, limit=2, path_only=True), hops)
    prompt = rag.summary_prompt(node, rag.network_text(node["name"], position), lines)
    answer = rag.tidy(_qwen(prompt, len(sources), 450)) if sources else None
    model_used = bool(answer) and rag.grounded(answer, len(sources), prompt)
    result = {"node": {"node_id": request.node_id, "name": node["name"], "entity_type": node["entity_type"]},
              "answer": answer if model_used else rag.plain_summary(node, position, sources),
              "model_used": model_used, "network": position, "sources": sources,
              "prompt_version": rag.PROMPT_VERSION, "cached": False}
    if model_used:
        _rag_cache(key, result)
    return result


@app.post("/api/ask")
def ask(request: AskRequest):
    """Free question: entities by exact name/alias, relation types by keyword, then neighbourhood or paths as context."""
    path, graph = _graph()
    question = " ".join(request.question.split())
    key = _cache_key("ask", rag.normalize(question))
    if hit := _rag_cache(key):
        return {**hit, "question": question, "cached": True}
    retrieval = rag.retrieve(graph, rag.entity_index(path), question)
    with db() as connection:
        sources, lines = rag.facts(graph, retrieval.edge_uids,
                                   lambda uid: _evidence(connection, uid, limit=2, path_only=True),
                                   retrieval.hops if retrieval.kind == "node" else None)
    prompt = rag.ask_prompt(question, retrieval, lines)
    answer = rag.tidy(_qwen(prompt, len(sources), 400, check=False)) if sources else None
    model_used = bool(answer) and rag.grounded(answer, len(sources), prompt, cite=retrieval.kind != "global")
    result = {"question": question, "answer": answer if model_used else rag.plain_answer(retrieval, sources),
              "model_used": model_used, "kind": retrieval.kind, "entities": retrieval.entities,
              "predicates": retrieval.predicates, "note": retrieval.note, "sources": sources,
              "paths": retrieval.paths,
              "graph": rag.layout(graph, retrieval.edge_uids, [e["node_id"] for e in retrieval.entities],
                                retrieval.paths),
              "prompt_version": rag.PROMPT_VERSION, "cached": False}
    if model_used:
        _rag_cache(key, result)
    return result


chat_api.configure(_graph)
site_api.configure(snapshot_dir)
app.include_router(site_api.router)
app.include_router(chat_api.router)
app.include_router(chat_api.page)
