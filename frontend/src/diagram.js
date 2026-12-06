// Structure diagram of one entity: owners above, holdings below, leadership on the left, partners/deals/legal on the
// right. The layout is computed (no physics), so it never jitters; it is revealed in layers (centre, edges by
// side, nodes, labels) and moving to another entity keeps the shared nodes and slides them to their new places.
import { FAMILIES, PREDICATES, STATUS_LABEL, esc, familyOf, isAuthority, isPerson, reducedMotion, roleFromCenter,
  statusLabel, statusOf, truncate, TYPE_LABEL } from "./format.js";
import { hideTip, showTip } from "./ui.js";
import { prefetchEntity, cancelPrefetch } from "./api.js";

const NS = "http://www.w3.org/2000/svg";
const SIDES = ["top", "left", "bottom", "right"];
const SIDE_ORDER = { top: 0, left: 1, bottom: 2, right: 3 };
const SIDE_PRIORITY = { left: 0, top: 1, bottom: 2, right: 3 };
const STATUS_WEIGHT = { current: 3, planned: 1, alleged: 1, unknown: 1, past: 0 };

function svg(tag, attrs = {}, parent = null) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  if (parent) parent.append(el);
  return el;
}

/** A bond lot issued by the centre. */
export const isBondLot = (rel) => rel.predicate === "ISSUED_BOND" && rel.center_is === "subject";
export const bondGroupId = (centerId) => `bonds:${centerId}`;
/** Lots counted as the bond table shows them: by code, or by size + terms + status + year when no code is printed. */
export function countLots(rels) {
  return new Set(rels.map((r) => {
    const b = r.bond || {};
    return b.code || [b.amount, b.currency, b.term_months, b.rate, r.factual_status, (b.issue_date || r.first_date || "").slice(0, 4)].join("|");
  })).size;
}

/** Which side of the centre a relation belongs on. */
export function sideOf(rel, centerType) {
  const fam = familyOf(rel.predicate);
  if (fam === "lead") return "left";
  const p = rel.predicate, c = rel.center_is;
  if (fam === "own" || p === "ACQUIRED") {
    const controlsCenter = (p === "OWNS_SHARES_IN" && c === "object") || (p === "SUBSIDIARY_OF" && c === "subject")
      || (p === "ACQUIRED" && c === "object");
    return controlsCenter ? "top" : "bottom";
  }
  if (fam === "legal" && isAuthority(centerType)) return "bottom";
  return "right";
}

function importance(rel) {
  return STATUS_WEIGHT[statusOf(rel)] * 1000 + (rel.article_count || 0) * 12 + Math.min(200, rel.other_degree || 0);
}

export function sideTitles(centerType) {
  const person = isPerson(centerType), authority = isAuthority(centerType);
  return {
    top: "Cổ đông & công ty mẹ",
    left: person ? "Chức vụ" : "Ban lãnh đạo",
    bottom: authority ? "Đã xử phạt / khởi tố" : person ? "Sở hữu & đầu tư" : "Công ty con & đầu tư",
    right: authority ? "Đối tác & giao dịch" : "Đối tác · giao dịch · pháp lý",
  };
}

