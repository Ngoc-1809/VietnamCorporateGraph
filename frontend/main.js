import { MultiDirectedGraph, UndirectedGraph } from 'graphology';
import circlepack from 'graphology-layout/circlepack';
import forceAtlas2 from 'graphology-layout-forceatlas2';
import FA2Layout from 'graphology-layout-forceatlas2/worker';
import Sigma, { DEFAULT_STYLES } from 'sigma';
import { extremityArrow, layerDashed, layerFill, layerPlain, pathCurved,
  sdfCircle, sdfDiamond, sdfSquare, sdfTriangle } from 'sigma/rendering';

const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const num = (value, digits = 0) => Number(value || 0).toLocaleString('vi-VN', { maximumFractionDigits: digits });
const params = new URLSearchParams(location.search);
const TYPES = { PERSON: '#6ed8c5', ORGANIZATION: '#83bfff', BANK: '#a2a1ff',
  REGULATOR: '#e1b5f8', GOVERNMENT_AGENCY: '#e1b5f8', BOND_ISSUE: '#e9c579', BOND: '#e9c579' };
const SYMMETRIC = new Set(['JOINT_VENTURE_WITH', 'PARTNERS_WITH']);
const MAX_DRAWN_NODES = 500;
const MAX_DRAWN_EDGES = 1000;
const PREDICATES = { CEO_OF: 'Tổng giám đốc', CHAIR_OF: 'Chủ tịch', BOARD_MEMBER_OF: 'HĐQT',
  FOUNDED: 'Sáng lập', OWNS_SHARES_IN: 'Sở hữu cổ phần', SUBSIDIARY_OF: 'Công ty con',
  ACQUIRED: 'Mua lại', LENDS_TO: 'Cho vay', ISSUED_BOND: 'Phát hành trái phiếu',
  JOINT_VENTURE_WITH: 'Liên doanh', PARTNERS_WITH: 'Hợp tác', SANCTIONED_BY: 'Xử phạt',
  PROSECUTED_BY: 'Khởi tố / truy tố' };
const PATH_COLOR = '#f5a524';
const DIM_EDGE = '#5d7488';
const GROUPS = { leadership: ['CHAIR_OF', 'CEO_OF', 'BOARD_MEMBER_OF', 'FOUNDED'],
  ownership: ['OWNS_SHARES_IN', 'SUBSIDIARY_OF', 'ACQUIRED'], finance: ['LENDS_TO', 'ISSUED_BOND'],
  partnership: ['PARTNERS_WITH', 'JOINT_VENTURE_WITH'], legal: ['SANCTIONED_BY', 'PROSECUTED_BY'] };
const TYPE_NAMES = { PERSON: 'Người', ORGANIZATION: 'Tổ chức', BANK: 'Ngân hàng', REGULATOR: 'Cơ quan quản lý',
  GOVERNMENT_AGENCY: 'Cơ quan nhà nước', BOND_ISSUE: 'Lô trái phiếu', BOND: 'Lô trái phiếu' };
const STATUS_NAMES = { FACT: 'đang hiệu lực', HISTORICAL: 'trước đây', ENDED: 'đã kết thúc', PLANNED: 'dự kiến',
  ALLEGED: 'bị cáo buộc' };
const requestedCommunity = Number(params.get('community_id'));
const state = { mode: 'unified',
  view: params.get('node') ? 'neighborhood' : params.get('view') === 'community' && Number.isInteger(requestedCommunity)
    && params.has('community_id') ? 'community' : params.get('view') === 'relation' && params.get('a') && params.get('b') ? 'relation'
      : ['overview', 'global', 'special'].includes(params.get('view')) ? params.get('view') : 'overview',
  focusId: params.get('node'), communityId: params.has('community_id') ? requestedCommunity : null,
  target: null, metrics: null, options: null, graphData: null, renderer: null, layout: null, request: 0,
  selectedNode: null, communityOffset: 0, communityRequest: 0,
  limits: { global: [300, 700], neighborhood: [80, 200] },
  relation: { a: null, b: null, result: null, selected: 0, request: 0 },
  special: { kind: 'bridge', result: null, selected: null, request: 0 } };

async function api(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    let detail;
    try { detail = (await response.json()).detail; } catch { detail = response.statusText; }
    throw Error(detail || response.statusText);
  }
  return response.json();
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => { value = (1664525 * value + 1013904223) >>> 0; return value / 4294967296; };
}

function destroyGraph() {
  if (state.layout) { state.layout.stop(); state.layout = null; }
  if (state.renderer) { state.renderer.kill(); state.renderer = null; }
  $('#graph').replaceChildren();
}

function selectedValues(container, kind) {
  const boxes = [...$(container).querySelectorAll('input[type=checkbox]')];
  const checked = boxes.filter(box => box.checked).map(box => box.value);
  return checked.length === boxes.length ? [] : checked.length ? checked : [`__NO_${kind}__`];
}

function controls() {
  const maxNode = Math.max(1, Math.min(MAX_DRAWN_NODES, Number(state.metrics?.node_count || MAX_DRAWN_NODES)));
  const maxEdge = Math.max(0, Math.min(MAX_DRAWN_EDGES, Number(state.options?.eligible_edges ?? MAX_DRAWN_EDGES)));
  const nodeLimit = Math.min(maxNode, Math.max(1, Number($('#node-limit').value) || 1));
  const edgeLimit = Math.min(maxEdge, Math.max(0, Number($('#edge-limit').value) || 0));
  const minDegree = Math.min(1000, Math.max(0, Number($('#min-degree').value) || 0));
  $('#node-limit').value = nodeLimit;
  $('#edge-limit').value = edgeLimit;
  $('#min-degree').value = minDegree;
  return { nodeLimit, edgeLimit, minDegree, hops: Number($('#hops').value),
    types: selectedValues('#type-filters', 'TYPE'), predicates: selectedValues('#predicate-filters', 'RELATION') };
}

function filterQuery(filters) {
  const query = new URLSearchParams({ mode: state.mode, min_incident_edges: filters.minDegree });
  filters.types.forEach(value => query.append('types', value));
  filters.predicates.forEach(value => query.append('predicates', value));
  return query;
}

function syncUrl() {
  const query = new URLSearchParams({ mode: state.mode, view: state.view });
  if (state.focusId && state.view === 'neighborhood') query.set('node', state.focusId);
  if (state.communityId !== null && state.view === 'community') query.set('community_id', state.communityId);
  if (state.view === 'relation' && state.relation.a && state.relation.b) {
    query.set('a', state.relation.a.node_id); query.set('b', state.relation.b.node_id);
  }
  if (state.view === 'special') query.set('kind', state.special.kind);
  history.replaceState(null, '', '?' + query);
}

function setActiveView() {
  document.querySelectorAll('#view-tabs button').forEach(button =>
    button.classList.toggle('active', button.dataset.view === state.view ||
      (state.view === 'community' && button.dataset.view === 'global')));
  $('#filter-note').textContent = state.view === 'overview'
    ? 'Ở Tổng quan, giới hạn node/cạnh áp dụng sau khi mở mạng chi tiết.'
    : 'Giới hạn là mức tối đa. Số thực vẽ có thể thấp hơn khi bộ lọc loại cạnh hoặc node.';
  const overview = state.view === 'overview';
  $('#node-limit').disabled = overview;
  $('#edge-limit').disabled = overview;
  $('#hops').disabled = state.view !== 'neighborhood';
}

function setView(view, focusId = null, communityId = null) {
  if (view === 'neighborhood' && !focusId) {
    $('#graph-note').textContent = 'Hãy tìm hoặc click một node để mở mạng quanh nó.';
    return;
  }
  if (state.view !== view && (view === 'global' || view === 'neighborhood' || view === 'community')) {
    const pair = state.limits[view === 'neighborhood' ? 'neighborhood' : 'global'];
    $('#node-limit').value = pair[0];
    $('#edge-limit').value = pair[1];
  }
  state.view = view;
  state.focusId = view === 'neighborhood' ? focusId : null;
  state.communityId = view === 'community' ? communityId : null;
  document.body.classList.remove('filters-open');
  setActiveView();
  syncUrl();
  renderGraph();
}

