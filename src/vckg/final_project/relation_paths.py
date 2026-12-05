"""Relationship between two nodes: several shortest paths, filters, path strength, key intermediaries, shared neighbours.

All searches run on an undirected view of the snapshot (a relation is a link whichever way it points); every hop
keeps its real direction for display. Parallel edges between the same pair are collapsed to the strongest one.

Path strength is the geometric mean of the edge strengths on the path, where an edge is stronger when it is stated in
more articles, comes from a higher support tier and has a settled status (FACT/HISTORICAL/ENDED). It ranks paths of the
same length; it is a reading aid, not a probability.
"""
from __future__ import annotations

import math
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from functools import lru_cache
from itertools import islice, pairwise
from pathlib import Path

import networkx as nx

AUTHORITY_TYPES = frozenset({"GOVERNMENT_AGENCY", "REGULATOR"})
CURRENT_STATUSES = frozenset({"FACT"})
SETTLED_STATUSES = frozenset({"FACT", "HISTORICAL", "ENDED"})
TIER_WEIGHT = {"A_CORROBORATED": 1.0, "B_SINGLE_EVENT": 0.85, "B_SINGLE_RULE": 0.75, "C_SINGLE_LLM": 0.6}
MAX_HOPS = 6
MAX_PATHS = 10


def edge_strength(edge: dict) -> float:
    tier = TIER_WEIGHT.get(edge.get("support_tier") or "", 0.6)
    status = 1.0 if edge.get("factual_status") in SETTLED_STATUSES else 0.7
    articles = min(1.0, 0.55 + 0.15 * max(1, int(edge.get("article_count") or 1)))
    return round(tier * status * articles, 4)


class SnapshotGraph:
    """Immutable in-memory view of one unified.sqlite file."""

    def __init__(self, path: Path):
        with closing(sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True)) as db:
            db.row_factory = sqlite3.Row
            self.nodes = {r["node_id"]: dict(r) for r in db.execute(
                "SELECT node_id,name,entity_type,identity_status,degree,pagerank,community,core_number FROM nodes")}
            columns = {r[1] for r in db.execute("PRAGMA table_info(edges)")}
            tier = "support_tier" if "support_tier" in columns else "NULL AS support_tier"
            successor = "superseded_by" if "superseded_by" in columns else "NULL AS superseded_by"
            self.edges = {r["edge_uid"]: {**dict(r), "strength": edge_strength(dict(r))} for r in db.execute(
                f"SELECT edge_uid,subject_id,predicate,object_id,factual_status,{tier},{successor},evidence_count,article_count "
                "FROM edges WHERE subject_id != object_id")}
        self.pairs: dict[frozenset, list[str]] = defaultdict(list)
        for uid, e in self.edges.items():
            self.pairs[frozenset((e["subject_id"], e["object_id"]))].append(uid)

    def view(self, start: str, target: str, *, exclude_authorities: bool, predicates: frozenset | None,
             current_only: bool, corroborated_only: bool) -> nx.Graph:
        graph = nx.Graph()
        for pair, uids in self.pairs.items():
            allowed = [u for u in uids if self._edge_allowed(self.edges[u], predicates, current_only, corroborated_only)]
            if not allowed:
                continue
            a, b = tuple(pair)
            if exclude_authorities and any(n not in (start, target) and self.nodes[n]["entity_type"] in AUTHORITY_TYPES
                                           for n in (a, b)):
                continue
            best = max(allowed, key=lambda u: (self.edges[u]["strength"], self.edges[u]["article_count"] or 0, u))
            graph.add_edge(a, b, uid=best, alternatives=len(allowed), weight=1.0)
        graph.add_nodes_from((start, target))
        return graph

    @staticmethod
    def _edge_allowed(edge: dict, predicates, current_only: bool, corroborated_only: bool) -> bool:
        if predicates and edge["predicate"] not in predicates:
            return False
        if current_only and edge["factual_status"] not in CURRENT_STATUSES:
            return False
        return not (corroborated_only and edge.get("support_tier") not in ("A_CORROBORATED", "B_SINGLE_EVENT"))


@lru_cache(maxsize=4)
def _load(path: str, mtime: float) -> SnapshotGraph:
    return SnapshotGraph(Path(path))


def snapshot_graph(path: Path) -> SnapshotGraph:
    return _load(str(path), path.stat().st_mtime)


def _node_brief(g: SnapshotGraph, node_id: str) -> dict:
    n = g.nodes[node_id]
    return {"node_id": node_id, "name": n["name"], "entity_type": n["entity_type"], "degree": n["degree"],
            "pagerank": n["pagerank"], "community": n["community"]}


