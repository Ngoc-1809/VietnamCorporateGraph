// Relation between two sides: shortest chains of relations, drawn step by step, each step with its evidence.
import { api, prefetchEntity } from "../api.js";
import { ICONS, PREDICATES, esc, entityHref, familyOf, fmtDate, fmtNum, publisherName, reducedMotion, sentence,
  statusLabel, statusOf, truncate, typeIcon } from "../format.js";
import { $, $$, h, progressDone, progressStart, searchBox, setTitle } from "../ui.js";

const NS = "http://www.w3.org/2000/svg";
const link = (id, name) => `<a href="${entityHref(id)}" data-id="${esc(id)}">${esc(name)}</a>`;

function chainSvg(path) {
  const n = path.nodes.length;
  const boxW = 168, gap = 150, height = 96;
  const width = n * boxW + (n - 1) * gap;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `-4 0 ${width + 8} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", path.nodes.map((x) => x.name).join(" → "));
  svg.style.maxWidth = `${Math.min(width, 1100)}px`;
  const x = (i) => i * (boxW + gap);
  let html = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,1 L9,5 L0,9z" fill="#6b7686"/></marker></defs>`;
  path.edges.forEach((e, i) => {
    const fam = familyOf(e.predicate);
    const x1 = x(i) + boxW, x2 = x(i + 1), y = 62;
    const forward = e.subject_id === path.nodes[i].node_id;
    const d = forward ? `M${x1 + 4},${y} L${x2 - 6},${y}` : `M${x2 - 4},${y} L${x1 + 6},${y}`;
    const label = PREDICATES[e.predicate]?.role || e.predicate;
    html += `<g class="fam-${fam}"><path class="c-edge" d="${d}" marker-end="url(#ah)" style="--i:${i}"/>
      <text class="c-label" x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle">${esc(label)}${statusOf(e) === "past" ? " (cũ)" : ""}</text></g>`;
  });
  path.nodes.forEach((node, i) => {
    const end = i === 0 || i === n - 1;
    html += `<g class="c-node ${end ? "end" : ""}" data-id="${esc(node.node_id)}" transform="translate(${x(i)},42)" style="--i:${i}">
      <rect width="${boxW}" height="40" rx="9"/><text x="${boxW / 2}" y="25" text-anchor="middle">${esc(truncate(node.name, 19))}</text>
      <title>${esc(node.name)}</title></g>`;
  });
  svg.innerHTML = html;
  if (!reducedMotion()) {
    $$(".c-node", svg).forEach((g, i) => g.animate([{ opacity: 0, transform: `translate(${x(i)}px,52px)` }, { opacity: 1, transform: `translate(${x(i)}px,42px)` }],
      { duration: 320, delay: 120 + i * 260, easing: "cubic-bezier(.3,1.2,.5,1)", fill: "backwards" }));
    $$(".c-edge", svg).forEach((p, i) => {
      const len = p.getTotalLength?.() || 150;
      p.style.strokeDasharray = `${len}`;
      p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 300, delay: 300 + i * 260, fill: "backwards" })
        .onfinish = () => { p.style.strokeDasharray = ""; };
    });
    $$(".c-label", svg).forEach((t, i) => t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 480 + i * 260, fill: "backwards" }));
  }
  svg.addEventListener("click", (e) => {
    const g = e.target.closest(".c-node");
    if (g) location.hash = entityHref(g.dataset.id);
  });
  return svg;
}

function stepHtml(e, nodes, detail) {
  const rel = { ...e, subject_name: nodes.get(e.subject_id)?.name, object_name: nodes.get(e.object_id)?.name,
    successor: detail?.superseded_by ? {} : null };
  const ev = detail?.evidence?.[0];
  return `<li><div>${sentence(rel, { html: true, link })} <span class="badge ${statusOf(rel) === "current" ? "current" : "past"}" style="margin-left:4px">${esc(statusLabel(rel))}</span></div>
    ${ev ? `<blockquote class="quote fam-${familyOf(e.predicate)}"><p>${esc(ev.evidence_text)}</p><footer><span>${esc(publisherName(ev.publisher))}</span>
      ${ev.date ? `<span>${esc(fmtDate(ev.date))}</span>` : ""}<span>${fmtNum(detail.article_count)} bài</span>
      <a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Đọc bài gốc ↗</a></footer></blockquote>` : ""}</li>`;
}

