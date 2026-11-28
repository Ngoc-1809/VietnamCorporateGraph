"""The lowercase experiment must preserve the source and expose false-positive risk."""
import json
import sqlite3
from contextlib import closing

from vckg.final_project.build import SCHEMA
from vckg.final_project.prune_lowercase import _fully_lowercase, prune


def test_full_lowercase_rule_and_copied_graph(tmp_path):
    assert _fully_lowercase("công ty du lịch")
    assert not _fully_lowercase("châu Âu")
    snapshot = tmp_path / "prune_copy"
    (snapshot / "derived").mkdir(parents=True)
    (snapshot / "profile.sqlite").touch()
    graph = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(graph)) as db:
        db.executescript(SCHEMA)
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) "
                       "VALUES(?,?,?,?,?)", [
                           ("a", "CTCP Việt", "ORGANIZATION", "VERIFIED", "[]"),
                           ("b", "công ty du lịch", "ORGANIZATION", "PROVISIONAL", "[]"),
                           ("c", "ctcp long an", "ORGANIZATION", "VERIFIED", "[]"),
                           ("d", "châu Âu", "ORGANIZATION", "ARTICLE_GROUNDED", "[]"),
                           ("e", "Nguyễn Văn A", "PERSON", "PROVISIONAL", "[]")])
        db.executemany("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status) "
                       "VALUES(?,?,?,?,?,?,?)", [
                           ("ab", "ab", "UNIFIED", "a", "PARTNERS_WITH", "b", "FACT"),
                           ("ac", "ac", "UNIFIED", "a", "PARTNERS_WITH", "c", "FACT"),
                           ("ad", "ad", "UNIFIED", "a", "PARTNERS_WITH", "d", "FACT"),
                           ("eb", "eb", "UNIFIED", "e", "CEO_OF", "b", "FACT")])
        db.executemany("INSERT INTO evidence(evidence_id,edge_uid,article_id,evidence_text) "
                       "VALUES(?,?,?,?)", [(uid, uid, uid, "Báo") for uid in ("ab", "ac", "ad", "eb")])
        db.commit()
    (snapshot / "derived" / "unified_metrics.json").write_text(
        json.dumps({"node_count": 5, "edge_count": 4}), encoding="utf-8")
    result = prune(snapshot)
    assert result["direct_lowercase_nodes"] == 2
    assert result["collateral_isolates"] == 1
    assert result["removed_edges"] == 3
    assert result["after"]["nodes"] == 2
    assert result["after"]["edges"] == 1
    assert result["verified_removed"] == 1
    with closing(sqlite3.connect(graph)) as db:
        assert db.execute("SELECT node_id FROM nodes ORDER BY node_id").fetchall() == [("a",), ("d",)]
        assert db.execute("SELECT edge_uid FROM edges").fetchall() == [("ad",)]
        assert db.execute("SELECT evidence_id FROM evidence").fetchall() == [("ad",)]
        assert db.execute("SELECT count(*) FROM lowercase_prune_log").fetchone()[0] == 2
