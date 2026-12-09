// Entity tear sheet (company, bank, authority, person): header, KPIs, structure diagram, evidence panel,
// relation tables by family, timeline. Moving to another entity keeps the diagram and slides shared nodes.
import { api, cached, prefetchEntity } from "../api.js";
import { StructureDiagram, isBondLot, sideTitles } from "../diagram.js";
import { FAMILIES, FAMILY_ORDER, ICONS, PREDICATES, bondRate, bondSize, bondTerm, esc, entityHref, familyOf, fmtDate, fmtDec, fmtNum, isAuthority, isPerson,
  publisherName, roleFromCenter, sentence, statusLabel, statusOf, truncate, typeIcon, TYPE_LABEL } from "../format.js";
import { $, $$, errorBlock, h, progressDone, progressStart, setTitle } from "../ui.js";

const BADGE = { current: "current", past: "past", planned: "planned", alleged: "alleged", unknown: "past" };
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);
const link = (id, name) => `<a href="${entityHref(id)}" data-id="${esc(id)}">${esc(name)}</a>`;

function dateRange(rel) {
  const a = fmtDate(rel.first_date), b = fmtDate(rel.last_date);
  if (!a && !b) return "–";
  return a === b ? a : `${a} – ${b}`;
}

function statusCell(rel) {
  const s = statusOf(rel);
  let html = `<span class="badge ${BADGE[s]}">${esc(statusLabel(rel))}</span>`;
  if (rel.successor) html += `<div class="small muted" style="margin-top:4px">Người được bầu/bổ nhiệm thay: ${link(rel.successor.node_id, rel.successor.name)}</div>`;
  return html;
}

function identityBadge(status) {
  if (status === "VERIFIED") return '<span class="badge verified" title="Khớp với danh mục doanh nghiệp niêm yết">Đã xác minh danh tính</span>';
  if (status === "ARTICLE_GROUNDED") return '<span class="badge grounded" title="Danh tính dựa trên cách bài báo nêu tên đầy đủ">Danh tính theo bài báo</span>';
  return '<span class="badge past" title="Chưa đủ căn cứ định danh">Danh tính tạm</span>';
}

/** Emphasise the two names inside an evidence sentence. */
function markNames(text, names) {
  let out = esc(text);
  for (const name of names.filter((n) => n && n.length > 2)) {
    const safe = esc(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(safe, "gi"), (m) => `<b>${m}</b>`);
  }
  return out;
}

function quoteHtml(ev, rel, center) {
  const fam = familyOf(rel.predicate);
  return `<blockquote class="quote fam-${fam}"><p>${markNames(ev.evidence_text, [rel.other_name, center])}</p>
    <footer><span>${esc(publisherName(ev.publisher))}</span>${ev.date ? `<span>${esc(fmtDate(ev.date))}</span>` : ""}
    <a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Đọc bài gốc ↗</a></footer></blockquote>`;
}