function checkboxes(selector, counts, label) {
  $(selector).replaceChildren(...Object.entries(counts).map(([value, count]) => {
    const wrapper = document.createElement('label');
    wrapper.innerHTML = `<input type="checkbox" value="${esc(value)}" checked>
      <span>${esc(label(value))}</span><small>${num(count)}</small>`;
    return wrapper;
  }));
}

async function loadCommunities(reset = false) {
  if ($('#community-browser').hidden || !state.metrics) return;
  if (reset) { state.communityOffset = 0; $('#community-list').replaceChildren(); }
  const ticket = ++state.communityRequest;
  const query = filterQuery(controls());
  query.set('q', $('#community-search').value.trim());
  query.set('limit', 20);
  query.set('offset', state.communityOffset);
  $('#community-total').textContent = 'Đang tìm cộng đồng…';
  try {
    const result = await api('/api/graph/communities?' + query);
    if (ticket !== state.communityRequest) return;
    const list = $('#community-list');
    for (const row of result.communities) {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `<strong>${esc(row.name)}</strong><small>${num(row.node_count)} node · ${num(row.edge_count)} cạnh nội bộ</small>`;
      button.onclick = () => { setView('community', null, row.id); $('#community-browser').hidden = true; };
      list.append(button);
    }
    state.communityOffset += result.communities.length;
    $('#community-total').textContent = `${num(result.total)} cộng đồng sau lọc · đang hiện ${num(state.communityOffset)}`;
    $('#community-more').hidden = state.communityOffset >= result.total;
    if (!result.total) list.textContent = 'Không có cộng đồng phù hợp.';
  } catch (error) { if (ticket === state.communityRequest) $('#community-total').textContent = error.message; }
}

function openCommunityBrowser() {
  $('#community-browser').hidden = false;
  document.body.classList.add('filters-open');
  loadCommunities(true);
  $('#community-search').focus();
}

async function loadMode() {
  const expected = state.mode;
  try {
    const [metrics, options] = await Promise.all([
      api('/api/stats?mode=' + expected), api('/api/graph/options?mode=' + expected)]);
    if (state.mode !== expected) return;
    state.metrics = metrics;
    state.options = options;
    const sw = metrics.small_world;
    $('#summary').innerHTML = `<div><b>${num(metrics.node_count)}</b><span>thực thể</span></div>
      <div><b>${num(metrics.display_edge_count ?? metrics.edge_count)}</b><span>quan hệ duy nhất</span></div>
      <div><b>${num(metrics.relation_types)}</b><span>loại quan hệ</span></div>
      <div><b>${num(metrics.analysis.largest_component)}</b><span>node trong thành phần lớn nhất</span></div>
      ${sw ? `<div class="small-world"><b>${num(sw.average_shortest_path, 2)} <em>/ ${num(sw.random_average_shortest_path, 2)}</em></b>
        <span>khoảng cách TB · thực tế / ngẫu nhiên</span></div>` : ''}`;
    $('#mode-note').textContent = `Một đồ thị gồm ${num(metrics.edge_count)} quan hệ duy nhất từ báo chí; các bản ghi trùng được gộp và giữ bằng chứng.`
      + (sw ? ` Thành phần lớn nhất (${num(sw.nodes)} node): đường đi ngắn nhất trung bình ${num(sw.average_shortest_path, 2)}`
        + ` so với ${num(sw.random_average_shortest_path, 2)} ở đồ thị ngẫu nhiên cùng kích thước, hệ số phân cụm`
        + ` ${num(sw.average_clustering, 3)} so với ${num(sw.random_average_clustering, 5)}, đường kính ${num(sw.diameter)}`
        + ` — mạng có tính chất thế giới nhỏ (σ ≈ ${num(sw.sigma, 0)}).` : '');
    $('#legend-relation').textContent = 'Quan hệ';
    $('#snapshot').textContent = `Snapshot: ${metrics.snapshot_id || 'không rõ'}`;
    checkboxes('#type-filters', options.types, value => value);
    checkboxes('#predicate-filters', options.predicates, value => PREDICATES[value] || value);
    $('#node-limit').max = Math.min(MAX_DRAWN_NODES, metrics.node_count);
    $('#edge-limit').max = Math.min(MAX_DRAWN_EDGES, options.eligible_edges);
    if (state.view === 'relation') await restoreRelationFromUrl();
    else if (state.view === 'special') await restoreSpecialFromUrl();
    else renderGraph();
    if (!$('#community-browser').hidden) loadCommunities(true);
  } catch (error) { $('#summary').textContent = error.message; }
}

function graphMessage(message) {
  destroyGraph();
  const element = document.createElement('div');
  element.className = 'graph-message';
  element.textContent = message;
  $('#graph').append(element);
}

function buildGraph(data) {
  const overview = data.view === 'overview';
  const graph = overview ? new UndirectedGraph() : new MultiDirectedGraph();
  const labeled = new Set([...data.nodes]
    .sort((a, b) => (overview ? b.member_count - a.member_count : b.incident_edges - a.incident_edges)
      || a.id.localeCompare(b.id))
    .slice(0, overview ? 0 : 10).map(node => node.id));
  if (overview && data.nodes.some(node => node.id === 'community:other')) labeled.add('community:other');
  if (data.focus_id) labeled.add(data.focus_id);
  for (const node of data.nodes) {
    const count = overview ? node.member_count : node.incident_edges;
    const shape = overview || node.type === 'PERSON' ? 'circle' :
      ['REGULATOR', 'GOVERNMENT_AGENCY'].includes(node.type) ? 'diamond' :
        ['BOND', 'BOND_ISSUE'].includes(node.type) ? 'triangle' : 'square';
    graph.addNode(node.id, { label: node.name, name: node.name, type: node.type,
      community: overview ? node.id : node.community,
      component: overview ? node.id : node.component,
      shape, showLabel: labeled.has(node.id),
      size: overview ? 5 + Math.min(16, Math.sqrt(count) * 0.42) :
        4 + Math.min(11, Math.sqrt(count) * 0.95),
      color: overview ? '#70a9d0' : TYPES[node.type] || '#a0b4c8' });
  }
  const parallel = new Map();
  for (const edge of data.edges) {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target) || edge.source === edge.target) continue;
    const key = `${edge.source}|${edge.target}`;
    const index = parallel.get(key) || 0;
    parallel.set(key, index + 1);
    graph.addEdgeWithKey(edge.uid, edge.source, edge.target, {
      color: state.mode === 'quarantine' ? '#c18c55' : '#668eab',
      path: 'curved', curvature: overview ? 0.16 : 0.28 + Math.min(index, 5) * 0.12,
      head: overview || SYMMETRIC.has(edge.predicate) ? undefined : 'arrow',
      size: overview ? Math.min(3.3, 1 + Math.log1p(edge.weight) / 2) : 1.3 });
  }
  circlepack.assign(graph, { hierarchyAttributes: overview ? [] : ['component', 'community'],
    rng: seededRandom(317) });
  if (overview) graph.forEachNode(id => {
    graph.setNodeAttribute(id, 'x', graph.getNodeAttribute(id, 'x') * 1.7);
    graph.setNodeAttribute(id, 'y', graph.getNodeAttribute(id, 'y') * 1.7);
  });
  if (data.view === 'neighborhood' && data.focus_id && graph.hasNode(data.focus_id)) {
    graph.setNodeAttribute(data.focus_id, 'x', 0);
    graph.setNodeAttribute(data.focus_id, 'y', 0);
    for (const hop of [1, 2, 3]) {
      const ring = data.nodes.filter(node => node.id !== data.focus_id && (node.hop || 1) === hop)
        .sort((a, b) => a.community - b.community || b.incident_edges - a.incident_edges || a.id.localeCompare(b.id));
      const radius = Math.max(30 * hop, ring.length * 2.7);
      ring.forEach((node, index) => {
        const angle = (index / ring.length) * Math.PI * 2 - Math.PI / 2;
        graph.setNodeAttribute(node.id, 'x', radius * Math.cos(angle));
        graph.setNodeAttribute(node.id, 'y', radius * Math.sin(angle));
      });
    }
  }
  return graph;
}

