"""HTTP routes of the chat assistant (mounted by final_project.app).

POST /api/chat            {message, session_id?} -> whole answer
POST /api/chat/stream     same body -> server-sent events: meta, delta*, final
GET  /api/chat/health     model and graph availability
GET  /api/chat/{id}       turns of a session
DELETE /api/chat/{id}     forget a session
GET  /chat-test           bare page for trying the API (not the product UI)
"""
from __future__ import annotations

import json
from collections.abc import Callable, Iterator
from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel, Field

from vckg.chat.engine import ChatEngine
from vckg.chat.session import SessionStore
from vckg.final_project.relation_paths import SnapshotGraph

router = APIRouter(prefix="/api/chat", tags=["chat"])
page = APIRouter(tags=["chat"])
STATIC = Path(__file__).parent / "static"
_state: dict = {"graph": None, "engine": None}


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    session_id: str | None = Field(default=None, max_length=64)


def configure(graph: Callable[[], tuple[Path, SnapshotGraph]], engine: ChatEngine | None = None) -> None:
    _state["graph"], _state["engine"] = graph, engine


def engine() -> ChatEngine:
    if _state["engine"] is None:
        if _state["graph"] is None:
            raise HTTPException(503, "Chatbot chưa được cấu hình")
        _state["engine"] = ChatEngine(_state["graph"], SessionStore())
    return _state["engine"]


@router.post("")
def chat(request: ChatRequest) -> dict:
    return engine().respond(request.session_id, request.message)


def _sse(events: Iterator[dict]) -> Iterator[str]:
    try:
        for event in events:
            name = event.pop("event", "message")
            yield f"event: {name}\ndata: {json.dumps(event, ensure_ascii=False)}\n\n"
    except Exception as error:  # noqa: BLE001 - the stream must end with an event the page can show
        yield f"event: error\ndata: {json.dumps({'message': 'Có lỗi khi tạo câu trả lời.', 'type': type(error).__name__})}\n\n"


@router.post("/stream")
def chat_stream(request: ChatRequest) -> StreamingResponse:
    return StreamingResponse(_sse(engine().stream(request.session_id, request.message)), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


@router.get("/health")
def health() -> dict:
    e = engine()
    path, graph = e.graph()
    return {"model": e.llm.model, "model_available": e.llm.available(), "snapshot": path.parent.parent.name,
            "nodes": len(graph.nodes), "edges": len(graph.edges)}


@router.get("/{session_id}")
def history(session_id: str) -> dict:
    turns = engine().history(session_id) if SessionStore.valid_id(session_id) else None
    if turns is None:
        raise HTTPException(404, "Không có phiên này (có thể đã hết hạn)")
    return {"session_id": session_id, "turns": turns}


@router.delete("/{session_id}")
def reset(session_id: str) -> dict:
    if not SessionStore.valid_id(session_id):
        raise HTTPException(404, "Không có phiên này")
    return {"session_id": session_id, "deleted": engine().reset(session_id)}


@page.get("/chat-test", include_in_schema=False)
def test_page() -> FileResponse:
    return FileResponse(STATIC / "chat-test.html", media_type="text/html")
