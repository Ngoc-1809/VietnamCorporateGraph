// Assistant: the graph chatbot as its own page. Streaming answers, numbered citations tied to source cards and a
// small graph of the cited relations, clarification lists as buttons, follow-up chips, conversations kept locally.
import { chatStream, getJSON, prefetchEntity } from "../api.js";
import { FAMILIES, ICONS, PREDICATES, esc, entityHref, familyOf, fmtDate, fmtNum, publisherName, reducedMotion,
  sentence, statusLabel, truncate, urlDate } from "../format.js";
import { $, $$, h, setTitle } from "../ui.js";

const STORE = "vckg.chats.v1";
const CURRENT = "vckg.chats.current";
const MAX_SESSIONS = 25;
const BOT_MARK = '<svg viewBox="0 0 32 32"><path d="M8 22 14 10l5 8 5-6"/></svg>';
const EXAMPLES = [
  { title: "Lãnh đạo", fam: "lead", items: ["Ai là chủ tịch Vingroup?", "Phạm Nhật Vượng đang giữ những chức vụ gì?", "Tổng giám đốc của công ty mẹ của Vinhomes là ai?"] },
  { title: "Sở hữu vốn", fam: "own", items: ["Masan sở hữu cổ phần ở những công ty nào?", "Ai là cổ đông lớn của Hòa Phát?", "Công ty con của FPT gồm những đâu?"] },
  { title: "Pháp lý", fam: "legal", items: ["Những công ty chứng khoán nào bị Ủy ban Chứng khoán xử phạt?", "Trương Mỹ Lan bị khởi tố vì liên quan tới đâu?"] },
  { title: "Quan hệ hai bên", fam: "partner", items: ["Vingroup và ACB có liên quan gì không?", "So sánh ban lãnh đạo của ACB và MB"] },
];

// ------------------------------------------------------------------ local conversation store
function loadAll() {
  try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch { return []; }
}
function saveAll(list) {
  let items = list.slice(0, MAX_SESSIONS);
  for (;;) {
    try { localStorage.setItem(STORE, JSON.stringify(items)); return; } catch {
      if (items.length <= 1) return;
      items = items.slice(0, -1);   // over quota: drop the oldest conversation
    }
  }
}
function slim(data) {
  // keep what the page needs to redraw a past answer, not the whole response
  return { kind: data.kind, entities: data.entities, suggestions: data.suggestions, clarify: data.clarify, refusal: data.refusal,
    model_used: data.model_used, cached: data.cached, elapsed_ms: data.elapsed_ms, graph: data.graph,
    sources: (data.sources || []).map((s) => ({ ...s, evidence: (s.evidence || []).slice(0, 2) })) };
}

