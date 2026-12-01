"""Pure rules used while assembling the graph: official validated rows, grounded endpoints, generic names,
person unification and evidence-local endpoint repair. No I/O besides reading the screened-exclusion list."""
from __future__ import annotations

import csv
import hashlib
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

from vckg.entity_linking.generic import is_generic_entity
from vckg.entity_linking.normalize import fold, slugify
from vckg.kg.generic_repair import agency_key, propose
from vckg.kg.schema import ROOT

# Old-style tone placement -> new style, so "Hoà"/"Hòa" and "Thuỷ"/"Thủy" give the same key.
_TONE_PLACEMENT = {"oà": "òa", "oá": "óa", "oả": "ỏa", "oã": "õa", "oạ": "ọa", "oè": "òe", "oé": "óe", "oẻ": "ỏe",
                   "oẽ": "õe", "oẹ": "ọe", "uỳ": "ùy", "uý": "úy", "uỷ": "ủy", "uỹ": "ũy", "uỵ": "ụy"}


def person_key(name: str) -> str:
    """Comparison key for a person's name that KEEPS the Vietnamese tone marks.

    "Nguyễn Văn Thiện" and "Nguyễn Văn Thiền" are different people; ``fold`` (accents stripped) would make them equal.
    Case, spacing, punctuation and old/new tone placement are normalised."""
    text = unicodedata.normalize("NFC", name or "").lower()
    for old, new in _TONE_PLACEMENT.items():
        text = text.replace(old, new)
    return " ".join(re.findall(r"\w+", text))


def tone_variant(name: str, text: str) -> str | None:
    """The spelling of a person's name that the sentence itself uses, when it differs from ``name`` only in accents.

    Upstream steps compared names without accents, so a sentence about "Nguyễn Văn Thiện" can arrive attached to a node
    named "Nguyễn Văn Thiền". Returns None when the sentence has the node's spelling, or no single other spelling."""
    key = person_key(name)
    if not key or not text or f" {key} " in f" {person_key(text)} ":
        return None
    words = re.findall(r"\w+", unicodedata.normalize("NFC", text))
    size, target = len(key.split()), fold(name)
    found = {" ".join(words[i:i + size]) for i in range(len(words) - size + 1) if fold(" ".join(words[i:i + size])) == target}
    return found.pop() if len(found) == 1 else None

EXCLUSIONS = ROOT / "config/final_project_exclusions.csv"
TIERS = {"LEGACY_OFFICIAL", "QA_PASS"}
OFFICIAL_STATUSES = {"FACT", "HISTORICAL", "ENDED"}
GROUNDED_IDENTITIES = {"VERIFIED", "EXTERNAL_VERIFIED", "ARTICLE_GROUNDED"}
SYMMETRIC = {"JOINT_VENTURE_WITH", "PARTNERS_WITH"}
EXTRA_GENERIC = {"quy dau tu", "tap doan duong sat phap", "doanh nghiep bat dong san",
                 "cong ty hoat dong", "trai phieu doanh nghiep"}
PERSON_ROLE_RELATIONS = {"CHAIR_OF", "CEO_OF", "BOARD_MEMBER_OF", "FOUNDED", "OWNS_SHARES_IN"}