/** Group relations by counterpart, place each counterpart once, cap each side (the rest becomes "+N"). */
export function layout(data, { expanded = {}, cap = 8, width = 1000, height = 640 } = {}) {
  const center = data.node;
  const byOther = new Map();
  // an issuer's bond lots are one node ("12 lô trái phiếu"), not a fan of leaves; the lots are listed in a table
  const lots = data.relations.filter((r) => isBondLot(r));
  const groupBonds = lots.length > 1;
  for (const rel of data.relations) {
    const key = groupBonds && isBondLot(rel) ? bondGroupId(center.node_id) : rel.other_id;
    let entry = byOther.get(key);
    if (!entry) {
      entry = key === rel.other_id
        ? { id: rel.other_id, name: rel.other_name, type: rel.other_type, degree: rel.other_degree,
          ticker: rel.other_ticker, rels: [], side: null, score: 0 }
        : { id: key, name: `${countLots(lots)} lô trái phiếu`, type: "BOND_ISSUE", degree: lots.length, rels: [], side: null,
          score: 0, group: true };
      byOther.set(key, entry);
    }
    entry.rels.push(rel);
    const side = sideOf(rel, center.entity_type);
    if (entry.side == null || SIDE_PRIORITY[side] < SIDE_PRIORITY[entry.side]) entry.side = side;
    entry.score = Math.max(entry.score, importance(rel));
  }
  for (const entry of byOther.values()) {
    entry.rels.sort((a, b) => importance(b) - importance(a));
    entry.primary = entry.rels.find((r) => sideOf(r, center.entity_type) === entry.side) || entry.rels[0];
    entry.family = familyOf(entry.primary.predicate);
    entry.families = [...new Set(entry.rels.map((r) => familyOf(r.predicate)))];
    entry.status = statusOf(entry.primary);
  }
  const cx = width / 2, cy = height / 2;
  const sides = Object.fromEntries(SIDES.map((s) => [s, []]));
  for (const entry of byOther.values()) sides[entry.side].push(entry);
  const nodes = [], hidden = {};
  for (const side of SIDES) {
    const list = sides[side].sort((a, b) => b.score - a.score);
    const limit = expanded[side] ? (side === "top" || side === "bottom" ? 22 : 13) : cap;
    const shown = list.slice(0, list.length > limit ? limit - 1 : limit);
    hidden[side] = list.length - shown.length;
    if (hidden[side] > 0) shown.push({ id: `more:${side}`, more: true, side, count: hidden[side], name: `+${hidden[side]}` });
    place(shown, side, { width, height, cx, cy });
    nodes.push(...shown);
  }
  return { center: { id: center.node_id, x: cx, y: cy, name: center.name, type: center.entity_type,
    ticker: center.ticker }, nodes, counts: Object.fromEntries(SIDES.map((s) => [s, sides[s].length])), width, height };
}

function place(list, side, { width, height }) {
  const n = list.length;
  if (!n) return;
  if (side === "top" || side === "bottom") {
    const rows = n > 11 ? 2 : 1;
    const perRow = Math.ceil(n / rows);
    const x0 = width * 0.13, x1 = width * 0.87;
    list.forEach((node, i) => {
      const row = rows === 2 ? i % 2 : 0;
      const col = rows === 2 ? Math.floor(i / 2) : i;
      const span = perRow > 1 ? (x1 - x0) / (perRow - 1) : 0;
      node.x = perRow > 1 ? x0 + col * span + (rows === 2 && row ? span / 2 : 0) : width / 2;
      node.x = Math.min(x1, node.x);
      node.spacing = rows === 2 ? span : span || 200;
      const base = side === "top" ? (rows === 2 ? 112 : 96) : height - (rows === 2 ? 112 : 96);
      node.y = base + (side === "top" ? -1 : 1) * row * 52;
      // one row: labels away from the centre; two rows: the outer row outward, the inner row toward the centre
      const outward = side === "top" ? "above" : "below", inward = side === "top" ? "below" : "above";
      node.labelPos = rows === 2 && row === 0 ? inward : outward;
    });
  } else {
    const x = side === "left" ? width * 0.2 : width * 0.8;
    const y0 = height * 0.3, y1 = height * 0.7;
    const span = n > 1 ? Math.min(46, (y1 - y0) / (n - 1)) : 0;
    const start = height / 2 - (span * (n - 1)) / 2;
    list.forEach((node, i) => {
      node.x = x;
      node.y = start + i * span;
      node.labelPos = side;
      node.spacing = span;
      node.room = (side === "left" ? x : width - x) - 26;
    });
  }
}

function edgePath(center, node) {
  const { x: cx, y: cy } = center;
  const hw = 112, hh = 34;
  let sx, sy, c1, c2;
  if (node.side === "top" || node.side === "bottom") {
    const dir = node.side === "top" ? -1 : 1;
    sx = cx + Math.max(-hw + 16, Math.min(hw - 16, (node.x - cx) * 0.3));
    sy = cy + dir * hh;
    const mid = Math.abs(node.y - sy) * 0.55;
    c1 = [sx, sy + dir * mid];
    c2 = [node.x, node.y - dir * mid];
  } else {
    const dir = node.side === "left" ? -1 : 1;
    sx = cx + dir * hw;
    sy = cy + Math.max(-hh + 10, Math.min(hh - 10, (node.y - cy) * 0.25));
    const mid = Math.abs(node.x - sx) * 0.5;
    c1 = [sx + dir * mid, sy];
    c2 = [node.x - dir * mid, node.y];
  }
  return `M${sx.toFixed(1)},${sy.toFixed(1)} C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${node.x.toFixed(1)},${node.y.toFixed(1)}`;
}

