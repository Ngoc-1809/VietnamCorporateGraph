"""Follow-up questions computed from the graph, so every suggestion names real entities and has an answer."""
from __future__ import annotations

from vckg.chat.answer import predicate_counts, ranked_edges
from vckg.chat.session import State
from vckg.final_project import graph_rag as rag
from vckg.final_project.relation_paths import SnapshotGraph

ORG = ("ORGANIZATION", "BANK")

# (predicate, side of the asked entity) -> question template
QUESTIONS = {
    ("CHAIR_OF", "in"): "Ai là chủ tịch {x}?",
    ("CEO_OF", "in"): "Ai đang điều hành {x}?",
    ("BOARD_MEMBER_OF", "in"): "HĐQT {x} gồm những ai?",
    ("OWNS_SHARES_IN", "in"): "Cổ đông của {x} là ai?",
    ("OWNS_SHARES_IN", "out"): "{x} sở hữu cổ phần ở những đâu?",
    ("SUBSIDIARY_OF", "in"): "{x} có những công ty con nào?",
    ("SUBSIDIARY_OF", "out"): "Công ty mẹ của {x} là ai?",
    ("ACQUIRED", "out"): "{x} đã mua lại những công ty nào?",
    ("ACQUIRED", "in"): "Ai đã mua lại {x}?",
    ("LENDS_TO", "out"): "{x} cho những ai vay?",
    ("LENDS_TO", "in"): "{x} vay vốn từ đâu?",
    ("ISSUED_BOND", "out"): "{x} phát hành những lô trái phiếu nào?",
    ("PARTNERS_WITH", "out"): "{x} hợp tác với những ai?",
    ("PARTNERS_WITH", "in"): "{x} hợp tác với những ai?",
    ("JOINT_VENTURE_WITH", "out"): "{x} liên doanh với ai?",
    ("JOINT_VENTURE_WITH", "in"): "{x} liên doanh với ai?",
    ("SANCTIONED_BY", "out"): "{x} từng bị xử phạt những gì?",
    ("SANCTIONED_BY", "in"): "{x} đã xử phạt những ai?",
    ("PROSECUTED_BY", "out"): "{x} bị khởi tố trong vụ việc nào?",
    ("PROSECUTED_BY", "in"): "{x} đã khởi tố những ai?",
    ("CHAIR_OF", "out"): "{x} làm chủ tịch ở những đâu?",
    ("CEO_OF", "out"): "{x} điều hành công ty nào?",
    ("BOARD_MEMBER_OF", "out"): "{x} ngồi HĐQT ở những đâu?",
    ("FOUNDED", "out"): "{x} đã sáng lập những gì?",
    ("FOUNDED", "in"): "Ai sáng lập {x}?",
}


def _about(g: SnapshotGraph, node_id: str) -> str:
    node = g.nodes[node_id]
    return f"{node['name']} là ai?" if node["entity_type"] == "PERSON" else f"Giới thiệu về {node['name']}"


def for_entity(g: SnapshotGraph, node_id: str, state: State, asked_predicates: list[str], kind: str,
               shown: set[str]) -> list[str]:
    out: list[str] = []
    name = g.nodes[node_id]["name"]
    # 1. relation kinds of this entity not asked yet, most frequent first
    for (pred, side), _ in predicate_counts(g, node_id).most_common():
        if pred in asked_predicates and kind != "profile":
            continue
        q = QUESTIONS.get((pred, side))
        if q and (kind != "profile" or pred in ("SANCTIONED_BY", "PROSECUTED_BY", "SUBSIDIARY_OF", "ACQUIRED")):
            out.append(q.format(x=name))
        if len(out) >= 2:
            break
    # 2. the strongest neighbours not discussed yet
    asked = set(state.asked)
    for uid in ranked_edges(g, node_id, []):
        other = rag._other(g.edges[uid], node_id)
        if other in asked or other == node_id:
            continue
        out.append(_about(g, other))
        asked.add(other)
        if len(out) >= 4:
            break
    # 3. how this entity relates to the previous one (only when they share a community: likely a short path)
    prev = next((f for f in state.focus if f.node_id != node_id and f.node_id in g.nodes), None)
    if prev and g.nodes[prev.node_id]["community"] == g.nodes[node_id]["community"]:
        out.append(f"{prev.name} và {name} có liên hệ gì?")
    if kind != "profile":
        out.append(_about(g, node_id))
    return list(dict.fromkeys(out))


def starters(g: SnapshotGraph, limit: int = 4) -> list[str]:
    people = sorted((n for n in g.nodes if g.nodes[n]["entity_type"] == "PERSON"),
                    key=lambda n: -(g.nodes[n].get("degree") or 0))
    orgs = sorted((n for n in g.nodes if g.nodes[n]["entity_type"] in ORG), key=lambda n: -(g.nodes[n].get("degree") or 0))
    out = []
    if people:
        out.append(f"{g.nodes[people[0]]['name']} là ai?")
    if orgs:
        out.append(f"Ai đang lãnh đạo {g.nodes[orgs[0]]['name']}?")
    out.append("Ngân hàng nào bị xử phạt nhiều nhất?")
    if len(orgs) > 1:
        out.append(f"{g.nodes[orgs[0]]['name']} và {g.nodes[orgs[1]]['name']} có liên hệ gì?")
    return out[:limit]


def suggestions(g: SnapshotGraph, kind: str, entities: list[dict], predicates: list[str], state: State,
                shown: set[str], current_question: str = "", limit: int = 4) -> list[str]:
    if kind in ("profile", "relation", "count", "related", "pair", "path", "compare", "chain") and entities:
        out: list[str] = []
        for e in entities[:2]:
            out += for_entity(g, e["node_id"], state, predicates, kind, shown)
    elif kind == "ranking":
        out = []
    else:
        out = starters(g)
    q = rag.normalize(current_question)
    return [s for s in dict.fromkeys(out) if rag.normalize(s) != q][:limit]


def ranking_suggestions(g: SnapshotGraph, leaders: list[dict], limit: int = 3) -> list[str]:
    return [_about(g, row["node_id"]) for row in leaders[:limit]]