function emphasize(nodeId = null, edgeId = null) {
  const renderer = state.renderer;
  if (!renderer) return;
  const graph = renderer.getGraph();
  if (nodeId && !graph.hasNode(nodeId)) nodeId = null;
  if (edgeId && !graph.hasEdge(edgeId)) edgeId = null;
  const activeNodes = new Set();
  if (nodeId) {
    activeNodes.add(nodeId);
    graph.neighbors(nodeId).forEach(id => activeNodes.add(id));
  }
  if (edgeId) graph.extremities(edgeId).forEach(id => activeNodes.add(id));
  const active = Boolean(nodeId || edgeId);
  graph.forEachNode(id => renderer.setNodeState(id, { isActive: activeNodes.has(id) }));
  graph.forEachEdge((id, _attributes, source, target) =>
    renderer.setEdgeState(id, { isActive: edgeId ? id === edgeId : Boolean(nodeId && (source === nodeId || target === nodeId)) }));
  renderer.setGraphState({ hasActiveSubgraph: active });
  renderer.refresh({ skipIndexation: true });
}

function graphHeading(data) {
  const names = { overview: 'Cộng đồng trong mạng', global: 'Các node trong toàn mạng',
    community: `Cộng đồng ${state.communityId}`, neighborhood: 'Mạng quanh node được chọn' };
  $('#graph-title').textContent = names[data.view];
  $('#graph-eyebrow').textContent = data.view === 'overview' ? 'BẢN ĐỒ TỔNG QUAN' :
    data.view === 'neighborhood' ? 'CHÂN DUNG MẠNG' : 'SƠ ĐỒ NODE & CẠNH';
  const c = data.counts;
  $('#graph-counts').textContent = data.view === 'overview'
    ? `${num(c.filtered_nodes)} node · ${num(c.filtered_edges)} cạnh đủ lọc · ${num(c.shown_communities)}/${num(c.total_communities)} cộng đồng · ${num(c.shown_links)}/${num(c.total_links)} liên kết nổi bật`
    : `${num(c.drawn_nodes)}/${num(c.filtered_nodes)} node · ${num(c.drawn_edges)}/${num(c.filtered_edges)} cạnh được vẽ`;
  $('#graph-note').textContent = data.view === 'overview'
    ? 'Mỗi chấm là một cộng đồng; kích thước theo số node. Chỉ vẽ liên kết nổi bật; chọn để mở toàn bộ quan hệ trong cụm.'
    : c.truncated_nodes || c.truncated_edges
      ? 'Đang vẽ một phần mạng. Tăng giới hạn hoặc mở cộng đồng/node khác để khám phá tiếp.'
      : 'Kéo để di chuyển · cuộn để phóng to · click node để mở mạng quanh nó.';
}

function createRenderer(graph, overview, nodeCount, edgeCount) {
  return new Sigma(graph, $('#graph'), {
      primitives: {
        nodes: { shapes: [sdfCircle(), sdfSquare(), sdfDiamond(), sdfTriangle()], layers: [layerFill()] },
        edges: { paths: [pathCurved()], extremities: [extremityArrow()],
          layers: state.mode === 'quarantine'
            ? [layerDashed({ dashSize: { value: 7, mode: 'pixels' }, gapSize: { value: 5, mode: 'pixels' },
              dashColor: { attribute: 'color' }, gapColor: 0 })]
            : [layerPlain({ color: { attribute: 'color' } })] }
      },
      customNodeState: { isActive: false }, customEdgeState: { isActive: false },
      customGraphState: { hasActiveSubgraph: false },
      styles: {
        nodes: [DEFAULT_STYLES.nodes, { color: { attribute: 'color' }, size: { attribute: 'size' },
          shape: { attribute: 'shape' }, label: { attribute: 'label' }, labelColor: '#eaf4fb',
          labelFont: 'Be Vietnam Pro', labelSize: 12,
          backdropColor: '#163249', backdropShadowColor: 'rgba(0, 0, 0, 0.72)',
          backdropBorderColor: '#5fa8c4', backdropBorderWidth: 1, backdropCornerRadius: 6 },
        { when: (_attrs, item, all) => all.hasActiveSubgraph && !item.isActive,
          then: { opacity: 0.16, labelVisibility: 'hidden' } },
        { whenState: 'isActive', then: { opacity: 1, depth: 'topNodes' } },
        { when: (attrs, item) => !attrs.showLabel && !item.isHovered,
          then: { labelVisibility: 'hidden' } },
        { when: (_attrs, item, all) => overview && all.hasActiveSubgraph && !item.isHovered,
          then: { labelVisibility: 'hidden' } }],
        edges: [DEFAULT_STYLES.edges, { path: { attribute: 'path' }, head: { attribute: 'head' },
          color: { attribute: 'color' }, size: { attribute: 'size' }, opacity: 0.63 },
        { when: (_attrs, item, all) => all.hasActiveSubgraph && !item.isActive, then: { opacity: 0.055 } },
        { whenState: 'isActive', then: { opacity: 1, size: 2.3, depth: 'topEdges' } }]
      },
      settings: {
      renderLabels: true,
      itemSizesReference: overview ? 'positions' : 'screen',
      labelDensity: overview ? 0.32 : nodeCount > 40 ? 0.42 : 0.9,
      labelRenderedSizeThreshold: overview ? 10 : nodeCount > 40 ? 7 : 5,
      renderEdgeLabels: false,
      enableEdgeEvents: !overview,
      hideEdgesOnMove: edgeCount > 700,
      minCameraRatio: 0.015,
      maxCameraRatio: 5
    } });
}

async function renderGraph() {
  if (!state.metrics) return;
  if (state.view === 'relation') { renderRelationGraph(); return; }
  if (state.view === 'special') {
    const item = state.special.result?.items[state.special.selected ?? 0];
    if (item) { renderSpecialGraph(item); return; }
    state.view = 'overview';
  }
  $('#legend-path').hidden = true;
  const ticket = ++state.request;
  const filters = controls();
  const query = filterQuery(filters);
  const overview = state.view === 'overview';
  let url = '/api/graph/' + (overview ? 'overview' : 'subgraph');
  if (!overview) {
    query.set('scope', state.view);
    query.set('max_nodes', filters.nodeLimit);
    query.set('max_edges', filters.edgeLimit);
    query.set('hops', filters.hops);
    if (state.view === 'neighborhood') query.set('node_id', state.focusId);
    if (state.view === 'community') query.set('community_id', state.communityId);
  }
  url += '?' + query;
  $('#graph-counts').textContent = 'Đang lọc và bố trí mạng…';
  try {
    const data = await api(url);
    if (ticket !== state.request) return;
    state.graphData = data;
    graphHeading(data);
    if (!data.nodes.length) { graphMessage('Không có node thỏa bộ lọc. Giảm bậc tối thiểu hoặc chọn thêm loại quan hệ.'); return; }
    destroyGraph();
    const graph = buildGraph(data);
    const renderer = createRenderer(graph, overview, data.nodes.length, data.edges.length);
    state.renderer = renderer;
    renderer.on('clickNode', ({ node }) => {
      if (overview) {
        if (node === 'community:other') {
          openCommunityBrowser();
        } else {
          setView('community', null, Number(node.split(':')[1]));
        }
      } else {
        focusNode(node);
      }
    });
    if (!overview) renderer.on('clickEdge', ({ edge }) => showEdge(edge));
    renderer.on('enterNode', ({ node }) => emphasize(node));
    renderer.on('leaveNode', () => emphasize(state.selectedNode));
    if (!overview && state.view !== 'neighborhood' && data.nodes.length <= 230 && data.edges.length) {
      state.layout = new FA2Layout(graph, { settings: { ...forceAtlas2.inferSettings(graph),
        barnesHutOptimize: true, gravity: 1.5, slowDown: 7 } });
      state.layout.start();
      const active = state.layout;
      setTimeout(() => { if (state.layout === active) { active.stop(); state.layout = null; } }, 1200);
    }
    if (state.view === 'neighborhood') {
      const focused = data.nodes.find(node => node.id === state.focusId);
      if (focused) { showNode(focused); emphasize(focused.id); }
    }
  } catch (error) { if (ticket === state.request) graphMessage(error.message); }
}