// ------------------------------------------------------------------ answer text -> HTML
function nameIndex(data) {
  const names = new Map();
  const add = (id, name) => { if (id && name && name.length > 2 && !names.has(name)) names.set(name, id); };
  for (const e of data.entities || []) add(e.node_id, e.name);
  for (const s of data.sources || []) { add(s.subject_id, s.subject); add(s.object_id, s.object); }
  for (const c of data.clarify || []) add(c.node_id, c.name);
  return names;
}
function inline(text, names, linked) {
  let out = esc(text);
  if (names.size) {
    const keys = [...names.keys()].sort((a, b) => b.length - a.length).map((n) => esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = new RegExp(`(?<![\\p{L}\\d])(${keys.join("|")})(?![\\p{L}\\d])`, "gu");
    out = out.replace(re, (m) => {
      const raw = m.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
      const id = names.get(raw);
      if (!id || linked.has(id)) return m;
      linked.add(id);
      return `<a class="ent" href="${entityHref(id)}" data-id="${esc(id)}">${m}</a>`;
    });
  }
  out = out.replace(/\[(\d+(?:\s*[,;]\s*\d+)*)\]/g, (_, nums) => nums.split(/\s*[,;]\s*/)
    .map((n) => `<button class="cite" data-n="${n}" aria-label="Nguồn ${n}">${n}</button>`).join(""));
  out = out.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  return out;
}
function renderAnswer(text, data) {
  const names = nameIndex(data);
  const linked = new Set();
  const choosing = /Trả lời số thứ tự/.test(text) || (data.clarify || []).length > 0;
  const lines = text.split("\n");
  const html = [];
  let para = [], list = null, options = null;
  const flushPara = () => { if (para.length) html.push(`<p>${para.map((l) => inline(l, names, linked)).join("<br>")}</p>`); para = []; };
  const flushList = () => { if (list) html.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, names, linked)}</li>`).join("")}</${list.tag}>`); list = null; };
  const flushOptions = () => {
    if (options) html.push(`<div class="options">${options.map((o) => `<button data-send="${o.n}" data-label="${esc(o.label)}"><b>${o.n}.</b> ${esc(o.label)}</button>`).join("")}</div>`);
    options = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    const bullet = /^\s*[-•*]\s+(.*)$/.exec(line);
    const numbered = /^\s*(\d+)[.)]\s+(.*)$/.exec(line);
    if (!line.trim()) { flushPara(); flushList(); flushOptions(); continue; }
    if (numbered && choosing) { flushPara(); flushList(); (options ||= []).push({ n: numbered[1], label: numbered[2] }); continue; }
    if (/^Trả lời số thứ tự/.test(line.trim()) && options) { flushOptions(); html.push(`<p class="small muted">${esc(line.trim().replace("Trả lời số thứ tự", "Bấm một lựa chọn hoặc trả lời số thứ tự"))}</p>`); continue; }
    if (bullet || numbered) {
      flushPara(); flushOptions();
      const tag = bullet ? "ul" : "ol";
      if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
      list.items.push(bullet ? bullet[1] : numbered[2]);
      continue;
    }
    flushList(); flushOptions();
    para.push(line);
  }
  flushPara(); flushList(); flushOptions();
  return html.join("");
}
function streamingHtml(text) {
  return esc(text).split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
}