export async function mount(main, params) {
  const root = h(`<div class="page-relation"><div class="container">
    <div class="page-head"><div class="eyebrow">Tra quan hệ hai bên</div><h1>Hai bên liên quan với nhau thế nào?</h1>
      <p>Tìm những chuỗi quan hệ ngắn nhất giữa hai doanh nghiệp, cơ quan hoặc cá nhân. Mỗi bước trong chuỗi là một quan hệ có
        bài báo làm bằng chứng; chuỗi dài chỉ cho thấy hai bên ở gần nhau trong mạng, không phải là họ có giao dịch trực tiếp.</p></div>
    <div class="card">
      <div class="pair-form">
        <div><label>Bên thứ nhất</label><div id="slot-a"></div></div>
        <button class="swap" id="swap" title="Đổi chỗ" aria-label="Đổi chỗ hai bên">${ICONS.swap}</button>
        <div><label>Bên thứ hai</label><div id="slot-b"></div></div>
        <button class="btn primary" id="go" disabled>Tìm quan hệ</button>
      </div>
      <div class="pair-options">
        <label><input type="checkbox" id="opt-auth" checked> Không đi qua cơ quan nhà nước (tránh nối mọi công ty bị cùng một cơ quan xử phạt)</label>
        <label><input type="checkbox" id="opt-current"> Chỉ quan hệ hiện hành</label>
      </div>
    </div>
    <div id="result"></div>
  </div></div>`);
  main.append(root);
  const pick = { a: null, b: null };
  const result = $("#result", root);

  async function named(id) {
    if (!id) return null;
    try {
      const data = await api.entity(id);
      return { node_id: id, name: data.node.name, entity_type: data.node.entity_type };
    } catch { return null; }
  }
  function renderSlot(side) {
    const slot = $(`#slot-${side}`, root);
    slot.replaceChildren();
    if (pick[side]) {
      const chip = h(`<div class="picked">${typeIcon(pick[side].entity_type)}<span class="name">${esc(pick[side].name)}</span><button aria-label="Bỏ chọn">×</button></div>`);
      $("button", chip).addEventListener("click", () => { pick[side] = null; renderSlot(side); });
      slot.append(chip);
    } else {
      slot.append(searchBox({ placeholder: "Gõ tên hoặc mã cổ phiếu…", onPick: (item) => { pick[side] = item; renderSlot(side); submitIfReady(); } }));
    }
    $("#go", root).disabled = !(pick.a && pick.b);
  }
  function submitIfReady() {
    if (pick.a && pick.b) go();
  }
  function go() {
    const q = new URLSearchParams({ a: pick.a.node_id, b: pick.b.node_id });
    if (!$("#opt-auth", root).checked) q.set("auth", "1");
    if ($("#opt-current", root).checked) q.set("current", "1");
    const next = `#/quan-he?${q}`;
    if (location.hash === next) run(); else location.hash = next;
  }
  $("#go", root).addEventListener("click", go);
  $("#swap", root).addEventListener("click", () => { [pick.a, pick.b] = [pick.b, pick.a]; renderSlot("a"); renderSlot("b"); if (pick.a && pick.b) go(); });
  $("#opt-auth", root).addEventListener("change", () => pick.a && pick.b && go());
  $("#opt-current", root).addEventListener("change", () => pick.a && pick.b && go());
  root.addEventListener("mouseover", (e) => { const el = e.target.closest("[data-id]"); if (el) prefetchEntity(el.dataset.id); });

  let seq = 0;
  async function run() {
    if (!(pick.a && pick.b)) { result.innerHTML = examples(); return; }
    if (pick.a.node_id === pick.b.node_id) { result.innerHTML = '<div class="empty-state"><h3>Hai bên đang trùng nhau</h3><p>Chọn hai thực thể khác nhau.</p></div>'; return; }
    const mine = ++seq;
    setTitle(`${pick.a.name} và ${pick.b.name}`);
    result.innerHTML = `<div class="path-summary"><div class="skel" style="width:340px;height:22px"></div></div>
      <div class="card path-card"><div class="skel" style="height:96px"></div></div><div class="card path-card"><div class="skel" style="height:96px"></div></div>`;
    progressStart();
    let data;
    try {
      data = await api.relation(pick.a.node_id, pick.b.node_id, { excludeAuthorities: $("#opt-auth", root).checked, currentOnly: $("#opt-current", root).checked });
    } catch (error) {
      progressDone();
      if (mine === seq) result.innerHTML = `<div class="empty-state"><h3>Không tra được</h3><p>${esc(error.message)}</p></div>`;
      return;
    }
    if (mine !== seq || !root.isConnected) return;
    const uids = [...new Set(data.paths.flatMap((p) => p.edges.map((e) => e.edge_uid)))].slice(0, 40);
    let details = [];
    try { details = uids.length ? await api.edges(uids) : []; } catch { /* steps still show without quotes */ }
    progressDone();
    if (mine !== seq || !root.isConnected) return;
    const byUid = new Map(details.map((d) => [d.edge_uid, d]));
    if (!data.paths.length) {
      result.innerHTML = `<div class="empty-state"><h3>Không tìm thấy chuỗi quan hệ trong 5 bước</h3>
        <p>${esc(pick.a.name)} và ${esc(pick.b.name)} không nối với nhau trong đồ thị${$("#opt-auth", root).checked ? " khi bỏ qua cơ quan nhà nước. Thử bỏ dấu ô lọc ở trên" : ""}.
        Điều này chỉ có nghĩa là báo chí trong dữ liệu chưa nhắc tới mối liên hệ, không chứng minh là không có.</p></div>`;
      return;
    }
    const direct = data.shortest_hops === 1;
    result.innerHTML = `<div class="path-summary fade-in"><h2>${direct ? "Có quan hệ trực tiếp" : `Cách nhau ${data.shortest_hops} bước`}</h2>
      <span class="muted">${fmtNum(data.shortest_path_count)} chuỗi ngắn nhất · hiện ${data.paths.length} chuỗi tiêu biểu${data.same_community ? " · cùng một cụm trong mạng" : ""}</span></div>
      <div class="two-col"><div id="paths"></div><aside id="aside"></aside></div>`;
    const holder = $("#paths", result);
    data.paths.forEach((path, i) => {
      const nodes = new Map(path.nodes.map((n) => [n.node_id, n]));
      const card = h(`<section class="card path-card fade-in" style="animation-delay:${i * 80}ms">
        <div class="path-title"><b>Chuỗi ${i + 1}</b><span>${path.hops} bước</span></div>
        <div class="chain"></div><ol class="steps">${path.edges.map((e) => stepHtml(e, nodes, byUid.get(e.edge_uid))).join("")}</ol></section>`);
      $(".chain", card).append(chainSvg(path));
      holder.append(card);
    });
    const aside = $("#aside", result);
    const brokers = (data.brokers || []).filter((b) => b.node_id !== pick.a.node_id && b.node_id !== pick.b.node_id).slice(0, 8);
    const common = (data.common_neighbors || []).slice(0, 8);
    aside.innerHTML = `<div class="card" style="padding:16px">
      ${common.length ? `<h3 style="font-size:15px;margin-bottom:8px">Liên hệ trực tiếp với cả hai</h3><ul class="aside-list">${common.map((c) =>
        `<li>${link(c.node_id, c.name)}</li>`).join("")}</ul>` : ""}
      ${brokers.length ? `<h3 style="font-size:15px;margin:${common.length ? "16px" : 0} 0 8px">Trung gian hay gặp</h3>
        <p class="small muted" style="margin-bottom:6px">Thực thể nằm trên nhiều chuỗi ngắn nhất.</p><ul class="aside-list">${brokers.map((b) =>
        `<li>${link(b.node_id, b.name)}<span class="muted small num">${b.paths} chuỗi</span></li>`).join("")}</ul>` : ""}
      <h3 style="font-size:15px;margin:16px 0 6px">Cách đọc</h3>
      <p class="small" style="color:var(--ink-2)">Mũi tên đi từ chủ thể tới đối tượng của quan hệ, ví dụ cổ đông → công ty. Chuỗi xếp theo độ dài rồi theo
        số bài báo ủng hộ. Hai bên ở gần nhau không có nghĩa là có giao dịch hay lợi ích chung.</p>
      <a class="btn accent" style="margin-top:12px;width:100%;justify-content:center" href="#/tro-ly?q=${encodeURIComponent(`${pick.a.name} và ${pick.b.name} có liên quan gì không?`)}">${ICONS.chat}Hỏi trợ lý về cặp này</a>
    </div>`;
  }

  function examples() {
    return `<div class="empty-state"><h3>Chọn hai bên để bắt đầu</h3><p>Ví dụ:</p><div class="examples">
      <a class="chip" href="#/quan-he?a=org%3Avingroup&b=org%3Aa-chau">Vingroup ↔ ACB</a>
      <a class="chip" href="#/quan-he?a=org%3Amasan&b=org%3Aky-thuong-viet-nam">Masan ↔ Techcombank</a>
      <a class="chip" href="#/quan-he?a=org%3Afpt&b=org%3Aquan-doi">FPT ↔ MB</a></div></div>`;
  }

  async function apply(p) {
    const [a, b] = await Promise.all([named(p.a), named(p.b)]);
    if (!root.isConnected) return;
    pick.a = a; pick.b = b;
    $("#opt-auth", root).checked = p.auth !== "1";
    $("#opt-current", root).checked = p.current === "1";
    renderSlot("a"); renderSlot("b");
    await run();
  }
  await apply(params);
  return { async update(p) { await apply(p); return true; } };
}