def _hop(g: SnapshotGraph, view: nx.Graph, a: str, b: str) -> dict:
    data = view.edges[a, b]
    e = g.edges[data["uid"]]
    return {"edge_uid": data["uid"], "predicate": e["predicate"], "subject_id": e["subject_id"], "object_id": e["object_id"],
            "forward": e["subject_id"] == a, "factual_status": e["factual_status"], "support_tier": e.get("support_tier"),
            "evidence_count": e["evidence_count"], "article_count": e["article_count"], "strength": e["strength"],
            "parallel_edges": data["alternatives"]}


def find_relation(g: SnapshotGraph, start: str, target: str, *, k: int = 5, max_hops: int = 4,
                  exclude_authorities: bool = True, predicates: frozenset | None = None,
                  current_only: bool = False, corroborated_only: bool = False) -> dict:
    for node in (start, target):
        if node not in g.nodes:
            raise KeyError(node)
    k, max_hops = max(1, min(k, MAX_PATHS)), max(1, min(max_hops, MAX_HOPS))
    filters = {"k": k, "max_hops": max_hops, "exclude_authorities": exclude_authorities,
               "predicates": sorted(predicates) if predicates else [], "current_only": current_only,
               "corroborated_only": corroborated_only}
    view = g.view(start, target, exclude_authorities=exclude_authorities, predicates=predicates,
                  current_only=current_only, corroborated_only=corroborated_only)
    result = {"start": _node_brief(g, start), "target": _node_brief(g, target), "filters": filters,
              "paths": [], "shortest_hops": None, "shortest_path_count": 0, "brokers": [], "common_neighbors": [],
              "same_community": g.nodes[start]["community"] == g.nodes[target]["community"],
              "graph_view": {"nodes": view.number_of_nodes(), "edges": view.number_of_edges()}}
    if start == target or not nx.has_path(view, start, target):
        return result
    shortest = nx.shortest_path_length(view, start, target)
    result["shortest_hops"] = shortest
    if shortest > max_hops:
        return result
    for node_path in islice(nx.shortest_simple_paths(view, start, target), 200):
        if len(node_path) - 1 > max_hops or len(result["paths"]) >= k:
            break
        hops = [_hop(g, view, a, b) for a, b in pairwise(node_path)]
        strength = math.exp(sum(math.log(h["strength"]) for h in hops) / len(hops))
        result["paths"].append({"hops": len(hops), "strength": round(strength, 3),
                                "nodes": [_node_brief(g, n) for n in node_path], "edges": hops})
    result["paths"].sort(key=lambda p: (p["hops"], -p["strength"]))
    for rank, path in enumerate(result["paths"], 1):
        path["rank"] = rank
    # Key intermediaries: share of all shortest paths (capped) that pass through each node.
    counts, total = Counter(), 0
    for node_path in islice(nx.all_shortest_paths(view, start, target), 500):
        total += 1
        counts.update(node_path[1:-1])
    result["shortest_path_count"] = total
    result["brokers"] = [{**_node_brief(g, n), "paths": c, "share": round(c / total, 3)}
                         for n, c in counts.most_common(8)]
    result["common_neighbors"] = common_neighbors(g, view, start, target)
    return result


def common_neighbors(g: SnapshotGraph, view: nx.Graph, start: str, target: str, limit: int = 20) -> list[dict]:
    shared = set(view.neighbors(start)) & set(view.neighbors(target))
    rows = []
    for n in shared:
        rows.append({**_node_brief(g, n), "via_start": _hop(g, view, start, n), "via_target": _hop(g, view, target, n)})
    return sorted(rows, key=lambda r: -(r["pagerank"] or 0))[:limit]


def neo4j_check(snapshot_id: str, start: str, target: str, max_hops: int, exclude_authorities: bool,
                predicates: frozenset | None) -> dict | None:
    """Count the shortest paths in Neo4j with the same node/relation filters (None when Neo4j is unavailable)."""
    try:
        from vckg.graph.neo4j_sync import connect
    except ImportError:
        return None
    rel = ":" + "|".join(sorted(predicates)) if predicates else ""
    authority = ("AND none(x IN nodes(p)[1..-1] WHERE x.entity_type IN ['GOVERNMENT_AGENCY','REGULATOR'])"
                 if exclude_authorities else "")
    query = (f"MATCH (a:KGEntity {{uid:$a}}), (b:KGEntity {{uid:$b}}) "
             f"MATCH p = allShortestPaths((a)-[{rel}*..{int(max_hops)}]-(b)) "
             f"WHERE all(r IN relationships(p) WHERE r.snapshot_id=$s) {authority} "
             "RETURN length(p) AS hops, count(p) AS paths")
    try:
        with connect() as driver, driver.session() as session:
            rows = session.run(query, a=f"{snapshot_id}|{start}", b=f"{snapshot_id}|{target}", s=snapshot_id).data()
    except Exception:  # noqa: BLE001  (Neo4j is optional for the demo)
        return None
    return {"hops": rows[0]["hops"] if rows else None, "paths": rows[0]["paths"] if rows else 0, "cypher": query}