// ------------------------------------------------------------------ mini graph of the cited relations
function miniGraph(data, onNode) {
  const g = data.graph;
  if (!g || !g.nodes?.length) return null;
  const W = 340, H = 230, pad = 34;
  const xs = g.nodes.map((n) => n.x), ys = g.nodes.map((n) => n.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const sx = (x) => (x1 === x0 ? W / 2 : pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad));
  const sy = (y) => (y1 === y0 ? H / 2 : pad * 0.7 + ((y - y0) / (y1 - y0)) * (H - 1.4 * pad));
  const pos = new Map(g.nodes.map((n) => [n.node_id, [sx(n.x), sy(n.y)]]));
  const cited = new Map((data.sources || []).map((s) => [s.edge_uid, s.number]));
  const labelled = new Set(g.nodes.filter((n) => n.focus).map((n) => n.node_id));
  [...g.nodes].sort((a, b) => b.degree - a.degree).slice(0, 7).forEach((n) => labelled.add(n.node_id));
  const edges = g.edges.filter((e) => pos.has(e.subject_id) && pos.has(e.object_id)).map((e, i) => {
    const [ax, ay] = pos.get(e.subject_id), [bx, by] = pos.get(e.object_id);
    const mx = (ax + bx) / 2 + (by - ay) * 0.12, my = (ay + by) / 2 - (bx - ax) * 0.12;
    return `<path class="m-edge fam-${familyOf(e.predicate)}" data-uid="${esc(e.edge_uid)}" data-n="${cited.get(e.edge_uid) || ""}" style="--i:${i}"
      d="M${ax.toFixed(1)},${ay.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}"><title>${esc(PREDICATES[e.predicate]?.role || e.predicate)}</title></path>`;
  }).join("");
  const nodes = g.nodes.map((n) => {
    const [x, y] = pos.get(n.node_id);
    const r = n.focus ? 7 : 3.5 + Math.min(3, Math.log2(1 + (n.degree || 1)) / 2);
    const left = x > W * 0.72;
    return `<g class="m-node ${n.focus ? "focus" : ""}" data-id="${esc(n.node_id)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><g>
      <circle r="${r.toFixed(1)}"/>${labelled.has(n.node_id) ? `<text x="${left ? -r - 4 : r + 4}" y="3.5" text-anchor="${left ? "end" : "start"}">${esc(truncate(n.name, 20))}</text>` : ""}
      <title>${esc(n.name)}</title></g></g>`;
  }).join("");
  const box = h(`<div class="mini-graph"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sơ đồ các quan hệ được dẫn trong câu trả lời">${edges}${nodes}</svg></div>`);
  // animate only once the box is in the page: nodes made from a <template> belong to an inert document
  box.play = () => {
    if (reducedMotion()) return;
    $$(".m-edge", box).forEach((p, i) => {
      const len = p.getTotalLength?.() || 120;
      p.style.strokeDasharray = `${len} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      const a = p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 420, delay: 200 + i * 35, fill: "forwards", easing: "ease-out" });
      a.onfinish = () => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; a.cancel(); };
    });
    $$(".m-node", box).forEach((n, i) => {
      const inner = n.firstElementChild;
      inner.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
        { duration: 300, delay: (n.classList.contains("focus") ? 0 : 160) + i * 18, fill: "backwards", easing: "cubic-bezier(.3,1.4,.5,1)" });
    });
  };
  box.addEventListener("click", (e) => { const n = e.target.closest(".m-node"); if (n) onNode(n.dataset.id); });
  return box;
}

function sourceCard(s) {
  const rel = { predicate: s.predicate, subject_id: s.subject_id, object_id: s.object_id, subject_name: s.subject, object_name: s.object,
    factual_status: s.factual_status, superseded_by: s.superseded_by };
  const link = (id, name) => `<a href="${entityHref(id)}" data-id="${esc(id)}">${esc(name)}</a>`;
  const ev = (s.evidence || [])[0];
  const date = ev ? urlDate(ev.source_url) : "";
  return `<div class="source-card fam-${familyOf(s.predicate)}" data-n="${s.number}" data-uid="${esc(s.edge_uid)}">
    <div class="s-head"><span class="cite" aria-hidden="true">${s.number}</span><div>${sentence(rel, { html: true, link })}
      <div class="small muted" style="margin-top:2px">${esc(statusLabel(rel))} · ${fmtNum(s.article_count)} bài</div></div></div>
    ${ev ? `<blockquote class="quote fam-${familyOf(s.predicate)}"><p>${esc(truncate(ev.evidence_text, 320))}</p><footer><span>${esc(publisherName(ev.publisher))}</span>
      ${date ? `<span>${esc(fmtDate(date))}</span>` : ""}<a href="${esc(ev.source_url)}" target="_blank" rel="noopener">Đọc bài gốc ↗</a></footer></blockquote>` : ""}
  </div>`;
}

// ------------------------------------------------------------------ page
export async function mount(main, params) {
  const root = h(`<div class="assistant">
    <aside class="conv-list" aria-label="Hội thoại">
      <button class="btn primary new" id="new-chat">+ Hội thoại mới</button>
      <h3>Gần đây</h3><div class="conv-items" id="conv-items"></div>
    </aside>
    <section class="chat-col">
      <div class="chat-scroll" id="chat-scroll"><div class="chat-inner" id="chat"></div></div>
      <form class="composer" id="composer"><div class="chat-inner">
        <textarea id="input" rows="1" placeholder="Hỏi về lãnh đạo, sở hữu, giao dịch, pháp lý của doanh nghiệp…" aria-label="Câu hỏi"></textarea>
        <button class="send" id="send" type="submit" aria-label="Gửi">${ICONS.send}</button></div>
        <div class="hint">Trả lời dựa trên đồ thị dựng từ báo chí, kèm nguồn. Có thể thiếu hoặc nhầm; hãy đọc câu trích dẫn gốc.</div>
      </form>
    </section>
    <aside class="evidence-col" aria-label="Nguồn">
      <div class="col-head"><h3>Nguồn của câu trả lời</h3><p id="ev-sub">Các quan hệ trong đồ thị mà câu trả lời dựa vào.</p></div>
      <div class="evidence-scroll" id="ev-scroll"></div>
    </aside>
  </div>`);
  main.append(root);
  const chat = $("#chat", root), scroller = $("#chat-scroll", root), input = $("#input", root), send = $("#send", root);
  const evScroll = $("#ev-scroll", root);
  let sessions = loadAll();
  let session = null;      // { id, title, updated, messages: [{role, text, data}] }
  let busy = null;         // AbortController while streaming
  let selected = null;     // bot message element whose sources are shown

  // ---- conversation list
  function renderList() {
    const box = $("#conv-items", root);
    box.innerHTML = sessions.length ? sessions.map((s) => `<div class="conv-item" role="button" tabindex="0" data-id="${esc(s.id)}" aria-current="${session?.id === s.id}">
      <span title="${esc(s.title)}">${esc(s.title)}</span><button class="del" data-del="${esc(s.id)}" aria-label="Xóa hội thoại">×</button></div>`).join("")
      : '<p class="small muted" style="padding:4px 10px">Chưa có hội thoại.</p>';
  }
  $("#conv-items", root).addEventListener("click", (e) => {
    const del = e.target.closest("[data-del]");
    if (del) {
      const id = del.dataset.del;
      sessions = sessions.filter((s) => s.id !== id);
      saveAll(sessions);
      fetch(`/api/chat/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
      if (session?.id === id) newChat(); else renderList();
      return;
    }
    const item = e.target.closest(".conv-item");
    if (item) openSession(item.dataset.id);
  });
  $("#new-chat", root).addEventListener("click", () => newChat());

  function persist() {
    if (!session?.id) return;
    session.updated = Date.now();
    sessions = [session, ...sessions.filter((s) => s.id !== session.id)];
    saveAll(sessions);
    localStorage.setItem(CURRENT, session.id);
    renderList();
  }

  // ---- welcome
  function welcome() {
    chat.innerHTML = `<div class="welcome fade-in"><h1>Trợ lý tra cứu doanh nghiệp</h1>
      <p>Hỏi bằng tiếng Việt về ai lãnh đạo, ai sở hữu, công ty nào bị xử phạt, hai bên liên quan ra sao. Mỗi câu trả lời
        đánh số nguồn; bấm số để xem câu trích dẫn trong bài báo.</p>
      <div class="example-grid">${EXAMPLES.map((g) => `<div class="card example-group"><h3><span class="dot fam fam-${g.fam}"></span>${esc(g.title)}</h3>
        ${g.items.map((q) => `<button data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div>`).join("")}</div>
      <p class="small muted" style="margin-top:16px">Trợ lý không đưa lời khuyên đầu tư và không kết luận ai có tội: bị khởi tố hay bị xử phạt không đồng nghĩa với bị kết tội.</p></div>`;
    evScroll.innerHTML = '<p class="small muted" style="padding-top:12px">Nguồn sẽ hiện ở đây khi có câu trả lời.</p>';
  }

  function newChat() {
    busy?.abort();
    session = null;
    selected = null;
    localStorage.removeItem(CURRENT);
    welcome();
    renderList();
    input.focus();
  }

  async function openSession(id) {
    busy?.abort();
    let found = sessions.find((s) => s.id === id);
    if (!found) {
      try {
        const turns = await getJSON(`/api/chat/${encodeURIComponent(id)}`, { cacheable: false });
        found = { id, title: turns.find((t) => t.role === "user")?.text?.slice(0, 60) || "Hội thoại", updated: Date.now(),
          messages: turns.map((t) => ({ role: t.role === "user" ? "user" : "bot", text: t.text, data: { entities: t.entities, clarify: t.clarify } })) };
      } catch { newChat(); return; }
    }
    session = found;
    localStorage.setItem(CURRENT, id);
    chat.replaceChildren();
    let last = null;
    for (const m of session.messages) {
      if (m.role === "user") addUser(m.text, false);
      else last = addBot(m.text, m.data || {}, false);
    }
    if (last) select(last);
    renderList();
    scroller.scrollTop = scroller.scrollHeight;
  }

  // ---- messages
  function addUser(text, animate = true) {
    $(".welcome", chat)?.remove();
    const el = h(`<div class="msg user"><div class="bubble"></div></div>`);
    $(".bubble", el).textContent = text;
    if (!animate) el.style.animation = "none";
    chat.append(el);
    return el;
  }
  function botShell() {
    const el = h(`<div class="msg bot"><div class="avatar">${BOT_MARK}</div><div class="body"><div class="text"><div class="typing"><i></i><i></i><i></i></div></div>
      <div class="meta"></div></div></div>`);
    chat.append(el);
    return el;
  }
  function fillBot(el, text, data) {
    el.data = data;
    $(".text", el).innerHTML = renderAnswer(text, data);
    const meta = [];
    if (data.sources?.length) meta.push(`${data.sources.length} nguồn`);
    if (data.model_used === false && data.kind && !data.refusal) meta.push("trả lời theo mẫu");
    if (data.cached) meta.push("trả lời đã lưu");
    $(".meta", el).innerHTML = meta.map((m) => `<span>${esc(m)}</span>`).join("<span>·</span>")
      + (data.sources?.length ? '<button class="cite" data-show="1" style="width:auto;padding:0 8px">Xem nguồn</button>' : "");
    $(".followups", el)?.remove();
    if (data.suggestions?.length) {
      const f = h(`<div class="followups">${data.suggestions.slice(0, 4).map((s) => `<button class="chip" data-ask="${esc(s)}">${esc(s)}</button>`).join("")}</div>`);
      $(".body", el).append(f);
    }
  }
  function addBot(text, data, animate = true) {
    const el = botShell();
    if (!animate) el.style.animation = "none";
    fillBot(el, text, data);
    return el;
  }

  // ---- sources panel
  function select(el) {
    if (!el?.data) return;
    selected?.classList.remove("selected");
    selected = el;
    if ($$(".msg.bot", chat).length > 1) el.classList.add("selected");
    const data = el.data;
    evScroll.replaceChildren();
    const sources = data.sources || [];
    $("#ev-sub", root).textContent = sources.length
      ? `${sources.length} quan hệ được dẫn. Rê chuột lên số trong câu trả lời để tô sáng.`
      : "Câu trả lời này không dẫn quan hệ nào trong đồ thị.";
    const graph = miniGraph(data, (id) => { location.hash = entityHref(id); });
    if (graph) { evScroll.append(graph); graph.play(); }
    if (sources.length) evScroll.append(h(`<div>${sources.map(sourceCard).join("")}</div>`));
    if (sources.some((s) => familyOf(s.predicate) === "legal")) {
      evScroll.append(h('<div class="note" style="margin-top:12px">Bị khởi tố, truy tố hay xử phạt hành chính không đồng nghĩa với bị kết tội.</div>'));
    }
    const fams = [...new Set(sources.map((s) => familyOf(s.predicate)))];
    if (fams.length) evScroll.prepend(h(`<div class="legend" style="margin:12px 0 4px">${fams.map((f) => `<span class="small" style="display:inline-flex;align-items:center;gap:5px;margin-right:10px">
      <span class="dot fam fam-${f}"></span>${esc(FAMILIES[f].label)}</span>`).join("")}</div>`));
  }
  function highlight(n, on) {
    $$(".source-card", evScroll).forEach((c) => c.classList.toggle("on", on && c.dataset.n === String(n)));
    const g = $(".mini-graph", evScroll);
    if (g) {
      g.classList.toggle("dim", on);
      $$(".m-edge", g).forEach((p) => p.classList.toggle("on", on && p.dataset.n === String(n)));
    }
    $$(".cite", chat).forEach((c) => c.classList.toggle("on", on && c.dataset.n === String(n) && c.closest(".msg") === selected));
  }

  chat.addEventListener("click", (e) => {
    const ask = e.target.closest("[data-ask]");
    if (ask) { submit(ask.dataset.ask); return; }
    const opt = e.target.closest("[data-send]");
    if (opt) { submit(opt.dataset.send, `${opt.dataset.send}. ${opt.dataset.label}`); return; }
    const msg = e.target.closest(".msg.bot");
    const cite = e.target.closest(".cite");
    if (msg && msg !== selected) select(msg);
    if (cite?.dataset.n) {
      const card = $(`.source-card[data-n="${cite.dataset.n}"]`, evScroll);
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
      highlight(cite.dataset.n, true);
      setTimeout(() => highlight(cite.dataset.n, false), 1600);
    }
  });
  chat.addEventListener("mouseover", (e) => {
    const cite = e.target.closest(".cite[data-n]");
    if (cite && cite.closest(".msg") === selected) highlight(cite.dataset.n, true);
    const ent = e.target.closest("a[data-id]");
    if (ent) prefetchEntity(ent.dataset.id);
  });
  chat.addEventListener("mouseout", (e) => { if (e.target.closest(".cite[data-n]")) highlight(null, false); });
  evScroll.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".source-card");
    if (card) {
      const g = $(".mini-graph", evScroll);
      if (g) { g.classList.add("dim"); $$(".m-edge", g).forEach((p) => p.classList.toggle("on", p.dataset.uid === card.dataset.uid)); }
    }
  });
  evScroll.addEventListener("mouseleave", () => highlight(null, false));

  // ---- sending
  function setBusy(controller) {
    busy = controller;
    send.innerHTML = controller ? ICONS.stop : ICONS.send;
    send.setAttribute("aria-label", controller ? "Dừng" : "Gửi");
    send.disabled = !controller && !input.value.trim();
  }
  async function submit(text, shown = null) {
    text = text.trim();
    if (!text || busy) return;
    input.value = "";
    autosize();
    addUser(shown || text);
    const bot = botShell();
    const near = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 140;
    scroller.scrollTop = scroller.scrollHeight;
    const controller = new AbortController();
    setBusy(controller);
    let streamed = "", final = null;
    const textEl = $(".text", bot);
    try {
      await chatStream({ message: text, session_id: session?.id || undefined }, (name, data) => {
        if (name === "meta") {
          if (data.entities?.length) $(".meta", bot).textContent = `Đang tra: ${data.entities.map((e) => e.name).slice(0, 3).join(", ")}…`;
        } else if (name === "delta") {
          const stick = near();
          streamed += data.text;
          textEl.innerHTML = streamingHtml(streamed);
          textEl.classList.add("caret-blink");
          if (stick) scroller.scrollTop = scroller.scrollHeight;
        } else if (name === "final") {
          final = data;
        } else if (name === "error") {
          throw new Error(data.message || "Có lỗi khi tạo câu trả lời.");
        }
      }, controller.signal);
    } catch (error) {
      textEl.classList.remove("caret-blink");
      if (error.name === "AbortError") {
        textEl.innerHTML = streamed ? streamingHtml(streamed) + '<p class="small muted">(Đã dừng.)</p>' : '<p class="small muted">Đã dừng.</p>';
      } else {
        textEl.innerHTML = `<p>Không nhận được câu trả lời: ${esc(error.message)}. Thử gửi lại.</p>`;
      }
      $(".meta", bot).textContent = "";
      setBusy(null);
      return;
    }
    textEl.classList.remove("caret-blink");
    setBusy(null);
    if (!final) { textEl.innerHTML = "<p>Không nhận được câu trả lời. Thử gửi lại.</p>"; return; }
    const data = slim(final);
    const stickEnd = near();
    fillBot(bot, final.answer, data);
    if (!session) session = { id: final.session_id, title: (shown || text).slice(0, 60), updated: Date.now(), messages: [] };
    session.id = final.session_id;
    session.messages.push({ role: "user", text: shown || text }, { role: "bot", text: final.answer, data });
    persist();
    select(bot);
    if (stickEnd) scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
  }

  function autosize() {
    input.style.height = "auto";
    input.style.height = `${Math.min(180, input.scrollHeight)}px`;
    if (!busy) send.disabled = !input.value.trim();
  }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(input.value); }
  });
  $("#composer", root).addEventListener("submit", (e) => {
    e.preventDefault();
    if (busy) busy.abort(); else submit(input.value);
  });

  // ---- start
  renderList();
  const start = params.s || (params.q ? null : localStorage.getItem(CURRENT));
  if (start) await openSession(start); else welcome();
  autosize();
  if (params.q) {
    history.replaceState(null, "", "#/tro-ly");
    if (session) newChat();
    submit(params.q);
  } else {
    input.focus();
  }
  setTitle("Trợ lý");
  return {
    update(p) {
      if (p.q) { history.replaceState(null, "", "#/tro-ly"); newChat(); submit(p.q); }
      else if (p.s) openSession(p.s);
      return true;
    },
    unmount() { busy?.abort(); },
  };
}
