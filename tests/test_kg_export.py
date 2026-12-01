"""Export of a built graph: CSV, GraphML and metrics agree with the database; no evidence text leaves it."""
import csv
import json
import sqlite3

import networkx as nx

from vckg.kg.export import export
from vckg.kg.schema import SCHEMA


def test_export_files_match_the_graph(tmp_path):
    snapshot = tmp_path / "snap"
    (snapshot / "derived").mkdir(parents=True)
    with sqlite3.connect(snapshot / "derived" / "unified.sqlite") as db:
        db.executescript(SCHEMA)
        db.execute("ALTER TABLE edges ADD COLUMN support_tier TEXT")
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases,degree,pagerank,community,"
                       "core_number,component) VALUES(?,?,?,'VERIFIED','[]',1,0.5,0,1,0)",
                       [("p", "Trần Văn An", "PERSON"), ("a", "Công ty Alpha", "ORGANIZATION"), ("b", "Công ty Beta", "ORGANIZATION")])
        db.executemany("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status,support_tier,"
                       "evidence_count,article_count) VALUES(?,?,'UNIFIED',?,?,?,'FACT','A_CORROBORATED',1,1)",
                       [("e1", "e1", "p", "CHAIR_OF", "a"), ("e2", "e2", "p", "CEO_OF", "b")])
        db.executemany("INSERT INTO evidence(evidence_id,edge_uid,article_id,source_url,publisher,published_at,evidence_text,"
                       "extraction_method) VALUES(?,?,?,?,'Báo',?,?, 'RULE')",
                       [("v1", "e1", "x1", "https://example.org/1", "2026-05-01", "secret sentence one"),
                        ("v2", "e2", "x2", "https://example.org/2", "2002-01-01", "secret sentence two")])
    out = tmp_path / "out"
    metrics = export(snapshot, out)
    assert (metrics["nodes"], metrics["edges"], metrics["evidence_sentences"]) == (3, 2, 2)
    assert metrics["network"]["persons_with_roles_in_2plus_orgs"] == 1
    edges = list(csv.DictReader((out / "edges.csv").open(encoding="utf-8-sig")))
    assert edges[0]["source_urls"] == "https://example.org/1" and edges[0]["first_published"] == "2026-05-01"
    assert edges[1]["first_published"] == ""  # 2002-01-01 is a placeholder, not a publication date
    assert "secret" not in (out / "edges.csv").read_text(encoding="utf-8-sig")
    graph = nx.read_graphml(out / "graph.graphml")
    assert graph.number_of_nodes() == 3 and graph.number_of_edges() == 2
    assert json.loads((out / "metrics.json").read_text(encoding="utf-8"))["relation_types"] == 2
