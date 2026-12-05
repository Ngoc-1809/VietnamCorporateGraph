"""Conversation sessions in their own SQLite file (never inside a graph snapshot).

A session keeps the turns and a small structured state: the entities under discussion (most recent first), the
relation types of the last question, the last answer kind, a pending clarification and what was already shown.
Only this structured state is given to the model, never earlier raw messages, so an instruction typed in one turn
cannot ride along into later prompts.
"""
from __future__ import annotations

import json
import os
import secrets
import sqlite3
import threading
from contextlib import closing
from dataclasses import asdict, dataclass, field
from datetime import UTC, datetime, timedelta
from pathlib import Path

from vckg.kg.schema import ROOT

TTL = timedelta(hours=12)
MAX_TURNS = 200
MAX_FOCUS = 6
_LOCK = threading.Lock()


def default_path() -> Path:
    return Path(os.environ.get("VCKG_CHAT_DB") or ROOT / "data" / "chat" / "sessions.sqlite")


def _now() -> datetime:
    return datetime.now(UTC)


@dataclass
class Focus:
    node_id: str
    name: str
    entity_type: str


@dataclass
class State:
    focus: list[Focus] = field(default_factory=list)       # entities under discussion, most recent first
    predicates: list[str] = field(default_factory=list)    # relation types of the last answered question
    status: str = ""                                       # "current" / "past" filter of the last question
    last_kind: str = ""
    clarify: list[dict] = field(default_factory=list)      # candidates offered in the last turn
    clarify_question: str = ""                             # the question waiting for that choice
    shown_edges: list[str] = field(default_factory=list)   # edge uids already cited (newest last, capped)
    asked: list[str] = field(default_factory=list)         # node ids already asked about
    turns: int = 0
    blocked: int = 0                                       # guard refusals in this session
    mentioned: list[Focus] = field(default_factory=list)   # other entities named in the last answer, in order

    def push_focus(self, items: list[Focus]) -> None:
        ids = {f.node_id for f in items}
        self.focus = (items + [f for f in self.focus if f.node_id not in ids])[:MAX_FOCUS]
        self.asked = list(dict.fromkeys(self.asked + [f.node_id for f in items]))[-50:]

    def remember_edges(self, uids: list[str]) -> None:
        self.shown_edges = list(dict.fromkeys(self.shown_edges + uids))[-200:]

    @classmethod
    def load(cls, raw: str | None) -> State:
        data = json.loads(raw) if raw else {}
        focus = [Focus(**f) for f in data.pop("focus", [])]
        mentioned = [Focus(**f) for f in data.pop("mentioned", [])]
        known = {k: v for k, v in data.items() if k in cls.__dataclass_fields__}
        return cls(focus=focus, mentioned=mentioned, **known)

    def dump(self) -> str:
        return json.dumps(asdict(self), ensure_ascii=False)


class SessionStore:
    def __init__(self, path: Path | None = None):
        self.path = path or default_path()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self._db() as db:
            db.executescript(
                "CREATE TABLE IF NOT EXISTS sessions(session_id TEXT PRIMARY KEY, created_at TEXT, updated_at TEXT, "
                "state TEXT);"
                "CREATE TABLE IF NOT EXISTS turns(session_id TEXT, n INTEGER, role TEXT, text TEXT, meta TEXT, "
                "created_at TEXT, PRIMARY KEY(session_id, n));"
                "CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT, created_at TEXT, "
                "record TEXT);")

    def _db(self) -> sqlite3.Connection:
        connection = sqlite3.connect(self.path, timeout=10)
        connection.execute("PRAGMA journal_mode=WAL")
        return connection

    @staticmethod
    def valid_id(session_id: str | None) -> bool:
        return bool(session_id) and len(session_id) <= 64 and session_id.replace("-", "").replace("_", "").isalnum()

    def open(self, session_id: str | None) -> tuple[str, State]:
        """The live session with this id, or a new one (unknown, expired or malformed ids start fresh)."""
        with _LOCK, closing(self._db()) as db:
            if self.valid_id(session_id):
                row = db.execute("SELECT updated_at, state FROM sessions WHERE session_id=?", (session_id,)).fetchone()
                if row and _now() - datetime.fromisoformat(row[0]) < TTL:
                    return session_id, State.load(row[1])
                if row:
                    self._delete(db, session_id)
            new_id = secrets.token_urlsafe(16)
            stamp = _now().isoformat()
            db.execute("INSERT INTO sessions VALUES(?,?,?,?)", (new_id, stamp, stamp, State().dump()))
            db.commit()
            return new_id, State()

    def save(self, session_id: str, state: State, user_text: str, answer: dict) -> None:
        stamp = _now().isoformat()
        meta = {k: answer.get(k) for k in ("kind", "entities", "refusal", "clarify", "model_used")}
        with _LOCK, closing(self._db()) as db:
            n = db.execute("SELECT COALESCE(MAX(n), -1) FROM turns WHERE session_id=?", (session_id,)).fetchone()[0]
            db.execute("INSERT INTO turns VALUES(?,?,?,?,?,?)", (session_id, n + 1, "user", user_text, "{}", stamp))
            db.execute("INSERT INTO turns VALUES(?,?,?,?,?,?)", (session_id, n + 2, "assistant", answer.get("answer", ""),
                                                               json.dumps(meta, ensure_ascii=False), stamp))
            db.execute("DELETE FROM turns WHERE session_id=? AND n < ?", (session_id, n + 3 - 2 * MAX_TURNS))
            db.execute("UPDATE sessions SET updated_at=?, state=? WHERE session_id=?", (stamp, state.dump(), session_id))
            db.commit()

    def audit(self, session_id: str, record: dict) -> None:
        with _LOCK, closing(self._db()) as db:
            db.execute("INSERT INTO audit(session_id, created_at, record) VALUES(?,?,?)",
                       (session_id, _now().isoformat(), json.dumps(record, ensure_ascii=False)))
            db.commit()

    def history(self, session_id: str) -> list[dict] | None:
        with closing(self._db()) as db:
            if not db.execute("SELECT 1 FROM sessions WHERE session_id=?", (session_id,)).fetchone():
                return None
            return [{"role": r[0], "text": r[1], **json.loads(r[2] or "{}")} for r in db.execute(
                "SELECT role, text, meta FROM turns WHERE session_id=? ORDER BY n", (session_id,))]

    def delete(self, session_id: str) -> bool:
        with _LOCK, closing(self._db()) as db:
            found = self._delete(db, session_id)
            db.commit()
            return found

    @staticmethod
    def _delete(db: sqlite3.Connection, session_id: str) -> bool:
        found = db.execute("DELETE FROM sessions WHERE session_id=?", (session_id,)).rowcount > 0
        db.execute("DELETE FROM turns WHERE session_id=?", (session_id,))
        return found

    def purge_expired(self) -> int:
        limit = (_now() - TTL).isoformat()
        with _LOCK, closing(self._db()) as db:
            ids = [r[0] for r in db.execute("SELECT session_id FROM sessions WHERE updated_at < ?", (limit,))]
            for session_id in ids:
                self._delete(db, session_id)
            db.commit()
        return len(ids)
