"""Social-network statistics of a graph snapshot: small world, ranking, communities and cores.

Reads ``derived/unified.sqlite`` (node-level PageRank, Louvain community and k-core are already stored there) and
writes ``derived/network_stats.json``; the small-world block is also copied into ``unified_metrics.json`` so the web
app can show it.

Small world is shown on the largest connected component (the whole graph is not connected): the exact average shortest
path length L and the average clustering C are compared with Erdős–Rényi G(n, m) graphs of the same size,
sigma = (C / C_rand) / (L / L_rand). L_rand is averaged over ``trials`` random graphs (paths estimated from
``random_sources`` BFS sources to keep the run short). C_rand is the expected clustering of G(n, m), 2m / (n(n - 1)):
with a mean degree near 2 a random graph holds only a handful of triangles, so the clustering measured on a few samples
swings by an order of magnitude between seeds and would make sigma meaningless. The sampled value is still reported.

sigma grows with the size of a sparse network (C_rand ~ k/n), so ``--omega`` adds the small-world propensity of
Telesford et al. (2011), omega = L_r / L - C / C_l, against references that keep the degree sequence: L_r from
degree-preserving random rewirings (``nx.random_reference``), C_l from lattice rewirings (``nx.lattice_reference``).
As in ``networkx.omega`` C_l is never taken below C. omega near 0 = small world, near -1 = lattice-like, near +1 =
random-like. The same random references also give sigma against the degree-preserving null (``sigma_degree``).
"""
from __future__ import annotations

import argparse
import json
import math
import random
import sqlite3
import statistics
from collections import Counter
from contextlib import closing
from pathlib import Path

import networkx as nx

VERSION = "network-stats-v2"


def _bfs_lengths(graph: nx.Graph, sources) -> tuple[float, int]:
    total, count, diameter = 0, 0, 0
    for source in sources:
        lengths = nx.single_source_shortest_path_length(graph, source)
        total += sum(lengths.values())
        count += len(lengths) - 1
        diameter = max(diameter, max(lengths.values()))
    return total / count if count else 0.0, diameter


def small_world(graph: nx.Graph, trials: int = 5, random_sources: int = 500, seed: int = 7) -> dict:
    giant = graph.subgraph(max(nx.connected_components(graph), key=len)).copy()
    n, m = giant.number_of_nodes(), giant.number_of_edges()
    path_length, diameter = _bfs_lengths(giant, giant.nodes)
    clustering = nx.average_clustering(giant)
    rng = random.Random(seed)
    random_l, random_c = [], []
    for trial in range(trials):
        reference = nx.gnm_random_graph(n, m, seed=seed + trial)
        reference = reference.subgraph(max(nx.connected_components(reference), key=len)).copy()
        sources = rng.sample(list(reference.nodes), min(random_sources, reference.number_of_nodes()))
        random_l.append(_bfs_lengths(reference, sources)[0])
        random_c.append(nx.average_clustering(reference))
    l_rand, c_sampled = statistics.mean(random_l), statistics.mean(random_c)
    c_rand = 2 * m / (n * (n - 1)) if n > 1 else 0.0
    mean_degree = 2 * m / n
    return {"nodes": n, "edges": m, "share_of_graph": round(n / graph.number_of_nodes(), 4),
            "mean_degree": round(mean_degree, 3),
            "average_shortest_path": round(path_length, 3), "diameter": diameter,
            "average_clustering": round(clustering, 4), "transitivity": round(nx.transitivity(giant), 4),
            "random_average_shortest_path": round(l_rand, 3), "random_average_clustering": round(c_rand, 6),
            "random_sampled_clustering": round(c_sampled, 6),
            "theoretical_random_path_ln_n_over_ln_k": round(math.log(n) / math.log(mean_degree), 3) if mean_degree > 1 else None,
            "sigma": round((clustering / c_rand) / (path_length / l_rand), 2) if c_rand and path_length else None,
            "random_trials": trials, "random_bfs_sources": random_sources}


def _reference(task: tuple) -> dict:
    kind, graph, niter, seed = task
    if kind == "random":
        reference = nx.random_reference(graph, niter=niter, connectivity=True, seed=seed)
        return {"kind": kind, "L": nx.average_shortest_path_length(reference), "C": nx.average_clustering(reference)}
    reference = nx.lattice_reference(graph, niter=niter, connectivity=True, seed=seed)
    return {"kind": kind, "C": nx.average_clustering(reference)}


