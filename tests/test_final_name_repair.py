"""Display-name repair must use complete press surfaces and leave source data intact."""
import json
import sqlite3
from contextlib import closing

import pytest

from vckg.entity_linking.normalize import fold
from vckg.final_project.build import SCHEMA
from vckg.final_project.name_repair import _needs_repair, _surfaces, repair


def test_surface_matching_requires_the_complete_name():
    text = "CTCP Đầu tư Việt Việt Nhật mua cổ phần; CTCP Đầu tư Việt Nhật là đơn vị khác."
    assert "CTCP Đầu tư Việt Việt Nhật" in _surfaces(text, "ctcp dau tu viet viet nhat")
    assert "CTCP Đầu tư Việt Nhật" not in _surfaces(text, "ctcp dau tu viet viet nhat")
    assert not _needs_repair("bà Hoa", "PROVISIONAL")
    assert not _needs_repair("ngân hàng bán lẻ", "PROVISIONAL")


def test_name_repair_changes_only_copied_display_names(tmp_path):
    snapshot = tmp_path / "experiment"
    (snapshot / "derived").mkdir(parents=True)
    for filename in ("profile.sqlite", "quarantine.sqlite"):
        with sqlite3.connect(snapshot / filename):
            pass
    graph = snapshot / "derived" / "unified.sqlite"
    with closing(sqlite3.connect(graph)) as db:
        db.executescript(SCHEMA)
        db.executemany("INSERT INTO nodes(node_id,name,entity_type,identity_status,aliases) "
                       "VALUES(?,?,?,?,?)", [
                           ("a", "ctcp dau tu viet viet nhat", "ORGANIZATION", "VERIFIED", "[]"),
                           ("b", "ctcp licogi 13", "ORGANIZATION", "VERIFIED", "[]"),
                           ("c", "CTCP Tập đoàn HANAKA", "ORGANIZATION", "ARTICLE_GROUNDED", "[]")])
        db.execute("INSERT INTO edges(edge_uid,edge_id,tier,subject_id,predicate,object_id,factual_status) "
                   "VALUES(?,?,?,?,?,?,?)", ("e", "e", "UNIFIED", "a", "PARTNERS_WITH", "b", "FACT"))
        db.execute("INSERT INTO evidence(evidence_id,edge_uid,article_id,source_url,evidence_text) "
                   "VALUES(?,?,?,?,?)", ("v", "e", "article-1", "https://example.org/1", "Evidence"))
        db.commit()
    (snapshot / "derived" / "unified_metrics.json").write_text(
        json.dumps({"node_count": 3, "edge_count": 1}), encoding="utf-8")
    corpus = tmp_path / "staging.sqlite"
    with closing(sqlite3.connect(corpus)) as db:
        db.execute("CREATE TABLE articles(article_id TEXT,url TEXT,title TEXT,text TEXT)")
        db.execute("INSERT INTO articles VALUES(?,?,?,?)", (
            "article-1", "https://example.org/1", "Báo tài chính",
            "CTCP Đầu tư Việt Việt Nhật hợp tác với CTCP Licogi 13."))
        db.commit()
    result = repair(snapshot, corpus)
    assert result["changed"] == 2
    with sqlite3.connect(graph) as db:
        names = dict(db.execute("SELECT node_id,name FROM nodes"))
        assert names == {"a": "CTCP Đầu tư Việt Việt Nhật", "b": "CTCP Licogi 13",
                         "c": "CTCP Tập đoàn HANAKA"}
        assert fold(names["a"]) == fold("ctcp dau tu viet viet nhat")
        assert db.execute("SELECT count(*) FROM edges").fetchone()[0] == 1
        assert db.execute("SELECT count(*) FROM evidence").fetchone()[0] == 1
        assert json.loads(db.execute("SELECT aliases FROM nodes WHERE node_id='a'").fetchone()[0]) == [
            "ctcp dau tu viet viet nhat"]
        assert db.execute("SELECT count(*) FROM name_repair_log").fetchone()[0] == 2
    with pytest.raises(ValueError, match="already contains"):
        repair(snapshot, corpus)
