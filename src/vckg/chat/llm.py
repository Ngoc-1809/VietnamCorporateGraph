"""Local model client (Ollama). One generation at a time on the single GPU; every call can fail and return None."""
from __future__ import annotations

import json
import os
import threading
from collections.abc import Iterator

import httpx

MODEL = os.environ.get("VCKG_CHAT_MODEL", "qwen3.5:9b")
_GPU = threading.Semaphore(1)


def host() -> str:
    return os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434")


def disabled() -> bool:
    return os.environ.get("VCKG_DISABLE_OLLAMA") == "1"


class LLM:
    """Thin wrapper so tests can substitute a fake without touching the network."""

    def __init__(self, model: str = MODEL, timeout: float = 120.0):
        self.model, self.timeout = model, timeout
        self.last_error = ""

    def _payload(self, messages: list[dict], max_tokens: int, schema: dict | None, stream: bool) -> dict:
        payload = {"model": self.model, "stream": stream, "think": False, "messages": messages,
                   "options": {"temperature": 0, "num_predict": max_tokens, "num_ctx": 8192}, "keep_alive": "30m"}
        if schema is not None:
            payload["format"] = schema
        return payload

    def chat(self, messages: list[dict], max_tokens: int = 500, schema: dict | None = None) -> str | None:
        if disabled():
            return None
        try:
            with _GPU:
                response = httpx.post(host() + "/api/chat", json=self._payload(messages, max_tokens, schema, False),
                                      timeout=self.timeout)
            response.raise_for_status()
            self.last_error = ""
            return response.json()["message"]["content"].strip()
        except (httpx.HTTPError, KeyError, ValueError) as error:
            self.last_error = f"{type(error).__name__}: {error}"[:300]
            return None

    def json(self, messages: list[dict], schema: dict, max_tokens: int = 300) -> dict | None:
        text = self.chat(messages, max_tokens, schema)
        if not text:
            return None
        try:
            value = json.loads(text)
        except ValueError:
            return None
        return value if isinstance(value, dict) else None

    def stream(self, messages: list[dict], max_tokens: int = 500) -> Iterator[str]:
        """Text pieces as they come; stops silently on any error (the caller checks the whole text afterwards)."""
        if disabled():
            return
        try:
            with _GPU, httpx.stream("POST", host() + "/api/chat", json=self._payload(messages, max_tokens, None, True),
                                    timeout=self.timeout) as response:
                response.raise_for_status()
                for line in response.iter_lines():
                    if not line:
                        continue
                    piece = json.loads(line)
                    text = (piece.get("message") or {}).get("content") or ""
                    if text:
                        yield text
                    if piece.get("done"):
                        break
        except (httpx.HTTPError, ValueError):
            return

    def available(self) -> bool:
        if disabled():
            return False
        try:
            tags = httpx.get(host() + "/api/tags", timeout=3).json()
        except (httpx.HTTPError, ValueError):
            return False
        return any(m.get("name") == self.model for m in tags.get("models", []))
