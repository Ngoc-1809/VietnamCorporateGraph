"""Restore organization display names from the press articles attached to their graph edges.

Only a copied final-project snapshot may be changed. IDs, edges, and evidence are untouched.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import re
import shutil
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from pathlib import Path

from vckg.entity_linking.normalize import fold, strip_accents
from vckg.final_project.build import OUT

WORDS = re.compile(r"[^\W_]+", re.UNICODE)
ORGANIZATION_TYPES = {"ORGANIZATION", "BANK"}
LEGAL_PREFIX = re.compile(r"^(?:ctcp|cong ty|tong cong ty|ngan hang tmcp|tap doan)\b")


def _readonly(path: Path) -> sqlite3.Connection:
    return sqlite3.connect(f"file:{path.resolve().as_posix()}?mode=ro", uri=True)


def _needs_repair(name: str, identity_status: str | None) -> bool:
    if not name or not name[0].islower():
        return False
    key = fold(name)
    if len(key.split()) < 2 or not LEGAL_PREFIX.match(key):
        return False
    return key.startswith("ctcp ") or identity_status in {"VERIFIED", "ARTICLE_GROUNDED", "EXTERNAL_VERIFIED"}


def _quality(surface: str) -> tuple[int, int, int, int]:
    accents = sum(strip_accents(char) != char for char in surface)
    words = WORDS.findall(surface)
    title_case = sum(word[0].isupper() for word in words if word and not word.isdigit())
    all_caps_penalty = 2 if len(surface) > 8 and surface.upper() == surface else 0
    return (accents, int(bool(words) and words[0] == "CTCP"),
            title_case - all_caps_penalty, int(bool(words) and words[0][0].isupper()))


def _surfaces(text: str, name: str) -> set[str]:
    """Find a complete token sequence; never guess accents or replace a substring name."""
    expected = tuple(fold(word) for word in WORDS.findall(name))
    if len(expected) < 2:
        return set()
    tokens = list(WORDS.finditer(text))
    folded = [fold(token.group()) for token in tokens]
    found = set()
    for index in range(len(tokens) - len(expected) + 1):
        if tuple(folded[index:index + len(expected)]) == expected:
            surface = " ".join(text[tokens[index].start():tokens[index + len(expected) - 1].end()].split())
            if fold(surface) == fold(name):
                found.add(surface)
    return found


def _aliases(raw: str | None, original: str) -> str:
    try:
        values = json.loads(raw or "[]")
    except json.JSONDecodeError:
        values = []
    if not isinstance(values, list):
        values = []
    return json.dumps(list(dict.fromkeys([*values, original])), ensure_ascii=False)


def repair(snapshot: Path, staging: Path = Path("data/staging/staging.sqlite"),
           fts: Path | None = None) -> dict:
    """Apply evidence-backed display-only repairs to an inactive copied snapshot."""
    snapshot, staging = snapshot.resolve(), staging.resolve()
    active_file = OUT / "ACTIVE.txt"
    if active_file.exists() and Path(active_file.read_text(encoding="utf-8-sig").strip()).resolve() == snapshot:
        raise ValueError("Refusing to modify the active final-project snapshot")
    target = snapshot / "derived" / "unified.sqlite"
    if not target.exists() or not staging.exists():
        raise FileNotFoundError("The copied unified.sqlite and the local staging corpus are required")
    if not (snapshot / "profile.sqlite").exists() or not (snapshot / "quarantine.sqlite").exists():
        raise ValueError("The experiment must be a complete copy of the final-project snapshot")

    with closing(_readonly(target)) as graph:
        if graph.execute("SELECT 1 FROM sqlite_master WHERE name='name_repair_log'").fetchone():
            raise ValueError("This copy already contains a name-repair audit; start from a fresh copy")
        rows = graph.execute("SELECT node_id,name,entity_type,identity_status,aliases FROM nodes").fetchall()
        targets = {node_id: (name, aliases) for node_id, name, kind, status, aliases in rows
                   if kind in ORGANIZATION_TYPES and _needs_repair(name, status)}
        by_article: dict[str, set[str]] = defaultdict(set)
        source_urls: dict[tuple[str, str], str] = {}
        for article_id, url, subject, object_ in graph.execute(
            "SELECT v.article_id,v.source_url,e.subject_id,e.object_id "
            "FROM evidence v JOIN edges e ON e.edge_uid=v.edge_uid WHERE v.article_id IS NOT NULL"):
            for node in (subject, object_):
                if node in targets:
                    by_article[article_id].add(node)
                    if url:
                        source_urls[(node, article_id)] = url
        candidates: dict[str, dict[str, set[str]]] = defaultdict(lambda: defaultdict(set))
        article_urls: dict[str, str] = {}
        corpus_hits = 0
        with closing(_readonly(staging)) as corpus:
            for article_id, url, title, text in corpus.execute("SELECT article_id,url,title,text FROM articles"):
                nodes = by_article.get(article_id)
                if not nodes:
                    continue
                corpus_hits += 1
                article_urls[article_id] = url
                content = (title or "") + "\n" + (text or "")
                for node in nodes:
                    for surface in _surfaces(content, targets[node][0]):
                        candidates[node][surface].add(article_id)
        # Some legacy evidence has no corresponding row in the current staging corpus.
        with closing(_readonly(target)) as graph:
            for article_id, text, subject, object_ in graph.execute(
                "SELECT v.article_id,v.evidence_text,e.subject_id,e.object_id "
                "FROM evidence v JOIN edges e ON e.edge_uid=v.edge_uid WHERE v.article_id IS NOT NULL"):
                if article_id in article_urls or not text:
                    continue
                for node in (subject, object_):
                    if node in targets:
                        for surface in _surfaces(text, targets[node][0]):
                            candidates[node][surface].add(article_id)

    direct_supported = {node for node, (original, _) in targets.items()
                        if any(_quality(surface) > _quality(original)
                               for surface in candidates.get(node, {}))}
    fallback_articles = 0
    if fts is not None and fts.exists():
        with closing(_readonly(fts)) as index, closing(_readonly(staging)) as corpus:
            for node, (original, _) in targets.items():
                if node in direct_supported or len(fold(original).split()) < 3:
                    continue
                phrase = '"' + fold(original).replace('"', ' ') + '"'
                try:
                    matches = index.execute(
                        "SELECT d.article_id FROM docs JOIN docmap d ON d.rowid=docs.rowid "
                        "WHERE docs MATCH ? LIMIT 30", (phrase,)).fetchall()
                except sqlite3.OperationalError:
                    continue
                for (article_id,) in matches:
                    row = corpus.execute("SELECT url,title,text FROM articles WHERE article_id=?",
                                         (article_id,)).fetchone()
                    if row is None:
                        continue
                    fallback_articles += 1
                    url, title, text = row
                    article_urls[article_id] = url
                    for surface in _surfaces((title or "") + "\n" + (text or ""), original):
                        candidates[node][surface].add(article_id)

    changes = []
    review = []
    for node, (original, aliases) in sorted(targets.items()):
        variants = candidates.get(node, {})
        better = [(name, articles) for name, articles in variants.items()
                  if _quality(name) > _quality(original)]
        if not better:
            review.append((node, original, "NO_BETTER_SOURCE_SURFACE", len(variants)))
            continue
        best, articles = max(better, key=lambda item: (_quality(item[0]), len(item[1]), item[0]))
        if fold(best) != fold(original):
            raise AssertionError(f"Name fold changed for {node}")
        method = "LINKED_ARTICLE" if node in direct_supported else "CORPUS_EXACT_PHRASE"
        confidence = ("MULTI_ARTICLE" if len(articles) >= 2 else "SINGLE_ARTICLE")
        urls = sorted({source_urls.get((node, article)) or article_urls.get(article, "")
                       for article in articles} - {""})
        changes.append((node, original, best, confidence, method, len(articles),
                        json.dumps(urls[:5], ensure_ascii=False), _aliases(aliases, original)))

    temporary = target.with_name("unified.name-repair-building.sqlite")
    if temporary.exists():
        raise FileExistsError(temporary)
    shutil.copy2(target, temporary)
    try:
        with closing(sqlite3.connect(temporary)) as db:
            db.execute("CREATE TABLE name_repair_log(node_id TEXT PRIMARY KEY, old_name TEXT NOT NULL, "
                       "new_name TEXT NOT NULL, confidence TEXT NOT NULL, method TEXT NOT NULL, "
                       "supporting_articles INTEGER NOT NULL, "
                       "source_urls TEXT NOT NULL)")
            db.executemany("UPDATE nodes SET name=?,aliases=? WHERE node_id=?",
                           [(new, aliases, node) for node, _old, new, _confidence, _method, _count, _urls, aliases
                            in changes])
            db.executemany("INSERT INTO name_repair_log VALUES(?,?,?,?,?,?,?)",
                           [(node, old, new, confidence, method, count, urls)
                            for node, old, new, confidence, method, count, urls, _aliases_ in changes])
            db.commit()
        os.replace(temporary, target)
    finally:
        if temporary.exists():
            temporary.unlink()

    report_dir = snapshot / "derived"
    with (report_dir / "name_repair_log.csv").open("w", newline="", encoding="utf-8-sig") as stream:
        writer = csv.writer(stream)
        writer.writerow(("node_id", "old_name", "new_name", "confidence", "method",
                         "supporting_articles", "source_urls"))
        writer.writerows(row[:7] for row in changes)
    with (report_dir / "name_repair_unresolved.csv").open("w", newline="", encoding="utf-8-sig") as stream:
        writer = csv.writer(stream)
        writer.writerow(("node_id", "name", "reason", "source_variants"))
        writer.writerows(review)
    metrics = json.loads((report_dir / "unified_metrics.json").read_text(encoding="utf-8"))
    summary = {"base_snapshot": snapshot.name.rsplit("-names-v", 1)[0],
               "target_organization_names": len(targets), "changed": len(changes),
               "unresolved": len(review), "corpus_articles_read": corpus_hits,
               "fallback_articles_read": fallback_articles,
               "confidence": dict(Counter(row[3] for row in changes)),
               "methods": dict(Counter(row[4] for row in changes)),
               "node_count": metrics["node_count"], "edge_count": metrics["edge_count"],
               "policy": "Display names only; IDs, edges, evidence, QA tiers and source databases unchanged."}
    metrics["snapshot_id"] = f"{snapshot.name}-unified"
    metrics["name_repair"] = {"changed": len(changes), "unresolved": len(review),
                              "audit": "derived/name_repair_log.csv"}
    (report_dir / "unified_metrics.json").write_text(
        json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    (report_dir / "name_repair_metrics.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path, help="Inactive, complete copied snapshot")
    parser.add_argument("--staging", type=Path, default=Path("data/staging/staging.sqlite"))
    parser.add_argument("--fts", type=Path,
                        default=Path("data/entity_resolution/final_20261120-144636/corpus_fts.sqlite"))
    args = parser.parse_args()
    print(json.dumps(repair(args.snapshot, args.staging, args.fts), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