function nodeRadius(node) {
  return node.more ? 13 : 6 + Math.min(5, Math.log2((node.degree || 1) + 1));
}

function drawShape(g, node, r) {
  if (node.more) return svg("circle", { r, class: "shape" }, g);
  if (isPerson(node.type)) return svg("circle", { r, class: "shape" }, g);
  if (isAuthority(node.type)) return svg("path", { d: `M0,${-r - 1} L${r + 1},0 L0,${r + 1} L${-r - 1},0Z`, class: "shape" }, g);
  return svg("rect", { x: -r, y: -r, width: 2 * r, height: 2 * r, rx: 3, class: "shape" }, g);
}

function labelFor(g, node, r) {
  const maxChars = node.labelPos === "left" || node.labelPos === "right" ? Math.min(22, Math.floor((node.room || 170) / 7.4)) : Math.max(7, Math.floor((node.spacing || 120) / 7.8));
  const text = node.more ? `+${node.count} khác` : truncate(node.name, maxChars);
  let x = 0, y = 0, anchor = "middle";
  switch (node.labelPos) {
    case "left": x = -r - 8; y = 4; anchor = "end"; break;
    case "right": x = r + 8; y = 4; anchor = "start"; break;
    case "above": y = -r - 8; break;
    default: y = r + 15;
  }
  if (node.more) { x = 0; y = 4; anchor = "middle"; }
  const t = svg("text", { x, y, "text-anchor": anchor, class: "label" }, g);
  t.textContent = node.more ? `+${node.count}` : text;
  // a small role line under the name on the sides (left/right), where there is room
  if (!node.more && (node.labelPos === "left" || node.labelPos === "right") && (node.spacing || 99) >= 30) {
    const sub = svg("text", { x, y: y + 13, "text-anchor": anchor, class: "sub" }, g);
    sub.textContent = truncate(roleFromCenter(node.primary) + (node.status === "past" ? " · đã thôi" : ""), 26);
  }
  return t;
}

