"""Unusual relations the network structure reveals, as opposed to the expected ones inside a business group.

Everything runs on the *business network*: people, companies and banks, without state agencies, bond issues and the
sanction/prosecution/bond edges (an agency that fines hundreds of firms would otherwise make every pair look close).
Louvain communities of that network stand for "business worlds" (a group and its partners, a bank and its circle ...).
A relation inside one world, or between two names of the same brand (Masan Group / Masan Consumer), is expected.
Four kinds of relations are reported as special:

* ``bridge``       an edge that links two different worlds whose endpoints share no partner, ranked by how rare a
                   link between those two worlds is and how far apart the endpoints would be without it (Granovetter's
                   local bridge / Burt's structural hole).
* ``interlock``    a person holding roles (chair, CEO, board, founder) in organisations that belong to different
                   worlds and are otherwise far apart (an interlocking directorate across unrelated groups).
* ``multiplex``    two organisations tied in several different ways at once: ownership, credit and business
                   partnership (for example a shareholder that is also a lender).
* ``cycle``        an ownership cycle A -> B (-> C) -> A (cross-ownership). A two-way cycle counts only when both
                   directions are share ownership or acquisition; "A is a subsidiary of B" plus "A owns B" is a
                   contradiction in direction, not cross-ownership, and is left out.

Two names are the same brand when they share a distinctive word in their name, their aliases (the names merged into
the node) or their id slug ("DXG" is org:dat-xanh, so it is the same brand as "Đất Xanh Services").

Only edges from the trusted tiers (corroborated by several articles, or a single rule/event sentence) qualify by
default: an unusual edge is also the most likely kind of extraction error, so LLM-only edges are opt-in and every
result carries its evidence. Scores rank results inside one kind; they are not probabilities.
"""
from __future__ import annotations

import json
import math
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

import networkx as nx

from vckg.final_project.relation_paths import AUTHORITY_TYPES, SnapshotGraph
from vckg.kg.precision import fold

KINDS = ("bridge", "interlock", "multiplex", "cycle")
EXCLUDED_TYPES = AUTHORITY_TYPES | {"BOND_ISSUE", "BOND"}
EXCLUDED_PREDICATES = {"SANCTIONED_BY", "PROSECUTED_BY", "ISSUED_BOND"}
ROLE_PREDICATES = {"CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED"}
COMPANY_TYPES = {"ORGANIZATION", "BANK"}
RELATION_GROUP = {"OWNS_SHARES_IN": "ownership", "SUBSIDIARY_OF": "ownership", "ACQUIRED": "ownership",
                  "LENDS_TO": "credit", "PARTNERS_WITH": "business", "JOINT_VENTURE_WITH": "business"}
GROUP_NAMES = {"ownership": "sở hữu", "credit": "tín dụng", "business": "hợp tác"}
TRUSTED_TIERS = {"A_CORROBORATED", "B_SINGLE_EVENT", "B_SINGLE_RULE"}
MIN_WORLD = 8
FAR = 4
SEED = 7
_BRAND_STOP = frozenset((
    "cong", "ty", "co", "phan", "tap", "doan", "tong", "ctcp", "tnhh", "mtv", "group", "holdings", "holding", "jsc",
    "corp", "corporation", "company", "ngan", "hang", "tmcp", "viet", "nam", "dau", "tu", "va", "phat", "trien",
    "thuong", "mai", "dich", "vu", "xay", "dung", "quoc", "te", "san", "xuat", "bat", "dong", "chung", "khoan",
    "the", "land", "invest", "capital",
))


@dataclass
class Context:
    g: SnapshotGraph
    include_llm: bool
    net: nx.Graph = field(default_factory=nx.Graph)
    world: dict[str, int] = field(default_factory=dict)
    world_size: Counter = field(default_factory=Counter)
    world_label: dict[int, str] = field(default_factory=dict)
    percentile: dict[str, float] = field(default_factory=dict)
    aliases: dict[str, list[str]] = field(default_factory=dict)

    def trusted(self, edge: dict) -> bool:
        return self.include_llm or edge.get("support_tier") in TRUSTED_TIERS

    def good(self, node_id: str) -> bool:
        node = self.g.nodes[node_id]
        if node["entity_type"] == "PERSON":
            return len(fold(node["name"]).split()) >= 3
        return node["identity_status"] in ("VERIFIED", "ARTICLE_GROUNDED")

    def brand(self, node_id: str) -> set[str]:
        names = [self.g.nodes[node_id]["name"], node_id.split(":", 1)[-1].replace("-", " "), *self.aliases.get(node_id, ())]
        return {t for name in names for t in fold(name).split() if len(t) > 2 and t not in _BRAND_STOP}

    def same_brand(self, a: str, b: str) -> bool:
        return bool(self.brand(a) & self.brand(b))


