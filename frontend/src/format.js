// Vocabulary of the graph: relation families, Vietnamese phrases, status labels, dates. One place for all wording.

export const FAMILIES = {
  lead: { label: "Lãnh đạo", color: "var(--lead)" },
  own: { label: "Sở hữu vốn", color: "var(--own)" },
  deal: { label: "Giao dịch", color: "var(--deal)" },
  partner: { label: "Hợp tác", color: "var(--partner)" },
  legal: { label: "Pháp lý", color: "var(--legal)" },
};
export const FAMILY_ORDER = ["lead", "own", "deal", "partner", "legal"];

export const PREDICATES = {
  CHAIR_OF: { family: "lead", role: "Chủ tịch", verb: "là chủ tịch", past: "từng là chủ tịch" },
  CEO_OF: { family: "lead", role: "Tổng giám đốc", verb: "là tổng giám đốc", past: "từng là tổng giám đốc" },
  BOARD_MEMBER_OF: { family: "lead", role: "Thành viên HĐQT", verb: "là thành viên HĐQT", past: "từng là thành viên HĐQT" },
  FOUNDED: { family: "lead", role: "Sáng lập", verb: "sáng lập", past: "sáng lập" },
  OWNS_SHARES_IN: { family: "own", role: "Cổ đông", verb: "sở hữu cổ phần tại", past: "từng sở hữu cổ phần tại" },
  SUBSIDIARY_OF: { family: "own", role: "Công ty con", verb: "là công ty con của", past: "từng là công ty con của" },
  ACQUIRED: { family: "deal", role: "Mua lại", verb: "mua lại", past: "đã mua lại" },
  LENDS_TO: { family: "deal", role: "Cho vay", verb: "cho vay", past: "từng cho vay" },
  ISSUED_BOND: { family: "deal", role: "Phát hành trái phiếu", verb: "phát hành", past: "đã phát hành" },
  JOINT_VENTURE_WITH: { family: "partner", role: "Liên doanh", verb: "liên doanh với", past: "từng liên doanh với" },
  PARTNERS_WITH: { family: "partner", role: "Hợp tác", verb: "hợp tác với", past: "từng hợp tác với" },
  SANCTIONED_BY: { family: "legal", role: "Xử phạt", verb: "bị xử phạt bởi", past: "từng bị xử phạt bởi" },
  PROSECUTED_BY: { family: "legal", role: "Khởi tố / truy tố", verb: "bị khởi tố/truy tố bởi", past: "từng bị khởi tố/truy tố bởi" },
};

export const TYPE_LABEL = {
  ORGANIZATION: "Doanh nghiệp", BANK: "Ngân hàng", PERSON: "Cá nhân", REGULATOR: "Cơ quan quản lý",
  GOVERNMENT_AGENCY: "Cơ quan nhà nước", BOND_ISSUE: "Đợt trái phiếu",
};
export const isAuthority = (type) => type === "REGULATOR" || type === "GOVERNMENT_AGENCY";
export const isPerson = (type) => type === "PERSON";
export const familyOf = (predicate) => (PREDICATES[predicate] || {}).family || "partner";

const PAST = new Set(["HISTORICAL", "ENDED"]);
/** current | past | planned | alleged | unknown */
export function statusOf(rel) {
  if (rel.successor || rel.superseded_by || PAST.has(rel.factual_status)) return "past";
  if (rel.factual_status === "PLANNED") return "planned";
  if (rel.factual_status === "ALLEGED") return "alleged";
  if (rel.factual_status === "UNKNOWN") return "unknown";
  return "current";
}
export const STATUS_LABEL = {
  current: "Hiện hành", past: "Đã kết thúc", planned: "Dự kiến", alleged: "Bị cáo buộc", unknown: "Chưa rõ",
};
export function statusLabel(rel) {
  const s = statusOf(rel);
  if (s === "current" && familyOf(rel.predicate) === "lead") return "Đương nhiệm";
  if (s === "past" && familyOf(rel.predicate) === "lead") return "Đã thôi";
  if (rel.predicate === "ISSUED_BOND") return s === "planned" ? "Kế hoạch phát hành" : "Đã phát hành";
  return STATUS_LABEL[s];
}

/** "Phạm Nhật Vượng là chủ tịch Vingroup" (past/planned wording included). */
export function sentence(rel, { html = false, link = null } = {}) {
  const p = PREDICATES[rel.predicate] || { verb: rel.predicate, past: rel.predicate };
  const s = statusOf(rel);
  const name = (id, text) => (html && link ? link(id, text) : html ? esc(text) : text);
  const verb = s === "past" ? p.past : s === "planned" ? `dự kiến ${p.verb.replace(/^là /, "là ")}` : p.verb;
  return `${name(rel.subject_id, rel.subject_name)} ${verb} ${name(rel.object_id, rel.object_name)}`;
}

