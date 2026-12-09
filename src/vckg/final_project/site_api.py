"""Read-only endpoints for the public website: home page, entity tear sheets, search and network overview.

Everything comes from the active graph snapshot (SQLite, read-only). Article dates are taken from the stored
publication date, else from the article URL (most staging rows carry no date of their own). Tickers come from the
identity registry and are identity-only: they label a node, they never create a relation.
"""
from __future__ import annotations

import json
import re
import sqlite3
from collections import defaultdict
from collections.abc import Callable, Iterator
from contextlib import closing, contextmanager
from functools import lru_cache
from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, HTTPException, Query

from vckg.chat.resolve import REGISTRY
from vckg.entity_resolution.core import PLACEHOLDER_DATE, article_date, best_date
from vckg.final_project import news_tape
from vckg.final_project.highlights import highlights, showcase
from vckg.kg.schema import derived_dir

router = APIRouter(prefix="/api/site", tags=["site"])
_snapshot: dict[str, Callable[[], Path]] = {}

AUTHORITY_TYPES = ("REGULATOR", "GOVERNMENT_AGENCY")
MAX_RELATIONS = 400
VIETSTOCK_MONTH = re.compile(r"vietstock\.vn/20\d{2}/\d{2}/")


def configure(snapshot_dir: Callable[[], Path]) -> None:
    _snapshot["dir"] = snapshot_dir


def _db_path() -> Path:
    path = derived_dir(_snapshot["dir"]()) / "unified.sqlite"
    if not path.exists():
        raise HTTPException(503, "Chưa có đồ thị; chạy python -m vckg.kg build --er <thư mục ER v2>.")
    return path


@contextmanager
def _db() -> Iterator[sqlite3.Connection]:
    with closing(sqlite3.connect(f"file:{_db_path().as_posix()}?mode=ro", uri=True)) as connection:
        connection.row_factory = sqlite3.Row
        yield connection


def _date(published_at: str | None, url: str | None) -> str:
    """ISO date, or only "YYYY-MM" when the month is all that is known (Vietstock URLs carry no day)."""
    found = best_date(published_at, url)
    if not found:
        return ""
    if article_date(published_at) in (None, PLACEHOLDER_DATE) and VIETSTOCK_MONTH.search(url or ""):
        return found.isoformat()[:7]
    return found.isoformat()


@lru_cache(maxsize=2)
def _edge_dates(db_path: str, mtime: float) -> dict[str, tuple[str, str]]:
    """edge_uid -> (first, last) article date."""
    dates: dict[str, list[str]] = defaultdict(list)
    with closing(sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)) as connection:
        for uid, published_at, url in connection.execute("SELECT edge_uid, published_at, source_url FROM evidence"):
            if day := _date(published_at, url):
                dates[uid].append(day)
    return {uid: (min(days), max(days)) for uid, days in dates.items()}


def edge_dates() -> dict[str, tuple[str, str]]:
    path = _db_path()
    return _edge_dates(path.as_posix(), path.stat().st_mtime)


@lru_cache(maxsize=2)
def _tickers(db_path: str, mtime: float) -> dict[str, str]:
    """node_id -> ticker, for tickers owned by exactly one graph node."""
    if not REGISTRY.exists():
        return {}
    with closing(sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)) as graph:
        nodes = {row[0] for row in graph.execute("SELECT node_id FROM nodes")}
    owners: dict[str, set[str]] = defaultdict(set)
    with closing(sqlite3.connect(f"file:{REGISTRY.as_posix()}?mode=ro", uri=True)) as registry:
        for entity_id, ticker in registry.execute("SELECT entity_id, ticker FROM entities WHERE ticker <> ''"):
            if entity_id in nodes and ticker:
                owners[ticker.upper()].add(entity_id)
    return {next(iter(ids)): ticker for ticker, ids in owners.items() if len(ids) == 1}


def tickers() -> dict[str, str]:
    path = _db_path()
    return _tickers(path.as_posix(), path.stat().st_mtime)


def _brief(row: sqlite3.Row | dict, ticks: dict[str, str]) -> dict:
    row = dict(row)
    return {"node_id": row["node_id"], "name": row["name"], "entity_type": row["entity_type"],
            "identity_status": row.get("identity_status"), "degree": row.get("degree"),
            "ticker": ticks.get(row["node_id"])}


