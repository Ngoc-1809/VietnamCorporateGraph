// Home: events tape, search hero with a live structure diagram, facts in words, directory by sector, pair lookup.
import { api, prefetchEntity } from "../api.js";
import { StructureDiagram } from "../diagram.js";
import { FAMILIES, esc, entityHref, familyOf, fmtDate, fmtNum, publisherName, reducedMotion, sentence, truncate, typeIcon,
  TYPE_LABEL } from "../format.js";
import { $, $$, errorBlock, h, headlineText, progressDone, progressStart, searchBox } from "../ui.js";

const svgIcon = (d) => `<svg class="fact-icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const FACT_ICON = {
  org: svgIcon('<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2"/>'),
  person: svgIcon('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  link: svgIcon('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="10" cy="18" r="2.5"/><path d="M8.3 7l7.3.7M7 8.3l2.2 7.4M16.6 10l-5 6"/>'),
  paper: svgIcon('<path d="M5 3h11l3 3v15H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
};

/** Numbers count up once when the row comes into view (skipped when the reader prefers less motion). */
function countUp(root) {
  if (reducedMotion() || !("IntersectionObserver" in window)) return;
  const nums = [...root.querySelectorAll(".facts .num[data-count]")];
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    observer.disconnect();
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1100), ease = 1 - (1 - k) ** 3;
      for (const el of nums) el.textContent = fmtNum(Math.round(Number(el.dataset.count) * ease));
      if (k < 1 && root.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.4 });
  const row = root.querySelector(".facts");
  if (row) observer.observe(row);
}

const FEATURED = ["org:vingroup", "org:masan", "org:a-chau", "org:fpt", "org:quan-doi", "org:hoa-phat"];

function tape(events) {
  // each line is a news item written by the server from a quote that reports the event (appointment, deal, fine...)
  const items = events.map((e) => `<a class="tape-item" href="${entityHref(e.link_id)}" title="${esc(publisherName(e.publisher))}">
      <span class="tape-tag fam-${familyOf(e.predicate)}">${esc(e.category)}</span><time>${esc(fmtDate(e.date))}</time>
      <span>${esc(e.headline)}</span></a>`).join("");
  if (!items) return "";
  // the track holds the list twice so the loop is seamless (translateX -50%)
  return `<div class="tape" aria-label="Tin doanh nghiệp mới">
    <div class="tape-label"><span class="live"></span>TIN DOANH NGHIỆP</div>
    <div class="tape-track">${items}<span aria-hidden="true" style="display:contents">${items}</span></div></div>`;
}

function card(item) {
  return `<a class="card entity-card fade-in" href="${entityHref(item.node_id)}" data-id="${esc(item.node_id)}">
    <div class="top">${typeIcon(item.entity_type)}<div class="name">${esc(item.name)}</div></div>
    <div class="headline">${esc(headlineText(item))}</div>
    <div class="foot"><span>${item.ticker ? `<span class="ticker">${esc(item.ticker)}</span>` : esc(TYPE_LABEL[item.entity_type] || "")}</span>
      <span>${fmtNum(item.degree)} quan hệ</span></div></a>`;
}

function showcaseCard(item) {
  const link = (id, name) => `<a href="${entityHref(id)}" data-id="${esc(id)}">${esc(name)}</a>`;
  const c = item.center;
  const e = item.edges[0];
  const ev = e?.evidence?.[0];
  const facts = [
    "không có bên liên hệ chung",
    item.span == null ? "bỏ quan hệ này thì hai bên không còn đường nối" : `bỏ quan hệ này phải đi vòng ${fmtNum(item.span)} bước`,
    `mở thêm ${fmtNum(item.gained)} thực thể trong 3 bước`,
  ];
  return `<article class="card sc-card fade-in">
    <div class="sc-pair">${typeIcon(c.entity_type)}${link(c.node_id, truncate(c.name, 24))}<span class="sc-x" aria-hidden="true">⟷</span>${typeIcon(item.entity_type)}${link(item.node_id, truncate(item.name, 24))}</div>
    ${e ? `<div class="small muted">${sentence(e)}</div>` : ""}
    <p class="small sc-facts">${esc(facts.join(" · "))}</p>
    <div class="sc-via small"><span class="muted">Qua ${esc(truncate(item.name, 24))} nối tới:</span> ${item.via.slice(0, 3).map((v) => `<a class="chip" href="${entityHref(v.node_id)}" data-id="${esc(v.node_id)}">${esc(truncate(v.name, 24))}</a>`).join("")}</div>
    ${ev ? `<blockquote class="quote fam-${familyOf(e.predicate)}"><p>${esc(truncate(ev.evidence_text, 150))}</p>
      <footer><span>${esc(publisherName(ev.publisher))}</span>${ev.date ? `<span>${esc(fmtDate(ev.date))}</span>` : ""}<a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Bài gốc ↗</a></footer></blockquote>` : ""}
    <a class="sc-open" href="${entityHref(c.node_id)}" data-id="${esc(c.node_id)}">Xem phân tích ${esc(truncate(c.name, 26))} →</a>
  </article>`;
}

function skeleton() {
  return h(`<div>
    <div class="tape"></div>
    <div class="container"><div class="hero"><div><div class="skel title"></div><div class="skel line" style="width:80%"></div>
      <div class="skel line" style="width:60%"></div><div class="skel" style="height:54px;margin-top:24px;border-radius:12px"></div></div>
      <div class="card" style="height:420px"><div class="skel block" style="height:100%"></div></div></div></div></div>`);
}

export async function mount(main) {
  const root = h('<div class="page-home"></div>');
  main.append(root);
  const skel = skeleton();
  root.append(skel);
  progressStart();
  let data;
  try {
    data = await api.home();
  } catch (error) {
    progressDone();
    skel.replaceWith(errorBlock(error.message, () => { root.remove(); mount(main); }));
    return {};
  }
  progressDone();
  if (!root.isConnected) return {};
  const t = data.totals;
  const groups = data.groups;
  const byKey = Object.fromEntries(groups.map((g) => [g.key, g.items]));
  const quick = [...(byKey.corporates || []).slice(0, 3), ...(byKey.banks || []).slice(0, 2)].filter((x) => x.ticker).slice(0, 5);
  const firstYear = (t.first_date || "").slice(0, 4), lastYear = (t.last_date || "").slice(0, 4);
  root.innerHTML = `
    ${tape(data.events)}
    <div class="container">
      <section class="hero">
        <div class="fade-in">
          <div class="eyebrow">Tra cứu quan hệ doanh nghiệp</div>
          <h1 style="margin-top:8px">Ai điều hành, ai sở hữu,<br><em>ai giao dịch với ai.</em></h1>
          <p class="lede">Bản đồ lãnh đạo, sở hữu vốn, giao dịch và pháp lý của doanh nghiệp Việt Nam, dựng từ
            ${fmtNum(t.articles)} bài báo tài chính. Mỗi quan hệ dẫn về đúng câu trong bài báo gốc.</p>
          <div id="hero-search"></div>
          <div class="quick"><span>Thử:</span>${quick.map((x) => `<a class="chip" href="${entityHref(x.node_id)}" data-id="${esc(x.node_id)}">
            <b class="num">${esc(x.ticker)}</b>${x.name.toUpperCase() !== x.ticker && x.name.length <= 18 ? ` ${esc(x.name)}` : ""}</a>`).join("")}</div>
        </div>
        <figure class="card hero-figure" style="margin:0">
          <div class="figure-cap"><span>Sơ đồ cơ cấu: <b id="hero-name">…</b></span><a id="hero-open" href="#/">Mở hồ sơ →</a></div>
          <div class="diagram" id="hero-diagram"></div>
        </figure>
      </section>
      <div class="facts">
        <div class="fact fam-own">${FACT_ICON.org}<div><b class="num" data-count="${t.companies}">${fmtNum(t.companies)}</b>
          <span>doanh nghiệp, ngân hàng và cơ quan</span></div></div>
        <div class="fact fam-lead">${FACT_ICON.person}<div><b class="num" data-count="${t.people}">${fmtNum(t.people)}</b>
          <span>cá nhân giữ chức vụ hoặc sở hữu vốn</span></div></div>
        <div class="fact fam-partner">${FACT_ICON.link}<div><b class="num" data-count="${t.relations}">${fmtNum(t.relations)}</b>
          <span>quan hệ, mỗi quan hệ kèm câu trích dẫn</span></div></div>
        <div class="fact fam-deal">${FACT_ICON.paper}<div><b class="num">${firstYear}–${lastYear}</b>
          <span>${fmtNum(t.articles)} bài từ ${t.publishers.filter((p) => p.articles > 10).map((p) => publisherName(p.publisher)).join(" và ")}</span></div></div>
      </div>
    </div>
    ${(data.showcase || []).length ? `<section class="section"><div class="container">
      <div class="section-head"><div><h2>Mối nối đáng chú ý của các doanh nghiệp lớn</h2>
        <p>Với mỗi doanh nghiệp có PageRank cao, quan hệ hợp tác vươn xa nhất ra ngoài vòng quen thuộc của nó: hai bên không có đối tác chung,
          bỏ quan hệ đi thì cách nhau rất xa, và qua đó chạm tới cả một nhóm thực thể mới (cầu nối cục bộ).</p></div></div>
      <div class="sc-grid">${data.showcase.map(showcaseCard).join("")}</div>
    </div></section>` : ""}
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Danh bạ theo lĩnh vực</h2>
        <p>Những thực thể có nhiều quan hệ nhất trong từng nhóm. Dòng mô tả là quan hệ được nhiều bài báo nhắc nhất.</p></div></div>
      <div class="tabs" role="tablist">${groups.map((g, i) => `<button class="tab" role="tab" aria-selected="${i === 0}" data-key="${g.key}">${esc(g.title)}</button>`).join("")}</div>
      <div class="grid-cards" id="dir-grid"></div>
    </div></section>
    <section class="section"><div class="container two-col" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px">
      <div>
        <div class="eyebrow">Tra quan hệ hai bên</div>
        <h2 style="font-size:24px;margin:6px 0 8px">Hai doanh nghiệp, hai người, liên quan với nhau thế nào?</h2>
        <p class="muted" style="max-width:52ch">Chọn hai bên; hệ thống tìm các chuỗi quan hệ ngắn nhất qua lãnh đạo chung, cổ đông chung,
          công ty mẹ con hay đối tác, kèm bằng chứng cho từng bước.</p>
      </div>
      <div class="card pair-form" style="grid-template-columns:1fr 1fr;align-items:end">
        <div><label>Bên thứ nhất</label><div id="pair-a"></div></div>
        <div><label>Bên thứ hai</label><div id="pair-b"></div></div>
        <div style="grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span class="muted small">Ví dụ: <a href="#/quan-he?a=org%3Avingroup&b=org%3Aa-chau">Vingroup và ACB</a></span>
          <button class="btn primary" id="pair-go" disabled>Tìm quan hệ</button></div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Cách đọc dữ liệu</h2></div></div>
      <div class="grid-cards" style="grid-template-columns:repeat(3,1fr)">
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">Năm nhóm quan hệ</h3>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:14px">${Object.entries(FAMILIES).map(([k, f]) =>
            `<span><span class="dot fam fam-${k}" style="margin-right:8px"></span>${f.label}</span>`).join("")}</div></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">Trạng thái</h3>
          <p class="small" style="display:flex;flex-direction:column;gap:7px">
            <span><span class="badge current">Đương nhiệm</span> bài báo mới nhất vẫn nói đang giữ.</span>
            <span><span class="badge past">Đã thôi</span> bài báo nói đã rời, hoặc đã có người được bầu thay.</span>
            <span><span class="badge planned">Dự kiến</span> kế hoạch, chưa xác nhận đã xảy ra.</span></p></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">Lưu ý</h3>
          <p class="small" style="color:var(--ink-2)">Dữ liệu là những gì báo chí đưa tin và hệ thống trích xuất được; có thể thiếu
            hoặc lẫn tên trùng. Bị khởi tố, bị xử phạt không đồng nghĩa với bị kết tội. Luôn đọc câu trích dẫn gốc.</p></div>
      </div>
    </div></section>`;

  // search hero
  $("#hero-search", root).append(searchBox({ big: true, placeholder: "Tên công ty, người hoặc mã cổ phiếu (VD: HPG, Vingroup)" }));
  // directory tabs
  const grid = $("#dir-grid", root);
  const showGroup = (key) => {
    const g = groups.find((x) => x.key === key);
    grid.innerHTML = g.items.map(card).join("");
    $$(".tab", root).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.key === key)));
  };
  $$(".tab", root).forEach((b) => b.addEventListener("click", () => showGroup(b.dataset.key)));
  showGroup(groups[0].key);
  root.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-id]");
    if (el) prefetchEntity(el.dataset.id);
  });
  // pair lookup
  const pair = { a: null, b: null };
  const go = $("#pair-go", root);
  for (const side of ["a", "b"]) {
    const slot = $(`#pair-${side}`, root);
    const render = () => {
      slot.replaceChildren();
      if (pair[side]) {
        const chip = h(`<div class="picked">${typeIcon(pair[side].entity_type)}<span class="name">${esc(pair[side].name)}</span>
          <button aria-label="Bỏ chọn">×</button></div>`);
        $("button", chip).addEventListener("click", () => { pair[side] = null; render(); });
        slot.append(chip);
      } else {
        slot.append(searchBox({ placeholder: "Gõ tên hoặc mã…", onPick: (item) => { pair[side] = item; render(); } }));
      }
      go.disabled = !(pair.a && pair.b);
    };
    render();
  }
  go.addEventListener("click", () => {
    location.hash = `#/quan-he?a=${encodeURIComponent(pair.a.node_id)}&b=${encodeURIComponent(pair.b.node_id)}`;
  });

  // hero diagram: cycle through a few well-covered groups, each drawn with the staged reveal
  countUp(root);
  const holder = $("#hero-diagram", root);
  const diagram = new StructureDiagram(holder, { cap: 4, showSideLabels: false, width: 620, height: 470,
    onOpen: (id) => { location.hash = entityHref(id); }, onSelect: (node) => { location.hash = entityHref(node.id); } });
  const pool = [...FEATURED];
  let index = 0, timer = null, stopped = false;
  async function showNext() {
    if (stopped || !root.isConnected) return;
    const id = pool[index % pool.length];
    index += 1;
    try {
      const entity = await api.entity(id);
      if (stopped || !root.isConnected) return;
      diagram.render(entity);
      $("#hero-name", root).textContent = entity.node.name;
      $("#hero-open", root).href = entityHref(id);
    } catch { pool.splice(pool.indexOf(id), 1); if (!pool.length) return; }
    timer = setTimeout(showNext, 7000);
  }
  holder.addEventListener("mouseenter", () => clearTimeout(timer));
  holder.addEventListener("mouseleave", () => { clearTimeout(timer); timer = setTimeout(showNext, 4000); });
  showNext();
  return { unmount() { stopped = true; clearTimeout(timer); } };
}