function focusNode(id) {
  setView('neighborhood', id);
}

function showNode(node) {
  state.selectedNode = node.id;
  setPanelTab('profile');
  emphasize(node.id);
  $('#inspector').innerHTML = `<div class="subtitle">${esc(node.type)} · ${esc(node.identity_status || '')}</div>
    <h3>${esc(node.name)}</h3><details class="node-id"><summary>Mã node</summary><span class="subtitle">${esc(node.id)}</span></details>
    <div class="stat-grid"><div class="stat"><b>${num(node.incident_edges)}</b><span>Quan hệ kề sau lọc</span></div>
      <div class="stat"><b>${num(node.degree)}</b><span>Bậc snapshot</span></div>
      <div class="stat"><b>${num(node.pagerank, 6)}</b><span>PageRank snapshot</span></div>
      <div class="stat"><b>${num(node.core_number)}</b><span>k-core snapshot</span></div></div>
    <p class="stat-context">Bậc là số kết nối; PageRank và k-core mô tả vị trí trong snapshot, không đo mức độ quan trọng ngoài đời.</p>
    <div class="profile-actions"><button type="button" class="inline-action" id="focus-current">Vẽ mạng quanh node này</button>
      <button type="button" class="inline-action accent" id="relation-from">Tìm quan hệ với node khác</button></div>`;
  $('#focus-current').onclick = () => focusNode(node.id);
  $('#relation-from').onclick = () => openRelation({ node_id: node.id, name: node.name, entity_type: node.type });
  const rows = (state.graphData?.edges || []).filter(edge => edge.source === node.id || edge.target === node.id);
  const byId = new Map((state.graphData?.nodes || []).map(item => [item.id, item]));
  $('#relation-list').innerHTML = `<h4>${num(rows.length)} cạnh đang vẽ sát node này</h4>${rows.slice(0, 40).map(edge => {
    const other = byId.get(edge.source === node.id ? edge.target : edge.source);
    const arrow = SYMMETRIC.has(edge.predicate) ? '↔' : edge.source === node.id ? '→' : '←';
    return `<button type="button" class="relation-item" data-edge="${esc(edge.uid)}">
      <strong>${arrow} ${esc(PREDICATES[edge.predicate] || edge.predicate)}</strong>
      <span>${esc(other?.name || 'Node khác')} · ${num(edge.article_count)} bài</span></button>`;
  }).join('')}${rows.length > 40 ? '<p class="help">Hiện 40 cạnh đầu; tăng giới hạn và click cạnh trên sơ đồ để xem chứng cứ.</p>' : ''}`;
  $('#relation-list').querySelectorAll('[data-edge]').forEach(button => button.onclick = () => showEdge(button.dataset.edge));
}

async function loadReview(nodeId, offset = 0) {
  const expected = state.mode;
  try {
    const result = await api(`/api/graph/review/${encodeURIComponent(nodeId)}?offset=${offset}&limit=20`);
    if (state.mode !== expected || state.view !== 'neighborhood' || state.focusId !== nodeId) return;
    let section = $('#review-relations');
    if (!section) {
      section = document.createElement('div');
      section.id = 'review-relations';
      $('#relation-list').append(section);
    }
    if (!offset) {
      section.innerHTML = `<h4>${num(result.total)} quan hệ chỉ để rà soát</h4>
        <p class="help">Tên chung, định danh yếu hoặc trạng thái không phù hợp không được vẽ thành cạnh.</p>`;
    }
    for (const edge of result.relations) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'relation-item review-item';
      button.innerHTML = `<strong>${esc(edge.subject_name)} → ${esc(edge.predicate)} → ${esc(edge.object_name)}</strong>
        <span>${esc(edge.endpoint_quality)} · ${esc(edge.factual_status)} · ${num(edge.article_count)} bài</span>`;
      button.onclick = () => showEdge(edge.edge_uid);
      section.append(button);
    }
    section.querySelector('#more-review')?.remove();
    if (offset + result.relations.length < result.total) {
      const more = document.createElement('button');
      more.id = 'more-review'; more.type = 'button'; more.className = 'inline-action';
      more.textContent = 'Xem thêm quan hệ cần rà soát';
      more.onclick = () => loadReview(nodeId, offset + result.relations.length);
      section.append(more);
    }
  } catch (error) {
    if (state.mode === expected) $('#relation-list').textContent = error.message;
  }
}

async function showEdge(uid, origin = '') {
  const data = state.graphData;
  if (!origin && (!data || data.view === 'overview')) return;
  state.selectedNode = null;
  setPanelTab('profile');
  if (state.view !== 'relation') emphasize(null, uid);
  const expectedMode = state.mode;
  $('#inspector').innerHTML = '<p class="muted">Đang tải bằng chứng…</p>';
  try {
    const result = await api(`/api/graph/edge/${encodeURIComponent(uid)}?mode=${expectedMode}&limit=20`);
    if (expectedMode !== state.mode) return;
    const edge = result.edge;
    const qReasons = edge.quarantine_classes ? JSON.parse(edge.quarantine_classes) : [];
    $('#inspector').innerHTML = `<div class="subtitle">${esc(PREDICATES[edge.predicate] || edge.predicate)} · ${esc(edge.factual_status)}</div>
      <h3>${esc(edge.subject_name)} → ${esc(edge.object_name)}</h3>
      <p class="subtitle">${num(edge.article_count)} bài · ${num(result.total)} bằng chứng</p>
      ${edge.source_edge_uids && JSON.parse(edge.source_edge_uids).length > 1
        ? `<p class="help">Đã gộp ${num(JSON.parse(edge.source_edge_uids).length)} bản ghi nguồn; các câu bằng chứng vẫn được giữ.</p>` : ''}
      ${origin ? `<button id="back-to-origin" class="inline-action" type="button">← ${origin === 'special'
        ? 'Danh sách quan hệ đặc biệt' : 'Kết quả quan hệ 2 node'}</button>` : state.focusId ? '<button id="back-to-node" class="inline-action" type="button">← Chân dung node</button>' : ''}
      ${qReasons.map(reason => `<span class="tag">${esc(reason)}</span>`).join('')}
      <div id="edge-evidence">${result.evidence.map(source => `<div class="evidence">
        ${source.factual_status ? `<span class="tag">${esc(source.factual_status)}</span>` : ''}
        <p>${esc(source.evidence_text || '')}</p>
        <small><a href="${esc(source.source_url || '#')}" target="_blank" rel="noopener noreferrer">${esc(source.publisher || 'Bài báo')}</a>
        · ${esc(source.published_at || 'Không rõ ngày')}</small></div>`).join('')}</div>
      ${result.total > result.evidence.length ? `<button id="more-evidence" class="inline-action" type="button">Xem thêm bằng chứng</button>` : ''}`;
    $('#relation-list').innerHTML = '<p class="help">Click node để quay lại danh sách quan hệ của node đó.</p>';
    const backOrigin = $('#back-to-origin');
    if (backOrigin) backOrigin.onclick = () => setPanelTab(origin);
    const back = $('#back-to-node');
    if (back) back.onclick = () => {
      const node = state.graphData?.nodes.find(item => item.id === state.focusId);
      if (node) showNode(node);
    };
    const more = $('#more-evidence');
    if (more) more.onclick = () => loadMoreEvidence(uid, result.evidence.length, result.total, expectedMode);
  } catch (error) { $('#inspector').textContent = error.message; }
}