// ------------------------------------------------------------------ summary in words
function names(list, n = 3) {
  const shown = list.slice(0, n).map((r) => link(r.other_id, r.other_name));
  const more = list.length > n ? ` và ${list.length - n} người/bên khác` : "";
  return shown.join(", ") + more;
}
function summary(data) {
  const node = data.node, rels = data.relations;
  const now = (pred, centerIs) => rels.filter((r) => r.predicate === pred && r.center_is === centerIs && statusOf(r) === "current")
    .sort((a, b) => (b.last_date || "").localeCompare(a.last_date || "") || b.article_count - a.article_count);
  const parts = [];
  if (isPerson(node.entity_type)) {
    const seats = rels.filter((r) => familyOf(r.predicate) === "lead" && r.center_is === "subject");
    const current = seats.filter((r) => statusOf(r) === "current"), past = seats.filter((r) => statusOf(r) === "past");
    if (current.length) parts.push(`Theo báo chí, ${esc(node.name)} hiện là ${current.slice(0, 3).map((r) =>
      `${esc(lowerFirst(PREDICATES[r.predicate].role))} ${link(r.other_id, r.other_name)}`).join("; ")}${current.length > 3 ? `; và ${current.length - 3} vị trí khác` : ""}.`);
    if (past.length) parts.push(`Từng giữ: ${past.slice(0, 3).map((r) => `${esc(lowerFirst(PREDICATES[r.predicate].role))} ${link(r.other_id, r.other_name)}`).join("; ")}.`);
    const holds = rels.filter((r) => r.predicate === "OWNS_SHARES_IN" && r.center_is === "subject");
    if (holds.length) parts.push(`Sở hữu cổ phần tại ${names(holds)}.`);
  } else if (isAuthority(node.entity_type)) {
    const counts = data.predicate_counts || {};
    const sanctions = counts.SANCTIONED_BY || 0, cases = counts.PROSECUTED_BY || 0;
    const what = [sanctions && `xử phạt ${fmtNum(sanctions)} doanh nghiệp hoặc cá nhân`, cases && `khởi tố/truy tố ${fmtNum(cases)} trường hợp`].filter(Boolean);
    parts.push(what.length ? `Theo báo chí, ${esc(node.name)} đã ${what.join(" và ")}.` : `${esc(node.name)} có ${fmtNum(data.total)} quan hệ trong đồ thị.`);
  } else {
    const chairs = now("CHAIR_OF", "object"), ceos = now("CEO_OF", "object");
    if (chairs.length) parts.push(`Chủ tịch theo bài báo gần nhất: ${names(chairs, 2)}.`);
    if (ceos.length) parts.push(`Tổng giám đốc: ${names(ceos, 2)}.`);
    if (chairs.length > 1) parts.push('<span class="muted">Có nhiều hơn một chủ tịch được ghi nhận là đương nhiệm; có thể do bài báo thuộc các thời điểm khác nhau hoặc nhầm công ty cùng tên.</span>');
    const parents = rels.filter((r) => (r.predicate === "SUBSIDIARY_OF" && r.center_is === "subject"));
    const owners = rels.filter((r) => r.predicate === "OWNS_SHARES_IN" && r.center_is === "object").sort((a, b) => b.article_count - a.article_count);
    if (parents.length) parts.push(`Là công ty con của ${names(parents, 2)}.`);
    if (owners.length) parts.push(`Cổ đông được nhắc: ${names(owners)}.`);
    const subs = rels.filter((r) => (r.predicate === "SUBSIDIARY_OF" && r.center_is === "object") || (r.predicate === "OWNS_SHARES_IN" && r.center_is === "subject"));
    if (subs.length) parts.push(`Nắm vốn hoặc là công ty mẹ của ${fmtNum(new Set(subs.map((r) => r.other_id)).size)} doanh nghiệp.`);
  }
  const lots = groupLots(rels);
  if (lots.length) {
    const done = lots.filter((g) => g.rels[0].factual_status !== "PLANNED"), planned = lots.length - done.length;
    const vnd = done.map((g) => g.bond).filter((b) => b && b.currency === "VND" && b.amount != null);
    const total = vnd.reduce((s, b) => s + b.amount, 0);
    parts.push(`Báo chí ghi nhận ${fmtNum(done.length)} lô trái phiếu đã phát hành${vnd.length ? ` (${vnd.length} lô có quy mô, tổng ${bondSize({ amount: total, currency: "VND" })})` : ""}${planned ? ` và ${fmtNum(planned)} kế hoạch phát hành` : ""}; xem mục Trái phiếu.`);
  }
  if (node.entity_type === "BOND_ISSUE" && node.bond) parts.unshift(bondFacts(node.bond));
  const legal = isAuthority(node.entity_type) ? 0 : famCount(data, "legal");
  if (legal) parts.push(`Có ${fmtNum(legal)} quan hệ pháp lý (xử phạt, khởi tố/truy tố) được báo chí nhắc; xem mục Pháp lý.`);
  if (!parts.length) parts.push(`${esc(node.name)} có ${fmtNum(data.total)} quan hệ trong đồ thị.`);
  return parts.map((p) => `<p>${p}</p>`).join("");
}

