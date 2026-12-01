"""Export a built graph for people without the app: nodes/edges CSV, GraphML and summary metrics.

    python -m vckg.kg.export data/final_project/<snapshot> exports/vckg-graph-10k

Evidence sentences are NOT exported (copyright of the news text); every edge keeps the URLs of its source articles.
"""
from __future__ import annotations

import argparse
import csv
import json
import shutil
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from pathlib import Path

import networkx as nx

NODE_COLUMNS = ("node_id", "name", "entity_type", "identity_status", "aliases", "degree", "pagerank", "community",
                "core_number", "component")
EDGE_COLUMNS = ("edge_uid", "subject_id", "predicate", "object_id", "factual_status", "support_tier", "evidence_count",
                "article_count", "valid_from", "valid_to")
ROLES = ("CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED")


def _date(value: str | None) -> str:
    value = (value or "")[:10]
    return "" if value.startswith("2002-01-01") else value


def export(snapshot: Path, out: Path, articles_processed: int = 50000) -> dict:
    database = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(f"file:{database.as_posix()}?mode=ro", uri=True)) as db:
        db.row_factory = sqlite3.Row
        nodes = [dict(r) for r in db.execute(f"SELECT {','.join(NODE_COLUMNS)} FROM nodes ORDER BY node_id")]
        edges = [dict(r) for r in db.execute(f"SELECT {','.join(EDGE_COLUMNS)} FROM edges ORDER BY edge_uid")]
        sources: dict[str, dict] = defaultdict(lambda: {"urls": [], "dates": []})
        articles = set()
        for uid, url, published, article in db.execute("SELECT edge_uid, source_url, published_at, article_id FROM evidence"):
            if url and url not in sources[uid]["urls"]:
                sources[uid]["urls"].append(url)
            if _date(published):
                sources[uid]["dates"].append(_date(published))
            articles.add(article)
        evidence_count = db.execute("SELECT count(*) FROM evidence").fetchone()[0]
    out.mkdir(parents=True, exist_ok=True)
    with (out / "nodes.csv").open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=NODE_COLUMNS)
        writer.writeheader()
        writer.writerows(nodes)
    for e in edges:
        src = sources.get(e["edge_uid"], {"urls": [], "dates": []})
        e["source_urls"] = " ".join(src["urls"])
        e["first_published"] = min(src["dates"], default="")
        e["last_published"] = max(src["dates"], default="")
    with (out / "edges.csv").open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=(*EDGE_COLUMNS, "source_urls", "first_published", "last_published"))
        writer.writeheader()
        writer.writerows(edges)

    graph = nx.MultiDiGraph()
    for n in nodes:
        graph.add_node(n["node_id"], **{k: ("" if v is None else v) for k, v in n.items() if k != "node_id"})
    for e in edges:
        graph.add_edge(e["subject_id"], e["object_id"], key=e["edge_uid"],
                       **{k: ("" if e[k] is None else e[k]) for k in EDGE_COLUMNS[2:] if k not in ("subject_id", "object_id")})
    nx.write_graphml(graph, out / "graph.graphml")

    stats_path = snapshot / "derived" / "network_stats.json"
    stats = json.loads(stats_path.read_text(encoding="utf-8")) if stats_path.exists() else {}
    if stats:
        shutil.copy2(stats_path, out / "network_stats.json")
    world = stats.get("small_world", {})
    roles: dict[str, set] = defaultdict(set)
    kinds = {n["node_id"]: n["entity_type"] for n in nodes}
    for e in edges:
        if e["predicate"] in ROLES and kinds[e["subject_id"]] == "PERSON":
            roles[e["subject_id"]].add(e["object_id"])
    cores = Counter(n["core_number"] for n in nodes)
    max_core = max(cores, default=0)
    metrics = {
        "snapshot": snapshot.name, "articles_processed": articles_processed, "nodes": len(nodes), "edges": len(edges),
        "evidence_sentences": evidence_count, "articles_with_edges": len(articles),
        "relation_types": len({e["predicate"] for e in edges}),
        "nodes_by_type": dict(Counter(n["entity_type"] for n in nodes).most_common()),
        "edges_by_predicate": dict(Counter(e["predicate"] for e in edges).most_common()),
        "edges_by_status": dict(Counter(e["factual_status"] for e in edges).most_common()),
        "edges_by_support_tier": dict(Counter(e["support_tier"] for e in edges).most_common()),
        "network": {
            "connected_components": stats.get("components", {}).get("count"),
            "largest_component_nodes": world.get("nodes"), "largest_component_edges": world.get("edges"),
            "louvain_communities": stats.get("communities", {}).get("count"),
            "max_k_core": max_core, "max_k_core_nodes": cores.get(max_core, 0),
            "largest_component_avg_shortest_path": world.get("average_shortest_path"),
            "largest_component_diameter": world.get("diameter"),
            "random_graph_avg_shortest_path": world.get("random_average_shortest_path"),
            "largest_component_clustering": world.get("average_clustering"),
            "random_graph_clustering": world.get("random_average_clustering"),
            "small_world_sigma": world.get("sigma"),
            "leaf_node_share": stats.get("graph", {}).get("leaf_share"),
            "persons_with_roles_in_2plus_orgs": sum(len(orgs) >= 2 for orgs in roles.values()),
        },
    }
    (out / "metrics.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    return metrics


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("snapshot", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--articles-processed", type=int, default=50000)
    args = parser.parse_args()
    print(json.dumps(export(args.snapshot, args.out, args.articles_processed), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
