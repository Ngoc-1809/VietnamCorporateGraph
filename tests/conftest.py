from pathlib import Path

import pytest

from vckg.relation_extraction.candidates import load_relations

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="session")
def relations():
    return load_relations(str(ROOT / "config" / "relations.yaml"))
