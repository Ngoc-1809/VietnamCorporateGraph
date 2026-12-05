// Shared pieces: the search box with suggestions, the tooltip, the route progress bar, small HTML helpers.
import { api, prefetchEntity } from "./api.js";
import { ICONS, esc, sentence, typeIcon, TYPE_LABEL } from "./format.js";

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export function h(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function setTitle(text) {
  document.title = text ? `${text} · VCKG` : "VCKG · Bản đồ doanh nghiệp Việt Nam";
}

// ---------------------------------------------------------------- progress bar
const bar = () => document.getElementById("route-progress");
export function progressStart() { const b = bar(); b.className = "route-progress"; void b.offsetWidth; b.classList.add("on"); }
export function progressDone() { const b = bar(); b.classList.remove("on"); b.classList.add("done"); }

// ---------------------------------------------------------------- tooltip
export function showTip(html, x, y) {
  const tip = document.getElementById("tooltip");
  tip.innerHTML = html;
  tip.hidden = false;
  const w = tip.offsetWidth, hgt = tip.offsetHeight;
  const left = Math.min(window.innerWidth - w - 12, x + 14);
  const top = y + hgt + 24 > window.innerHeight ? y - hgt - 12 : y + 16;
  tip.style.left = `${Math.max(8, left)}px`;
  tip.style.top = `${Math.max(8, top)}px`;
}
export function hideTip() { document.getElementById("tooltip").hidden = true; }

// ---------------------------------------------------------------- headline text for lists
export function headlineText(item) {
  const hl = item.headline;
  if (!hl) return TYPE_LABEL[item.entity_type] || "";
  return sentence(hl);
}

// ---------------------------------------------------------------- search box
/**
 * Search box with suggestions (keyboard: ↑ ↓ Enter Esc; "/" focuses the header box).
 * onPick(item) is called with the chosen entity; default opens its profile.
 */
export function searchBox({ placeholder = "Tìm doanh nghiệp, người, mã CK…", big = false, onPick, autofocus = false,
  shortcut = false } = {}) {
  const root = h(`<div class="search ${big ? "big" : ""}" role="combobox" aria-haspopup="listbox" aria-expanded="false">
    <span class="search-icon">${ICONS.search}</span>
    <input type="search" placeholder="${esc(placeholder)}" autocomplete="off" spellcheck="false" aria-autocomplete="list">
    ${shortcut ? "<kbd>/</kbd>" : ""}
  </div>`);
  const input = $("input", root);
  let list = null, items = [], active = -1, timer = null, seq = 0;
  const pick = onPick || ((item) => { location.hash = `#/e/${encodeURIComponent(item.node_id)}`; });

  function close() {
    list?.remove();
    list = null;
    active = -1;
    root.setAttribute("aria-expanded", "false");
  }
  function render() {
    close();
    list = h('<div class="suggest" role="listbox"></div>');
    if (!items.length) {
      list.append(h(`<div class="suggest-empty">Không tìm thấy “${esc(input.value)}”. Thử tên khác hoặc mã cổ phiếu.</div>`));
    }
    items.forEach((item, i) => {
      const el = h(`<div class="suggest-item" role="option" id="sg-${i}" aria-selected="false">
        ${typeIcon(item.entity_type)}
        <div style="min-width:0"><div class="name">${esc(item.name)}</div><div class="sub">${esc(headlineText(item))}</div></div>
        ${item.ticker ? `<span class="ticker">${esc(item.ticker)}</span>` : ""}
      </div>`);
      el.addEventListener("mousedown", (e) => { e.preventDefault(); choose(i); });
      el.addEventListener("mouseenter", () => { prefetchEntity(item.node_id); });
      list.append(el);
    });
    root.append(list);
    root.setAttribute("aria-expanded", "true");
  }
  function highlight(i) {
    if (!list || !items.length) return;
    active = (i + items.length) % items.length;
    [...list.children].forEach((el, j) => el.setAttribute("aria-selected", String(j === active)));
    input.setAttribute("aria-activedescendant", `sg-${active}`);
    list.children[active]?.scrollIntoView({ block: "nearest" });
    prefetchEntity(items[active].node_id);
  }
  function choose(i) {
    const item = items[i];
    if (!item) return;
    close();
    input.value = "";
    input.blur();
    pick(item);
  }
  input.addEventListener("input", () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) { close(); return; }
    timer = setTimeout(async () => {
      const mine = ++seq;
      try {
        const found = await api.search(q, 8);
        if (mine !== seq || input.value.trim() !== q) return;
        items = found;
        render();
        if (items.length) highlight(0);
      } catch { /* keep the box usable */ }
    }, 110);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); highlight(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); highlight(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); choose(active < 0 ? 0 : active); }
    else if (e.key === "Escape") { close(); input.blur(); }
  });
  input.addEventListener("blur", () => setTimeout(close, 120));
  if (autofocus) requestAnimationFrame(() => input.focus());
  root.focusInput = () => input.focus();
  return root;
}

export function installShortcut(box) {
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      box.focusInput();
    }
  });
}

export function errorBlock(message, retry) {
  const el = h(`<div class="container"><div class="empty-state"><h3>Không tải được dữ liệu</h3><p>${esc(message)}</p>
    <p style="margin-top:14px"><button class="btn">Thử lại</button></p></div></div>`);
  $("button", el).addEventListener("click", retry);
  return el;
}