function bondFacts(b) {
  const rows = [["Mã trái phiếu", b.code], ["Quy mô", b.amount != null && bondSize(b)], ["Mệnh giá", b.face_value != null && bondSize({ amount: b.face_value, currency: b.currency })],
    ["Kỳ hạn", b.term_months && bondTerm(b)], ["Lãi suất", b.rate != null && bondRate(b)], ["Ngày phát hành", b.issue_date && fmtDate(b.issue_date)],
    ["Ngày đáo hạn", b.maturity_date && fmtDate(b.maturity_date)], ["Hình thức", b.kinds.length && b.kinds.join(", ")],
    ["Trạng thái", b.status === "PLANNED" ? "Kế hoạch phát hành" : "Đã phát hành"]].filter(([, v]) => v);
  return `<dl class="bond-facts">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(String(v))}</dd>`).join("")}</dl>`;
}

// ------------------------------------------------------------------ relation tables
function sectionsFor(data) {
  const node = data.node, person = isPerson(node.entity_type), authority = isAuthority(node.entity_type);
  const byFam = Object.fromEntries(FAMILY_ORDER.map((f) => [f, []]));
  for (const r of data.relations) if (!isBondLot(r)) byFam[familyOf(r.predicate)].push(r);
  const titles = {
    lead: person ? "Chức vụ" : "Ban lãnh đạo",
    own: person ? "Sở hữu & đầu tư" : "Cơ cấu sở hữu",
    deal: "Giao dịch: mua lại, cho vay, trái phiếu",
    partner: "Đối tác & liên doanh",
    legal: authority ? "Xử phạt / khởi tố do cơ quan này thực hiện" : "Pháp lý",
  };
  return FAMILY_ORDER.filter((f) => byFam[f].length).map((f) => ({ fam: f, title: titles[f], rels: byFam[f] }));
}

function sortRels(rels) {
  const order = { current: 0, planned: 1, alleged: 1, unknown: 2, past: 3 };
  // most-reported first: a lone article that contradicts many others should not lead
  return [...rels].sort((a, b) => order[statusOf(a)] - order[statusOf(b)] || b.article_count - a.article_count
    || (b.last_date || "").localeCompare(a.last_date || ""));
}

function tableHtml(section, center) {
  const rows = sortRels(section.rels).map((r) => `
    <tr class="row" data-uid="${esc(r.edge_uid)}" data-other="${esc(r.other_id)}" tabindex="0">
      <td><span class="caret">▸</span></td>
      <td><div style="display:flex;gap:8px;align-items:center">${typeIcon(r.other_type)}<div>
        <a class="who" href="${entityHref(r.other_id)}" data-id="${esc(r.other_id)}">${esc(r.other_name)}</a>
        ${r.other_ticker ? ` <span class="ticker">${esc(r.other_ticker)}</span>` : ""}</div></div></td>
      <td>${esc(roleFromCenter(r))}</td>
      <td>${statusCell(r)}</td>
      <td class="num">${esc(dateRange(r))}</td>
      <td class="n num">${fmtNum(r.article_count)}</td>
    </tr>
    <tr class="quotes" data-for="${esc(r.edge_uid)}" hidden><td colspan="6">${r.evidence.map((ev) => quoteHtml(ev, r, center)).join("")
      || '<p class="muted small">Không có câu trích dẫn.</p>'}</td></tr>`).join("");
  const caution = section.fam === "legal"
    ? '<div class="note" style="margin:0 18px 10px">Bị khởi tố, truy tố hay xử phạt hành chính không đồng nghĩa với bị kết tội. Bảng chỉ ghi lại những gì báo chí đưa tin tại thời điểm đó.</div>' : "";
  return `<section class="card fade-in" id="sec-${section.fam}">
    <div class="card-head"><h2><span class="dot fam fam-${section.fam}"></span>${esc(section.title)}</h2>
      <span class="muted">${fmtNum(section.rels.length)} quan hệ</span></div>${caution}
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>Bên liên quan</th><th>Vai trò</th>
      <th>Trạng thái</th><th>Thời gian theo bài báo</th><th class="n">Số bài</th></tr></thead><tbody>${rows}</tbody></table></div>
  </section>`;
}

/** Lots without a printed code are separate graph nodes per article (nothing ties them together); in the table the
 *  ones with the same size, term, rate, status and year are shown as one row, marked as possibly the same lot. */
function groupLots(rels) {
  const out = [], byKey = new Map();
  for (const r of rels.filter(isBondLot)) {
    const b = r.bond || { kinds: [] };
    if (b.code) { out.push({ rels: [r], bond: b }); continue; }
    const key = [b.amount, b.currency, b.term_months, b.rate, r.factual_status, (b.issue_date || r.first_date || "").slice(0, 4)].join("|");
    let group = byKey.get(key);
    if (!group) { group = { rels: [], bond: b }; byKey.set(key, group); out.push(group); }
    group.rels.push(r);
  }
  for (const g of out) {
    g.first = g.rels.map((r) => r.first_date).filter(Boolean).sort()[0] || "";
    g.articles = g.rels.reduce((n, r) => n + r.article_count, 0);
  }
  return out.sort((a, b) => (b.bond.issue_date || b.first).localeCompare(a.bond.issue_date || a.first));
}

/** The issuer's bond lots: one row per lot with its size, term, rate and dates; quotes open below the row. */
function bondTableHtml(data) {
  const lots = groupLots(data.relations);
  if (!lots.length) return "";
  const rows = lots.map((g) => {
    const r = g.rels[0], b = g.bond;
    const when = b.issue_date ? fmtDate(b.issue_date) : g.first ? `tin ${fmtDate(g.first)}` : "–";
    const same = g.rels.length > 1 ? `<div class="small muted">${g.rels.length} bài nêu cùng quy mô và điều khoản, không nêu mã: có thể là một lô</div>` : "";
    return `<tr class="row" data-uid="${esc(r.edge_uid)}" data-other="${esc(r.other_id)}" tabindex="0">
      <td><span class="caret">▸</span></td>
      <td><a class="who" href="${entityHref(r.other_id)}" data-id="${esc(r.other_id)}">${esc(b.code || "Lô không có mã")}</a>
        ${b.kinds.length ? `<div class="small muted">${esc(b.kinds.join(", "))}</div>` : ""}${same}</td>
      <td class="num">${esc(bondSize(b))}</td><td class="num">${esc(bondTerm(b))}</td><td class="num">${esc(bondRate(b))}</td>
      <td class="num">${esc(when)}</td><td>${statusCell(r)}</td><td class="n num">${fmtNum(g.articles)}</td>
    </tr>
    <tr class="quotes" data-for="${esc(r.edge_uid)}" hidden><td colspan="8">${g.rels.flatMap((x) => x.evidence.map((ev) => quoteHtml(ev, x, data.node.name))).join("")
      || '<p class="muted small">Không có câu trích dẫn.</p>'}</td></tr>`;
  }).join("");
  return `<section class="card fade-in" id="sec-bonds">
    <div class="card-head"><h2><span class="dot fam fam-deal"></span>Trái phiếu đã phát hành</h2>
      <span class="muted">${fmtNum(lots.length)} dòng · ngày phát hành theo bài báo, hoặc ngày đưa tin khi bài không nêu</span></div>
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>Lô trái phiếu</th><th>Quy mô</th>
      <th>Kỳ hạn</th><th>Lãi suất</th><th>Phát hành</th><th>Trạng thái</th><th class="n">Số bài</th></tr></thead><tbody>${rows}</tbody></table></div>
  </section>`;
}

function timelineHtml(data) {
  const items = data.relations.filter((r) => r.last_date && !isBondLot(r)).sort((a, b) => b.last_date.localeCompare(a.last_date)).slice(0, 14);
  if (!items.length) return "";
  return `<section class="card fade-in"><div class="card-head"><h2>Dòng thời gian</h2>
    <span class="muted">theo ngày bài báo gần nhất của mỗi quan hệ</span></div>
    <ol class="timeline">${items.map((r) => `<li class="fam-${familyOf(r.predicate)}"><time>${esc(fmtDate(r.last_date))}</time><span class="dot"></span>
      <div><div class="what">${sentence(r, { html: true, link })}</div>
      <div class="src">${esc(statusLabel(r))} · ${fmtNum(r.article_count)} bài${r.evidence[0] ? ` · ${esc(publisherName(r.evidence[0].publisher))}` : ""}</div></div></li>`).join("")}</ol></section>`;
}

// ------------------------------------------------------------------ position in the network (graph analysis)
function networkHtml(data) {
  const p = data.network;
  if (!p) return "";
  const n = data.node;
  const person = isPerson(n.entity_type);
  const reach = p.neighbours + p.two_hop;
  const tile = (label, value, text, title = "") => `<div class="np-tile"${title ? ` title="${esc(title)}"` : ""}>
    <div class="np-label">${label}</div><div class="np-value">${value}</div><div class="np-text">${text}</div></div>`;
  const members = p.community_members.map((m) => `<a class="chip" href="${entityHref(m.node_id)}" data-id="${esc(m.node_id)}">${esc(truncate(m.name, 34))}</a>`).join("");
  const tiles = [
    tile("Kết nối trực tiếp", `${fmtNum(p.neighbours)} <small>bên</small>`,
      `${fmtNum(p.in_degree)} quan hệ chiều vào · ${fmtNum(p.out_degree)} chiều ra<br>Hạng <b>#${fmtNum(p.degree_rank)}</b> theo số quan hệ`,
      "Bậc của node: số quan hệ nối với thực thể này"),
    tile("Ảnh hưởng (PageRank)", `#${fmtNum(p.pagerank_rank)} <small>/ ${fmtNum(p.node_count)}</small>`,
      `Thuộc top ${fmtDec(p.pagerank_top_pct, 2)}% · PageRank ${fmtDec(p.pagerank, 5)}`
        + (person ? "<br><span class=\"muted\">Cá nhân chủ yếu có quan hệ đi ra (giữ chức, sở hữu) nên PageRank thường thấp; nên xem số kết nối.</span>" : ""),
      "PageRank: mức được các thực thể quan trọng khác trỏ tới"),
    tile("Lõi mạng (k-core)", `k = ${fmtNum(p.core_number)} <small>/ tối đa ${fmtNum(p.max_core)}</small>`,
      p.core_number > 1
        ? `Nằm trong nhóm ${fmtNum(p.core_members)} thực thể mà mỗi bên nối với ít nhất ${fmtNum(p.core_number)} bên khác trong nhóm`
        : "Nằm ở rìa mạng, chưa thuộc lõi nào",
      "k-core: nhóm con lớn nhất trong đó mỗi node có ít nhất k kết nối"),
    tile("Cộng đồng (Louvain)", `${fmtNum(p.community_size)} <small>thực thể</small>`,
      `Lớn thứ ${fmtNum(p.community_rank)} trong ${fmtNum(p.community_count)} cộng đồng`,
      "Cộng đồng do thuật toán Louvain chia, dựa trên mật độ quan hệ"),
    tile("Phạm vi lan tỏa", `${fmtNum(reach)} <small>thực thể</small>`,
      `chạm tới trong tối đa 2 bước`
        + (p.clustering != null ? `<br>Tụ cụm ${fmtDec(p.clustering, 3)}: ${fmtNum(p.neighbour_links)} cặp bên liên hệ cũng nối trực tiếp với nhau` : ""),
      "Số thực thể cách tối đa 2 bước; hệ số tụ cụm cục bộ của node"),
    tile("Thành phần liên thông", p.in_largest_component ? "Lớn nhất" : `${fmtNum(p.component_size)} <small>thực thể</small>`,
      p.in_largest_component
        ? `Thuộc thành phần lớn nhất (${fmtNum(p.largest_component)} thực thể), nối được tới các tập đoàn lớn`
        : `Một cụm tách riêng, không nối được tới thành phần lớn nhất (${fmtNum(p.largest_component)} thực thể)`,
      "Thành phần liên thông: các node nối được với nhau qua chuỗi quan hệ"),
  ];
  return `<section class="card fade-in" id="sec-network"><div class="card-head"><h2>Vị trí trong mạng</h2>
    <span class="muted">chỉ số phân tích mạng, tính trên toàn đồ thị ${fmtNum(p.node_count)} thực thể</span></div>
    <div class="np-grid">${tiles.join("")}</div>
    ${members ? `<div class="np-community"><span class="muted small">Cùng cộng đồng:</span> ${members}
      <a class="btn" href="#/mang?c=${encodeURIComponent(p.community)}">Xem cộng đồng trên bản đồ mạng →</a></div>` : ""}
  </section>`;
}

