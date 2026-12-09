// Network overview: what the whole graph looks like, in words and a few bars, then one community at a time in
// WebGL. Layout is computed before drawing (seeded start + ForceAtlas2 iterations), so the same community always
// looks the same; nodes then grow out from the hub and edges appear ring by ring.
import Graph from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2";
import Sigma, { DEFAULT_STYLES } from "sigma";
import { layerFill, sdfCircle, sdfDiamond, sdfSquare } from "sigma/rendering";
import { api, getJSON, prefetchEntity } from "../api.js";
import { FAMILIES, FAMILY_ORDER, PREDICATES, esc, entityHref, familyOf, fmtDate, fmtDec, fmtNum, isAuthority, publisherName,
  reducedMotion, sentence, truncate, TYPE_LABEL, urlDate } from "../format.js";
import { $, $$, errorBlock, h, hideTip, progressDone, progressStart, showTip } from "../ui.js";

const FAM_HEX = { lead: "#2a62d4", own: "#0e9a7c", deal: "#c98a0b", partner: "#a3449a", legal: "#d2402f" };
const TYPE_HEX = { PERSON: "#b07a2a", BANK: "#0b6b55", ORGANIZATION: "#2a4c8f", BOND_ISSUE: "#7d8aa0", REGULATOR: "#9b2f22", GOVERNMENT_AGENCY: "#9b2f22" };

const SPECIAL = [
  { kind: "bridge", label: "Cầu nối", help: "Một quan hệ nối hai cụm khác nhau mà hai bên không có đối tác chung: bỏ nó đi thì hai bên cách nhau rất xa." },
  { kind: "interlock", label: "Người kết nối", help: "Một người giữ ghế ở các tổ chức thuộc những cụm vốn không liên hệ với nhau." },
  { kind: "multiplex", label: "Nhiều mặt", help: "Hai tổ chức gắn với nhau theo nhiều cách cùng lúc: sở hữu, tín dụng, hợp tác." },
  // "Sở hữu vòng" (kind=cycle) is hidden: the few cycles found rest on misread or reversed edges.
];

const RANKINGS = [
  { key: "companies", label: "Doanh nghiệp", help: "Xếp theo PageRank: mức được các thực thể quan trọng khác trỏ tới (sở hữu, lãnh đạo, công ty con)." },
  { key: "people", label: "Doanh nhân", help: "Xếp theo số quan hệ. Cá nhân chủ yếu có quan hệ đi ra (giữ chức, sở hữu) nên PageRank không phản ánh đúng mức kết nối." },
  { key: "authorities", label: "Cơ quan", help: "Xếp theo PageRank. Cơ quan quản lý đứng cao vì một cơ quan xử phạt hoặc khởi tố rất nhiều công ty." },
];

function rankingList(items) {
  return `<ol class="aside-list" style="counter-reset:none">${items.map((x, i) => `<li><span><span class="muted num" style="display:inline-block;width:22px">${i + 1}</span>
    <a href="${entityHref(x.node_id)}" data-id="${esc(x.node_id)}">${esc(truncate(x.name, 40))}</a>${x.ticker ? ` <span class="ticker">${esc(x.ticker)}</span>` : ""}</span>
    <span class="muted small num">${fmtNum(x.degree)} quan hệ</span></li>`).join("")}</ol>`;
}