def _read(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as file:
        return list(csv.DictReader(file))


def _identity(row: dict) -> str:
    return row["qa_tier"] + ":" + row["edge_id"]


def _official(row: dict) -> bool:
    return row["qa_tier"] in TIERS and row["factual_status"] in OFFICIAL_STATUSES and row["in_validated_graph"] == "1"


def _endpoints_ok(row: dict, nodes: dict[str, dict]) -> bool:
    """Re-check canonical identity after ER; the old QA tier alone is insufficient."""
    for side in ("subject", "object"):
        node = nodes.get(row[f"{side}_id"])
        if node is None or is_generic_entity(node["name"]) or row[f"{side}_identity_status"] not in GROUNDED_IDENTITIES:
            return False
        if node["identity_status"] not in GROUNDED_IDENTITIES:
            return False
        if node["identity_status"] == "ARTICLE_GROUNDED":
            name = node["name"].strip()
            if node["entity_type"] in {"ORGANIZATION", "BANK"} and len(name.split()) == 1:
                return False  # a lone word/acronym can absorb unrelated people or firms
            if node["entity_type"] == "PERSON" and len(name.split()) < 2:
                return False
    return True


def _merge_person_ids(
    nodes: dict[str, dict], passed_ids: set[str],
    grouped: dict[tuple[str, str, str], dict],
    evidence_by_edge: dict[tuple[str, str, str], dict[tuple, dict]],
) -> tuple[dict[tuple[str, str, str], dict], dict[tuple[str, str, str], dict[tuple, dict]], list[tuple]]:
    """Unify a full-name person only when the same role points to the same organization ID.

    Names alone cannot establish identity. Bond issues and organizations are never merged here.
    """
    matches: dict[tuple[str, str, str], set[str]] = defaultdict(set)
    for subject, predicate, object_ in grouped:
        node = nodes[subject]
        if predicate in PERSON_ROLE_RELATIONS and node["entity_type"] == "PERSON":
            matches[(person_key(node["name"]), predicate, object_)].add(subject)
    parent: dict[str, str] = {}

    def find(node: str) -> str:
        parent.setdefault(node, node)
        if parent[node] != node:
            parent[node] = find(parent[node])
        return parent[node]

    for members in matches.values():
        if len(members) < 2:
            continue
        first = min(members)
        for member in members:
            parent[find(member)] = find(first)
    clusters: dict[str, set[str]] = defaultdict(set)
    for node in parent:
        clusters[find(node)].add(node)
    mapping: dict[str, str] = {}
    log: list[tuple] = []
    for members in clusters.values():
        if len(members) < 2:
            continue
        canonical = min(members, key=lambda node: (node not in passed_ids, node))
        for member in sorted(members):
            mapping[member] = canonical
            if member != canonical:
                log.append((member, canonical, nodes[member]["name"], "same_full_name_role_org_id"))
    if not mapping:
        return grouped, evidence_by_edge, log
    merged: dict[tuple[str, str, str], dict] = {}
    merged_evidence: dict[tuple[str, str, str], dict[tuple, dict]] = defaultdict(dict)
    for old_key, group in grouped.items():
        subject, predicate, object_ = old_key
        new_key = (mapping.get(subject, subject), predicate, mapping.get(object_, object_))
        target = merged.setdefault(new_key, {field: set() for field in group})
        for field, values in group.items():
            target[field].update(values)
        for ev_key, item in evidence_by_edge[old_key].items():
            record = merged_evidence[new_key].setdefault(
                ev_key, {**item, "statuses": set(), "source_uids": set()})
            record["statuses"].update(item["statuses"])
            record["source_uids"].update(item["source_uids"])
    return merged, merged_evidence, sorted(log)


def _repair(row: dict, article_text: str | None, named_nodes: dict[str, set[str]],
            nodes: dict[str, dict]) -> tuple[dict, dict] | None:
    """Repair one evidence row; never infer a name from another sentence or article."""
    if not article_text:
        return None
    try:
        start, end = int(row["evidence_start"]), int(row["evidence_end"])
    except (TypeError, ValueError):
        return None
    if start < 0 or end <= start or article_text[start:end] != row["evidence_text"]:
        return None
    proposal = propose(row)
    if proposal is None:
        return None
    is_agency = proposal.rule == "NAMED_AUTHORITY_SAME_SENTENCE"
    key = agency_key(proposal.name) if is_agency else f"org:{slugify(fold(proposal.name))}"
    if not key:
        return None
    existing = named_nodes.get(key, set()) if key else set()
    if len(existing) > 1:
        exact = [node_id for node_id in existing if fold(nodes[node_id]["name"]) == fold(proposal.name)]
        if len(exact) != 1:
            return None  # conflicting identities without a unique literal name match
        existing = {exact[0]}
    side = proposal.side
    old_id = row[f"{side}_id"]
    new_id = next(iter(existing)) if existing else f"repair:{'agency:' if is_agency else ''}{key}"
    if new_id == row[f"{'subject' if side == 'object' else 'object'}_id"]:
        return None
    if not existing and new_id not in nodes:
        grounded = is_agency or proposal.rule == "NAMED_GROUP_SAME_SENTENCE" or fold(proposal.name).startswith(
            ("cong ty", "ctcp", "tong cong ty"))
        nodes[new_id] = {"node_id": new_id, "name": proposal.name,
                         "entity_type": row[f"{side}_type"],
                         "identity_status": "ARTICLE_GROUNDED" if grounded else "PROVISIONAL",
                         "aliases": ""}
        named_nodes.setdefault(key, set()).add(new_id)
    changed = dict(row)
    changed[f"{side}_id"] = new_id
    changed[f"{side}_name"] = nodes[new_id]["name"]
    changed[f"{side}_identity_status"] = nodes[new_id]["identity_status"]
    changed[f"{side}_type"] = nodes[new_id]["entity_type"]
    if proposal.reverse:
        for field in ("id", "name", "identity_status", "type"):
            changed[f"subject_{field}"], changed[f"object_{field}"] = (
                changed[f"object_{field}"], changed[f"subject_{field}"])
    changed["edge_id"] = "repair:" + hashlib.sha1("|".join((
        changed["subject_id"], changed["relation_type"], changed["object_id"],
        changed["factual_status"], changed["valid_from"], changed["valid_to"])).encode()).hexdigest()[:20]
    changed["_repair_method"] = proposal.rule
    log = {"source_edge_uid": _identity(row), "repaired_edge_uid": _identity(changed),
           "article_id": row["article_id"], "source_url": row["source_url"],
           "old_node_id": old_id, "new_node_id": new_id, "old_name": row[f"{side}_name"],
           "new_name": nodes[new_id]["name"], "rule": proposal.rule,
           "evidence_start": start, "evidence_end": end, "evidence_text": row["evidence_text"]}
    return changed, log