async function loadMoreEvidence(uid, offset, total, expectedMode) {
  const result = await api(`/api/graph/edge/${encodeURIComponent(uid)}?mode=${expectedMode}&offset=${offset}&limit=20`);
  if (state.mode !== expectedMode) return;
  const container = $('#edge-evidence');
  for (const source of result.evidence) {
    const element = document.createElement('div');
    element.className = 'evidence';
    element.innerHTML = `${source.factual_status ? `<span class="tag">${esc(source.factual_status)}</span>` : ''}
      <p>${esc(source.evidence_text || '')}</p><small><a href="${esc(source.source_url || '#')}"
      target="_blank" rel="noopener noreferrer">${esc(source.publisher || 'Bài báo')}</a> · ${esc(source.published_at || '')}</small>`;
    container.append(element);
  }
  const next = offset + result.evidence.length;
  if (next >= total || !result.evidence.length) $('#more-evidence')?.remove();
  else $('#more-evidence').onclick = () => loadMoreEvidence(uid, next, total, expectedMode);
}

function searchBox(input, output, onChoose) {
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const query = input.value.trim();
    if (query.length < 2) { output.replaceChildren(); return; }
    const expected = state.mode;
    timer = setTimeout(async () => {
      try {
        const rows = await api(`/api/search?mode=${expected}&q=${encodeURIComponent(query)}&limit=15`);
        if (expected !== state.mode || input.value.trim() !== query) return;
        output.replaceChildren(...rows.map(row => {
          const button = document.createElement('button');
          button.type = 'button';
          button.innerHTML = `${esc(row.name)}<small>${esc(row.entity_type)} · bậc ${num(row.degree)}</small>`;
          button.onclick = () => { output.replaceChildren(); input.value = row.name; onChoose(row); };
          return button;
        }));
        if (!rows.length) output.textContent = 'Không tìm thấy node.';
      } catch (error) { output.textContent = error.message; }
    }, 200);
  });
}

// ------------------------------------------------------------------ relation between two nodes
function setPanelTab(tab) {
  for (const name of ['profile', 'relation', 'special']) {
    $(`#tab-${name}`).setAttribute('aria-selected', String(name === tab));
    $(`#pane-${name}`).hidden = name !== tab;
  }
  document.body.classList.add('inspector-open');
}

function setRelationEnd(end, row) {
  state.relation[end] = row ? { node_id: row.node_id, name: row.name, entity_type: row.entity_type } : null;
  $(`#rel-${end}`).value = row ? row.name : '';
  $('#rel-find').disabled = !(state.relation.a && state.relation.b);
}

function openRelation(fromNode = null) {
  if (fromNode) setRelationEnd('a', fromNode);
  setPanelTab('relation');
  (state.relation.a ? $('#rel-b') : $('#rel-a')).focus();
}

function relationQuery() {
  const query = new URLSearchParams({ start_id: state.relation.a.node_id, target_id: state.relation.b.node_id,
    k: $('#rel-k').value, max_hops: $('#rel-hops').value,
    exclude_authorities: $('#rel-no-authority').checked, current_only: $('#rel-current').checked,
    corroborated_only: $('#rel-strong').checked });
  document.querySelectorAll('#rel-groups button[aria-pressed=true]').forEach(button =>
    GROUPS[button.dataset.group].forEach(predicate => query.append('predicates', predicate)));
  return query;
}

function nodeChip(node, role = '') {
  return `<span class="chain-node t-${esc((node.entity_type || '').toLowerCase())}${role ? ' ' + role : ''}"
    title="${esc(TYPE_NAMES[node.entity_type] || node.entity_type)}">${esc(node.name)}</span>`;
}

function hopLabel(hop) {
  const symmetric = SYMMETRIC.has(hop.predicate);
  const arrow = symmetric ? '↔' : hop.forward ? '→' : '←';
  return `<button type="button" class="chain-edge" data-edge="${esc(hop.edge_uid)}"
    title="Xem câu bằng chứng">${arrow} ${esc(PREDICATES[hop.predicate] || hop.predicate)}</button>
    <small>${num(hop.article_count)} bài · ${esc(STATUS_NAMES[hop.factual_status] || hop.factual_status)}</small>`;
}

function pathCard(path, index) {
  const chain = path.nodes.map((node, i) => `<li>${nodeChip(node, i === 0 || i === path.nodes.length - 1 ? 'end' : '')}</li>`
    + (i < path.edges.length ? `<li class="chain-step">${hopLabel(path.edges[i])}</li>` : '')).join('');
  const strength = Math.round(path.strength * 100);
  return `<article class="path-card${index === state.relation.selected ? ' selected' : ''}" data-index="${index}">
    <header><span class="path-rank">Đường ${path.rank}</span><span class="path-hops">${num(path.hops)} bước</span>
      <span class="strength" title="Độ mạnh ${num(path.strength, 2)}: cạnh có nhiều bài báo, được xác nhận chéo và trạng thái rõ ràng thì mạnh hơn">
        <i style="width:${strength}%"></i></span><span class="strength-value">${num(path.strength, 2)}</span></header>
    <ol class="chain">${chain}</ol>
    <footer><button type="button" class="inline-action" data-show="${index}">Tô trên đồ thị</button>
      <button type="button" class="inline-action" data-explain="${index}">Giải thích đường này</button></footer>
    <div class="explain" id="explain-${index}" hidden></div>
  </article>`;
}

function filterSummary(filters) {
  const parts = [`≤ ${filters.max_hops} bước`];
  const groups = [...document.querySelectorAll('#rel-groups button[aria-pressed=true]')].map(button => button.textContent.trim());
  parts.push(groups.length ? groups.join(', ') : 'mọi quan hệ');
  if (filters.exclude_authorities) parts.push('không qua cơ quan');
  if (filters.current_only) parts.push('đang hiệu lực');
  if (filters.corroborated_only) parts.push('xác nhận chắc');
  return '· ' + parts.join(' · ');
}

function relationSummary(result) {
  const chips = [];
  chips.push(result.shortest_hops ? `<span class="chip strong">Ngắn nhất: ${num(result.shortest_hops)} bước</span>`
    : '<span class="chip warn">Không có đường trong giới hạn</span>');
  if (result.shortest_path_count) chips.push(`<span class="chip">${num(result.shortest_path_count)} đường ngắn nhất</span>`);
  if (result.neo4j) chips.push(`<span class="chip ${result.neo4j.agrees ? 'ok' : 'warn'}"
    title="${esc(result.neo4j.cypher)}">Neo4j: ${result.neo4j.hops ? num(result.neo4j.hops) + ' bước' : 'không thấy'}
    ${result.neo4j.agrees ? '· khớp' : '· lệch'}</span>`);
  chips.push(`<span class="chip">${result.same_community ? 'Cùng cộng đồng' : 'Khác cộng đồng'}</span>`);
  return `<div class="chips summary-chips">${chips.join('')}</div>`;
}

function brokersBlock(result) {
  if (!result.brokers.length) return '';
  return `<section class="rel-section"><h4>Node trung gian then chốt</h4>
    <p class="help">Tỉ lệ đường ngắn nhất phải đi qua node đó (trên ${num(result.shortest_path_count)} đường).</p>
    ${result.brokers.map(row => `<button type="button" class="broker" data-node="${esc(row.node_id)}">
      <span class="broker-name">${nodeChip(row)}</span><span class="bar"><i style="width:${Math.round(row.share * 100)}%"></i></span>
      <span class="broker-share">${num(row.share * 100, 0)}%</span></button>`).join('')}</section>`;
}

function commonBlock(result) {
  if (!result.common_neighbors.length) return '';
  const label = hop => `${SYMMETRIC.has(hop.predicate) ? '↔' : hop.forward ? '→' : '←'} ${esc(PREDICATES[hop.predicate] || hop.predicate)}`;
  return `<section class="rel-section"><h4>Điểm chung trực tiếp</h4>
    <p class="help">Thực thể nối thẳng với cả hai: ${esc(result.start.name)} và ${esc(result.target.name)}.</p>
    ${result.common_neighbors.map(row => `<div class="common-row">${nodeChip(row)}
      <small><button type="button" class="link-button" data-edge="${esc(row.via_start.edge_uid)}">${esc(result.start.name)} ${label(row.via_start)}</button>
      · <button type="button" class="link-button" data-edge="${esc(row.via_target.edge_uid)}">${esc(result.target.name)} ${label(row.via_target)}</button></small>
    </div>`).join('')}</section>`;
}

