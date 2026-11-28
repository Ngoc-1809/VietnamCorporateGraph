"""Blind edge-precision evaluation for a unified final-project snapshot.

``sample``  draws edges uniformly at random (optionally stratified by membership in a reference
            snapshot), one edge per article, excluding every article that appears in an earlier
            evaluation folder. The export is BLIND: no QA tier, gate reason or extraction method.
``score``   reads one or two independent label files, reports strict/relaxed precision with Wilson
            95% intervals, stratum-weighted population estimates, Cohen's kappa between annotators
            and the adjudicated result.

Labels (Y/N per edge; see docs/edge_annotation_guideline.md):
  endpoints_ok, predicate_ok, direction_ok, evidence_ok, status_ok, first_error, notes
  relaxed-correct = endpoints & predicate & direction & evidence; strict-correct = relaxed & status.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import random
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from pathlib import Path

from vckg.final_project.build import ROOT

EVAL_ROOT = ROOT / "data/evaluation"
ARTICLES = ROOT / "data/staging/staging.sqlite"
LABELS = ("endpoints_ok", "predicate_ok", "direction_ok", "evidence_ok", "status_ok")
RELAXED = LABELS[:4]
MAX_EVIDENCE = 3
CONTEXT = 260


def _ro(path: Path) -> sqlite3.Connection:
    return sqlite3.connect(f"file:{path.resolve().as_posix()}?mode=ro", uri=True)


def _sha(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def used_articles(root: Path = EVAL_ROOT, skip: Path | None = None) -> set[str]:
    """Every article id mentioned by any CSV/JSONL in an earlier evaluation folder."""
    seen: set[str] = set()
    for path in list(root.rglob("*.csv")) + list(root.rglob("*.jsonl")):
        if skip and skip in path.parents:
            continue
        try:
            if path.suffix == ".csv":
                with path.open(encoding="utf-8-sig", newline="") as stream:
                    reader = csv.DictReader(stream)
                    if reader.fieldnames and "article_id" in reader.fieldnames:
                        seen |= {row["article_id"] for row in reader if row.get("article_id")}
            else:
                with path.open(encoding="utf-8") as stream:
                    for line in stream:
                        item = json.loads(line)
                        seen |= {e.get("article_id", "") for e in item.get("evidence", [])} | {item.get("article_id", "")}
        except (UnicodeDecodeError, json.JSONDecodeError, csv.Error):
            continue
    seen.discard("")
    return seen


def _context(text: str | None, start: int, end: int) -> str:
    if not text:
        return ""
    left = max(0, start - CONTEXT)
    right = min(len(text), end + CONTEXT)
    dot = text.rfind(". ", left, start)
    left = dot + 2 if dot >= 0 else left
    dot = text.find(". ", end, right)
    right = dot + 1 if dot >= 0 else right
    return ("…" if left > 0 else "") + text[left:start] + "[[" + text[start:end] + "]]" + text[end:right] + ("…" if right < len(text) else "")


def sample(snapshot: Path, out: Path, per_stratum: int, seed: int, reference: Path | None = None,
           extra_exclude: list[Path] | None = None, strata_column: str | None = None) -> dict:
    db_path = snapshot / "derived" / "unified.sqlite"
    if out.exists():
        raise FileExistsError(out)
    excluded = used_articles()
    for folder in extra_exclude or []:
        excluded |= used_articles(folder)
    ref_uids: set[str] = set()
    if reference:
        with closing(_ro(reference / "derived" / "unified.sqlite")) as ref:
            ref_uids = {row[0] for row in ref.execute("SELECT edge_uid FROM edges")}
    with closing(_ro(db_path)) as db:
        db.row_factory = sqlite3.Row
        nodes = {row["node_id"]: dict(row) for row in db.execute("SELECT node_id,name,entity_type,identity_status,aliases FROM nodes")}
        extra = f",{strata_column}" if strata_column else ""
        edges = [dict(row) for row in db.execute(
            f"SELECT edge_uid,subject_id,predicate,object_id,factual_status,evidence_count{extra} FROM edges ORDER BY edge_uid")]
        evidence = defaultdict(list)
        for row in db.execute("SELECT edge_uid,evidence_id,article_id,source_url,published_at,evidence_text,evidence_start,evidence_end,factual_status FROM evidence ORDER BY evidence_id"):
            evidence[row["edge_uid"]].append(dict(row))
    strata: dict[str, list[dict]] = defaultdict(list)
    for edge in edges:
        if strata_column:
            stratum = str(edge[strata_column])
        elif reference:
            stratum = "IN_REFERENCE" if edge["edge_uid"] in ref_uids else "NOT_IN_REFERENCE"
        else:
            stratum = "ALL"
        strata[stratum].append(edge)
    rng = random.Random(seed)
    chosen, used = [], set(excluded)
    for stratum in sorted(strata):
        pool = strata[stratum][:]
        rng.shuffle(pool)
        taken = 0
        for edge in pool:
            if taken >= per_stratum:
                break
            records = evidence[edge["edge_uid"]]
            articles = {r["article_id"] for r in records}
            if articles & used:
                continue
            used |= articles
            chosen.append((stratum, edge, records))
            taken += 1
    rng.shuffle(chosen)
    out.mkdir(parents=True)
    with closing(_ro(ARTICLES)) as corpus:
        items = []
        for number, (stratum, edge, records) in enumerate(chosen, 1):
            picked = sorted(records, key=lambda r: r["evidence_id"])[:MAX_EVIDENCE]
            ev = []
            for r in picked:
                row = corpus.execute("SELECT title,text FROM articles WHERE article_id=?", (r["article_id"],)).fetchone()
                ev.append({"article_id": r["article_id"], "url": r["source_url"], "title": row[0] if row else "",
                           "evidence_status": r["factual_status"],
                           "context": _context(row[1] if row else None, int(r["evidence_start"]), int(r["evidence_end"]))
                           or r["evidence_text"]})
            s, o = nodes[edge["subject_id"]], nodes[edge["object_id"]]
            items.append({"item_id": f"E{number:03d}", "edge_uid": edge["edge_uid"], "stratum": stratum,
                          "subject": s["name"], "subject_type": s["entity_type"], "subject_aliases": s["aliases"],
                          "predicate": edge["predicate"], "object": o["name"], "object_type": o["entity_type"],
                          "object_aliases": o["aliases"], "status": edge["factual_status"],
                          "evidence_total": len(records), "evidence": ev})
    with (out / "items.jsonl").open("w", encoding="utf-8") as stream:
        for item in items:
            blind = {k: v for k, v in item.items() if k not in ("edge_uid", "stratum")}
            stream.write(json.dumps(blind, ensure_ascii=False) + "\n")
    with (out / "key.csv").open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.writer(stream)
        writer.writerow(("item_id", "edge_uid", "stratum", "predicate", "article_id"))
        writer.writerows((i["item_id"], i["edge_uid"], i["stratum"], i["predicate"], i["evidence"][0]["article_id"]) for i in items)
    manifest = {"snapshot": str(snapshot), "unified_sha256": _sha(db_path), "seed": seed, "per_stratum": per_stratum,
                "reference": str(reference) if reference else None, "strata_column": strata_column,
                "population": {k: len(v) for k, v in strata.items()},
                "sampled": dict(Counter(i["stratum"] for i in items)),
                "excluded_articles": len(excluded), "one_edge_per_article": True,
                "blind_fields_removed": ["tier", "qa verdict", "gate reason", "extraction_method", "stratum"]}
    (out / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest


# ----------------------------------------------------------------------------- scoring
def wilson(k: int, n: int, z: float = 1.96) -> tuple[float, float]:
    if n == 0:
        return (0.0, 0.0)
    p = k / n
    centre = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return (round(centre - half, 4), round(centre + half, 4))


def kappa(a: list[bool], b: list[bool]) -> float | None:
    n = len(a)
    if n == 0:
        return None
    agree = sum(x == y for x, y in zip(a, b)) / n
    pa, pb = sum(a) / n, sum(b) / n
    expected = pa * pb + (1 - pa) * (1 - pb)
    return round((agree - expected) / (1 - expected), 4) if expected < 1 else None


def _labels(path: Path) -> dict[str, dict]:
    with path.open(encoding="utf-8-sig", newline="") as stream:
        rows = {row["item_id"]: row for row in csv.DictReader(stream)}
    for row in rows.values():
        for k in LABELS:
            value = (row.get(k) or "").strip().upper()
            if value not in ("Y", "N"):
                raise ValueError(f"{path.name} {row['item_id']}: {k} must be Y/N, got {value!r}")
            row[k] = value == "Y"
        row["relaxed"] = all(row[k] for k in RELAXED)
        row["strict"] = row["relaxed"] and row["status_ok"]
    return rows


def _rate(values: list[bool]) -> dict:
    k, n = sum(values), len(values)
    return {"correct": k, "n": n, "precision": round(k / n, 4) if n else None, "wilson95": wilson(k, n)}


def score(folder: Path, label_files: list[Path], adjudicated: Path | None = None) -> dict:
    manifest = json.loads((folder / "manifest.json").read_text(encoding="utf-8"))
    with (folder / "key.csv").open(encoding="utf-8-sig", newline="") as stream:
        key = {row["item_id"]: row for row in csv.DictReader(stream)}
    annotators = [_labels(path) for path in label_files]
    final = _labels(adjudicated) if adjudicated else annotators[0]
    missing = set(key) - set(final)
    if missing:
        raise ValueError(f"unlabelled items: {sorted(missing)[:5]} (+{max(0, len(missing) - 5)})")
    result: dict = {"folder": str(folder), "labels": [str(p) for p in label_files],
                    "adjudicated": str(adjudicated) if adjudicated else None}
    for mode in ("strict", "relaxed"):
        by_stratum = defaultdict(list)
        for item, row in final.items():
            by_stratum[key[item]["stratum"]].append(row[mode])
        rates = {s: _rate(v) for s, v in by_stratum.items()}
        population = manifest["population"]
        total = sum(population[s] for s in rates)
        estimate = sum(population[s] / total * rates[s]["precision"] for s in rates)
        variance = sum((population[s] / total) ** 2 * rates[s]["precision"] * (1 - rates[s]["precision"]) / rates[s]["n"] for s in rates)
        result[mode] = {"by_stratum": rates, "sample_pooled": _rate([r[mode] for r in final.values()]),
                        "population_weighted": round(estimate, 4),
                        "population_weighted_95": (round(estimate - 1.96 * math.sqrt(variance), 4),
                                                   round(estimate + 1.96 * math.sqrt(variance), 4))}
    by_pred = defaultdict(list)
    for item, row in final.items():
        by_pred[key[item]["predicate"]].append(row["relaxed"])
    result["relaxed_by_predicate"] = {p: _rate(v) for p, v in sorted(by_pred.items())}
    result["first_error"] = dict(Counter((row.get("first_error") or "").strip() or "NONE" for row in final.values()).most_common())
    result["criterion_failures"] = {k: sum(not row[k] for row in final.values()) for k in LABELS}
    if len(annotators) == 2:
        common = sorted(set(annotators[0]) & set(annotators[1]))
        result["agreement"] = {mode: {"n": len(common),
                                      "observed": round(sum(annotators[0][i][mode] == annotators[1][i][mode] for i in common) / len(common), 4),
                                      "cohen_kappa": kappa([annotators[0][i][mode] for i in common], [annotators[1][i][mode] for i in common])}
                               for mode in ("strict", "relaxed")}
        result["per_annotator"] = [{mode: _rate([a[i][mode] for i in common]) for mode in ("strict", "relaxed")} for a in annotators]
    (folder / "score.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def disagreements(folder: Path, a: Path, b: Path) -> list[str]:
    x, y = _labels(a), _labels(b)
    return sorted(i for i in set(x) & set(y) if any(x[i][k] != y[i][k] for k in LABELS))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("sample")
    p.add_argument("snapshot", type=Path)
    p.add_argument("--out", type=Path, required=True)
    p.add_argument("--per-stratum", type=int, default=100)
    p.add_argument("--seed", type=int, default=20261126)
    p.add_argument("--reference", type=Path)
    p.add_argument("--exclude", type=Path, nargs="*", default=[])
    p.add_argument("--strata-column", help="stratify by an edges column, e.g. support_tier")
    s = sub.add_parser("score")
    s.add_argument("folder", type=Path)
    s.add_argument("--labels", type=Path, nargs="+", required=True)
    s.add_argument("--adjudicated", type=Path)
    d = sub.add_parser("disagreements")
    d.add_argument("folder", type=Path)
    d.add_argument("a", type=Path)
    d.add_argument("b", type=Path)
    args = parser.parse_args()
    if args.cmd == "sample":
        out = sample(args.snapshot, args.out, args.per_stratum, args.seed, args.reference, args.exclude, args.strata_column)
    elif args.cmd == "score":
        out = score(args.folder, args.labels, args.adjudicated)
    else:
        out = disagreements(args.folder, args.a, args.b)
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