function metricsHtml(m) {
  if (!m) return "";
  const sw = m.small_world;
  const core = m.k_core;
  const tile = (label, value, text) => `<div class="nm-tile"><div class="nm-label">${label}</div><div class="nm-value num">${value}</div><div class="nm-text">${text}</div></div>`;
  const tiles = [
    tile("Quy mô", `${fmtNum(m.nodes)} <small>thực thể</small>`,
      `${fmtNum(m.edges)} quan hệ · ${fmtNum(m.components)} thành phần liên thông, lớn nhất ${fmtNum(m.largest)} thực thể (${fmtDec(100 * m.largest / m.nodes, 0)}%)`),
  ];
  if (sw) {
    tiles.push(
      tile("Khoảng cách trung bình", `${fmtDec(sw.mean_path, 1)} <small>bước</small>`,
        `Mạng ngẫu nhiên cùng kích thước cần ${fmtDec(sw.random_mean_path, 1)} bước · ${fmtDec(100 * sw.within_6, 0)}% cặp thực thể nối được trong ≤ 6 bước`),
      tile("Thế giới nhỏ", `S ≈ ${fmtDec(sw.s, 0)}`,
        `Tỷ lệ tam giác gấp ${fmtDec(sw.clustering_ratio, 0)} lần mạng ngẫu nhiên, đường đi ngắn hơn; S &gt; 1 nên mạng có tính thế giới nhỏ (Humphries &amp; Gurney, 2008)`));
  }
  tiles.push(tile("Hạt nhân (k-core)", `k = ${fmtNum(core.max_core)}`,
    `Lõi sâu nhất gồm ${fmtNum(core.counts[String(core.max_core)])} thực thể, mỗi bên nối với ít nhất ${fmtNum(core.max_core)} bên khác trong lõi`));
  const hops = sw ? Object.entries(sw.hops).map(([d, p]) => [Number(d), p]).filter(([d]) => d <= 14) : [];
  const maxP = Math.max(...hops.map(([, p]) => p), 0.01);
  const chart = hops.length ? `<div class="nm-hops" role="img" aria-label="Tỷ lệ cặp thực thể theo số bước ngắn nhất">
    ${hops.map(([d, p]) => `<div class="nm-col${d <= 6 ? " in6" : ""}" title="${d} bước: ${fmtDec(100 * p, 1)}% cặp"><div class="nm-bar" style="height:${(p / maxP) * 100}%"></div><span>${d}</span></div>`).join("")}
  </div><p class="small muted" style="margin-top:6px">Tỷ lệ cặp thực thể theo số bước ngắn nhất (tô đậm: trong 6 bước). Tính trên thành phần liên thông lớn nhất, lấy mẫu ${fmtNum(sw.sources)} điểm xuất phát. Mạng ngẫu nhiên: trung bình ${fmtNum(sw.trials)} lần tạo cho khoảng cách, ${fmtNum(sw.clustering_trials || sw.trials)} lần cho tỷ lệ tam giác.</p>` : "";
  const members = core.members.map((x) => `<a class="chip" href="${entityHref(x.node_id)}" data-id="${esc(x.node_id)}">${esc(truncate(x.name, 34))}</a>`).join("");
  const dist = Object.entries(core.counts).map(([k, n]) => `k = ${k}: ${fmtNum(n)}`).join(" · ");
  return `<section class="section" style="padding-top:8px"><div class="section-head"><div><h2>Chỉ số mạng</h2>
      <p>Đồ thị được so với mạng ngẫu nhiên có cùng số thực thể và số quan hệ để kiểm tra tính thế giới nhỏ; k-core tìm phần lõi kết nối dày nhất.</p></div></div>
    <div class="card nm-grid">${tiles.join("")}</div>
    <div class="two-col wide-left" style="margin-top:18px">
      <div><h3 class="nm-h3">Hai thực thể cách nhau bao nhiêu bước?</h3>${chart}</div>
      <div><h3 class="nm-h3">Hạt nhân của mạng (k = ${fmtNum(core.max_core)})</h3>
        <div class="nm-core">${members}</div>
        <p class="small muted" style="margin-top:8px">Số thực thể theo lõi: ${dist}.</p></div>
    </div></section>`;
}

function specialCard(item) {
  const link = (id, name) => `<a href="${entityHref(id)}" data-id="${esc(id)}">${esc(name)}</a>`;
  const title = item.kind === "interlock" ? link(item.person.node_id, item.person.name)
    : item.nodes.slice(0, 4).map((n) => link(n.node_id, truncate(n.name, 34))).join(item.kind === "cycle" ? " → " : " · ");
  const steps = item.edges.slice(0, 3).map((e) => {
    const ev = e.evidence;
    const date = ev ? urlDate(ev.source_url) : "";
    return `<li><div>${sentence(e, { html: true, link })}</div>${ev ? `<blockquote class="quote fam-${familyOf(e.predicate)}"><p>${esc(truncate(ev.evidence_text, 260))}</p>
      <footer><span>${esc(publisherName(ev.publisher))}</span>${date ? `<span>${esc(fmtDate(date))}</span>` : ""}
      <a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Đọc bài gốc ↗</a></footer></blockquote>` : ""}</li>`;
  }).join("");
  const pair = item.pair || [item.nodes[0]?.node_id, item.nodes.at(-1)?.node_id];
  return `<article class="card special-card fade-in"><div class="s-title">${title}</div>
    <ul class="s-reasons">${(item.reasons || []).slice(0, 2).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
    <ol class="steps">${steps}</ol>${item.edges.length > 3 ? `<p class="small muted">… và ${item.edges.length - 3} quan hệ khác.</p>` : ""}
    ${pair[0] && pair[1] ? `<a class="btn" style="margin-top:10px" href="#/quan-he?a=${encodeURIComponent(pair[0])}&b=${encodeURIComponent(pair[1])}&auth=1">Xem mọi đường giữa hai bên →</a>` : ""}
  </article>`;
}

