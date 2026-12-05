// Fetching with a small in-memory cache, so pages opened before (or hovered, see prefetch) show at once.

const cache = new Map();
const inflight = new Map();
const MAX = 60;

export async function getJSON(url, { cacheable = true, signal } = {}) {
  if (cacheable && cache.has(url)) return cache.get(url);
  if (cacheable && inflight.has(url)) return inflight.get(url);
  const request = fetch(url, { signal, headers: { Accept: "application/json" } }).then(async (response) => {
    if (!response.ok) {
      let detail = `${response.status}`;
      try { detail = (await response.json()).detail || detail; } catch { /* not JSON */ }
      throw new Error(detail);
    }
    return response.json();
  });
  if (cacheable) inflight.set(url, request);
  try {
    const data = await request;
    if (cacheable) {
      cache.set(url, data);
      if (cache.size > MAX) cache.delete(cache.keys().next().value);
    }
    return data;
  } finally {
    inflight.delete(url);
  }
}

export const cached = (url) => cache.get(url);

export const api = {
  home: () => getJSON("/api/site/home"),
  search: (q, limit = 8) => getJSON(`/api/site/search?q=${encodeURIComponent(q)}&limit=${limit}`),
  entityUrl: (id) => `/api/site/entity/${encodeURIComponent(id)}`,
  entity: (id) => getJSON(`/api/site/entity/${encodeURIComponent(id)}`),
  network: () => getJSON("/api/site/network"),
  relation: (a, b, { excludeAuthorities = true, currentOnly = false } = {}) => getJSON(
    `/api/relation?start_id=${encodeURIComponent(a)}&target_id=${encodeURIComponent(b)}&k=4&max_hops=5`
    + `&exclude_authorities=${excludeAuthorities}&current_only=${currentOnly}`),
  community: (id, maxNodes = 260) => getJSON(
    `/api/graph/subgraph?scope=community&community_id=${id}&max_nodes=${maxNodes}&max_edges=${maxNodes * 3}`),
  edges: (uids) => getJSON(`/api/site/edges?${uids.map((u) => `uids=${encodeURIComponent(u)}`).join("&")}`),
  edge: (uid) => getJSON(`/api/graph/edge/${encodeURIComponent(uid)}?limit=6`),
};

const prefetchTimers = new Map();
/** Start loading an entity when the pointer rests on a link to it. */
export function prefetchEntity(id) {
  if (!id || cache.has(api.entityUrl(id)) || prefetchTimers.has(id)) return;
  prefetchTimers.set(id, setTimeout(() => {
    prefetchTimers.delete(id);
    api.entity(id).catch(() => {});
  }, 120));
}
export function cancelPrefetch(id) {
  clearTimeout(prefetchTimers.get(id));
  prefetchTimers.delete(id);
}

/** POST /api/chat/stream as server-sent events; calls onEvent(name, data). Returns when the stream ends. */
export async function chatStream(body, onEvent, signal) {
  const response = await fetch("/api/chat/stream", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify(body), signal,
  });
  if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let cut;
    while ((cut = buffer.indexOf("\n\n")) >= 0) {
      const block = buffer.slice(0, cut);
      buffer = buffer.slice(cut + 2);
      const name = (block.match(/^event: (.*)$/m) || [])[1] || "message";
      const data = (block.match(/^data: (.*)$/m) || [])[1];
      if (data) onEvent(name, JSON.parse(data));
    }
  }
}