// ------------------------------------------------------------------ highlights: sectors around the entity, ties outside its circle
const ROLE_TEXT = { ecosystem: "thuộc hệ sinh thái", parent: "cổ đông / công ty mẹ", partner: "đối tác" };

function highlightsHtml(data) {
  const hl = data.highlights;
  if (!hl) return "";
  const n = data.node;
  const name = esc(n.name);
  const groups = hl.sectors.sectors;
  const named = groups.filter((g) => g.key !== "khac");
  const other = groups.find((g) => g.key === "khac");
  const max = Math.max(1, ...named.map((g) => g.members.length));
  const chip = (m) => `<a class="chip hl-${m.role}" href="${entityHref(m.node_id)}" data-id="${esc(m.node_id)}" title="${esc(ROLE_TEXT[m.role])}">${esc(truncate(m.name, 30))}</a>`;
  const row = (g) => `<div class="hl-row"><div class="hl-head"><span class="hl-label">${esc(g.label)}</span><span class="num muted small">${fmtNum(g.members.length)}</span></div>
    <div class="hl-track"><div class="hl-fill" style="width:${(g.members.length / max) * 100}%"></div></div>
    <div class="hl-chips">${g.members.map(chip).join("")}</div></div>`;
  const top = named[0];
  const lead = named.length
    ? `${name} gắn với <b>${fmtNum(hl.sectors.companies)}</b> doanh nghiệp, trải trên <b>${fmtNum(named.length)}</b> mảng; đông nhất là <b>${esc(top.label)}</b> (${fmtNum(top.members.length)}).`
    : "";
  const sectorsBlock = named.length ? `<h3 class="hl-h3">${n.entity_type === "PERSON" ? "Các mảng có mặt" : `Các mảng xoay quanh ${name}`}</h3>
    <p class="small" style="margin:0 0 12px">${lead}</p>
    <div class="hl-legend small muted"><span><i class="hl-dot ecosystem"></i>Thuộc hệ sinh thái</span><span><i class="hl-dot parent"></i>Cổ đông / công ty mẹ</span><span><i class="hl-dot partner"></i>Đối tác</span></div>
    <div class="hl-grid">${named.map(row).join("")}</div>
    ${other ? `<details class="hl-other"><summary class="small muted">${fmtNum(other.members.length)} doanh nghiệp chưa xếp được mảng</summary><div class="hl-chips">${other.members.map(chip).join("")}</div></details>` : ""}` : "";

  const card = (o) => {
    const facts = [
      o.common === 0 ? "Không có bên liên hệ chung" : `${fmtNum(o.common)} bên liên hệ chung`,
      o.span == null ? "Bỏ quan hệ này: hai bên không còn đường nối" : `Bỏ quan hệ này: phải đi vòng ${fmtNum(o.span)} bước`,
      `Mở thêm ${fmtNum(o.gained)} thực thể trong ${3} bước`,
      ...(o.other_world ? ["Thuộc cụm khác của mạng"] : []),
    ];
    const via = o.via.length ? `<div class="hl-via small"><span class="muted">Qua ${esc(truncate(o.name, 30))} nối tới:</span> ${o.via.slice(0, 4).map((v) =>
      `<a class="chip" href="${entityHref(v.node_id)}" data-id="${esc(v.node_id)}">${esc(truncate(v.name, 26))}</a>`).join("")}</div>` : "";
    const e = o.edges[0];
    const ev = e?.evidence?.[0];
    const quote = ev ? `<blockquote class="quote fam-${familyOf(e.predicate)}"><p>${esc(truncate(ev.evidence_text, 220))}</p>
      <footer><span>${esc(publisherName(ev.publisher))}</span>${ev.date ? `<span>${esc(fmtDate(ev.date))}</span>` : ""}
      <a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Đọc bài gốc ↗</a></footer></blockquote>` : "";
    const target = o.via[0];
    return `<article class="hl-card">
      <div class="hl-card-head">${typeIcon(o.entity_type)}<a class="hl-name" href="${entityHref(o.node_id)}" data-id="${esc(o.node_id)}">${esc(truncate(o.name, 40))}</a>
        <span class="badge plain">${esc(ROLE_TEXT[o.role])}</span></div>
      ${o.edges.map((x) => `<div class="small">${sentence(x, { html: true, link })}</div>`).join("")}
      <ul class="hl-facts small">${facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      ${via}${quote}
      ${target ? `<a class="btn" href="#/quan-he?a=${encodeURIComponent(n.node_id)}&b=${encodeURIComponent(target.node_id)}">Đường đi tới ${esc(truncate(target.name, 24))} →</a>` : ""}
    </article>`;
  };
  const outreachBlock = hl.outreach.length ? `<h3 class="hl-h3" style="margin-top:22px">Quan hệ vượt ra ngoài vòng quen thuộc</h3>
    <p class="small muted" style="margin:0 0 12px">Đối tác không có bên liên hệ chung với ${name} hoặc nằm ở cụm khác của mạng doanh nghiệp, xếp theo mức mở rộng
      tầm với: bỏ quan hệ thì hai bên cách nhau bao xa, có thêm bao nhiêu thực thể trong tầm 3 bước (cầu nối cục bộ, Granovetter 1973).
      Chỉ dùng quan hệ được xác nhận chéo hoặc trích bằng luật.</p>
    <div class="hl-cards">${hl.outreach.map(card).join("")}</div>` : "";
  if (!sectorsBlock && !outreachBlock) return "";
  return `<section class="card fade-in" id="sec-highlights"><div class="card-head"><h2>Điểm nhấn quan hệ</h2>
    <span class="muted">suy từ cấu trúc mạng và câu báo</span></div><div class="hl-body">${sectorsBlock}${outreachBlock}</div></section>`;
}