def node_aliases(path: Path) -> dict[str, list[str]]:
    with closing(sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True)) as db:
        rows = db.execute("SELECT node_id, aliases FROM nodes WHERE aliases LIKE '[%'").fetchall()
    return {n: json.loads(raw) for n, raw in rows if raw and raw != "[]"}


def build_context(g: SnapshotGraph, include_llm: bool = False, aliases: dict[str, list[str]] | None = None) -> Context:
    ctx = Context(g, include_llm, aliases=aliases or {})
    for edge in g.edges.values():
        s, o = edge["subject_id"], edge["object_id"]
        if edge["predicate"] in EXCLUDED_PREDICATES or {g.nodes[s]["entity_type"], g.nodes[o]["entity_type"]} & EXCLUDED_TYPES:
            continue
        ctx.net.add_edge(s, o)
    worlds = sorted(nx.community.louvain_communities(ctx.net, seed=SEED), key=lambda c: (-len(c), min(c)))
    for index, members in enumerate(worlds):
        ctx.world_size[index] = len(members)
        ctx.world_label[index] = g.nodes[max(members, key=lambda n: (ctx.net.degree(n), g.nodes[n]["pagerank"], n))]["name"]
        for n in members:
            ctx.world[n] = index
    ranked = sorted(ctx.net, key=lambda n: g.nodes[n]["pagerank"])
    ctx.percentile = {n: i / max(1, len(ranked) - 1) for i, n in enumerate(ranked)}
    return ctx


# ------------------------------------------------------------------------------------------------- helpers
def _node(ctx: Context, n: str, **extra) -> dict:
    node = ctx.g.nodes[n]
    return {"node_id": n, "name": node["name"], "entity_type": node["entity_type"], "pagerank": node["pagerank"],
            "world": ctx.world.get(n), **extra}


def _edge(ctx: Context, uid: str, **extra) -> dict:
    e = ctx.g.edges[uid]
    return {"edge_uid": uid, "subject_id": e["subject_id"], "subject_name": ctx.g.nodes[e["subject_id"]]["name"],
            "predicate": e["predicate"], "object_id": e["object_id"], "object_name": ctx.g.nodes[e["object_id"]]["name"],
            "factual_status": e["factual_status"], "support_tier": e.get("support_tier"),
            "article_count": e["article_count"], **extra}


def _best_edge(ctx: Context, a: str, b: str) -> str | None:
    uids = ctx.g.pairs.get(frozenset((a, b)), [])
    return max(uids, key=lambda u: (ctx.g.edges[u]["strength"], ctx.g.edges[u]["article_count"] or 0, u)) if uids else None


def _world(ctx: Context, n: str) -> dict:
    w = ctx.world[n]
    return {"id": w, "label": ctx.world_label[w], "size": ctx.world_size[w]}


def _distance_without(ctx: Context, a: str, b: str, *, node: str | None = None, edge: tuple[str, str] | None = None,
                      cutoff: int = 10) -> int | None:
    view = nx.restricted_view(ctx.net, [node] if node else [], [edge] if edge else [])
    return nx.single_source_shortest_path_length(view, a, cutoff=cutoff).get(b)


def _neighbours(ctx: Context, n: str, skip: set[str], limit: int) -> list[str]:
    near = [m for m in ctx.net[n] if m not in skip]
    return sorted(near, key=lambda m: (-ctx.net.degree(m), -ctx.g.nodes[m]["pagerank"], m))[:limit]


def _arc(cx: float, cy: float, radius: float, start: float, end: float, count: int) -> list[tuple[float, float]]:
    if count == 1:
        angles = [(start + end) / 2]
    else:
        angles = [start + (end - start) * i / (count - 1) for i in range(count)]
    return [(round(cx + radius * math.cos(math.radians(t)), 2), round(cy + radius * math.sin(math.radians(t)), 2))
            for t in angles]


def _graph(ctx: Context, placed: dict[str, tuple[float, float]], focus_nodes: set[str], focus_edges: set[str]) -> dict:
    """Small drawable subgraph: given node positions, every edge among those nodes (focus edges highlighted)."""
    edges = set(focus_edges)
    ids = list(placed)
    for i, a in enumerate(ids):
        for b in ids[i + 1:]:
            best = _best_edge(ctx, a, b)
            if best and ctx.g.edges[best]["predicate"] not in EXCLUDED_PREDICATES:
                edges.add(best)
    return {"nodes": [_node(ctx, n, x=xy[0], y=xy[1], focus=n in focus_nodes) for n, xy in placed.items()],
            "edges": [_edge(ctx, u, focus=u in focus_edges) for u in sorted(edges)
                      if ctx.g.edges[u]["subject_id"] in placed and ctx.g.edges[u]["object_id"] in placed]}