def _headline(connection: sqlite3.Connection, node_id: str) -> dict | None:
    """The best-supported relation of a node, for a one-line description in lists."""
    row = connection.execute(
        "SELECT e.predicate, e.subject_id, e.object_id, e.factual_status, s.name AS subject_name, o.name AS object_name "
        "FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
        "WHERE e.subject_id=? OR e.object_id=? "
        "ORDER BY (e.factual_status='FACT') DESC, e.article_count DESC, e.evidence_count DESC LIMIT 1",
        (node_id, node_id)).fetchone()
    return dict(row) if row else None


# ---------------------------------------------------------------- home
@router.get("/home")
def home(events: int = Query(24, ge=1, le=60), per_group: int = Query(8, ge=1, le=20)) -> dict:
    ticks = tickers()
    dates = edge_dates()
    with _db() as connection:
        def pick(sql: str, args: tuple = ()) -> list[dict]:
            rows = connection.execute(sql + " ORDER BY degree DESC, pagerank DESC LIMIT ?", (*args, per_group))
            return [{**_brief(row, ticks), "headline": _headline(connection, row["node_id"])} for row in rows]

        groups = [
            {"key": "banks", "title": "Ngân hàng", "items": pick("SELECT * FROM nodes WHERE entity_type='BANK'")},
            {"key": "securities", "title": "Chứng khoán & quản lý quỹ",
             "items": pick("SELECT * FROM nodes WHERE entity_type='ORGANIZATION' AND (name LIKE '%Chứng khoán%' "
                           "OR name LIKE '%Quản lý Quỹ%' OR name LIKE '%Quỹ đầu tư%')")},
            {"key": "corporates", "title": "Tập đoàn & doanh nghiệp",
             "items": pick("SELECT * FROM nodes WHERE entity_type='ORGANIZATION' AND name NOT LIKE '%Chứng khoán%' "
                           "AND name NOT LIKE '%Quỹ%'")},
            {"key": "people", "title": "Doanh nhân", "items": pick("SELECT * FROM nodes WHERE entity_type='PERSON'")},
            {"key": "authorities", "title": "Cơ quan quản lý",
             "items": pick("SELECT * FROM nodes WHERE entity_type IN ('REGULATOR','GOVERNMENT_AGENCY')")},
        ]
        recent = news_tape.tape_events(connection, _date, events)
        featured = showcase(_db_path())
        _attach_edges(connection, featured)
        totals = {
            "entities": connection.execute("SELECT count(*) FROM nodes").fetchone()[0],
            "relations": connection.execute("SELECT count(*) FROM edges").fetchone()[0],
            "articles": connection.execute("SELECT count(DISTINCT article_id) FROM evidence").fetchone()[0],
            "evidence": connection.execute("SELECT count(*) FROM evidence").fetchone()[0],
            "companies": connection.execute("SELECT count(*) FROM nodes WHERE entity_type IN ('ORGANIZATION','BANK')"
                                            ).fetchone()[0],
            "people": connection.execute("SELECT count(*) FROM nodes WHERE entity_type='PERSON'").fetchone()[0],
            "publishers": [dict(row) for row in connection.execute(
                "SELECT publisher, count(DISTINCT article_id) AS articles FROM evidence GROUP BY publisher "
                "ORDER BY articles DESC")],
        }
    days = sorted(day for first_last in dates.values() for day in first_last)
    totals["first_date"], totals["last_date"] = (days[0], days[-1]) if days else ("", "")
    return {"snapshot": _snapshot["dir"]().name, "totals": totals, "groups": groups, "events": recent,
            "showcase": featured}


