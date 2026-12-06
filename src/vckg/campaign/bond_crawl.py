"""Bond-issuance crawl: fetch only articles whose URL says they are about a company issuing bonds.

  python -m vckg.campaign.bond_crawl run [--max-new 600] [--min-delay 2.5]

Candidates come from what the mass campaign already knows (the saved Vietstock sitemap, its queue) plus the CafeF
archive sitemaps it never read. A URL qualifies only when its slug names a bond ("trai-phieu") together with an
issuance word (phát hành, huy động, chào bán, lô trái phiếu) and nothing about government, foreign or market-wide
bonds. Same rules as the mass campaign: cleared sources only, robots.txt, >= 2.5 s per host, every request logged and
the spacing audited at the end. New articles go to the project staging SQLite (existing rows are never touched); state
lives in ``data/campaign/bonds/`` so a rerun continues where the last one stopped.
"""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
import sys
import threading
import time
from pathlib import Path

from vckg.campaign.discover import _ARCHIVE_NAME, ARTICLE_RX, archive_key, parse_sitemap_urls
from vckg.campaign.queue import RawPages, retry_locked
from vckg.crawlers.extract import ExtractionRejected, decode_response, extract_article
from vckg.crawlers.http import FetchError, PoliteClient, RobotsDisallowed, check_request_spacing
from vckg.jobs.selection import cleared_sources, load_compliance
from vckg.storage.sqlite import Staging, canonicalize_url

ROOT = Path(__file__).resolve().parents[3]
CAMPAIGN = ROOT / "data/campaign/bonds"
MASS = ROOT / "data/campaign/mass"
STAGING_DB = ROOT / "data/staging/staging.sqlite"
MAX_NEW_CEILING = 1_000   # the user asked for two to three times the 212 bond lots of v26 (2026-12-06)

BOND = re.compile(r"trai-phieu|-tpdn-|-tp-doanh-nghiep")
ISSUE = re.compile(r"phat-hanh|huy-dong|chao-ban|lo-trai-phieu|dot-trai-phieu|ty-dong-trai-phieu|usd-trai-phieu")
_OFF_WORDS = ("chinh-phu", "tpcp", "kho-bac", "kbnn", "chinh-quyen-dia-phuong", "my", "trung-quoc", "nhat-ban", "chau-au",
              "chau-a", "euro", "toan-cau", "the-gioi", "fed", "lai-suat-trai-phieu", "loi-suat", "chung-chi-tien-gui",
              "mua-lai", "tat-toan", "cham-tra", "cham-thanh-toan", "gia-han", "khoi-to", "lua-dao", "vo-no",
              "tp-hcm-phat-hanh", "tinh-phat-hanh", "co-phieu-chuyen-doi", "chuyen-doi-trai-phieu", "co-phieu-de-tra-no")
OFF_TOPIC = re.compile(r"(?:^|-)(?:" + "|".join(_OFF_WORDS) + r")(?:-|$)")

SCHEMA = """
CREATE TABLE IF NOT EXISTS candidates(url TEXT PRIMARY KEY, source TEXT NOT NULL, via TEXT, priority REAL,
  status TEXT NOT NULL DEFAULT 'pending', http_status INTEGER, article_id TEXT, detail TEXT, at TEXT);
CREATE TABLE IF NOT EXISTS sitemaps(url TEXT PRIMARY KEY, status TEXT NOT NULL DEFAULT 'pending', urls INTEGER,
  bond_urls INTEGER, at TEXT);
"""


def now() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%S%z")


def qualifies(url: str) -> bool:
    slug = url.rsplit("/", 1)[-1].lower()
    return bool(BOND.search(slug) and ISSUE.search(slug) and not OFF_TOPIC.search(slug))


def priority(url: str) -> float:
    """Newer first; slugs that state an amount ("...-500-ty-dong-trai-phieu") before general ones."""
    year = re.search(r"/(20\d\d)/|-188(\d\d)\d+\.chn$", url)
    y = 0
    if year and year.group(1):
        y = int(year.group(1))
    elif year:
        y = 2000 + int(year.group(2))   # CafeF ids are 188 + YYMMDD...
    return y + (0.5 if re.search(r"\d+-(ty|trieu)-", url) else 0.0)