# ------------------------------------------------------------------------------------------------- the four kinds
def bridges(ctx: Context) -> list[dict]:
    between = Counter(frozenset((ctx.world[a], ctx.world[b])) for a, b in ctx.net.edges() if ctx.world[a] != ctx.world[b])
    items = []
    for a, b in ctx.net.edges():
        wa, wb = ctx.world[a], ctx.world[b]
        if wa == wb or min(ctx.world_size[wa], ctx.world_size[wb]) < MIN_WORLD:
            continue
        if ctx.net.degree(a) < 3 or ctx.net.degree(b) < 3 or not (ctx.good(a) and ctx.good(b)) or ctx.same_brand(a, b):
            continue
        if set(ctx.net[a]) & set(ctx.net[b]):
            continue
        uids = [u for u in ctx.g.pairs[frozenset((a, b))] if ctx.g.edges[u]["predicate"] not in EXCLUDED_PREDICATES]
        trusted = [u for u in uids if ctx.trusted(ctx.g.edges[u])]
        if not trusted:
            continue
        span = _distance_without(ctx, a, b, edge=(a, b))
        links = between[frozenset((wa, wb))]
        prominence = (ctx.percentile[a] + ctx.percentile[b]) / 2
        score = 100 * (0.45 / links + 0.35 * (1.0 if span is None else min(span, 8) / 8) + 0.2 * prominence)
        main = max(trusted, key=lambda u: (ctx.g.edges[u]["strength"], u))
        s, o = ctx.g.edges[main]["subject_id"], ctx.g.edges[main]["object_id"]
        ws, wo = ctx.world[s], ctx.world[o]
        reasons = [(f"Nối hai cụm khác nhau: cụm quanh «{ctx.world_label[ws]}» ({ctx.world_size[ws]} node) "
                    f"và cụm quanh «{ctx.world_label[wo]}» ({ctx.world_size[wo]} node)."),
                   "Là cạnh duy nhất giữa hai cụm này." if links == 1 else f"Là một trong {links} cạnh giữa hai cụm này.",
                   "Hai bên không có đối tác hay người chung nào.",
                   "Bỏ cạnh này thì hai bên không còn đường nối nào trong mạng doanh nghiệp." if span is None
                   else f"Bỏ cạnh này thì phải đi vòng {span} bước mới nối được hai bên."]
        placed = {s: (-40.0, 0.0), o: (40.0, 0.0)}
        left, right = _neighbours(ctx, s, {o}, 9), _neighbours(ctx, o, {s}, 9)
        placed.update(zip(left, _arc(-40, 0, 26, 110, 250, len(left)), strict=True))
        placed.update(zip(right, _arc(40, 0, 26, -70, 70, len(right)), strict=True))
        items.append({"kind": "bridge", "score": round(score, 1), "nodes": [_node(ctx, s), _node(ctx, o)],
                      "edges": [_edge(ctx, u) for u in uids], "span": span, "links_between_worlds": links,
                      "worlds": [_world(ctx, s), _world(ctx, o)], "pair": [s, o], "reasons": reasons,
                      "graph": _graph(ctx, placed, {s, o}, set(uids))})
    return sorted(items, key=lambda i: (-i["score"], i["pair"]))