def omega(graph: nx.Graph, references: int = 4, random_niter: int = 2, lattice_niter: int = 5, seed: int = 7,
          workers: int | None = None) -> dict:
    """Telesford omega on the largest component, references built in parallel (each takes minutes at ~6k edges)."""
    from concurrent.futures import ProcessPoolExecutor

    giant = nx.convert_node_labels_to_integers(graph.subgraph(max(nx.connected_components(graph), key=len)).copy())
    tasks = [("random", giant, random_niter, seed + i) for i in range(references)]
    tasks += [("lattice", giant, lattice_niter, seed + 100 + i) for i in range(references)]
    with ProcessPoolExecutor(max_workers=workers or len(tasks)) as pool:
        results = list(pool.map(_reference, tasks))
    path_length, clustering = nx.average_shortest_path_length(giant), nx.average_clustering(giant)
    random_l = [r["L"] for r in results if r["kind"] == "random"]
    random_c = [r["C"] for r in results if r["kind"] == "random"]
    lattice_c = [r["C"] for r in results if r["kind"] == "lattice"]
    l_r, c_r, c_l = statistics.mean(random_l), statistics.mean(random_c), max([clustering, *lattice_c])
    return {"nodes": giant.number_of_nodes(), "edges": giant.number_of_edges(),
            "average_shortest_path": round(path_length, 3), "average_clustering": round(clustering, 5),
            "degree_random_average_shortest_path": round(l_r, 3), "degree_random_average_clustering": round(c_r, 5),
            "lattice_average_clustering": [round(c, 5) for c in lattice_c], "lattice_clustering_used": round(c_l, 5),
            "omega": round(l_r / path_length - clustering / c_l, 3),
            "sigma_degree": round((clustering / c_r) / (path_length / l_r), 2),
            "references": references, "random_niter": random_niter, "lattice_niter": lattice_niter}


def add_omega(snapshot: Path, **options) -> dict:
    """Compute omega for a built snapshot and store it next to the other statistics."""
    target = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(f"file:{target.as_posix()}?mode=ro", uri=True)) as db:
        edges = [(r[0], r[1]) for r in db.execute("SELECT subject_id, object_id FROM edges") if r[0] != r[1]]
    result = omega(nx.Graph(edges), **options)
    for name in ("network_stats.json", "unified_metrics.json"):
        path = snapshot / "derived" / name
        if path.exists():
            data = json.loads(path.read_text(encoding="utf-8"))
            data["omega"] = result
            path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def compute(snapshot: Path, trials: int = 5) -> dict:
    target = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(f"file:{target.as_posix()}?mode=ro", uri=True)) as db:
        db.row_factory = sqlite3.Row
        nodes = {r["node_id"]: dict(r) for r in db.execute(
            "SELECT node_id,name,entity_type,degree,pagerank,community,core_number FROM nodes")}
        edges = [(r[0], r[1]) for r in db.execute("SELECT subject_id, object_id FROM edges") if r[0] != r[1]]
    graph = nx.Graph()
    graph.add_nodes_from(nodes)
    graph.add_edges_from(edges)
    components = sorted((len(c) for c in nx.connected_components(graph)), reverse=True)
    degrees = Counter(dict(graph.degree()).values())
    communities = Counter(n["community"] for n in nodes.values())
    cores = Counter(n["core_number"] for n in nodes.values())
    max_core = max(cores)

    def brief(node_id: str) -> dict:
        n = nodes[node_id]
        return {"node_id": node_id, "name": n["name"], "entity_type": n["entity_type"], "degree": n["degree"],
                "pagerank": n["pagerank"], "community": n["community"], "core_number": n["core_number"]}

    by_rank = sorted(nodes, key=lambda k: -nodes[k]["pagerank"])
    top_communities = []
    for community, size in communities.most_common(10):
        members = sorted((k for k, n in nodes.items() if n["community"] == community), key=lambda k: -nodes[k]["pagerank"])
        top_communities.append({"community": community, "nodes": size, "top_members": [nodes[k]["name"] for k in members[:5]]})
    result = {
        "version": VERSION, "snapshot": snapshot.name,
        "graph": {"nodes": graph.number_of_nodes(), "edges_directed": len(edges),
                  "undirected_pairs": graph.number_of_edges(), "density": nx.density(graph),
                  "mean_degree": round(2 * graph.number_of_edges() / graph.number_of_nodes(), 3),
                  "leaf_share": round(degrees[1] / graph.number_of_nodes(), 4),
                  "degree_assortativity": round(nx.degree_assortativity_coefficient(graph), 4)},
        "components": {"count": len(components), "largest": components[0], "top5": components[:5],
                       "pairs": sum(1 for c in components if c == 2)},
        "small_world": small_world(graph, trials=trials),
        "pagerank_top20": [brief(k) for k in by_rank[:20]],
        "communities": {"count": len(communities), "largest": top_communities},
        "k_core": {"max_core": max_core, "distribution": dict(sorted(cores.items())),
                   "max_core_members": [brief(k) for k in sorted((k for k, n in nodes.items() if n["core_number"] == max_core),
                                                                 key=lambda k: -nodes[k]["pagerank"])]},
    }
    folder = snapshot / "derived"
    (folder / "network_stats.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    metrics_path = folder / "unified_metrics.json"
    if metrics_path.exists():
        metrics = json.loads(metrics_path.read_text(encoding="utf-8"))
        metrics["small_world"] = result["small_world"]
        metrics_path.write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path, nargs="?", help="snapshot folder (default: ACTIVE.txt)")
    parser.add_argument("--trials", type=int, default=5)
    parser.add_argument("--omega", action="store_true", help="only add Telesford omega (slow: minutes per reference)")
    parser.add_argument("--references", type=int, default=4)
    args = parser.parse_args()
    if args.snapshot is None:
        from vckg.final_project.app import snapshot_dir

        args.snapshot = snapshot_dir()
    if args.omega:
        print(json.dumps(add_omega(args.snapshot, references=args.references), ensure_ascii=False, indent=2))
        return
    result = compute(args.snapshot, args.trials)
    print(json.dumps({k: result[k] for k in ("graph", "components", "small_world")}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