function emptyRelation(result) {
  const tips = [];
  if (result.shortest_hops && result.shortest_hops > result.filters.max_hops)
    tips.push(`Hai node cách nhau ${num(result.shortest_hops)} bước; tăng "Tối đa số bước".`);
  if (result.filters.exclude_authorities) tips.push('Bỏ chọn "Không đi qua cơ quan nhà nước".');
  if (result.filters.predicates.length) tips.push('Bỏ bớt nhóm quan hệ đang chọn.');
  if (result.filters.current_only || result.filters.corroborated_only) tips.push('Bỏ các bộ lọc trạng thái và mức xác nhận.');
  return `<div class="empty-state"><strong>Không tìm thấy đường liên hệ</strong>
    <p>${tips.length ? tips.map(esc).join(' ') : 'Hai thực thể nằm ở hai thành phần rời nhau của mạng: báo chí chưa ghi nhận chuỗi quan hệ nào nối chúng.'}</p></div>`;
}

function renderRelationPanel() {
  const result = state.relation.result;
  if (!result) return;
  const body = result.paths.length
    ? relationSummary(result) + `<div class="path-list">${result.paths.map(pathCard).join('')}</div>` + brokersBlock(result) + commonBlock(result)
    : relationSummary(result) + emptyRelation(result) + commonBlock(result);
  $('#rel-result').innerHTML = body + `<p class="help backend">${esc(result.backend || '')} · mạng sau lọc
    ${num(result.graph_view.nodes)} node, ${num(result.graph_view.edges)} cặp quan hệ.</p>`;
  $('#rel-result').querySelectorAll('[data-show]').forEach(button => button.onclick = () => selectPath(Number(button.dataset.show)));
  $('#rel-result').querySelectorAll('.path-card').forEach(card => card.addEventListener('click', event => {
    if (!event.target.closest('button')) selectPath(Number(card.dataset.index));
  }));
  $('#rel-result').querySelectorAll('[data-explain]').forEach(button => button.onclick = () => explainPath(Number(button.dataset.explain)));
  $('#rel-result').querySelectorAll('[data-edge]').forEach(button => button.onclick = () => showEdge(button.dataset.edge, 'relation'));
  $('#rel-result').querySelectorAll('[data-node]').forEach(button => button.onclick = () => emphasize(button.dataset.node));
}

function selectPath(index) {
  state.relation.selected = index;
  $('#rel-result').querySelectorAll('.path-card').forEach(card =>
    card.classList.toggle('selected', Number(card.dataset.index) === index));
  paintRelationGraph();
}

async function findRelation() {
  if (!state.relation.a || !state.relation.b) return;
  const ticket = ++state.relation.request;
  $('#rel-find').disabled = true;
  $('#rel-result').innerHTML = '<p class="muted">Đang tìm các đường ngắn nhất…</p>';
  try {
    const result = await api('/api/relation?' + relationQuery());
    if (ticket !== state.relation.request) return;
    state.relation.result = result;
    state.relation.selected = 0;
    $('#rel-filters').open = false;
    $('#rel-filter-summary').textContent = filterSummary(result.filters);
    state.view = 'relation';
    setActiveView();
    syncUrl();
    renderRelationPanel();
    renderRelationGraph();
  } catch (error) {
    if (ticket === state.relation.request) $('#rel-result').innerHTML = `<div class="empty-state">${esc(error.message)}</div>`;
  } finally { $('#rel-find').disabled = !(state.relation.a && state.relation.b); }
}

async function explainPath(index) {
  const path = state.relation.result?.paths[index];
  const box = $(`#explain-${index}`);
  if (!path || !box) return;
  box.hidden = false;
  box.innerHTML = '<p class="muted">Đang đọc các câu bằng chứng trên đường này…</p>';
  try {
    const result = await api('/api/relation/explain', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start_id: path.nodes[0].node_id, target_id: path.nodes.at(-1).node_id,
        edge_uids: path.edges.map(edge => edge.edge_uid) }) });
    box.innerHTML = `<p>${esc(result.answer)}</p>
      <small class="muted">${result.model_used ? 'Diễn giải bởi Qwen 3.5 9B, chỉ từ các câu bằng chứng bên dưới'
        : 'Chưa bật Qwen: hiển thị các câu bằng chứng của từng bước'}</small>
      ${result.sources.map(source => `<div class="source"><b>[${source.number}]</b> ${esc(source.subject)} —
        ${esc(PREDICATES[source.predicate] || source.predicate)} — ${esc(source.object)}
        ${source.evidence[0] ? `<q>${esc(source.evidence[0].evidence_text.slice(0, 260))}</q>
        <a href="${esc(source.evidence[0].source_url || '#')}" target="_blank" rel="noopener noreferrer">${esc(source.evidence[0].publisher || 'Bài báo')}</a>` : ''}</div>`).join('')}`;
  } catch (error) { box.textContent = error.message; }
}

function renderRelationGraph() {
  const result = state.relation.result;
  if (!result) return;
  destroyGraph();
  $('#graph-eyebrow').textContent = 'LIÊN HỆ GIỮA HAI NODE';
  $('#graph-title').textContent = `${result.start.name} ↔ ${result.target.name}`;
  $('#graph-counts').textContent = result.paths.length
    ? `${num(result.paths.length)} đường · ngắn nhất ${num(result.shortest_hops)} bước`
    : 'Không có đường trong giới hạn đã chọn';
  $('#graph-note').textContent = 'Click một cạnh để đọc câu bằng chứng · chọn đường ở bảng bên phải để tô màu.';
  $('#legend-path').hidden = false;
  $('#legend-path-text').textContent = 'Đường đang chọn';
  if (!result.paths.length) { graphMessage('Không có đường liên hệ trong giới hạn đã chọn. Xem gợi ý ở bảng bên phải.'); return; }
  const graph = new MultiDirectedGraph();
  const width = 100;
  const lanes = [0, -1, 1, -2, 2, -3, 3, -4, 4, -5];
  const nodes = new Map();
  const edges = new Map();
  result.paths.forEach((path, p) => {
    path.nodes.forEach((node, i) => {
      if (nodes.has(node.node_id)) return;
      const end = i === 0 || i === path.nodes.length - 1;
      const x = i === 0 ? 0 : i === path.nodes.length - 1 ? width : (width * i) / path.hops;
      nodes.set(node.node_id, { ...node, x, y: end ? 0 : lanes[p % lanes.length] * 24 + (i % 2 ? 6 : -6), end });
    });
    path.edges.forEach(edge => edges.set(edge.edge_uid, edge));
  });
  for (const node of nodes.values()) {
    const shape = node.entity_type === 'PERSON' ? 'circle' : ['REGULATOR', 'GOVERNMENT_AGENCY'].includes(node.entity_type)
      ? 'diamond' : ['BOND', 'BOND_ISSUE'].includes(node.entity_type) ? 'triangle' : 'square';
    graph.addNode(node.node_id, { label: node.name, name: node.name, type: node.entity_type, x: node.x, y: -node.y,
      shape, showLabel: true, size: node.end ? 13 : 8, color: TYPES[node.entity_type] || '#a0b4c8' });
  }
  for (const edge of edges.values()) {
    graph.addEdgeWithKey(edge.edge_uid, edge.subject_id, edge.object_id, { color: DIM_EDGE, size: 1.4, path: 'curved',
      curvature: 0.12, head: SYMMETRIC.has(edge.predicate) ? undefined : 'arrow', predicate: edge.predicate });
  }
  state.graphData = { view: 'relation', nodes: [...nodes.values()].map(node => ({ id: node.node_id, name: node.name,
    type: node.entity_type, degree: node.degree, pagerank: node.pagerank })),
    edges: [...edges.values()].map(edge => ({ uid: edge.edge_uid, source: edge.subject_id, target: edge.object_id,
      predicate: edge.predicate, article_count: edge.article_count })) };
  const renderer = createRenderer(graph, false, nodes.size, edges.size);
  state.renderer = renderer;
  renderer.on('clickEdge', ({ edge }) => showEdge(edge, 'relation'));
  renderer.on('clickNode', ({ node }) => emphasize(node));
  renderer.on('enterNode', ({ node }) => emphasize(node));
  renderer.on('leaveNode', () => paintRelationGraph());
  paintRelationGraph();
}