class BondCrawl:
    def __init__(self, campaign: Path = CAMPAIGN, *, max_new: int = 600, min_delay: float = 2.5,
                 staging_db: Path = STAGING_DB, client_factory=None, mass: Path = MASS):
        if not 0 < max_new <= MAX_NEW_CEILING:
            raise SystemExit(f"max-new must be in 1..{MAX_NEW_CEILING}")
        if min_delay < 2.0:
            raise SystemExit("min-delay must be >= 2.0 s per host")
        self.dir, self.max_new, self.min_delay, self.staging_db, self.mass = Path(campaign), max_new, min_delay, Path(staging_db), Path(mass)
        self.dir.mkdir(parents=True, exist_ok=True)
        self.sources = cleared_sources(load_compliance(ROOT / "config/crawl_compliance.yaml"), ["cafef", "vietstock"])
        self.client_factory = client_factory
        self.lock = threading.Lock()
        self.stop = threading.Event()
        self.counters = {"fetched": 0, "stored_new": 0, "duplicates": 0, "rejected": 0, "failed": 0, "sitemaps": 0}
        self.errors: list[str] = []
        self.started = time.time()
        with self._db() as db:
            db.executescript(SCHEMA)

    def _db(self) -> sqlite3.Connection:
        db = sqlite3.connect(self.dir / "bond_queue.sqlite", timeout=60)
        db.row_factory = sqlite3.Row
        return db

    def _client(self, source: str) -> PoliteClient:
        if self.client_factory:
            return self.client_factory(source)
        import yaml
        c = yaml.safe_load((ROOT / "config/sources.yaml").read_text(encoding="utf-8"))["crawler"]
        return PoliteClient(c["user_agent"], max(float(c["min_delay_seconds"]), self.min_delay), 60.0, c["max_retries"],
                            c["backoff_base"], request_log=self.dir / f"http_{source}.jsonl")

    def _event(self, **kw) -> None:
        with self.lock, (self.dir / "events.jsonl").open("a", encoding="utf-8") as f:
            f.write(json.dumps({"at": now(), **kw}, ensure_ascii=False) + "\n")

    # ------------------------------------------------------------------ candidates known without any request
    def seed(self) -> dict:
        staged = set()
        with sqlite3.connect(f"file:{self.staging_db.as_posix()}?mode=ro", uri=True) as st:
            staged |= {r[0] for r in st.execute("SELECT canonical_url FROM articles")}
            staged |= {r[0] for r in st.execute("SELECT url FROM skipped_urls")}
        rows = []
        sitemap = self.mass / "sitemaps" / "vietstock_sitemap.xml"
        if sitemap.exists():
            for url, _ in parse_sitemap_urls(sitemap.read_text(encoding="utf-8", errors="replace")):
                if ARTICLE_RX["vietstock"].match(url) and qualifies(url):
                    rows.append((canonicalize_url(url), "vietstock", "sitemap"))
        archives = []
        queue = self.mass / "queue.sqlite"
        if queue.exists():
            with sqlite3.connect(f"file:{queue.as_posix()}?mode=ro", uri=True) as q:
                for url, source in q.execute("SELECT url, source FROM urls WHERE crawl_status!='fetched'"):
                    if source in self.sources and qualifies(url):
                        rows.append((canonicalize_url(url), source, "mass-queue"))
                archives = [r[0] for r in q.execute("SELECT url FROM sitemaps WHERE source='cafef' AND kind='archive' AND status!='done'")]
        fresh = [(u, s, via, priority(u)) for u, s, via in rows if u not in staged]
        with self._db() as db:
            db.executemany("INSERT OR IGNORE INTO candidates(url,source,via,priority) VALUES(?,?,?,?)", fresh)
            db.executemany("INSERT OR IGNORE INTO sitemaps(url) VALUES(?)", [(u,) for u in archives if _ARCHIVE_NAME.search(u)])
        return {"known_candidates": len(fresh), "cafef_archive_sitemaps": len(archives)}

    # ------------------------------------------------------------------ per-host worker
    def _stored(self) -> int:
        with self._db() as db:
            return db.execute("SELECT count(*) FROM candidates WHERE status='stored'").fetchone()[0]

    def _next(self, db: sqlite3.Connection, source: str):
        return db.execute("SELECT * FROM candidates WHERE source=? AND status='pending' ORDER BY priority DESC, url LIMIT 1",
                          (source,)).fetchone()

    def _sitemap(self, db: sqlite3.Connection, client: PoliteClient, staged: set[str]) -> bool:
        pending = sorted((r[0] for r in db.execute("SELECT url FROM sitemaps WHERE status='pending'")), key=archive_key, reverse=True)
        if not pending:
            return False
        url = pending[0]
        try:
            items = parse_sitemap_urls(client.get(url).content.decode("utf-8", "replace"))
        except (FetchError, RobotsDisallowed) as e:
            db.execute("UPDATE sitemaps SET status='failed', at=? WHERE url=?", (now(), url))
            db.commit()
            self._event(event="sitemap_failed", url=url, error=str(e)[:200])
            return True
        bond = [canonicalize_url(u) for u, _ in items if ARTICLE_RX["cafef"].match(u) and qualifies(u)]
        bond = [u for u in bond if u not in staged]
        db.executemany("INSERT OR IGNORE INTO candidates(url,source,via,priority) VALUES(?,?,?,?)",
                       [(u, "cafef", "archive-sitemap", priority(u)) for u in bond])
        db.execute("UPDATE sitemaps SET status='done', urls=?, bond_urls=?, at=? WHERE url=?", (len(items), len(bond), now(), url))
        db.commit()
        self.counters["sitemaps"] += 1
        self._event(event="sitemap", url=url, urls=len(items), bond=len(bond))
        return True

    def _fetch(self, db: sqlite3.Connection, row, client: PoliteClient, raw: RawPages, staging: Staging) -> None:
        url = row["url"]
        try:
            r = client.get(url)
        except RobotsDisallowed:
            status, detail, code = "robots_disallowed", None, None
        except FetchError as e:
            status, detail, code = "failed", str(e)[:200], None
        else:
            self.counters["fetched"] += 1
            code = r.status_code
            retry_locked(lambda: raw.put(url, r.content, r.status_code, r.charset_encoding))
            try:
                ex = extract_article(decode_response(r.content, r.charset_encoding), url)
                result, art = retry_locked(lambda: staging.add_article(url, row["source"], ex.title or "", ex.text,
                                                                       ex.published_at, ex.parser, r.status_code))
                status, detail = ("stored", None) if art else ("duplicate", result)
                db.execute("UPDATE candidates SET article_id=? WHERE url=?", (art.article_id if art else None, url))
            except ExtractionRejected as err:
                reason = str(err)
                status, detail = "rejected", reason[:200]
                retry_locked(lambda: staging.skip(url, reason))
            except sqlite3.IntegrityError:
                status, detail = "duplicate", "duplicate_content"
        key = {"stored": "stored_new", "duplicate": "duplicates", "rejected": "rejected"}.get(status, "failed")
        self.counters[key] += 1
        db.execute("UPDATE candidates SET status=?, http_status=?, detail=?, at=? WHERE url=?", (status, code, detail, now(), url))
        db.commit()

    def _loop(self, source: str) -> None:
        db, raw, staging, client = self._db(), RawPages(self.dir / "raw_pages.sqlite"), Staging(self.staging_db), self._client(source)
        try:
            staged = {r[0] for r in staging.db.execute("SELECT canonical_url FROM articles")}
            while not self.stop.is_set() and not (self.dir / "STOP").exists():
                # CafeF: keep reading archive sitemaps until there is a backlog of candidates to fetch
                backlog = db.execute("SELECT count(*) FROM candidates WHERE source='cafef' AND status='pending'").fetchone()[0]
                if source == "cafef" and backlog < 20 and self._sitemap(db, client, staged):
                    continue
                with self.lock:
                    if self._stored() >= self.max_new:
                        return
                row = self._next(db, source)
                if row is None:
                    if source == "cafef" and self._sitemap(db, client, staged):
                        continue
                    self._event(event="exhausted", source=source)
                    return
                self._fetch(db, row, client, raw, staging)
        except Exception as e:  # noqa: BLE001  (recorded; the other host keeps going and the run ends FAILED)
            self.errors.append(f"{source}: {type(e).__name__}: {e}")
            self._event(event="thread_error", source=source, error=repr(e)[:400])
        finally:
            db.close()
            raw.close()
            staging.db.close()
            client.close()

    def run(self) -> dict:
        (self.dir / "STOP").unlink(missing_ok=True)
        seeded = self.seed()
        self._event(event="start", max_new=self.max_new, **seeded)
        threads = [threading.Thread(target=self._loop, args=(s,), daemon=True) for s in self.sources]
        for t in threads:
            t.start()
        while any(t.is_alive() for t in threads):
            self._status("RUNNING", seeded)
            time.sleep(10)
        audit = [check_request_spacing(p, self.min_delay, since=self.started) for p in self.dir.glob("http_*.jsonl")]
        violations = sum(a["violations"] for a in audit)
        if violations:
            self.errors.append(f"HTTP spacing violations: {violations}")
        state = "FAILED" if self.errors else "COMPLETED"
        out = self._status(state, seeded, spacing_violations=violations)
        self._event(event="finish", state=state, **self.counters)
        return out

    def _status(self, state: str, seeded: dict, **extra) -> dict:
        with self._db() as db:
            by = {f"{s}:{st}": n for s, st, n in db.execute("SELECT source, status, count(*) FROM candidates GROUP BY 1, 2")}
            maps = {st: n for st, n in db.execute("SELECT status, count(*) FROM sitemaps GROUP BY 1")}
        out = {"state": state, "at": now(), "max_new": self.max_new, "counters": dict(self.counters), "candidates": by,
               "sitemaps": maps, "seeded": seeded, "errors": self.errors, **extra}
        (self.dir / "status.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
        return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="bond_crawl")
    sub = ap.add_subparsers(dest="cmd", required=True)
    r = sub.add_parser("run")
    r.add_argument("--max-new", type=int, default=600)
    r.add_argument("--min-delay", type=float, default=2.5)
    a = ap.parse_args(argv)
    out = BondCrawl(max_new=a.max_new, min_delay=a.min_delay).run()
    print(json.dumps(out, ensure_ascii=False, indent=2))
    return 0 if out["state"] == "COMPLETED" else 4


if __name__ == "__main__":
    sys.exit(main())
