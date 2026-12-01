"""Shared layout of a graph snapshot: paths, the SQLite schema the web app reads, network metrics."""
from __future__ import annotations

import shutil
import sqlite3
from pathlib import Path

import networkx as nx

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "data/final_project"

SCHEMA = """
CREATE TABLE nodes(node_id TEXT PRIMARY KEY, name TEXT NOT NULL, entity_type TEXT NOT NULL,
 identity_status TEXT, aliases TEXT, pagerank REAL, degree INTEGER, in_degree INTEGER,
 out_degree INTEGER, community INTEGER, core_number INTEGER, component INTEGER);
CREATE TABLE edges(edge_uid TEXT PRIMARY KEY, edge_id TEXT NOT NULL, tier TEXT NOT NULL,
 subject_id TEXT NOT NULL, predicate TEXT NOT NULL, object_id TEXT NOT NULL,
 factual_status TEXT NOT NULL, valid_from TEXT, valid_to TEXT, evidence_count INTEGER,
 article_count INTEGER, FOREIGN KEY(subject_id) REFERENCES nodes(node_id),
 FOREIGN KEY(object_id) REFERENCES nodes(node_id));
CREATE TABLE evidence(evidence_id TEXT PRIMARY KEY, edge_uid TEXT NOT NULL, article_id TEXT,
 source_url TEXT, publisher TEXT, published_at TEXT, evidence_text TEXT,
 extraction_method TEXT, evidence_start INTEGER, evidence_end INTEGER,
 FOREIGN KEY(edge_uid) REFERENCES edges(edge_uid));
CREATE INDEX edges_subject ON edges(subject_id);
CREATE INDEX edges_object ON edges(object_id);
CREATE INDEX evidence_edge ON evidence(edge_uid);
"""


def derived_dir(snapshot: Path) -> Path:
    return snapshot / "derived"


def copy_snapshot(source: Path, name: str) -> Path:
    """Copy a snapshot folder under OUT for an experiment (SQLite side files are skipped)."""
    destination = OUT / name
    if destination.exists():
        raise FileExistsError(destination)
    shutil.copytree(source, destination, ignore=shutil.ignore_patterns("*.sqlite-wal", "*.sqlite-shm", "_app_copy"))
    return destination


def network_metrics(connection: sqlite3.Connection) -> dict:
    rows = connection.execute("SELECT node_id FROM nodes").fetchall()
    nodes = [row[0] for row in rows]
    edges = connection.execute("SELECT subject_id,object_id FROM edges").fetchall()
    graph, directed = nx.Graph(), nx.DiGraph()
    graph.add_nodes_from(nodes)
    directed.add_nodes_from(nodes)
    graph.add_edges_from(edges)
    directed.add_edges_from(edges)
    components = sorted(nx.connected_components(graph), key=lambda group: (-len(group), min(group)))
    communities = sorted(nx.community.louvain_communities(graph, seed=7),
                         key=lambda group: (-len(group), min(group)))
    component_of = {node: index for index, group in enumerate(components) for node in group}
    community_of = {node: index for index, group in enumerate(communities) for node in group}
    core = nx.core_number(graph) if graph else {}
    rank = nx.pagerank(directed, alpha=0.85, weight=None) if directed else {}
    connection.executemany("UPDATE nodes SET pagerank=?,degree=?,in_degree=?,out_degree=?,"
                           "community=?,core_number=?,component=? WHERE node_id=?", [
                               (rank.get(node, 0.0), graph.degree(node), directed.in_degree(node),
                                directed.out_degree(node), community_of[node], core[node],
                                component_of[node], node) for node in nodes])
    return {"largest_component": len(components[0]) if components else 0,
            "connected_components": len(components), "communities": len(communities),
            "max_core": max(core.values(), default=0)}