function paintRelationGraph() {
  const renderer = state.renderer;
  const path = state.relation.result?.paths[state.relation.selected];
  if (!renderer || state.view !== 'relation' || !path) return;
  const graph = renderer.getGraph();
  const onPath = new Set(path.edges.map(edge => edge.edge_uid));
  const pathNodes = new Set(path.nodes.map(node => node.node_id));
  graph.forEachEdge(id => {
    graph.setEdgeAttribute(id, 'color', onPath.has(id) ? PATH_COLOR : DIM_EDGE);
    graph.setEdgeAttribute(id, 'size', onPath.has(id) ? 3.4 : 1.2);
  });
  graph.forEachNode(id => renderer.setNodeState(id, { isActive: pathNodes.has(id) }));
  graph.forEachEdge(id => renderer.setEdgeState(id, { isActive: onPath.has(id) }));
  renderer.setGraphState({ hasActiveSubgraph: false });
  renderer.refresh();
}

// ------------------------------------------------------------------ special relations found from the network structure
const KIND_NAMES = { bridge: 'Cầu nối', interlock: 'Người kết nối', multiplex: 'Nhiều mặt', cycle: 'Sở hữu vòng' };
const KIND_HELP = {
  bridge: 'Cạnh nối hai cụm doanh nghiệp khác nhau mà hai đầu không có đối tác chung. Cạnh càng hiếm giữa hai cụm và bỏ đi thì hai bên càng xa nhau, điểm càng cao.',
  interlock: 'Một người giữ ghế lãnh đạo ở những tổ chức thuộc các cụm khác nhau, vốn không liên hệ gì (hoặc rất xa) nếu không có người đó.',
  multiplex: 'Hai tổ chức gắn với nhau theo nhiều kiểu cùng lúc: sở hữu, tín dụng, hợp tác.',
  cycle: 'Vốn đi một vòng: A sở hữu B, B (có thể qua C, D) sở hữu lại A.' };
const TIER_NAMES = { A_CORROBORATED: 'xác nhận chéo', B_SINGLE_EVENT: 'sự kiện có cơ quan', B_SINGLE_RULE: 'luật một câu',
  C_SINGLE_LLM: 'chỉ LLM, một câu' };

function openSpecial() {
  setPanelTab('special');
  if (!state.special.result) loadSpecial();
}

