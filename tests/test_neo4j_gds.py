"""Agreement measures used to check the Neo4j GDS results against the NetworkX build (no Neo4j needed)."""
import pytest

from vckg.final_project.neo4j_gds import adjusted_rand, same_partition, spearman


def test_spearman_uses_ranks_and_handles_ties():
    assert spearman([1, 2, 3, 4], [10, 20, 30, 400]) == pytest.approx(1.0)
    assert spearman([1, 2, 3, 4], [4, 3, 2, 1]) == pytest.approx(-1.0)
    assert spearman([1, 1, 2], [5, 5, 9]) == pytest.approx(1.0)


def test_adjusted_rand_ignores_label_names():
    assert adjusted_rand([0, 0, 1, 1, 2], [7, 7, 3, 3, 9]) == pytest.approx(1.0)
    assert adjusted_rand([0, 0, 0, 1, 1, 1], [0, 1, 0, 1, 0, 1]) < 0.1


def test_same_partition():
    assert same_partition(["a", "a", "b"], [5, 5, 6])
    assert not same_partition(["a", "a", "b"], [5, 6, 6])
    assert not same_partition(["a", "b", "c"], [1, 1, 2])
