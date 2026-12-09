import json
import sqlite3
from contextlib import closing

from vckg.kg import person_merge


def _snapshot(tmp_path):
    folder = tmp_path / "snap" / "derived"
    folder.mkdir(parents=True)
    with closing(sqlite3.connect(folder / "unified.sqlite")) as db:
        db.executescript("""
            CREATE TABLE nodes(node_id TEXT PRIMARY KEY, name TEXT, entity_type TEXT, identity_status TEXT, aliases TEXT,
                pagerank REAL, degree INT, in_degree INT, out_degree INT, community INT, core_number INT, component INT);
            CREATE TABLE edges(edge_uid TEXT PRIMARY KEY, subject_id TEXT, predicate TEXT, object_id TEXT, factual_status TEXT,
                evidence_count INT, article_count INT, support_tier TEXT, factual_statuses TEXT, source_edge_uids TEXT);
            CREATE TABLE evidence(evidence_id TEXT PRIMARY KEY, edge_uid TEXT, article_id TEXT, published_at TEXT, factual_status TEXT);
            CREATE TABLE gate_meta(key TEXT PRIMARY KEY, value TEXT);
        """)
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) VALUES(?,?,?,?,'')", [
            ("full", "Phạm Nhật Quân Anh", "PERSON", "ARTICLE_GROUNDED"), ("short", "Quân Anh", "PERSON", "PROVISIONAL"),
            ("vf", "VinFast", "ORGANIZATION", "PROVISIONAL"), ("vm", "VinMetal", "ORGANIZATION", "PROVISIONAL")])
        db.executemany("INSERT INTO edges VALUES(?,?,?,?,'FACT',1,1,'B_SINGLE_RULE','[\"FACT\"]','[]')", [
            ("e1", "full", "CHAIR_OF", "vf"), ("e2", "short", "CHAIR_OF", "vf"), ("e3", "short", "CEO_OF", "vm")])
        db.executemany("INSERT INTO evidence VALUES(?,?,?,?,'FACT')", [
            ("v1", "e1", "a1", "2026-05-01"), ("v2", "e2", "a2", "2026-09-12"), ("v3", "e3", "a2", "2026-09-12")])
        db.commit()
    return tmp_path / "snap"


def test_listed_person_is_folded_into_the_kept_node(tmp_path):
    snapshot = _snapshot(tmp_path)
    plan = tmp_path / "merges.yaml"
    plan.write_text("merges:\n  - keep: full\n    merge:\n      - {id: short, reason: same person}\n"
                    "      - {id: ghost, reason: not in this snapshot}\n      - {id: vm, reason: wrong kind}\n", encoding="utf-8")
    summary = person_merge.apply(snapshot, plan)
    assert summary["merged_nodes"] == 1 and summary["combined_edges"] == 1
    assert {s["problem"] for s in summary["skipped"]} == {"MISSING_NODE", "NOT_A_PERSON"}
    with closing(sqlite3.connect(snapshot / "derived" / "unified.sqlite")) as db:
        assert [r[0] for r in db.execute("SELECT node_id FROM nodes ORDER BY 1")] == ["full", "vf", "vm"]
        edges = {(s, p, o): (n, a, t) for s, p, o, n, a, t in db.execute(
            "SELECT subject_id,predicate,object_id,evidence_count,article_count,support_tier FROM edges")}
        assert edges == {("full", "CHAIR_OF", "vf"): (2, 2, "A_CORROBORATED"), ("full", "CEO_OF", "vm"): (1, 1, "B_SINGLE_RULE")}
        assert json.loads(db.execute("SELECT aliases FROM nodes WHERE node_id='full'").fetchone()[0]) == ["quan anh"]
        assert db.execute("SELECT canonical_id FROM person_merge_log WHERE original_id='short'").fetchone()[0] == "full"
        assert db.execute("SELECT count(*) FROM evidence WHERE edge_uid='e1'").fetchone()[0] == 2