async function loadSpecial() {
  const { kind } = state.special;
  const ticket = ++state.special.request;
  document.querySelectorAll('#special-kinds button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
  $('#special-help').textContent = KIND_HELP[kind];
  $('#special-result').innerHTML = '<p class="muted">Đang phân tích cấu trúc mạng…</p>';
  try {
    const query = new URLSearchParams({ kind, include_llm: $('#special-llm').checked, limit: 40 });
    const result = await api('/api/special?' + query);
    if (ticket !== state.special.request) return;
    state.special.result = result;
    state.special.selected = null;
    document.querySelectorAll('#special-kinds button').forEach(button => {
      button.querySelector('.count').textContent = num(result.counts[button.dataset.kind]);
    });
    renderSpecialList();
    if (state.view === 'special' && result.items.length) selectSpecial(0);
  } catch (error) {
    if (ticket === state.special.request) $('#special-result').innerHTML = `<div class="empty-state">${esc(error.message)}</div>`;
  }
}

function specialTitle(item) {
  if (item.kind === 'interlock') {
    return `${nodeChip(item.person, 'end')} <span class="arrow">giữ ghế ở</span> ` + item.nodes.slice(1).map(node =>
      `<span class="org">${nodeChip(node, item.pair.includes(node.node_id) ? 'end' : '')}
        <small class="roles">${esc(node.roles.map(role => PREDICATES[role] || role).join(', '))}</small></span>`).join('');
  }
  if (item.kind === 'cycle') {
    return [...item.nodes, item.nodes[0]].map(node => nodeChip(node, 'end')).join(' <span class="arrow">→</span> ');
  }
  return `${nodeChip(item.nodes[0], 'end')} <span class="arrow">↔</span> ${nodeChip(item.nodes[1], 'end')}`;
}

function specialCard(item, index) {
  const edges = item.edges.slice(0, 5).map(edge => `<div><button type="button" class="chain-edge" data-edge="${esc(edge.edge_uid)}"
      title="Xem câu bằng chứng">${esc(edge.subject_name)} → ${esc(PREDICATES[edge.predicate] || edge.predicate)} → ${esc(edge.object_name)}</button>
      <small>${num(edge.article_count)} bài · ${esc(TIER_NAMES[edge.support_tier] || edge.support_tier || '')}</small></div>`).join('');
  const quoted = item.edges.find(edge => edge.evidence)?.evidence;
  return `<article class="special-card${index === state.special.selected ? ' selected' : ''}" data-index="${index}">
    <header><span class="rank">#${index + 1}</span><span class="tag">${esc(KIND_NAMES[item.kind])}</span>
      <span class="score" title="Điểm xếp hạng trong cùng loại, không phải xác suất">điểm ${num(item.score, 0)}</span></header>
    <div class="special-title">${specialTitle(item)}</div>
    <ul class="reasons">${item.reasons.map(reason => `<li>${esc(reason)}</li>`).join('')}</ul>
    <div class="special-edges">${edges}${item.edges.length > 5 ? `<small>… và ${num(item.edges.length - 5)} cạnh khác</small>` : ''}</div>
    ${quoted ? `<q>${esc((quoted.evidence_text || '').slice(0, 240))}</q>
      <a class="source-link" href="${esc(quoted.source_url || '#')}" target="_blank" rel="noopener noreferrer">${esc(quoted.publisher || 'Bài báo')}
        · ${esc(quoted.published_at || '')}</a>` : ''}
    <footer><button type="button" class="inline-action accent" data-draw="${index}">Vẽ trên đồ thị</button>
      <button type="button" class="inline-action" data-route="${index}">Tìm đường giữa hai đầu</button></footer>
  </article>`;
}

function renderSpecialList() {
  const result = state.special.result;
  if (!result) return;
  const net = result.network;
  $('#special-result').innerHTML = result.items.length
    ? `<p class="help">${num(result.total)} kết quả · mạng doanh nghiệp ${num(net.nodes)} node, ${num(net.pairs)} cặp quan hệ,
        ${num(net.worlds_with_8_or_more)} cụm từ 8 node trở lên (không tính cơ quan nhà nước và trái phiếu).</p>
       <div class="special-list">${result.items.map(specialCard).join('')}</div>`
    : `<div class="empty-state"><strong>Không có kết quả</strong><p>Thử bật "Gồm cả cạnh chỉ do LLM trích".</p></div>`;
  const box = $('#special-result');
  box.querySelectorAll('[data-draw]').forEach(button => button.onclick = () => selectSpecial(Number(button.dataset.draw)));
  box.querySelectorAll('[data-route]').forEach(button => button.onclick = () => routeSpecial(Number(button.dataset.route)));
  box.querySelectorAll('[data-edge]').forEach(button => button.onclick = () => showEdge(button.dataset.edge, 'special'));
  box.querySelectorAll('.special-card').forEach(card => card.addEventListener('click', event => {
    if (!event.target.closest('button, a')) selectSpecial(Number(card.dataset.index));
  }));
}

function selectSpecial(index) {
  state.special.selected = index;
  $('#special-result').querySelectorAll('.special-card').forEach(card =>
    card.classList.toggle('selected', Number(card.dataset.index) === index));
  renderSpecialGraph(state.special.result.items[index]);
}

function routeSpecial(index) {
  const item = state.special.result.items[index];
  const byId = new Map(item.graph.nodes.map(node => [node.node_id, node]));
  const [a, b] = item.pair.map(id => byId.get(id));
  setRelationEnd('a', a);
  setRelationEnd('b', b);
  setPanelTab('relation');
  findRelation();
}

function renderSpecialGraph(item) {
  if (!item) return;
  destroyGraph();
  state.view = 'special';
  setActiveView();
  syncUrl();
  $('#graph-eyebrow').textContent = 'QUAN HỆ ĐẶC BIỆT';
  $('#graph-title').textContent = KIND_NAMES[item.kind] + ': ' + (item.kind === 'interlock' ? item.person.name
    : item.nodes.map(node => node.name).join(item.kind === 'cycle' ? ' → ' : ' ↔ '));
  $('#graph-counts').textContent = `${num(item.graph.nodes.length)} node · ${num(item.graph.edges.length)} cạnh trong khung`;
  $('#graph-note').textContent = item.kind === 'bridge'
    ? 'Hai bên là hàng xóm gần nhất của hai đầu cạnh; cạnh tô màu là cầu nối duy nhất giữa chúng. Click cạnh để đọc bằng chứng.'
    : 'Cạnh tô màu là quan hệ đặc biệt; các node mờ là hàng xóm để thấy bối cảnh. Click cạnh để đọc bằng chứng.';
  $('#legend-path').hidden = false;
  $('#legend-path-text').textContent = 'Quan hệ đặc biệt';
  const graph = new MultiDirectedGraph();
  for (const node of item.graph.nodes) {
    const shape = node.entity_type === 'PERSON' ? 'circle' : ['REGULATOR', 'GOVERNMENT_AGENCY'].includes(node.entity_type)
      ? 'diamond' : ['BOND', 'BOND_ISSUE'].includes(node.entity_type) ? 'triangle' : 'square';
    graph.addNode(node.node_id, { label: node.name, name: node.name, type: node.entity_type, x: node.x, y: -node.y,
      shape, showLabel: node.focus || item.graph.nodes.length <= 14, size: node.focus ? 12 : 6,
      color: TYPES[node.entity_type] || '#a0b4c8' });
  }
  const parallel = new Map();
  for (const edge of item.graph.edges) {
    const key = [edge.subject_id, edge.object_id].sort().join('|');
    const index = parallel.get(key) || 0;
    parallel.set(key, index + 1);
    graph.addEdgeWithKey(edge.edge_uid, edge.subject_id, edge.object_id, { color: edge.focus ? PATH_COLOR : DIM_EDGE,
      size: edge.focus ? 3.2 : 1.1, path: 'curved', curvature: 0.1 + index * 0.18,
      head: SYMMETRIC.has(edge.predicate) ? undefined : 'arrow', predicate: edge.predicate });
  }
  state.graphData = { view: 'special', nodes: item.graph.nodes.map(node => ({ id: node.node_id, name: node.name,
    type: node.entity_type, pagerank: node.pagerank })), edges: item.graph.edges.map(edge => ({ uid: edge.edge_uid,
    source: edge.subject_id, target: edge.object_id, predicate: edge.predicate, article_count: edge.article_count })) };
  const renderer = createRenderer(graph, false, item.graph.nodes.length, item.graph.edges.length);
  state.renderer = renderer;
  renderer.on('clickEdge', ({ edge }) => showEdge(edge, 'special'));
  renderer.on('enterNode', ({ node }) => emphasize(node));
  renderer.on('leaveNode', () => emphasize(null));
  renderer.on('clickNode', ({ node }) => { const found = state.graphData.nodes.find(n => n.id === node); if (found) focusNode(found.id); });
}

async function restoreSpecialFromUrl() {
  const kind = params.get('kind');
  if (KIND_NAMES[kind]) state.special.kind = kind;
  setPanelTab('special');
  await loadSpecial();
  if (!state.special.result?.items.length) { state.view = 'overview'; setActiveView(); renderGraph(); }
}

async function restoreRelationFromUrl() {
  const ids = [params.get('a'), params.get('b')];
  try {
    const [a, b] = await Promise.all(ids.map(id => api(`/api/profile/${encodeURIComponent(id)}?mode=unified&limit=1`)));
    setRelationEnd('a', a.node);
    setRelationEnd('b', b.node);
    setPanelTab('relation');
    await findRelation();
  } catch (error) {
    state.view = 'overview';
    setActiveView();
    renderGraph();
  }
}

$('#view-tabs').querySelectorAll('button').forEach(button => button.onclick = () =>
  setView(button.dataset.view, button.dataset.view === 'neighborhood' ? state.focusId : null));
$('#apply').onclick = () => {
  const { nodeLimit, edgeLimit } = controls();
  if (state.view === 'global' || state.view === 'community') state.limits.global = [nodeLimit, edgeLimit];
  if (state.view === 'neighborhood') state.limits.neighborhood = [nodeLimit, edgeLimit];
  renderGraph();
  if (!$('#community-browser').hidden) loadCommunities(true);
  document.body.classList.remove('filters-open');
};
$('#reset').onclick = () => {
  $('#min-degree').value = 1; $('#hops').value = 1;
  document.querySelectorAll('.checks input').forEach(box => { box.checked = true; });
  state.limits = { global: [300, 700], neighborhood: [80, 200] };
  const pair = state.view === 'neighborhood' ? state.limits.neighborhood : state.limits.global;
  $('#node-limit').value = pair[0]; $('#edge-limit').value = pair[1]; renderGraph();
  if (!$('#community-browser').hidden) loadCommunities(true);
};
$('#browse-communities').onclick = openCommunityBrowser;
$('#community-close').onclick = () => { $('#community-browser').hidden = true; };
$('#community-more').onclick = () => loadCommunities();
let communitySearchTimer;
$('#community-search').oninput = () => {
  clearTimeout(communitySearchTimer);
  communitySearchTimer = setTimeout(() => loadCommunities(true), 180);
};
$('#open-filters').onclick = () => document.body.classList.add('filters-open');
$('#close-controls').onclick = () => document.body.classList.remove('filters-open');
$('#close-inspector').onclick = () => document.body.classList.remove('inspector-open');
$('#fit').onclick = () => state.renderer?.getCamera().animate({ x: 0.5, y: 0.5, ratio: 1 }, { duration: 350 });
searchBox($('#search'), $('#search-results'), row => focusNode(row.node_id));
searchBox($('#rel-a'), $('#rel-a-results'), row => setRelationEnd('a', row));
searchBox($('#rel-b'), $('#rel-b-results'), row => setRelationEnd('b', row));
$('#rel-a').addEventListener('input', () => { state.relation.a = null; $('#rel-find').disabled = true; });
$('#rel-b').addEventListener('input', () => { state.relation.b = null; $('#rel-find').disabled = true; });
$('#rel-swap').onclick = () => { const { a, b } = state.relation; setRelationEnd('a', b); setRelationEnd('b', a); };
$('#rel-find').onclick = findRelation;
document.querySelectorAll('#rel-groups button').forEach(button => button.onclick = () =>
  button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true')));
$('#tab-profile').onclick = () => setPanelTab('profile');
$('#tab-relation').onclick = () => openRelation();
$('#tab-special').onclick = () => openSpecial();
document.querySelectorAll('#special-kinds button').forEach(button => button.onclick = () => {
  state.special.kind = button.dataset.kind;
  if (state.view === 'special') syncUrl();
  loadSpecial();
});
$('#special-llm').onchange = () => loadSpecial();
$('#open-relation').onclick = () => openRelation(state.focusId && state.graphData?.nodes.find(n => n.id === state.focusId)
  ? (n => ({ node_id: n.id, name: n.name, entity_type: n.type }))(state.graphData.nodes.find(n => n.id === state.focusId)) : null);
setActiveView();
loadMode();