# ---------------------------------------------------------------- search
@router.get("/search")
def search(q: str = Query(min_length=1, max_length=100), limit: int = Query(8, ge=1, le=30)) -> list[dict]:
    ticks = tickers()
    text = " ".join(q.split())
    with _db() as connection:
        rows = []
        by_ticker = [node for node, ticker in ticks.items() if ticker == text.upper()]
        if by_ticker:
            rows += connection.execute(f"SELECT * FROM nodes WHERE node_id IN ({','.join('?' * len(by_ticker))})",
                                       by_ticker).fetchall()
        if len(text) >= 2:
            rows += connection.execute(
                "SELECT * FROM nodes WHERE name LIKE ? OR aliases LIKE ? "
                "ORDER BY (name LIKE ?) DESC, degree DESC, pagerank DESC LIMIT ?",
                (f"%{text}%", f"%{text}%", f"{text}%", limit)).fetchall()
        out, seen = [], set()
        for row in rows:
            if row["node_id"] in seen:
                continue
            seen.add(row["node_id"])
            out.append({**_brief(row, ticks), "headline": _headline(connection, row["node_id"])})
        return out[:limit]


# ---------------------------------------------------------------- entity tear sheet
def _evidence_by_edge(connection: sqlite3.Connection, uids: list[str], per_edge: int) -> dict[str, list[dict]]:
    found: dict[str, list[dict]] = defaultdict(list)
    for start in range(0, len(uids), 500):
        chunk = uids[start:start + 500]
        rows = connection.execute(
            "SELECT edge_uid, article_id, source_url, publisher, published_at, evidence_text "
            f"FROM evidence WHERE edge_uid IN ({','.join('?' * len(chunk))})", chunk)
        for row in rows:
            found[row["edge_uid"]].append({**{k: row[k] for k in ("article_id", "source_url", "publisher",
                                                                    "evidence_text")},
                                           "date": _date(row["published_at"], row["source_url"])})
    out = {}
    for uid, items in found.items():
        items.sort(key=lambda e: e["date"], reverse=True)
        chosen, articles = [], set()
        for item in items:   # one quote per article, newest first
            if item["article_id"] not in articles:
                chosen.append(item)
                articles.add(item["article_id"])
            if len(chosen) == per_edge:
                break
        out[uid] = chosen
    return out


def _aliases(raw: str | None) -> list[str]:
    """Aliases are stored either as a JSON list or as a "|"-separated string."""
    raw = (raw or "").strip()
    if raw.startswith("["):
        try:
            return [str(a) for a in json.loads(raw)]
        except ValueError:
            pass
    return raw.split("|")