def interlocks(ctx: Context) -> list[dict]:
    roles: dict[str, dict[str, list[str]]] = defaultdict(lambda: defaultdict(list))
    for uid, e in ctx.g.edges.items():
        p, org = e["subject_id"], e["object_id"]
        if (e["predicate"] in ROLE_PREDICATES and ctx.g.nodes[p]["entity_type"] == "PERSON"
                and ctx.g.nodes[org]["entity_type"] in COMPANY_TYPES and ctx.trusted(e) and org in ctx.net):
            roles[p][org].append(uid)
    items = []
    for p, orgs in roles.items():
        if len(orgs) < 2 or not ctx.good(p) or p not in ctx.net:
            continue
        names = sorted(orgs)
        best = None
        for i, a in enumerate(names):
            for b in names[i + 1:]:
                if ctx.world.get(a) == ctx.world.get(b) or ctx.same_brand(a, b):
                    continue
                d = _distance_without(ctx, a, b, node=p)
                if d is not None and d < FAR:
                    continue
                key = (99 if d is None else d, ctx.percentile[a] + ctx.percentile[b])
                if best is None or key > best[0]:
                    best = (key, a, b, d)
        if best is None:
            continue
        _, a, b, d = best
        spanned = len({ctx.world[o] for o in orgs})
        prominence = (ctx.percentile[a] + ctx.percentile[b]) / 2
        score = 100 * (0.5 * (1.0 if d is None else min(d, 8) / 8) + 0.3 * min(spanned, 4) / 4 + 0.2 * prominence)
        name = ctx.g.nodes[p]["name"]
        reasons = [f"{name} giữ vai trò ở {len(orgs)} tổ chức thuộc {spanned} cụm khác nhau.",
                   f"«{ctx.g.nodes[a]['name']}» và «{ctx.g.nodes[b]['name']}» không có liên hệ nào khác trong mạng."
                   if d is None else
                   f"Nếu không tính {name}, «{ctx.g.nodes[a]['name']}» và «{ctx.g.nodes[b]['name']}» cách nhau {d} bước."]
        ring = sorted(orgs, key=lambda o: (o not in (a, b), -ctx.percentile[o], o))[:8]
        placed = {p: (0.0, 0.0)}
        spots = _arc(0, 0, 34, -90, 270 - 360 / max(len(ring), 1), len(ring))
        for org, (x, y) in zip(ring, spots, strict=True):
            placed[org] = (x, y)
            angle = math.degrees(math.atan2(y, x))
            outer = _neighbours(ctx, org, set(placed) | {p}, 4)
            for m, xy in zip(outer, _arc(x, y, 16, angle - 45, angle + 45, len(outer)), strict=True):
                placed.setdefault(m, xy)
        role_uids = {u for org in ring for u in orgs[org]}
        items.append({"kind": "interlock", "score": round(score, 1), "person": _node(ctx, p),
                      "nodes": [_node(ctx, p)] + [_node(ctx, o, roles=sorted({ctx.g.edges[u]["predicate"] for u in orgs[o]}))
                                                  for o in ring],
                      "edges": [_edge(ctx, u) for u in sorted(role_uids)], "distance": d, "worlds_spanned": spanned,
                      "pair": [a, b], "reasons": reasons, "graph": _graph(ctx, placed, {p, a, b}, role_uids)})
    return sorted(items, key=lambda i: (-i["score"], i["person"]["node_id"]))


def multiplex(ctx: Context) -> list[dict]:
    pairs: dict[frozenset, list[str]] = defaultdict(list)
    for uid, e in ctx.g.edges.items():
        s, o = e["subject_id"], e["object_id"]
        if e["predicate"] in RELATION_GROUP and {ctx.g.nodes[s]["entity_type"], ctx.g.nodes[o]["entity_type"]} <= COMPANY_TYPES:
            pairs[frozenset((s, o))].append(uid)
    items = []
    for pair, uids in pairs.items():
        groups = {RELATION_GROUP[ctx.g.edges[u]["predicate"]] for u in uids}
        a, b = sorted(pair)
        if len(groups) < 2 or ctx.same_brand(a, b) or not (ctx.good(a) and ctx.good(b)):
            continue
        trusted = [u for u in uids if ctx.trusted(ctx.g.edges[u])]
        if len({RELATION_GROUP[ctx.g.edges[u]["predicate"]] for u in trusted}) < 2:
            continue
        ordered = [g for g in ("ownership", "credit", "business") if g in groups]
        score = 100 * (0.5 * len(groups) / 3 + 0.3 * len(trusted) / len(uids) + 0.2 * (ctx.percentile.get(a, 0) + ctx.percentile.get(b, 0)) / 2)
        reasons = [f"Hai tổ chức gắn với nhau theo {len(groups)} cách cùng lúc: " + ", ".join(GROUP_NAMES[g] for g in ordered) + "."]
        if {"ownership", "credit"} <= groups:
            reasons.append("Bên sở hữu đồng thời có quan hệ tín dụng với bên kia: kiểu quan hệ đáng xem khi đánh giá rủi ro bên liên quan.")
        items.append({"kind": "multiplex", "score": round(score, 1), "nodes": [_node(ctx, a), _node(ctx, b)],
                      "edges": [_edge(ctx, u) for u in sorted(uids)], "groups": ordered, "pair": [a, b],
                      "reasons": reasons, "graph": _graph(ctx, {a: (-30.0, 0.0), b: (30.0, 0.0)}, {a, b}, set(uids))})
    return sorted(items, key=lambda i: (-i["score"], i["pair"]))