// ------------------------------------------------------------------ page
function skeleton() {
  return h(`<div class="container"><div class="crumbs"><span class="skel" style="width:160px;height:12px"></span></div>
    <div class="skel title"></div><div class="skel line" style="width:30%"></div>
    <div class="kpis" style="margin-top:20px;height:74px"></div>
    <div class="entity-body"><div class="card" style="height:600px"></div><div class="card" style="height:300px"></div></div></div>`);
}

function headHtml(data) {
  const n = data.node;
  const askQ = isPerson(n.entity_type) ? `${n.name} đang giữ chức vụ gì?`
    : isAuthority(n.entity_type) ? `${n.name} đã xử phạt những công ty nào?` : `Ai đang lãnh đạo ${n.name} và ai là cổ đông?`;
  return `<nav class="crumbs" aria-label="Vị trí"><a href="#/">Trang chủ</a><span>/</span><span>${esc(TYPE_LABEL[n.entity_type] || "")}</span></nav>
  <div class="entity-head fade-in">
    <div style="display:flex;gap:16px;align-items:flex-start">
      ${typeIcon(n.entity_type, "big")}
      <div><h1>${esc(n.name)}</h1>
      <div class="meta">${n.ticker ? `<span class="ticker" style="font-size:13px">${esc(n.ticker)}</span>` : ""}
        <span>${esc(TYPE_LABEL[n.entity_type] || "")}</span>${identityBadge(n.identity_status)}
        ${n.aliases.length ? `<span title="${esc(n.aliases.join(", "))}">Tên khác: ${esc(truncate(n.aliases.slice(0, 3).join(", "), 70))}</span>` : ""}</div></div>
    </div>
    <div class="actions">
      <a class="btn" href="#/quan-he?a=${encodeURIComponent(n.node_id)}">${ICONS.link}Tra quan hệ với…</a>
      <a class="btn accent" href="#/tro-ly?q=${encodeURIComponent(askQ)}">${ICONS.chat}Hỏi trợ lý</a>
    </div>
  </div>`;
}