/** The counterpart's role seen from the centre: "Chủ tịch", "Cổ đông", "Công ty con", "Cơ quan xử phạt"... */
export function roleFromCenter(rel) {
  const centerIsSubject = rel.center_is === "subject";
  switch (rel.predicate) {
    case "CHAIR_OF": return centerIsSubject ? "Chủ tịch tại" : "Chủ tịch";
    case "CEO_OF": return centerIsSubject ? "Tổng giám đốc tại" : "Tổng giám đốc";
    case "BOARD_MEMBER_OF": return centerIsSubject ? "Thành viên HĐQT tại" : "Thành viên HĐQT";
    case "FOUNDED": return centerIsSubject ? "Đã sáng lập" : "Người sáng lập";
    case "OWNS_SHARES_IN": return centerIsSubject ? "Nắm cổ phần" : "Cổ đông";
    case "SUBSIDIARY_OF": return centerIsSubject ? "Công ty mẹ" : "Công ty con";
    case "ACQUIRED": return centerIsSubject ? "Đã mua lại" : "Bên mua lại";
    case "LENDS_TO": return centerIsSubject ? "Bên vay" : "Bên cho vay";
    case "ISSUED_BOND": return centerIsSubject ? "Trái phiếu phát hành" : "Tổ chức phát hành";
    case "JOINT_VENTURE_WITH": return "Liên doanh";
    case "PARTNERS_WITH": return "Đối tác";
    case "SANCTIONED_BY": return centerIsSubject ? "Cơ quan xử phạt" : "Đã xử phạt";
    case "PROSECUTED_BY": return centerIsSubject ? "Cơ quan khởi tố" : "Đã khởi tố/truy tố";
    default: return rel.predicate;
  }
}

/** "2026-10-28" -> "28/10/2026"; "2026-10" -> "10/2026" (Vietstock URLs carry only the month). */
export function fmtDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return d ? `${d}/${m}/${y}` : `${m}/${y}`;
}
export const fmtNum = (n) => (n == null ? "–" : Number(n).toLocaleString("vi-VN"));
export const fmtDec = (n, digits = 2) => (n == null ? "–" : Number(n).toLocaleString("vi-VN", { maximumFractionDigits: digits }));
/** Bond lot facts as words: "3.000 tỷ đồng", "36 tháng", "9,5%/năm". */
export function bondSize(b) {
  if (!b || b.amount == null) return "–";
  if (b.currency === "USD") return b.amount >= 1000 ? `${fmtDec(b.amount / 1000)} tỷ USD` : `${fmtDec(b.amount)} triệu USD`;
  return b.amount >= 1 ? `${fmtDec(b.amount, 1)} tỷ đồng` : `${fmtDec(b.amount * 1000)} triệu đồng`;
}
export function bondTerm(b) {
  if (!b || !b.term_months) return "–";
  return b.term_months % 12 === 0 ? `${b.term_months / 12} năm` : `${b.term_months} tháng`;
}
export const bondRate = (b) => (b && b.rate != null ? `${fmtDec(b.rate)}%/năm` : "–");
export const publisherName = (p) => ({ "cafef.vn": "CafeF", "vietstock.vn": "Vietstock", "baodautu.vn": "Báo Đầu tư" }[p] || p || "");

export function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export const entityHref = (id) => `#/e/${encodeURIComponent(id)}`;
export function initials(name) {
  const words = String(name || "").replace(/^(CTCP|Công ty|Ngân hàng|Tập đoàn|Tổng Công ty)\s+/i, "").split(/\s+/).filter(Boolean);
  if (!words.length) return "?";
  return (words.length === 1 ? words[0].slice(0, 2) : words[0][0] + words[words.length - 1][0]).toUpperCase();
}
export function truncate(text, n) {
  text = String(text || "");
  return text.length > n ? text.slice(0, n - 1).trimEnd() + "…" : text;
}

export const ICONS = {
  search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>',
  org: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 17V6l7-3 7 3v11"/><path d="M7 17v-4h6v4M7 8h1M12 8h1"/></svg>',
  bank: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7 10 3l8 4H2Z"/><path d="M4 8v6M8 8v6M12 8v6M16 8v6M2 17h16"/></svg>',
  person: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="7" r="3.2"/><path d="M3.5 17c1.2-3.3 3.7-5 6.5-5s5.3 1.7 6.5 5" stroke-linecap="round"/></svg>',
  authority: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10 2.5 16.5 5v4.5c0 4-2.8 6.9-6.5 8-3.7-1.1-6.5-4-6.5-8V5L10 2.5Z"/></svg>',
  bond: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M6 8h8M6 11h5" stroke-linecap="round"/></svg>',
  swap: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11l-3-3M16 13H5l3 3"/></svg>',
  send: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13M11 4.5 16.5 10 11 15.5"/></svg>',
  chat: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 4.5h13v9H9l-4 3v-3H3.5z"/></svg>',
  link: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8.5 11.5 11.5 8.5M7 9.5 5.5 11a2.5 2.5 0 0 0 3.5 3.5l1.5-1.5M13 10.5 14.5 9A2.5 2.5 0 0 0 11 5.5L9.5 7"/></svg>',
  stop: '<svg viewBox="0 0 20 20" fill="currentColor"><rect x="5" y="5" width="10" height="10" rx="2"/></svg>',
};
export function typeIcon(type, cls = "") {
  const svg = type === "PERSON" ? ICONS.person : type === "BANK" ? ICONS.bank : isAuthority(type) ? ICONS.authority
    : type === "BOND_ISSUE" ? ICONS.bond : ICONS.org;
  return `<span class="type-icon type-${esc(type)} ${cls}" aria-hidden="true">${svg}</span>`;
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Article date read from the URL, as the graph does it: CafeF ids carry the day, Vietstock paths only the month. */
export function urlDate(url) {
  const cafef = /-188(\d{2})(\d{2})(\d{2})\d+\.chn/.exec(url || "");
  if (cafef) return `20${cafef[1]}-${cafef[2]}-${cafef[3]}`;
  const vs = /vietstock\.vn\/(20\d{2})\/(\d{2})\//.exec(url || "");
  return vs ? `${vs[1]}-${vs[2]}` : "";
}