@router.get("/entity/{node_id:path}")
def entity(node_id: str, evidence_per_edge: int = Query(3, ge=1, le=10)) -> dict:
    ticks = tickers()
    dates = edge_dates()
    with _db() as connection:
        node = connection.execute("SELECT * FROM nodes WHERE node_id=?", (node_id,)).fetchone()
        if node is None:
            raise HTTPException(404, "Không tìm thấy thực thể trong đồ thị")
        node = dict(node)
        rows = connection.execute(
            "SELECT e.*, s.name AS subject_name, o.name AS object_name, s.entity_type AS subject_type, "
            "o.entity_type AS object_type, s.degree AS subject_degree, o.degree AS object_degree, "
            "s.identity_status AS subject_identity, o.identity_status AS object_identity "
            "FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
            "WHERE e.subject_id=? OR e.object_id=? ORDER BY e.article_count DESC, e.evidence_count DESC LIMIT ?",
            (node_id, node_id, MAX_RELATIONS)).fetchall()
        total = connection.execute("SELECT count(*) FROM edges WHERE subject_id=? OR object_id=?",
                                   (node_id, node_id)).fetchone()[0]
        # counts over every relation, not only the ones returned (a regulator has more than MAX_RELATIONS)
        counts = {row[0]: row[1] for row in connection.execute(
            "SELECT predicate, count(*) FROM edges WHERE subject_id=? OR object_id=? GROUP BY predicate",
            (node_id, node_id))}
        uids = [row["edge_uid"] for row in rows]
        evidence = _evidence_by_edge(connection, uids, evidence_per_edge)
        successors = {}
        chained = _superseded(connection) == "e.superseded_by"
        for row in rows:
            if chained and row["superseded_by"]:
                successor = connection.execute(
                    "SELECT e.subject_id, n.name FROM edges e JOIN nodes n ON n.node_id=e.subject_id WHERE e.edge_uid=?",
                    (row["superseded_by"],)).fetchone()
                if successor:
                    successors[row["edge_uid"]] = {"node_id": successor["subject_id"], "name": successor["name"]}
        articles = connection.execute(
            f"SELECT count(DISTINCT article_id) FROM evidence WHERE edge_uid IN ({','.join('?' * len(uids))})",
            uids).fetchone()[0] if uids else 0
        rank = connection.execute("SELECT count(*) FROM nodes WHERE pagerank > ?", (node["pagerank"] or 0,)
                                  ).fetchone()[0] + 1
        community = connection.execute("SELECT count(*) FROM nodes WHERE community=?", (node["community"],)
                                       ).fetchone()[0]
        node_count = connection.execute("SELECT count(*) FROM nodes").fetchone()[0]
        bond_ids = [row["object_id"] for row in rows if row["predicate"] == "ISSUED_BOND"]
        bond_facts = _bond_facts(connection, bond_ids + ([node_id] if node["entity_type"] == "BOND_ISSUE" else []))
        position = _network_position(connection, node, ticks)
        highlight = _highlights(connection, node) if node["entity_type"] in ("ORGANIZATION", "BANK", "PERSON") else None
    relations = []
    for row in rows:
        item = {k: row[k] for k in ("edge_uid", "predicate", "subject_id", "object_id", "subject_name", "object_name",
                                    "subject_type", "object_type", "factual_status", "article_count", "evidence_count",
                                    "support_tier", "subject_identity", "object_identity")}
        other = "object" if row["subject_id"] == node_id else "subject"
        item.update({"other_id": row[f"{other}_id"], "other_name": row[f"{other}_name"],
                     "other_type": row[f"{other}_type"], "other_degree": row[f"{other}_degree"],
                     "other_ticker": ticks.get(row[f"{other}_id"]), "center_is": "subject" if other == "object" else "object",
                     "first_date": dates.get(row["edge_uid"], ("", ""))[0],
                     "last_date": dates.get(row["edge_uid"], ("", ""))[1],
                     "successor": successors.get(row["edge_uid"]),
                     "evidence": evidence.get(row["edge_uid"], [])})
        if row["predicate"] == "ISSUED_BOND" and row["object_id"] in bond_facts:
            item["bond"] = bond_facts[row["object_id"]]
        relations.append(item)
    aliases = [a for a in _aliases(node.get("aliases")) if a and a.lower() != node["name"].lower()]
    return {"node": {**node, "ticker": ticks.get(node_id), "aliases": aliases[:8], "pagerank_rank": rank,
                     "community_size": community, "node_count": node_count, "articles": articles,
                     "bond": bond_facts.get(node_id)},
            "network": position, "highlights": highlight,
            "relations": relations, "shown": len(relations), "total": total, "predicate_counts": counts}


def _highlights(connection: sqlite3.Connection, node: dict) -> dict:
    """Sectors around the entity and its ties outside its own circle, each tie with its relations and one quote."""
    found = highlights(_db_path(), connection, node["node_id"])
    _attach_edges(connection, found["outreach"])
    return found


def _attach_edges(connection: sqlite3.Connection, items: list[dict]) -> None:
    """Replace each item's ``uids`` by up to two relations with names, status and one quote."""
    uids = [u for item in items for u in item["uids"][:2]]
    evidence = _evidence_by_edge(connection, uids, 1)
    rows = {r["edge_uid"]: dict(r) for r in connection.execute(
        "SELECT e.edge_uid, e.subject_id, e.predicate, e.object_id, e.factual_status, e.article_count, "
        "s.name AS subject_name, o.name AS object_name FROM edges e JOIN nodes s ON s.node_id=e.subject_id "
        f"JOIN nodes o ON o.node_id=e.object_id WHERE e.edge_uid IN ({','.join('?' * len(uids))})", uids)} if uids else {}
    for item in items:
        item["edges"] = [{**rows[u], "evidence": evidence.get(u, [])} for u in item.pop("uids")[:2] if u in rows]


# ---------------------------------------------------------------- position of one node in the network
@lru_cache(maxsize=2)
def _adjacency(db_path: str, mtime: float) -> dict[str, frozenset[str]]:
    """Undirected neighbour sets (parallel edges and self loops collapsed)."""
    neighbours: dict[str, set[str]] = defaultdict(set)
    with closing(sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)) as connection:
        for subject, obj in connection.execute("SELECT subject_id, object_id FROM edges"):
            if subject != obj:
                neighbours[subject].add(obj)
                neighbours[obj].add(subject)
    return {node: frozenset(items) for node, items in neighbours.items()}