/** Relations of one family over the whole graph (the page itself receives at most a few hundred). */
function famCount(data, fam) {
  return Object.entries(data.predicate_counts || {}).filter(([p]) => familyOf(p) === fam).reduce((s, [, n]) => s + n, 0);
}

function kpisHtml(data) {
  const n = data.node;
  const count = (fam) => famCount(data, fam);
  const person = isPerson(n.entity_type);
  return `<div class="kpis fade-in">
    <div class="kpi"><b class="num">${fmtNum(data.total)}</b><span>quan hệ</span></div>
    <div class="kpi"><b class="num">${fmtNum(n.articles)}</b><span>bài báo nhắc tới</span></div>
    ${person && data.network
      ? `<div class="kpi" title="Xếp theo số quan hệ (bậc). Cá nhân chủ yếu có quan hệ đi ra nên PageRank không phản ánh đúng mức kết nối"><b class="num">#${fmtNum(data.network.degree_rank)}</b><span>hạng kết nối / ${fmtNum(n.node_count)}</span></div>`
      : `<div class="kpi" title="Xếp theo PageRank: mức được các thực thể quan trọng khác liên kết tới"><b class="num">#${fmtNum(n.pagerank_rank)}</b><span>hạng ảnh hưởng / ${fmtNum(n.node_count)}</span></div>`}
    <div class="kpi fam fam-lead"><b class="num">${fmtNum(count("lead"))}</b><span>${person ? "chức vụ" : "lãnh đạo"}</span></div>
    <div class="kpi fam fam-own"><b class="num">${fmtNum(count("own"))}</b><span>sở hữu vốn</span></div>
    <div class="kpi fam fam-legal"><b class="num">${fmtNum(count("legal"))}</b><span>pháp lý</span></div>
  </div>`;
}

function legendHtml(data) {
  const counts = Object.fromEntries(FAMILY_ORDER.map((f) => [f, 0]));
  for (const r of data.relations) counts[familyOf(r.predicate)] += 1;
  return FAMILY_ORDER.map((f) => `<button class="fam-${f}" data-fam="${f}" aria-pressed="false" ${counts[f] ? "" : "disabled"}>
    <span class="dot fam"></span>${FAMILIES[f].label} <span class="count">${counts[f]}</span></button>`).join("");
}

export async function mount(main, params) {
  const root = h('<div class="page-entity"></div>');
  main.append(root);
  const state = { id: null, data: null, diagram: null, pinned: null };

  async function load(id, { transition = false } = {}) {
    const url = api.entityUrl(id);
    const fast = cached(url);
    if (!fast) progressStart();
    let data;
    try {
      data = fast || await api.entity(id);
    } catch (error) {
      progressDone();
      root.replaceChildren(errorBlock(error.message === "404" || /Không tìm thấy/.test(error.message)
        ? "Không có thực thể này trong đồ thị." : error.message, () => load(id)));
      state.diagram = null;
      return;
    }
    progressDone();
    if (!root.isConnected) return;
    state.id = id;
    state.data = data;
    setTitle(data.node.name);
    if (!transition || !state.diagram) build(data);
    else refresh(data);
  }

  function build(data) {
    root.innerHTML = `<div class="container">
      <div id="ent-head">${headHtml(data)}</div>
      <div id="ent-kpis">${kpisHtml(data)}</div>
      <div class="entity-body">
        <div class="card diagram-card">
          <div class="diagram-head"><h2>Sơ đồ cơ cấu</h2><div class="legend" id="legend">${legendHtml(data)}</div></div>
          <div class="diagram" id="diagram"></div>
          <div class="diagram-foot"><span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2"/></svg>Hiện hành</span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2" stroke-dasharray="5 4"/></svg>Đã kết thúc</span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2" stroke-dasharray="1.5 4" stroke-linecap="round"/></svg>Dự kiến / chưa rõ</span>
            </span><span id="dg-hint">Bấm một bên để xem bằng chứng · bấm đúp để mở hồ sơ</span></div>
        </div>
        <aside class="side-panel">
          <div class="card"><h3>Tóm tắt</h3><div class="summary-text" id="summary"></div></div>
          <div class="card" id="evidence-card"><h3>Bằng chứng</h3><div id="evidence"></div></div>
        </aside>
      </div>
      <div class="sections" id="sections"></div>
    </div>`;
    const narrow = $("#diagram", root).clientWidth < 640;
    state.diagram = new StructureDiagram($("#diagram", root), {
      width: narrow ? 640 : 1000, cap: narrow ? 5 : 8,
      onOpen: (id) => (id.startsWith("bonds:") ? toBonds() : (location.hash = entityHref(id))),
      onSelect: (node) => (node.id.startsWith("bonds:") ? toBonds() : showEvidence(node.id)),
    });
    wireLegend();
    root.addEventListener("mouseover", (e) => {
      const el = e.target.closest("a[data-id]");
      if (el) prefetchEntity(el.dataset.id);
    });
    root.addEventListener("click", onTableClick);
    root.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches("tr.row")) onTableClick(e);
    });
    fill(data);
    state.diagram.render(data);
  }

  function refresh(data) {
    $("#ent-head", root).innerHTML = headHtml(data);
    $("#ent-kpis", root).innerHTML = kpisHtml(data);
    $("#legend", root).innerHTML = legendHtml(data);
    state.pinned = null;
    state.diagram.focusFam = null;
    wireLegend();
    fill(data);
    state.diagram.render(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fill(data) {
    $("#summary", root).innerHTML = summary(data);
    const top = sortRels(data.relations)[0];
    $("#evidence", root).innerHTML = top
      ? `<p class="ev-empty">Bấm một bên trong sơ đồ hoặc một dòng trong bảng để xem câu trích dẫn.</p>`
      : `<p class="ev-empty">Chưa có quan hệ.</p>`;
    const sections = sectionsFor(data);
    const more = data.total > data.shown ? `<p class="muted small">Đang hiện ${fmtNum(data.shown)} quan hệ được nhắc nhiều nhất trên tổng ${fmtNum(data.total)}.</p>` : "";
    $("#sections", root).innerHTML = networkHtml(data) + highlightsHtml(data) + sections.map((s) => tableHtml(s, data.node.name)).join("") + bondTableHtml(data) + timelineHtml(data) + more;
  }

  function wireLegend() {
    for (const b of $$("#legend button", root)) {
      b.addEventListener("mouseenter", () => { if (!state.pinned) state.diagram.focusFamily(b.dataset.fam); });
      b.addEventListener("mouseleave", () => { if (!state.pinned) state.diagram.focusFamily(null); });
      b.addEventListener("click", () => {
        state.pinned = state.pinned === b.dataset.fam ? null : b.dataset.fam;
        $$("#legend button", root).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.fam === state.pinned)));
        state.diagram.focusFamily(state.pinned);
      });
    }
  }

  function toBonds() {
    $("#sec-bonds", root)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showEvidence(otherId, { scroll = false } = {}) {
    const data = state.data;
    const rels = sortRels(data.relations.filter((r) => r.other_id === otherId));
    if (!rels.length) return;
    const first = rels[0];
    const box = $("#evidence", root);
    box.innerHTML = `<div class="fade-in">
      <div class="ev-head">${typeIcon(first.other_type)}<a class="who" style="font-weight:600" href="${entityHref(otherId)}" data-id="${esc(otherId)}">${esc(first.other_name)}</a></div>
      ${rels.slice(0, 4).map((r) => `<div style="margin-top:12px"><div class="ev-sentence">${sentence(r, { html: true, link })}</div>
        <div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${statusCell(r)}
          <span class="small muted">${fmtNum(r.article_count)} bài · ${esc(dateRange(r))}</span></div>
        ${r.evidence.slice(0, 2).map((ev) => quoteHtml(ev, r, data.node.name)).join("")}</div>`).join("")}
      ${rels.length > 4 ? `<p class="small muted" style="margin-top:10px">… và ${rels.length - 4} quan hệ khác với bên này (xem bảng bên dưới).</p>` : ""}
      ${rels.some((r) => familyOf(r.predicate) === "legal") ? '<div class="note" style="margin-top:12px">Bị khởi tố hay xử phạt không đồng nghĩa với bị kết tội.</div>' : ""}
      <a class="btn" style="margin-top:14px;width:100%;justify-content:center" href="${entityHref(otherId)}">Mở hồ sơ ${esc(truncate(first.other_name, 28))} →</a>
    </div>`;
    $$("tr.row.selected", root).forEach((tr) => tr.classList.remove("selected"));
    $$(`tr.row[data-other="${CSS.escape(otherId)}"]`, root).forEach((tr) => tr.classList.add("selected"));
    const card = $("#evidence-card", root);
    if (window.innerWidth < 980) { if (scroll) card.scrollIntoView({ behavior: "smooth", block: "start" }); }
    else {
      const panel = card.parentElement;   // sticky panel scrolls on its own: bring the evidence to its top
      panel.scrollTo({ top: card.offsetTop - panel.offsetTop - 4, behavior: "smooth" });
      const r = card.getBoundingClientRect();
      if (r.top > window.innerHeight - 120 || r.bottom < 80) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function onTableClick(e) {
    const tr = e.target.closest("tr.row");
    if (!tr || e.target.closest("a")) return;
    const uid = tr.dataset.uid;
    const quotes = $(`tr.quotes[data-for="${CSS.escape(uid)}"]`, root);
    const open = quotes.hidden;
    quotes.hidden = !open;
    tr.classList.toggle("open", open);
    if (open) {
      state.diagram.reveal(tr.dataset.other);
      showEvidence(tr.dataset.other);
    }
  }

  root.append(skeleton());
  await load(params.id);
  return {
    async update(next) {
      if (next.id === state.id) return true;
      if (!state.diagram) { await load(next.id); return true; }
      await load(next.id, { transition: true });
      return true;
    },
    unmount() {},
  };
}

export { sideTitles };