/** Up to maxLines lines of at most width characters, the last one truncated. */
function wrap(text, width, maxLines) {
  const words = String(text || "").split(/\s+/), lines = [];
  let line = "";
  for (const word of words) {
    if (line && (line + " " + word).length > width) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  if (lines.length <= maxLines) return lines;
  return [...lines.slice(0, maxLines - 1), truncate(lines.slice(maxLines - 1).join(" "), width)];
}

export class StructureDiagram {
  constructor(container, { onOpen, onSelect, cap = 8, showSideLabels = true, width = 1000, height = 640 } = {}) {
    this.container = container;
    this.onOpen = onOpen;
    this.onSelect = onSelect;
    this.cap = cap;
    this.height = height;
    this.width = width;
    this.showSideLabels = showSideLabels;
    this.expanded = {};
    this.positions = new Map();
    this.root = svg("svg", { viewBox: `0 0 ${width} ${height}`, role: "img" });
    container.append(this.root);
    this.layer = null;
    this.selected = null;
    this.focusFam = null;
  }

  /** Draw data; when the previous drawing shares nodes with this one, slide them instead of redrawing. */
  render(data, { reset = true } = {}) {
    if (reset && this.data?.node?.node_id !== data.node.node_id) this.expanded = {};
    this.data = data;
    const lay = layout(data, { expanded: this.expanded, cap: this.cap, width: this.width, height: this.height });
    this.lay = lay;
    this.root.setAttribute("aria-label", `Sơ đồ quan hệ của ${data.node.name}: ${data.relations.length} quan hệ`);
    const motion = !reducedMotion();
    const previous = this.positions;
    const old = this.layer;
    const moving = motion && old && previous.size > 0;
    const layer = svg("g", { class: "dg-layer" });
    const edgeG = svg("g", { class: "dg-edges" }, layer);
    const nodeG = svg("g", { class: "dg-nodes" }, layer);
    if (this.showSideLabels) this.drawSideLabels(layer, lay, data.node.entity_type);
    this.root.append(layer);
    this.layer = layer;
    this.nodeEls = new Map();
    this.edgeEls = new Map();

    const animations = [];
    const shared = new Set();
    // ---- edges
    lay.nodes.forEach((node, i) => {
      if (node.more) return;
      const fam = node.family;
      const path = svg("path", { d: edgePath(lay.center, node), class: `dg-edge fam-${fam} ${node.status === "past" ? "past" : ""} ${["planned", "alleged", "unknown"].includes(node.status) ? "planned" : ""}` }, edgeG);
      const hit = svg("path", { d: path.getAttribute("d"), class: "dg-hit" }, edgeG);
      hit.addEventListener("click", () => this.select(node.id));
      hit.addEventListener("mouseenter", (e) => this.hover(node, e));
      hit.addEventListener("mousemove", (e) => this.moveTip(node, e));
      hit.addEventListener("mouseleave", () => this.unhover());
      this.edgeEls.set(node.id, path);
      if (motion) {
        const length = path.getTotalLength();
        const delay = (moving ? 420 : 160) + SIDE_ORDER[node.side] * 110 + (i % 14) * 32;
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = `${length}`;
        const a = path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
          { duration: 460, delay, easing: "cubic-bezier(.3,.6,.2,1)", fill: "forwards" });
        a.onfinish = () => { path.style.strokeDasharray = ""; path.style.strokeDashoffset = ""; a.cancel(); };
        node.revealAt = delay + 300;
        animations.push(a);
      }
    });
    // ---- nodes
    for (const node of lay.nodes) {
      const outer = svg("g", { class: `dg-node fam-${node.family || "lead"} ${node.more ? "more" : ""}` }, nodeG);
      outer.style.transform = `translate(${node.x}px, ${node.y}px)`;
      const inner = svg("g", {}, outer);
      inner.style.transformOrigin = "0px 0px";
      const r = nodeRadius(node);
      drawShape(inner, node, r);
      const label = labelFor(inner, node, r);
      if (!node.more) for (const t of inner.querySelectorAll("text")) this.fit(t, node.x);
      outer.setAttribute("tabindex", "0");
      outer.setAttribute("role", "button");
      outer.setAttribute("aria-label", node.more ? `Hiện thêm ${node.count} thực thể` : `${node.name}: ${node.rels.map((rr) => roleFromCenter(rr)).join(", ")}`);
      outer.addEventListener("click", () => (node.more ? this.expand(node.side) : this.select(node.id, true)));
      outer.addEventListener("dblclick", () => !node.more && this.onOpen?.(node.id));
      outer.addEventListener("keydown", (e) => {
        if (e.key === "Enter") node.more ? this.expand(node.side) : this.onOpen?.(node.id);
        if (e.key === " ") { e.preventDefault(); if (!node.more) this.select(node.id); }
      });
      if (!node.more) {
        outer.addEventListener("mouseenter", (e) => { this.hover(node, e); prefetchEntity(node.id); });
        outer.addEventListener("mousemove", (e) => this.moveTip(node, e));
        outer.addEventListener("mouseleave", () => { this.unhover(); cancelPrefetch(node.id); });
      }
      this.nodeEls.set(node.id, outer);
      if (!motion) continue;
      const from = previous.get(node.id);
      if (moving && from) {
        shared.add(node.id);
        animations.push(outer.animate([{ transform: `translate(${from.x}px, ${from.y}px)` },
          { transform: `translate(${node.x}px, ${node.y}px)` }], { duration: 560, easing: "cubic-bezier(.4,0,.2,1)" }));
        label.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 420, fill: "backwards" });
      } else {
        const at = node.revealAt ?? (moving ? 760 : 520);
        animations.push(inner.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
          { duration: 280, delay: at, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "backwards" }));
        label.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: at + 140, fill: "backwards" });
      }
    }
    // ---- centre card
    const c = lay.center;
    const centerG = svg("g", { class: "dg-center" }, nodeG);
    centerG.style.transform = `translate(${c.x}px, ${c.y}px)`;
    const centerInner = svg("g", {}, centerG);
    centerInner.style.transformOrigin = "0px 0px";
    svg("rect", { x: -112, y: -34, width: 224, height: 68, rx: 12 }, centerInner);
    const sub0 = wrap(c.name, 24, 2).length > 1 ? 9 : 0;
    const lines = wrap(c.name, 24, 2);
    const top = (c.ticker ? -2 : 5) - (lines.length - 1) * 9;
    lines.forEach((line, i) => {
      const title = svg("text", { x: 0, y: top + i * 18, "text-anchor": "middle" }, centerInner);
      title.textContent = line;
    });
    const sub = svg("text", { x: 0, y: 17 + sub0, "text-anchor": "middle", class: "sub" }, centerInner);
    sub.textContent = c.ticker ? `Mã CK ${c.ticker} · ${TYPE_LABEL[c.type] || ""}` : "";
    if (motion) {
      const from = previous.get(c.id);
      if (moving && from) {
        animations.push(centerG.animate([{ transform: `translate(${from.x}px, ${from.y}px)` },
          { transform: `translate(${c.x}px, ${c.y}px)` }], { duration: 560, easing: "cubic-bezier(.4,0,.2,1)" }));
        centerInner.animate([{ transform: "scale(.35)", opacity: .4 }, { transform: "scale(1)", opacity: 1 }],
          { duration: 560, easing: "cubic-bezier(.4,0,.2,1)" });
      } else {
        centerInner.animate([{ transform: "scale(.86)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
          { duration: 320, easing: "cubic-bezier(.3,1.3,.5,1)", fill: "backwards" });
      }
    }
    // ---- previous drawing: shared nodes vanish at once (they live on in the new layer), the rest fades
    if (old) {
      if (motion) {
        for (const el of old.querySelectorAll(".dg-node, .dg-center")) {
          if (el.dataset.id && (shared.has(el.dataset.id) || el.dataset.id === c.id)) el.style.opacity = "0";
        }
        old.style.pointerEvents = "none";
        old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out", fill: "forwards" })
          .onfinish = () => old.remove();
      } else {
        old.remove();
      }
    }
    for (const [id, el] of this.nodeEls) el.dataset.id = id;
    centerG.dataset.id = c.id;
    this.positions = new Map([[c.id, { x: c.x, y: c.y }], ...lay.nodes.filter((n) => !n.more).map((n) => [n.id, { x: n.x, y: n.y }])]);
    // crop empty bands (a person usually has nothing above), sliding the frame when moving between entities
    const ys = [c.y - 50, c.y + 50, ...lay.nodes.map((n) => n.y)];
    const y0 = lay.counts.top ? 0 : Math.max(0, Math.min(...ys) - 60);
    const y1 = lay.counts.bottom ? this.height : Math.min(this.height, Math.max(...ys) + 60);
    this.frameTo(y0, y1 - y0, moving);
    if (this.focusFam) this.focusFamily(this.focusFam);
    if (this.selected && this.nodeEls.has(this.selected)) this.markSelected(this.selected);
    else this.selected = null;
    return lay;
  }

  frameTo(y, h, animate) {
    cancelAnimationFrame(this.frameAnim);
    const from = this.box || { y, h };
    this.box = { y, h };
    const set = (yy, hh) => this.root.setAttribute("viewBox", `0 ${yy.toFixed(1)} ${this.width} ${hh.toFixed(1)}`);
    if (!animate || (from.y === y && from.h === h)) { set(y, h); return; }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 520), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      set(from.y + (y - from.y) * e, from.h + (h - from.h) * e);
      if (t < 1) this.frameAnim = requestAnimationFrame(step);
    };
    this.frameAnim = requestAnimationFrame(step);
  }

  /** Shorten a label until it lies inside the drawing (measured, not guessed: long names near an edge spill out). */
  fit(text, x) {
    const margin = this.showSideLabels ? 30 : 6;   // room for the vertical side titles
    const inside = () => {
      const box = text.getBBox();
      return x + box.x >= margin && x + box.x + box.width <= this.width - margin;
    };
    let content = text.textContent;
    if (!content || inside()) return;
    while (content.length > 4 && !inside()) {
      content = content.replace(/…$/, "").slice(0, -1).trimEnd() + "…";
      text.textContent = content;
    }
  }

  drawSideLabels(layer, lay, centerType) {
    const titles = sideTitles(centerType);
    const w = this.width, mid = lay.center.y;
    // top/bottom titles sit on the edge of the drawing; left/right ones run vertically along the border, clear of edges
    const spots = { top: [w / 2, 22, 0], bottom: [w / 2, this.height - 10, 0], left: [14, mid, -90], right: [w - 14, mid, 90] };
    for (const side of SIDES) {
      if (!lay.counts[side]) continue;
      const [x, y, angle] = spots[side];
      const t = svg("text", { x, y, "text-anchor": "middle", class: "dg-side-label",
        transform: angle ? `rotate(${angle} ${x} ${y})` : null }, layer);
      t.textContent = `${titles[side]} · ${lay.counts[side]}`;
    }
  }

  expand(side) {
    this.expanded = { ...this.expanded, [side]: true };
    this.render(this.data, { reset: false });
  }

  hover(node, event) {
    this.layer.classList.add("focusing");
    this.nodeEls.get(node.id)?.classList.add("on", "hot");
    this.edgeEls.get(node.id)?.classList.add("on");
    this.moveTip(node, event);
  }
  moveTip(node, event) {
    const lines = node.rels.slice(0, 5).map((r) => `<li>${esc(roleFromCenter(r))} <span style="opacity:.7">· ${esc(statusLabel(r))}</span></li>`).join("");
    const more = node.rels.length > 5 ? `<li>… và ${node.rels.length - 5} quan hệ khác</li>` : "";
    const articles = node.rels.reduce((s, r) => s + (r.article_count || 0), 0);
    showTip(`<b>${esc(node.name)}</b>${node.ticker ? ` <span style="opacity:.7">· ${esc(node.ticker)}</span>` : ""}
      <ul>${lines}${more}</ul><div class="tip-sub">${articles} bài báo · bấm để xem bằng chứng, bấm đúp để mở hồ sơ</div>`,
    event.clientX, event.clientY);
  }
  unhover() {
    hideTip();
    if (!this.layer) return;
    for (const el of this.layer.querySelectorAll(".on, .hot")) el.classList.remove("on", "hot");
    if (this.focusFam) this.focusFamily(this.focusFam);
    else this.layer.classList.remove("focusing");
    if (this.selected) this.markSelected(this.selected);
  }

  /** Dim everything but one relation family (legend hover). */
  focusFamily(fam) {
    this.focusFam = fam;
    if (!this.layer) return;
    for (const el of this.layer.querySelectorAll(".on")) el.classList.remove("on");
    if (!fam) { this.layer.classList.remove("focusing"); return; }
    this.layer.classList.add("focusing");
    for (const node of this.lay.nodes) {
      if (node.more || !node.families.includes(fam)) continue;
      this.nodeEls.get(node.id)?.classList.add("on");
      this.edgeEls.get(node.id)?.classList.add("on");
    }
  }

  select(id, fromNode = false) {
    this.markSelected(id);
    const node = this.lay.nodes.find((n) => n.id === id);
    if (node) this.onSelect?.(node, { fromNode });
  }
  markSelected(id) {
    this.selected = id;
    for (const el of this.root.querySelectorAll(".dg-edge.selected")) el.classList.remove("selected");
    this.edgeEls?.get(id)?.classList.add("selected");
  }

  /** Selecting a relation from outside (a table row): show it even if it sits in the "+N" group. */
  reveal(id) {
    const entry = this.lay.nodes.find((n) => n.id === id);
    if (entry) { this.markSelected(id); return; }
    const rel = this.data.relations.find((r) => r.other_id === id);
    if (!rel) return;
    const group = isBondLot(rel) && this.lay.nodes.find((n) => n.id === bondGroupId(this.data.node.node_id));
    if (group) { this.markSelected(group.id); return; }
    const side = sideOf(rel, this.data.node.entity_type);
    this.expanded = { ...this.expanded, [side]: true };
    this.render(this.data, { reset: false });
    this.markSelected(id);
  }
}

export { FAMILIES, PREDICATES, STATUS_LABEL };