def _network_position(connection: sqlite3.Connection, node: dict, ticks: dict[str, str]) -> dict:
    """Graph-analysis figures of one node: degree, PageRank, k-core, Louvain community, component, ego network."""
    path = _db_path()
    adjacency = _adjacency(path.as_posix(), path.stat().st_mtime)
    node_id = node["node_id"]
    near = adjacency.get(node_id, frozenset())
    two_hop = set().union(*(adjacency.get(n, frozenset()) for n in near)) - near - {node_id} if near else set()
    links = sum(len(adjacency.get(n, frozenset()) & near) for n in near) // 2
    k = len(near)
    def one(sql: str, args: tuple = ()):
        return connection.execute(sql, args).fetchone()[0]

    node_count = one("SELECT count(*) FROM nodes")
    pagerank_rank = one("SELECT count(*) FROM nodes WHERE pagerank > ?", (node["pagerank"] or 0,)) + 1
    community_sizes = [row[0] for row in connection.execute(
        "SELECT count(*) AS n FROM nodes GROUP BY community ORDER BY n DESC")]
    community_size = one("SELECT count(*) FROM nodes WHERE community=?", (node["community"],))
    members = connection.execute(
        "SELECT * FROM nodes WHERE community=? AND node_id<>? ORDER BY pagerank DESC LIMIT 6",
        (node["community"], node_id)).fetchall()
    component_size = one("SELECT count(*) FROM nodes WHERE component=?", (node["component"],))
    largest_component = one("SELECT count(*) AS n FROM nodes GROUP BY component ORDER BY n DESC LIMIT 1")
    core = node["core_number"] or 0
    return {
        "degree": node["degree"], "in_degree": node["in_degree"], "out_degree": node["out_degree"],
        "degree_rank": one("SELECT count(*) FROM nodes WHERE degree > ?", (node["degree"] or 0,)) + 1,
        "neighbours": k, "two_hop": len(two_hop),
        "clustering": round(2 * links / (k * (k - 1)), 4) if k > 1 else None, "neighbour_links": links,
        "pagerank": node["pagerank"], "pagerank_rank": pagerank_rank,
        "pagerank_top_pct": round(100 * pagerank_rank / node_count, 2),
        "core_number": core, "max_core": one("SELECT max(core_number) FROM nodes"),
        "core_members": one("SELECT count(*) FROM nodes WHERE core_number >= ?", (core,)),
        "community": node["community"], "community_size": community_size,
        "community_rank": sum(size > community_size for size in community_sizes) + 1,
        "community_count": len(community_sizes),
        "community_members": [_brief(row, ticks) for row in members],
        "component_size": component_size, "in_largest_component": component_size == largest_component,
        "largest_component": largest_component, "node_count": node_count,
    }