function communityTitle(card) {
  const names = card.members.filter((m) => !isAuthority(m.entity_type)).slice(0, 2).map((m) => m.ticker || truncate(m.name, 22));
  const auth = card.members.find((m) => isAuthority(m.entity_type));
  if (auth && card.members.indexOf(auth) === 0) return `Quanh ${truncate(auth.name, 30)}`;
  return names.length ? `Nhóm ${names.join(" · ")}` : `Cụm ${card.community}`;
}

function predicateBars(predicates) {
  const max = Math.max(...predicates.map((p) => p.n));
  const sorted = [...predicates].sort((a, b) => FAMILY_ORDER.indexOf(familyOf(a.predicate)) - FAMILY_ORDER.indexOf(familyOf(b.predicate)) || b.n - a.n);
  return `<div class="bars">${sorted.map((p, i) => `<div class="bar-row fam-${familyOf(p.predicate)}" title="${esc(FAMILIES[familyOf(p.predicate)].label)}">
    <span>${esc(PREDICATES[p.predicate]?.role || p.predicate)}</span>
    <div class="track"><div class="fill" style="width:${(p.n / max) * 100}%;animation-delay:${i * 40}ms"></div></div><span class="val num">${fmtNum(p.n)}</span></div>`).join("")}</div>`;
}

function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function buildGraph(data) {
  const graph = new Graph({ type: "directed", multi: false });
  const nodes = [...data.nodes].sort((a, b) => b.incident_edges - a.incident_edges || a.id.localeCompare(b.id));
  const rand = seeded(nodes.length * 7919 + 17);
  const labelled = new Set(nodes.slice(0, 14).map((n) => n.id));
  nodes.forEach((n, i) => {
    const angle = rand() * Math.PI * 2, radius = 10 + Math.sqrt(i) * 6;
    graph.addNode(n.id, { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, name: n.name, entityType: n.type,
      label: truncate(n.name, 30), showLabel: labelled.has(n.id), color: TYPE_HEX[n.type] || "#6b7686",
      shape: n.type === "PERSON" ? "circle" : isAuthority(n.type) ? "diamond" : "square",
      baseSize: 3 + Math.min(12, Math.sqrt(n.incident_edges) * 1.6), size: 0.1 });
  });
  for (const e of data.edges) {
    if (!graph.hasNode(e.source) || !graph.hasNode(e.target) || e.source === e.target || graph.hasEdge(e.source, e.target)) continue;
    graph.addEdgeWithKey(e.uid, e.source, e.target, { predicate: e.predicate, color: FAM_HEX[familyOf(e.predicate)], size: 1, hidden: true });
  }
  const settings = { ...forceAtlas2.inferSettings(graph), barnesHutOptimize: graph.order > 200, gravity: 1.2, scalingRatio: 6, slowDown: 3 };
  forceAtlas2.assign(graph, { iterations: 260, settings });
  return { graph, hub: nodes[0]?.id };
}

class CommunityView {
  constructor(container, status) {
    this.container = container;
    this.status = status;
    this.renderer = null;
    this.hovered = null;
  }

  kill() {
    cancelAnimationFrame(this.frame);
    this.renderer?.kill();
    this.renderer = null;
  }