def cycles(ctx: Context, max_length: int = 4) -> list[dict]:
    own = nx.DiGraph()
    for uid, e in ctx.g.edges.items():
        s, o = e["subject_id"], e["object_id"]
        if not ({ctx.g.nodes[s]["entity_type"], ctx.g.nodes[o]["entity_type"]} <= COMPANY_TYPES and ctx.trusted(e)):
            continue
        if e["predicate"] in ("OWNS_SHARES_IN", "ACQUIRED"):
            own.add_edge(s, o, uid=uid)
        elif e["predicate"] == "SUBSIDIARY_OF":
            own.add_edge(o, s, uid=uid)
    items = []
    for cycle in nx.simple_cycles(own, length_bound=max_length):
        if len(cycle) < 2 or not all(ctx.good(n) for n in cycle):
            continue
        if len(cycle) == 2 and (ctx.same_brand(*cycle) or any(
                ctx.g.edges[own[a][b]["uid"]]["predicate"] == "SUBSIDIARY_OF" for a, b in ((cycle[0], cycle[1]), (cycle[1], cycle[0])))):
            continue
        start = cycle.index(min(cycle, key=lambda n: (-ctx.g.nodes[n]["pagerank"], n)))
        cycle = cycle[start:] + cycle[:start]
        uids = [own[cycle[i]][cycle[(i + 1) % len(cycle)]]["uid"] for i in range(len(cycle))]
        tiers = [ctx.g.edges[u].get("support_tier") for u in uids]
        names = [ctx.g.nodes[n]["name"] for n in cycle]
        if len(cycle) == 2:
            reasons = [f"«{names[0]}» và «{names[1]}» được ghi nhận sở hữu cổ phần của nhau (sở hữu chéo).",
                       "Hai chiều đến từ hai câu khác nhau; đọc bằng chứng của cả hai cạnh để chắc chiều sở hữu."]
        else:
            chain = " → ".join(names + [names[0]])
            reasons = [f"Vòng sở hữu {len(cycle)} bên: {chain}.",
                       "Vốn đi một vòng rồi quay về chính doanh nghiệp ban đầu (sở hữu vòng)."]
        corroborated = sum(t == "A_CORROBORATED" for t in tiers) / len(tiers)
        score = 100 * (0.5 * (len(cycle) - 1) / (max_length - 1) + 0.3 * corroborated
                       + 0.2 * sum(ctx.percentile.get(n, 0) for n in cycle) / len(cycle))
        spots = _arc(0, 0, 30, -90, 270 - 360 / len(cycle), len(cycle)) if len(cycle) > 2 else [(-30.0, 0.0), (30.0, 0.0)]
        items.append({"kind": "cycle", "score": round(score, 1), "nodes": [_node(ctx, n) for n in cycle],
                      "edges": [_edge(ctx, u) for u in uids], "length": len(cycle), "pair": [cycle[0], cycle[1]],
                      "reasons": reasons, "graph": _graph(ctx, dict(zip(cycle, spots, strict=True)), set(cycle), set(uids))})
    return sorted(items, key=lambda i: (-i["score"], [n["node_id"] for n in i["nodes"]]))


FINDERS = {"bridge": bridges, "interlock": interlocks, "multiplex": multiplex, "cycle": cycles}


@lru_cache(maxsize=4)
def cached_context(path: str, mtime: float, include_llm: bool = False) -> Context:
    """The business network and its worlds for one snapshot file (shared with the entity highlights)."""
    return build_context(SnapshotGraph(Path(path)), include_llm, node_aliases(Path(path)))


@lru_cache(maxsize=4)
def _all(path: str, mtime: float, include_llm: bool) -> dict:
    ctx = cached_context(path, mtime, include_llm)
    found = {kind: finder(ctx) for kind, finder in FINDERS.items()}
    found["network"] = {"nodes": ctx.net.number_of_nodes(), "pairs": ctx.net.number_of_edges(),
                        "worlds": len(ctx.world_size), "worlds_with_8_or_more": sum(s >= MIN_WORLD for s in ctx.world_size.values())}
    return found


def special_relations(path: Path, kind: str, *, include_llm: bool = False, limit: int = 30, offset: int = 0) -> dict:
    if kind not in KINDS:
        raise ValueError(f"kind must be one of {KINDS}")
    found = _all(str(path), path.stat().st_mtime, include_llm)
    items = found[kind]
    return {"kind": kind, "include_llm": include_llm, "total": len(items), "items": items[offset:offset + limit],
            "counts": {k: len(found[k]) for k in KINDS}, "network": found["network"]}