# ---------------------------------------------------------------- network overview
@router.get("/network")
def network(communities: int = Query(12, ge=1, le=40)) -> dict:
    stats_path = derived_dir(_snapshot["dir"]()) / "network_stats.json"
    stats = json.loads(stats_path.read_text(encoding="utf-8")) if stats_path.exists() else {}
    ticks = tickers()
    with _db() as connection:
        largest = connection.execute(
            "SELECT community, count(*) AS nodes FROM nodes GROUP BY community ORDER BY nodes DESC LIMIT ?",
            (communities,)).fetchall()
        cards = []
        for row in largest:
            members = connection.execute(
                "SELECT * FROM nodes WHERE community=? ORDER BY pagerank DESC LIMIT 6", (row["community"],)).fetchall()
            edges = connection.execute(
                "SELECT count(*) FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
                "WHERE s.community=? AND o.community=?", (row["community"], row["community"])).fetchone()[0]
            kinds = connection.execute(
                "SELECT e.predicate, count(*) AS n FROM edges e JOIN nodes s ON s.node_id=e.subject_id "
                "WHERE s.community=? GROUP BY e.predicate ORDER BY n DESC LIMIT 3", (row["community"],)).fetchall()
            cards.append({"community": row["community"], "nodes": row["nodes"], "edges": edges,
                          "members": [_brief(m, ticks) for m in members],
                          "top_predicates": [dict(k) for k in kinds]})
        predicates = [dict(row) for row in connection.execute(
            "SELECT predicate, count(*) AS n FROM edges GROUP BY predicate ORDER BY n DESC")]
        types = [dict(row) for row in connection.execute(
            "SELECT entity_type, count(*) AS n FROM nodes GROUP BY entity_type ORDER BY n DESC")]
        hubs = [_brief(row, ticks) for row in connection.execute(
            "SELECT * FROM nodes ORDER BY pagerank DESC LIMIT 12")]
        rank = "ORDER BY pagerank DESC, degree DESC LIMIT 10"
        rankings = {   # people mostly point outwards (holds a seat, owns shares), so they are ranked by degree
            "companies": [_brief(r, ticks) | {"pagerank": r["pagerank"]} for r in connection.execute(
                f"SELECT * FROM nodes WHERE entity_type IN ('ORGANIZATION','BANK') {rank}")],
            "people": [_brief(r, ticks) | {"pagerank": r["pagerank"]} for r in connection.execute(
                "SELECT * FROM nodes WHERE entity_type='PERSON' ORDER BY degree DESC, pagerank DESC LIMIT 10")],
            "authorities": [_brief(r, ticks) | {"pagerank": r["pagerank"]} for r in connection.execute(
                f"SELECT * FROM nodes WHERE entity_type IN {AUTHORITY_TYPES} {rank}")],
        }
        cores = [_brief(r, ticks) | {"core_number": r["core_number"]} for r in connection.execute(
            "SELECT * FROM nodes WHERE core_number=(SELECT max(core_number) FROM nodes) ORDER BY degree DESC LIMIT 20")]
        core_counts = {str(k): n for k, n in connection.execute(
            "SELECT core_number, count(*) FROM nodes GROUP BY core_number ORDER BY core_number")}
    keep = {k: stats.get(k) for k in ("graph", "components", "small_world", "k_core", "omega")}
    path = _db_path()
    metrics = {**_small_world(path.as_posix(), path.stat().st_mtime),
               "k_core": {"max_core": max((int(k) for k in core_counts), default=0), "counts": core_counts,
                          "members": cores}}
    return {"stats": keep, "metrics": metrics, "rankings": rankings, "communities": cards, "predicates": predicates,
            "types": types, "hubs": hubs}


@lru_cache(maxsize=2)
def _small_world(db_path: str, mtime: float, sources: int = 300, trials: int = 5, clustering_trials: int = 50) -> dict:
    """Small-world check of the largest component (Humphries & Gurney S with transitivity, against G(n, m) graphs of the
    same size); mean shortest path from a fixed sample of BFS sources. The transitivity of a sparse random graph is tiny
    and noisy (standard deviation about 60% of the mean), so it is averaged over more graphs than the path length.
    Computed once per snapshot."""
    import random

    import networkx as nx

    graph = nx.Graph()
    for node, near in _adjacency(db_path, mtime).items():
        graph.add_edges_from((node, other) for other in near)
    with closing(sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)) as connection:
        node_count = connection.execute("SELECT count(*) FROM nodes").fetchone()[0]
        edge_count = connection.execute("SELECT count(*) FROM edges").fetchone()[0]
    components = sorted((len(c) for c in nx.connected_components(graph)), reverse=True)
    isolated = node_count - graph.number_of_nodes()   # nodes whose only edge is a self loop
    if not components or components[0] < 3:
        return {"nodes": node_count, "edges": edge_count, "components": len(components) + isolated,
                "largest": components[0] if components else 0, "small_world": None}
    core = graph.subgraph(max(nx.connected_components(graph), key=len)).copy()

    def path_stats(g: nx.Graph, seed: int) -> tuple[float, dict[int, int]]:
        hops: dict[int, int] = defaultdict(int)
        for source in random.Random(seed).sample(sorted(g), min(sources, g.number_of_nodes())):
            for target, d in nx.single_source_shortest_path_length(g, source).items():
                if target != source:
                    hops[d] += 1
        total = sum(hops.values())
        return sum(d * n for d, n in hops.items()) / total, hops

    mean_path, hops = path_stats(core, 7)
    pairs = sum(hops.values())
    random_paths, random_transitivity = [], []
    for i in range(max(trials, clustering_trials)):
        rnd = nx.gnm_random_graph(core.number_of_nodes(), core.number_of_edges(), seed=100 + i)
        rnd = rnd.subgraph(max(nx.connected_components(rnd), key=len)).copy()
        if i < trials:
            random_paths.append(path_stats(rnd, i)[0])
        random_transitivity.append(nx.transitivity(rnd))
    transitivity = nx.transitivity(core)
    t_rand = sum(random_transitivity) / len(random_transitivity)
    l_rand = sum(random_paths) / len(random_paths)
    return {
        "nodes": node_count, "edges": edge_count, "components": len(components) + isolated, "largest": components[0],
        "small_world": {
            "nodes": core.number_of_nodes(), "edges": core.number_of_edges(),
            "mean_path": round(mean_path, 3), "random_mean_path": round(l_rand, 3),
            "transitivity": round(transitivity, 5), "random_transitivity": round(t_rand, 6),
            "clustering_ratio": round(transitivity / t_rand, 1) if t_rand else None,
            "s": round((transitivity / t_rand) / (mean_path / l_rand), 1) if t_rand else None,
            "within_6": round(sum(n for d, n in hops.items() if d <= 6) / pairs, 3),
            "hops": {str(d): round(n / pairs, 4) for d, n in sorted(hops.items())},
            "sources": sources, "trials": trials, "clustering_trials": max(trials, clustering_trials),
        },
    }