  show(data) {
    this.kill();
    const { graph, hub } = buildGraph(data);
    this.graph = graph;
    const renderer = new Sigma(graph, this.container, {
      primitives: { nodes: { shapes: [sdfCircle(), sdfSquare(), sdfDiamond()], layers: [layerFill()] } },
      customNodeState: { isActive: false }, customEdgeState: { isActive: false }, customGraphState: { focusing: false },
      styles: {
        nodes: [DEFAULT_STYLES.nodes, { color: { attribute: "color" }, size: { attribute: "size" }, shape: { attribute: "shape" },
          label: { attribute: "label" }, labelColor: "#14243b", labelFont: "Be Vietnam Pro", labelSize: 12,
          backdropColor: "rgba(255,255,255,0.92)", backdropCornerRadius: 5, backdropBorderColor: "#bfd2e4", backdropBorderWidth: 1 },
        { when: (attrs, item) => !attrs.showLabel && !item.isHovered && !item.isActive, then: { labelVisibility: "hidden" } },
        { when: (_a, item, all) => all.focusing && !item.isActive, then: { opacity: 0.15, labelVisibility: "hidden" } },
        { whenState: "isActive", then: { depth: "topNodes" } }],
        edges: [DEFAULT_STYLES.edges, { color: { attribute: "color" }, size: { attribute: "size" }, opacity: 0.55 },
        { when: (_a, item, all) => all.focusing && !item.isActive, then: { opacity: 0.05 } },
        { whenState: "isActive", then: { opacity: 1, size: 2, depth: "topEdges" } }],
      },
      settings: { renderLabels: true, itemSizesReference: "screen", labelDensity: 0.6, labelRenderedSizeThreshold: 6,
        enableEdgeEvents: false, minCameraRatio: 0.05, maxCameraRatio: 4, stagePadding: 40 },
    });
    this.renderer = renderer;
    renderer.on("enterNode", ({ node, event }) => { this.focus(node); this.tip(node, event); prefetchEntity(node); });
    renderer.on("leaveNode", () => { this.focus(null); hideTip(); });
    renderer.on("clickNode", ({ node }) => { hideTip(); location.hash = entityHref(node); });
    this.reveal(hub);
  }

  tip(node, event) {
    const a = this.graph.getNodeAttributes(node);
    const kinds = {};
    this.graph.forEachEdge(node, (_e, attrs) => { const f = familyOf(attrs.predicate); kinds[f] = (kinds[f] || 0) + 1; });
    const rect = this.container.getBoundingClientRect();
    showTip(`<b>${esc(a.name)}</b><div class="tip-sub">${esc(TYPE_LABEL[a.entityType] || "")} · ${this.graph.degree(node)} quan hệ trong cụm</div>
      <ul>${Object.entries(kinds).map(([f, n]) => `<li>${esc(FAMILIES[f].label)}: ${n}</li>`).join("")}</ul><div class="tip-sub">Bấm để mở hồ sơ</div>`,
    rect.left + (event?.x ?? 0), rect.top + (event?.y ?? 0));
  }

  focus(node) {
    const r = this.renderer, g = this.graph;
    if (!r) return;
    const active = new Set(node ? [node, ...g.neighbors(node)] : []);
    g.forEachNode((id) => r.setNodeState(id, { isActive: active.has(id) }));
    g.forEachEdge((id, _a, s, t) => r.setEdgeState(id, { isActive: Boolean(node && (s === node || t === node)) }));
    r.setGraphState({ focusing: Boolean(node) });
    r.refresh({ skipIndexation: true });
  }

  /** Grow nodes outward from the hub by graph distance, then show edges ring by ring. */
  reveal(hub) {
    const g = this.graph;
    const ring = new Map();
    if (hub) {
      ring.set(hub, 0);
      const queue = [hub];
      while (queue.length) {
        const id = queue.shift();
        for (const nb of g.neighbors(id)) if (!ring.has(nb)) { ring.set(nb, ring.get(id) + 1); queue.push(nb); }
      }
    }
    const maxRing = Math.max(1, ...ring.values());
    g.forEachNode((id) => { if (!ring.has(id)) ring.set(id, maxRing + 1); });
    const final = () => {
      g.forEachNode((id, a) => g.setNodeAttribute(id, "size", a.baseSize));
      g.forEachEdge((id) => g.setEdgeAttribute(id, "hidden", false));
    };
    if (reducedMotion()) { final(); this.status.textContent = `${g.order} thực thể · ${g.size} quan hệ`; return; }
    const perRing = 170, grow = 320;
    const total = (maxRing + 1) * perRing + grow + 200;
    const start = performance.now();
    const tick = (now) => {
      const t = now - start;
      g.forEachNode((id, a) => {
        const local = Math.min(1, Math.max(0, (t - ring.get(id) * perRing) / grow));
        const eased = 1 - Math.pow(1 - local, 3);
        const size = Math.max(0.1, a.baseSize * eased);
        if (size !== a.size) g.setNodeAttribute(id, "size", size);
      });
      g.forEachEdge((id, a, s, tg) => {
        const show = t > Math.max(ring.get(s), ring.get(tg)) * perRing + grow * 0.6;
        if (a.hidden === show) g.setEdgeAttribute(id, "hidden", !show);
      });
      if (t < total) this.frame = requestAnimationFrame(tick);
      else { final(); this.status.textContent = `${g.order} thực thể · ${g.size} quan hệ · kéo để di chuyển, cuộn để phóng to`; }
    };
    this.status.textContent = "Đang dựng…";
    this.frame = requestAnimationFrame(tick);
  }
}

