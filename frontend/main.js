// VCKG website: hash router and page lifecycle. Pages live in src/pages; each exports mount(main, params) and
// may return { update(params) } to take a new route of the same kind in place (entity -> entity keeps the diagram).
import { installShortcut, searchBox, hideTip, setTitle } from "./src/ui.js";
import { installBackdrop } from "./src/backdrop.js";
import * as home from "./src/pages/home.js";
import * as entity from "./src/pages/entity.js";
import * as relation from "./src/pages/relation.js";
import * as network from "./src/pages/network.js";
import * as assistant from "./src/pages/assistant.js";

const ROUTES = [
  { name: "home", match: /^\/?$/, page: home, nav: "home" },
  { name: "entity", match: /^\/e\/(.+)$/, page: entity, nav: null },
  { name: "relation", match: /^\/quan-he$/, page: relation, nav: "relation", title: "Tra quan hệ" },
  { name: "network", match: /^\/mang$/, page: network, nav: "network", title: "Toàn cảnh mạng" },
  { name: "assistant", match: /^\/tro-ly$/, page: assistant, nav: "assistant", title: "Trợ lý" },
];

let current = null; // { route, instance }

function parse() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  const params = Object.fromEntries(new URLSearchParams(query));
  for (const route of ROUTES) {
    const m = path.match(route.match);
    if (m) {
      if (m[1]) params.id = decodeURIComponent(m[1]);
      return { route, params, key: raw };
    }
  }
  return { route: ROUTES[0], params, key: raw };
}

async function navigate() {
  const { route, params } = parse();
  hideTip();
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === route.nav) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.body.classList.toggle("assistant-mode", route.name === "assistant");
  if (current && current.route === route && current.instance?.update) {
    const kept = await current.instance.update(params);
    if (kept !== false) return;
  }
  current?.instance?.unmount?.();
  const main = document.getElementById("main");
  main.replaceChildren();
  window.scrollTo({ top: 0, behavior: "instant" });
  setTitle(route.title);
  current = { route, instance: null };
  const mine = current;
  const instance = await route.page.mount(main, params);
  if (current === mine) mine.instance = instance;
  else instance?.unmount?.();
}

/** Links shared from the previous interface (/?view=relation&a=..&b=..) open the matching page. */
function legacyLink() {
  const q = new URLSearchParams(location.search);
  const view = q.get("view");
  if (!view && !q.get("node")) return;
  let hash = "#/";
  if (view === "relation" && q.get("a")) hash = `#/quan-he?a=${encodeURIComponent(q.get("a"))}${q.get("b") ? `&b=${encodeURIComponent(q.get("b"))}` : ""}`;
  else if (view === "ask" && q.get("q")) hash = `#/tro-ly?q=${encodeURIComponent(q.get("q"))}`;
  else if (view === "special") hash = `#/mang?special=${encodeURIComponent(q.get("kind") || "bridge")}`;
  else if (q.get("node")) hash = `#/e/${encodeURIComponent(q.get("node"))}`;
  else if (["overview", "global", "community"].includes(view)) hash = "#/mang";
  history.replaceState(null, "", `/${hash}`);
}

function start() {
  legacyLink();
  installBackdrop();
  const box = searchBox({ shortcut: true });
  document.getElementById("header-search").append(box);
  installShortcut(box);
  window.addEventListener("hashchange", navigate);
  navigate();
}

start();