BOND_FIELDS = ("code", "amount", "currency", "face_value", "term_months", "rate", "issue_date", "maturity_date", "kinds",
               "status", "first_reported", "last_reported", "article_count")


def _bond_facts(connection: sqlite3.Connection, node_ids: list[str]) -> dict[str, dict]:
    """Facts of each bond lot (size, term, rate, dates) from ``bond_issues``; empty for snapshots built before it existed."""
    if not node_ids or not connection.execute("SELECT 1 FROM sqlite_master WHERE name='bond_issues'").fetchone():
        return {}
    rows = connection.execute(f"SELECT node_id, {', '.join(BOND_FIELDS)} FROM bond_issues WHERE node_id IN "
                              f"({','.join('?' * len(node_ids))})", node_ids).fetchall()
    out = {}
    for row in rows:
        item = {k: row[k] for k in BOND_FIELDS}
        item["kinds"] = json.loads(item["kinds"] or "[]")
        out[row["node_id"]] = item
    return out


def _superseded(connection: sqlite3.Connection) -> str:
    """Snapshots built before the succession step have no edges.superseded_by column."""
    columns = {row[1] for row in connection.execute("PRAGMA table_info(edges)")}
    return "e.superseded_by" if "superseded_by" in columns else "NULL AS superseded_by"


# ---------------------------------------------------------------- edges with evidence (relation paths, network clicks)
@router.get("/edges")
def edges(uids: Annotated[list[str], Query(max_length=40)], evidence_per_edge: int = Query(3, ge=1, le=10)) -> list[dict]:
    dates = edge_dates()
    with _db() as connection:
        rows = connection.execute(
            "SELECT e.edge_uid, e.predicate, e.subject_id, e.object_id, e.factual_status, e.article_count, "
            f"e.evidence_count, e.support_tier, {_superseded(connection)}, s.name AS subject_name, o.name AS object_name, "
            "s.entity_type AS subject_type, o.entity_type AS object_type "
            "FROM edges e JOIN nodes s ON s.node_id=e.subject_id JOIN nodes o ON o.node_id=e.object_id "
            f"WHERE e.edge_uid IN ({','.join('?' * len(uids))})", uids).fetchall()
        evidence = _evidence_by_edge(connection, [row["edge_uid"] for row in rows], evidence_per_edge)
    by_uid = {row["edge_uid"]: dict(row) for row in rows}
    return [{**by_uid[uid], "first_date": dates.get(uid, ("", ""))[0], "last_date": dates.get(uid, ("", ""))[1],
             "evidence": evidence.get(uid, [])} for uid in uids if uid in by_uid]