export async function mount(main, params) {
  const root = h(`<div class="page-network"><div class="container">
    <div class="page-head"><div class="eyebrow">Toàn cảnh mạng</div><h1>Mạng doanh nghiệp nhìn từ trên cao</h1>
      <p>Các loại quan hệ, những thực thể kết nối nhiều nhất, và các nhóm mà đồ thị tách ra. Chọn một nhóm để xem bên trong.</p></div>
    <div id="net-body"><div class="card" style="padding:18px"><div class="skel block"></div></div></div>
  </div></div>`);
  main.append(root);
  progressStart();
  let data;
  try { data = await api.network(); } catch (error) {
    progressDone();
    $("#net-body", root).replaceWith(errorBlock(error.message, () => location.reload()));
    return {};
  }
  progressDone();
  if (!root.isConnected) return {};
  const body = $("#net-body", root);
  const families = {};
  for (const p of data.predicates) families[familyOf(p.predicate)] = (families[familyOf(p.predicate)] || 0) + p.n;
  const rankings = data.rankings || { companies: data.hubs.slice(0, 10) };
  body.innerHTML = `${metricsHtml(data.metrics)}<section class="section" style="padding-top:8px"><div class="two-col wide-left">
      <div><div class="section-head"><div><h2>Các loại quan hệ</h2><p>Số quan hệ theo từng loại, nhóm theo màu.</p></div></div>${predicateBars(data.predicates)}</div>
      <div><div class="section-head"><div><h2>Xếp hạng ảnh hưởng</h2><p id="rank-help"></p></div></div>
        <div class="tabs" role="tablist" id="rank-tabs">${RANKINGS.filter((r) => rankings[r.key]).map((r, i) => `<button class="tab" role="tab" data-key="${r.key}" aria-selected="${i === 0}">${esc(r.label)}</button>`).join("")}</div>
        <div id="rank-list"></div></div>
    </div></section>
    <section class="section"><div class="section-head"><div><h2>Các nhóm trong mạng</h2>
      <p>Thuật toán phát hiện cộng đồng chia mạng thành những nhóm quan hệ dày đặc với nhau hơn với bên ngoài, thường là một tập đoàn cùng
        công ty con, lãnh đạo và cổ đông của nó.</p></div></div>
      <div class="community-grid" id="communities">${data.communities.map((c, i) => `<button class="card community-card fade-in" style="animation-delay:${i * 30}ms" data-c="${c.community}" aria-pressed="false">
        <div class="c-title">${esc(communityTitle(c))}</div>
        <div class="c-meta num">${fmtNum(c.nodes)} thực thể · ${fmtNum(c.edges)} quan hệ trong nhóm</div>
        <div class="c-members">${c.members.slice(0, 4).map((m) => esc(truncate(m.name, 28))).join(" · ")}</div>
        <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">${c.top_predicates.map((p) => `<span class="badge plain" style="background:var(--paper);color:var(--ink-2)">
          <span class="dot fam fam-${familyOf(p.predicate)}" style="width:7px;height:7px"></span>${esc(PREDICATES[p.predicate]?.role || p.predicate)}</span>`).join("")}</div></button>`).join("")}</div>
      <div class="card net-view" id="net-view" style="margin-top:18px">
        <div class="net-toolbar"><div class="net-caption" id="net-caption">Chọn một nhóm ở trên</div>
          <div class="net-caption" style="display:flex;gap:12px;font-size:12.5px">${["ORGANIZATION", "BANK", "PERSON", "GOVERNMENT_AGENCY"].map((t) =>
            `<span><span class="dot" style="background:${TYPE_HEX[t]};margin-right:5px;border-radius:${t === "PERSON" ? "50%" : "2px"}"></span>${esc(TYPE_LABEL[t])}</span>`).join("")}</div></div>
        <div class="sigma-container" id="sigma"></div><div class="net-status" id="net-status"></div></div>
    </section>
    <section class="section" id="special"><div class="section-head"><div><h2>Quan hệ đáng chú ý</h2>
      <p>Những liên kết khác thường mà cấu trúc mạng làm lộ ra, thay vì quan hệ hiển nhiên trong cùng một tập đoàn. Chỉ dùng
        quan hệ được xác nhận chéo hoặc trích bằng luật; cạnh khác thường cũng là loại dễ trích sai nhất, nên hãy đọc câu trích dẫn.</p></div></div>
      <div class="tabs" role="tablist" id="special-tabs">${SPECIAL.map((k, i) => `<button class="tab" role="tab" data-kind="${k.kind}" aria-selected="${i === 0}">${esc(k.label)}</button>`).join("")}</div>
      <p class="small muted" id="special-help" style="margin:-6px 0 14px"></p>
      <div class="special-grid" id="special-list"></div>
    </section>`;
  root.addEventListener("mouseover", (e) => { const el = e.target.closest("a[data-id]"); if (el) prefetchEntity(el.dataset.id); });
  function showRanking(key) {
    const spec = RANKINGS.find((r) => r.key === key) || RANKINGS[0];
    $$("#rank-tabs .tab", root).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.key === spec.key)));
    $("#rank-help", root).textContent = spec.help;
    $("#rank-list", root).innerHTML = rankingList(rankings[spec.key] || []);
  }
  $$("#rank-tabs .tab", root).forEach((b) => b.addEventListener("click", () => showRanking(b.dataset.key)));
  showRanking("companies");
  const view = new CommunityView($("#sigma", root), $("#net-status", root));
  let seq = 0;
  async function open(id, { scroll = true } = {}) {
    const card = data.communities.find((c) => c.community === id);
    $$(".community-card", root).forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.c) === id)));
    $("#net-caption", root).innerHTML = card ? `<b>${esc(communityTitle(card))}</b> · ${fmtNum(card.nodes)} thực thể${card.nodes > 260 ? ", hiện 260 thực thể kết nối nhiều nhất" : ""}` : "";
    if (scroll) $("#net-view", root).scrollIntoView({ behavior: "smooth", block: "center" });
    const mine = ++seq;
    $("#net-status", root).textContent = "Đang tải…";
    try {
      const sub = await api.community(id, 260);
      if (mine !== seq || !root.isConnected) return;
      view.show(sub);
    } catch (error) { $("#net-status", root).textContent = error.message; }
  }
  $$(".community-card", root).forEach((b) => b.addEventListener("click", () => {
    const id = Number(b.dataset.c);
    history.replaceState(null, "", `#/mang?c=${id}`);
    open(id);
  }));
  // ---- special relations
  let specialSeq = 0;
  async function showSpecial(kind) {
    const spec = SPECIAL.find((k) => k.kind === kind) || SPECIAL[0];
    $$("#special-tabs .tab", root).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.kind === spec.kind)));
    $("#special-help", root).textContent = spec.help;
    const list = $("#special-list", root);
    list.innerHTML = '<div class="card" style="height:180px"><div class="skel block"></div></div>'.repeat(2);
    const mine = ++specialSeq;
    try {
      const data = await getJSON(`/api/special?kind=${spec.kind}&include_llm=false`);
      if (mine !== specialSeq || !root.isConnected) return;
      $$("#special-tabs .tab", root).forEach((b) => {
        const n = data.counts?.[b.dataset.kind];
        b.textContent = `${SPECIAL.find((k) => k.kind === b.dataset.kind).label}${n != null ? ` · ${n}` : ""}`;
      });
      list.innerHTML = data.items.length ? data.items.slice(0, 8).map(specialCard).join("") : '<p class="muted">Không có kết quả.</p>';
    } catch (error) { list.innerHTML = `<p class="muted">Không tải được: ${esc(error.message)}</p>`; }
  }
  $$("#special-tabs .tab", root).forEach((b) => b.addEventListener("click", () => showSpecial(b.dataset.kind)));
  showSpecial(SPECIAL.some((k) => k.kind === params.special) ? params.special : "bridge");
  if (params.special) setTimeout(() => $("#special", root).scrollIntoView({ behavior: "smooth" }), 300);

  const initial = params.c != null ? Number(params.c) : (data.communities.find((c) => !isAuthority(c.members[0]?.entity_type)) || data.communities[0])?.community;
  if (initial != null) open(initial, { scroll: params.c != null && !params.special });
  return { unmount() { view.kill(); hideTip(); }, update(p) { if (p.c != null) open(Number(p.c)); return true; } };
}


