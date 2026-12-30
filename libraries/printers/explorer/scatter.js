// Shared scatter explorer for the humble-hustle benchmark libraries (arms, extrusions; any new library). Dumb viewer: every number
// comes from the library's built JSON; nothing is computed here except axis scaling. A library page defines
// window.CFG = {data, rows, stamp(meta), fields: {key: [label, unit, get]}, presets: [[name, x, y, logx, logy]],
// group: {get, label, colors: {value: css}, order: [values, best first], top: true to list it above the other filters}, colorBy: [more groups the colour can switch to],
// facet: {label, get} (a first-order filter shown above the rest, independent of the colour), also: [{label, get, order}] (more filters
// under it; one that shares its label with a colorBy group is shown once, as that group, while the colour is on it), hollow(r),
// hasPic(r) (optional: a record has a picture; else the gallery's pic(r), else r.images), tip(r), detail(r), table: [keys], maker(r) if a maker goes by more than one name, sources(meta) only to replace the shared makers table,
// sister: {label, href} (a library that belongs with this one: a link at the top of the filter pane),
// card(r) + noun (a scrollable strip of the filtered records, in x-axis order), family(r) (cards per family),
// buy(r) -> {price, unit, route: card|distributor|quote|bom|forum|discontinued|none, url, note}: price and how to
// buy, shown first on every card, hover card, detail and table row, and a "How to buy" colour} and
// same: {key: words for the Key} (records that land on the same point, such as one bearing size from several makers, are drawn as one marker that grows with
// their number; the best known, or the one searched for, stands for them. On axes where they differ each has its own point),
// est(r, key): true when that number is our own estimate, not the maker's: Compare, the table and the hover text mark it ≈ and Compare never calls it best; estTip: the words shown on it there,
// lead(r): HTML shown in the detail pane right under the price,
// picks: true opens on a few dozen records shown by picture, best known makers first (needs the page's TH = thumbs.json)}
// loads this file. Retina canvas, value under the cursor, click to pin a record, tabs: chart / table / sources.
// Phones: a tap snaps to the nearest point (28 px) and pins it; pair with mobile.css + mobile.js for the layout.
"use strict";
// a cached older page may not load role.js yet: fall back to the best known first
window.ROLE = window.ROLE || { now: "explore", label: "Best known first", what: "best known", score: (r) => r.fame || 0, order: (a, b) => (b.fame || 0) - (a.fame || 0), mix: (rows, then = () => 0) => rows.slice().sort((a, b) => (b.fame || 0) - (a.fame || 0) || then(a, b)) };
const S = { rows: [], meta: {}, p: 0, x: null, y: null, lx: false, ly: false, off: null, q: "", sel: null, hov: null, pts: [], td: null, touch: false, g: 0, rt: null, fam: null, sm: "each", strow: [], stsel: null, ck: "", stn: 120, st0: 0, foff: new Set(), lim: [], aoff: (window.CFG && CFG.also || []).map(() => new Set()) };
const PAL = ["#3b7be0", "#14a596", "#8b5cf6", "#ea7f1c", "#db3f86", "#c08a0c", "#5b8a3c", "#d0453a", "#2aa3c9"];
const ROUTES = { card: ["Card checkout", "#23955a"], distributor: ["Distributor", "#3b7be0"], direct: ["Order from the maker", "#0e8fa3"], quote: ["Quote only", "#c08a0c"],
  bom: ["DIY parts list", "#8b5cf6"], forum: ["Forum price", "#6b7672"], discontinued: ["Discontinued", "#d0453a"], none: ["No route found", "#9aa4a0"] };
const RT = (r) => ROUTES[((CFG.buy && CFG.buy(r)) || {}).route] || ROUTES.none;
const BUYG = { label: "How to buy", get: (r) => RT(r)[0], colors: Object.fromEntries(Object.values(ROUTES)) };
// a group may hide some of its values until asked (CFG.group.off, e.g. industrial arms; owner 2026-12-20); Reset goes back to that
// S.cat: the first group's hidden values, kept while another colour is chosen (a colour never changes what is shown);
// S.off is S.cat while the first group colours the chart, else the chosen colour's own hidden values
const OFF0 = () => new Set((CFG.group && CFG.group.off) || []);
S.cat = OFF0(); S.off = S.cat;
const _offFor = () => (S.g === 0 ? S.cat : new Set());
const GS = () => [CFG.group, ...(CFG.buy ? [BUYG] : []), ...(CFG.colorBy || [])], G = () => GS()[S.g] || CFG.group;
const money = (v) => "$" + (v >= 100 ? Math.round(v).toLocaleString("en-US") : +(+v).toPrecision(3));
function buyHTML(r) { // price, route and shop, first-order on every view
  if (!CFG.buy) return ""; const b = CFG.buy(r) || {}, rt = RT(r), host = b.url ? b.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : "";
  return `<div class="buy"><b class="pr">${b.price != null ? money(b.price) + (b.unit ? `<small>${esc(b.unit)}</small>` : "") : "no price"}</b><span class="rt" style="--rt:${rt[1]}">${rt[0]}</span>`
    + `${host ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(host)} ↗</a>` : ""}${b.note ? `<small class="bn">${esc(b.note)}</small>` : ""}</div>`;
}
// ---------- best known first (owner 2026-12-22): fame = how well known the maker is for this product, plus its size (common/renown.py) ----------
const fame = (r) => r.fame || 0, CO = (r) => (r.co && S.meta.companies && S.meta.companies[r.co]) || null;
const byFame = (a, b) => ROLE.order(a, b); // best known first, or the order of the reader's role (role.js)
ROLE.buy = (r) => { if (CFG.canBuy && !CFG.canBuy(r)) return 0; const b = CFG.buy && CFG.buy(r); // 9 = card checkout with a price ... 0 = nobody can order it
  return !b ? 0 : ({ card: 8, distributor: 6, direct: 5, bom: 4, quote: 2, forum: 1 }[b.route] || 0) + (b.price != null ? 1 : 0); };
ROLE.facts = CO;
ROLE.changed = () => { S.pk = S.want = null; S.st0 = 0; S.sx = ""; route(); if (location.hash !== "#table" && location.hash !== "#sources") { const s = document.querySelector("#strip .sl"); if (s) s.scrollLeft = 0; } };
const _big = (v) => { const [k, u] = v >= 999.5e9 ? [1e12, " trillion"] : v >= 999.5e6 ? [1e9, " billion"] : [1e6, " million"]; return "$" + +(v / k).toPrecision(v / k >= 100 ? 3 : 2) + u; };
const coFacts = (c) => [c.units && `${c.units.toLocaleString("en-US")} ${c.units_what || "units"} shipped`, c.listed && "listed company", c.employees && `${c.employees.toLocaleString("en-US")} people`, ...(c.money || []).map(([l, v]) => `${_big(v)} ${l}`), c.founded && `founded ${c.founded}`].filter(Boolean).join(" · ");
function coHTML(r) { const c = CO(r); if (!c) return ""; const f = coFacts(c);
  return `<details class="co"><summary>${esc(r.co)}, the company</summary><p>${c.why ? esc(c.why.replace(/\.?$/, ".")) + " " : ""}${f ? esc(f[0].toUpperCase() + f.slice(1)) + "." : ""}${c.url ? ` <a href="${esc(c.url)}" target="_blank" rel="noopener">Source ↗</a>` : ""}</p></details>`; }
// ---------- picks: the opening view of a page with CFG.picks (the actuator page's, owner 2026-12-22: robots and grippers too) ----------
// A few dozen records shown by their picture, best known makers first, one per maker before a second, none overlapping. "All",
// a search or any filter shows every record as a point; zooming in makes room for more pictures.
const PICKS = 36, NUDGE = 9, _IM = new Map();
const LIM = window.LIMITS || null; // the "Add filter" rows (limits.js); a cached older page may not load it yet
const filtered = () => { const o = OFF0(); return !!(S.q || S.cat.size !== o.size || [...S.cat].some((g) => !o.has(g)) || (S.g !== 0 && S.off.size) || S.foff.size || S.aoff.some((s) => s.size) || S.rt || S.ck || S.fam || (LIM && LIM.on(S.lim))); };
const thumbOf = (r) => (typeof TH !== "undefined" && TH && TH.by_id[r.id] != null ? TH.img[TH.by_id[r.id]] || null : null); // TH: the page's thumbs.json
const FIND = window.SEL || null; // search mode, several products picked, compare (select.js); a cached older page may not load it yet
const picking = () => !!CFG.picks && !S.all && !(FIND && FIND.busy) && !filtered() && S.rows.some(thumbOf);
const pickR = (W) => (W < 480 ? 18 : W < 760 ? 22 : 26);
const brand = (r) => { const v = String(r.co || r.vendor || r.supplier || "").replace(/ \(.*/, ""); return v.split(/\s+/).reduce((a, w) => (a && (a + " " + w).length > 15 ? a : a ? a + " " + w : w), ""); };
function pickPts(pts, L, T, X1, Y1, W, keep) {
  const R = pickR(W), by = {}, out = [], nw = (p) => { const b = brand(p.r); return (b.length + (b.match(/[A-Z]/g) || []).length / 2) * 3 + 3; }, hit = (x, y, w, h) => Math.abs(x) < w && Math.abs(y) < h;
  const clash = (a, b) => hit(a.x - b.x, a.y - b.y, 2 * R + 4, 2 * R + 4) || hit(a.x - b.x, a.y - b.y, nw(a) + nw(b), 13) || hit(a.x - b.x, a.y + R + 8 - b.y, nw(a) + R, R + 7) || hit(a.x - b.x, b.y + R + 8 - a.y, nw(b) + R, R + 7);
  const sold = (p) => ROLE.now !== "buy" || !CFG.buy || !["none", "discontinued", undefined].includes((CFG.buy(p.r) || {}).route); /* Buying: only what can be bought */ const c = pts.filter((p) => thumbOf(p.r) && (sold(p) || p.r === S.sel) && (!keep || keep.has(p.r) || p.r === S.sel)).map((p) => [p, (p.r === S.sel ? 1e6 : 0) + ROLE.score(p.r) + (p.r.price_usd ? 3 : 0) + ((p.r.derived || {}).n_fields || 0) / 5]).sort((a, b) => b[1] - a[1]);
  const fits = (p) => !(p.y < T + R || p.x < L + Math.max(R, nw(p)) + 2 || p.x > X1 - Math.max(R, nw(p)) - 3 || p.y > Y1 - R - 12 || out.some((o) => clash(o, p)));
  // Where the NUDGE best known makers crowd (humanoids are all about one size) their pictures move out of the crowd, each with a
  // line to its own point; no picture or name may cover another's point or line, so a maker without room is left out
  const covers = (o, X, Y) => (o.x - X) ** 2 + (o.y - Y) ** 2 < (R + 5) ** 2 || (Math.abs(o.x - X) < nw(o) + 4 && Math.abs(o.y + R + 8 - Y) < 11);
  const crosses = (q, o) => { if (q.ax == null) return false; const n = Math.ceil(Math.hypot(q.x - q.ax, q.y - q.ay) / 5); for (let i = 0; i <= n; i++) if (covers(o, q.ax + (q.x - q.ax) * i / n, q.ay + (q.y - q.ay) * i / n)) return true; return false; };
  const best = [], seen = new Set(); const rk = (p) => (ROLE.now !== "buy" && p.r.rank) || 0, ranks = [...new Set(c.map(([p]) => rk(p)))].sort((a, b) => a - b); // a library's groups (role.js): the first group fills the chart before the next
  for (const [p] of c) { if (best.length >= NUDGE || rk(p) !== ranks[0]) break; const k = brand(p.r); if (!seen.has(k)) { seen.add(k); best.push(p); } }
  const crowd = new Set(best.filter((p) => best.some((o) => o !== p && Math.hypot(o.x - p.x, o.y - p.y) < 2 * R + 6)));
  const mid = [...crowd].reduce((m, p) => [m[0] + p.x / crowd.size, m[1] + p.y / crowd.size], [0, 0]);
  const clear = (q) => fits(q) && !out.some((o) => crosses(q, o) || crosses(o, q)) && ![...crowd].some((o) => o.r !== q.r && covers(q, o.x, o.y));
  const aside = (p) => { const a0 = Math.atan2(p.y - mid[1], p.x - mid[0]); for (let d = R + 12; d <= 5 * R; d += 10) for (let i = 0; i < 24; i++) { const a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 12, q = { ...p, x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, ax: p.x, ay: p.y }; if (clear(q) && !own(q)) return q; } return null; };
  const own = (q) => { for (let i = 0; i < 1; i += 0.04) { const X = q.ax + (q.x - q.ax) * i, Y = q.ay + (q.y - q.ay) * i; if (Math.abs(q.x - X) < nw(q) + 4 && Math.abs(q.y + R + 8 - Y) < 10) return true; } return false; }; // its line over its own name
  for (const p of [...best.filter((o) => !crowd.has(o)), ...crowd]) { const q = !crowd.has(p) && clear(p) ? p : aside(p); if (q) { by[brand(p.r)] = 1; out.push(q); } else crowd.delete(p); }
  for (const g of ranks) for (const lim of ranks.length > 1 && g === ranks[0] ? [1, 2, 3, 4] : [1, 2]) for (const [p] of c) { // one per maker first, then a second
    if (rk(p) !== g) continue;
    const k = brand(p.r); if (out.length >= PICKS) return out;
    if (out.some((o) => o.r === p.r) || (by[k] || 0) >= lim || !clear(p)) continue;
    by[k] = (by[k] || 0) + 1; out.push(p); }
  return out;
}
function _img(src) { let im = _IM.get(src); if (!im) { im = new Image(); im.onload = () => { clearTimeout(_img.t); _img.t = setTimeout(draw, 30); }; im.src = src; _IM.set(src, im); } return im.complete && im.naturalWidth ? im : null; }
function picksBtn() {
  if (!CFG.picks) return; let b = $("picks"); const on = picking();
  if (!b) { b = document.createElement("div"); b.id = "picks"; b.className = "picks"; document.querySelector(".plot").append(b);
    b.onclick = (e) => { const x = e.target.closest("button"); if (!x) return; S.all = x.dataset.a === "1"; S.zoom = null; if (!S.all && FIND && FIND.busy) { FIND.quiet(); rail(); }
      if (!S.all && filtered()) { $("reset") ? $("reset").click() : draw(); } else draw(); }; }
  b.innerHTML = `<button type="button" data-a="0" class="${on ? "on" : ""}" aria-pressed="${on}" title="A few dozen, by picture: the ${ROLE.what} first">Picks</button><button type="button" data-a="1" class="${on ? "" : "on"}" aria-pressed="${!on}" title="Every record as a point">All</button>`;
}
const tipOf = (r) => buyHTML(r) + CFG.tip(r) + (window.linkedTip ? linkedTip(r.id) : "") + (r.checked === false ? `<div class="tv ckl"><i></i>Not checked yet</div>` : "");
const det = (r) => { let d = CFG.detail(r); const ph = window.photosHTML ? photosHTML(r, "../") : ""; if (ph) { const p0 = typeof pic === "function" ? pic(r) : ""; d = ph + (p0 && d.startsWith(p0) ? d.slice(p0.length) : d); } const  b = buyHTML(r) + (CFG.lead ? CFG.lead(r) : "") + (window.linkedHTML ? linkedHTML(r.id) : "") + coHTML(r) + (window.progressHTML ? progressHTML(r) : ""), i = d.indexOf("</h2>"); return i < 0 ? b + d : d.slice(0, i + 5) + b + d.slice(i + 5); };
const gv = (r) => String(G().get(r) ?? "unknown");
const hasPic = (r) => CFG.hasPic ? !!CFG.hasPic(r) : CFG.gallery && CFG.gallery.pic ? !!CFG.gallery.pic(r) : Array.isArray(r.images) && r.images.length > 0;
// the Key: a flyout on the chart that says what every part of a marker means (colour, shape, fill, ring, outline)
function keyHTML() {
  const ink = "var(--ink)", mk = (inner, w = 22) => `<svg viewBox="0 0 22 22" width="${w}" height="${w}" aria-hidden="true">${inner}</svg>`;
  const dot = (o = "") => `<circle cx="11" cy="11" r="5.5" fill="${ink}" fill-opacity=".85" ${o}/>`, dia = (o = "") => `<path d="M11 4.5L17.5 11L11 17.5L4.5 11Z" fill="${ink}" fill-opacity=".85" ${o}/>`;
  const cnt = {}; S.rows.forEach((r) => (cnt[gv(r)] = (cnt[gv(r)] || 0) + 1)); const ord = G().order || [], gs = Object.keys(cnt).sort((a, b) => (ord.indexOf(a) + 1 || 99) - (ord.indexOf(b) + 1 || 99) || cnt[b] - cnt[a]);
  const nPic = S.rows.filter(hasPic).length, ringed = window.linkedOf && S.rows.some((r) => linkedOf(r.id).length);
  const row = (icon, t, d) => `<div class="kr"><span class="ki">${icon}</span><span><b>${t}</b><br>${d}</span></div>`;
  return `<h4>Key</h4>
    <div class="kr"><span class="ki"><i class="dot" style="background:${col(gs[0] || "")}"></i></span><span><b>Colour: ${esc(G().label)}</b><br>${gs.slice(0, 8).map((g) => `<span class="kc"><i class="dot" style="background:${col(g)}"></i>${esc(g)}</span>`).join("")}${gs.length > 8 ? ` <span class="kc">+${gs.length - 8} more</span>` : ""}<br><small>Change it with “Colour by” in the left panel.</small></span></div>
    ${row(mk(dot()), "Dot: has a picture", `${nPic.toLocaleString("en-US")} of ${S.rows.length.toLocaleString("en-US")} records have a photo or drawing.`)}
    ${row(mk(dia()), "Diamond: no picture yet", "Photo or drawing still to find.")}
    ${CFG.same ? row(mk(`<circle cx="6" cy="11" r="3.5" fill="${ink}" fill-opacity=".85"/><circle cx="15" cy="11" r="6" fill="${ink}" fill-opacity=".85"/>`), "Bigger dot: several at one point", esc(CFG.same.key || "Several records of one size share this point.")) : ""}
    ${CFG.legend ? row(`<svg viewBox="0 0 34 22" width="34" height="22" aria-hidden="true"><circle cx="9" cy="11" r="5.5" fill="${ink}" fill-opacity=".85"/><circle cx="25" cy="11" r="5.5" fill="none" stroke="${ink}" stroke-width="1.8"/></svg>`, "Filled or hollow", esc(CFG.legend.replace(/^Filled = /, "Filled: ").replace(/ · hollow = /, ". Hollow: ").replace(/ Hollow = /, " Hollow: ").replace(/\.?$/, "."))) : ""}
    ${ringed ? row(mk(dot() + `<circle cx="11" cy="11" r="9" fill="none" stroke="${ink}" stroke-opacity=".55" stroke-width="1.2"/>`), "Ring: linked parts", "Has linked parts in other libraries; open it to follow them.") : ""}
    ${row(mk(`<circle cx="11" cy="11" r="7" fill="${ink}" fill-opacity=".85" stroke="${ink}" stroke-width="2.5"/>`, 22), "Big dark-edged marker", "The record under the pointer, or the one you opened.")}`;
}
function keyBtn() {
  const pl = document.querySelector(".plot"); if (!pl || pl.querySelector(".keyb")) return;
  const b = document.createElement("button"); b.type = "button"; b.className = "keyb"; b.textContent = "Key"; b.setAttribute("aria-expanded", "false"); b.title = "What the markers mean";
  const f = document.createElement("div"); f.className = "keyf"; f.hidden = true; f.setAttribute("role", "dialog"); f.setAttribute("aria-label", "Marker key");
  const set = (on) => { f.hidden = !on; b.setAttribute("aria-expanded", on); b.classList.toggle("on", on); if (on) f.innerHTML = keyHTML(); };
  b.onclick = (e) => { e.stopPropagation(); set(f.hidden); }; f.onclick = (e) => e.stopPropagation();
  document.addEventListener("click", () => set(false)); document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  pl.append(b, f);
}
function col(v) { // the grouping's own colour, else a fixed palette by frequency (rarest beyond nine: grey)
  const g = G(); if (g.colors && g.colors[v]) return g.colors[v];
  if (!g.pal) { const n = {}; S.rows.forEach((r) => { const k = String(g.get(r) ?? "unknown"); n[k] = (n[k] || 0) + 1; });
    g.pal = {}; Object.keys(n).filter((k) => !(g.colors || {})[k]).sort((a, b) => n[b] - n[a]).forEach((k, i) => (g.pal[k] = PAL[i] || "#9aa4a0")); }
  return g.pal[v] || "#9aa4a0";
}
window.MQUICK = window.MQUICK || [{ label: "View", sel: "#rail [data-p]" }, { label: "Buy", sel: "#rail [data-r]" }, { label: "Colour", sel: "#rail [data-c]" }]; // phone quick bar (mobile.js)
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// k: the field; a field whose 4th entry is "plain" (a year) keeps its digits together
const fmt = (v, k) => v == null ? "–" : k && F(k)[3] === "plain" ? String(v) : typeof v !== "number" ? esc(v) : Math.abs(v) >= 1000 ? v.toLocaleString("en-US", { maximumFractionDigits: 0 }) : +v.toPrecision(3) + "";
const F = (k) => CFG.fields[k], ap = (r, k) => (CFG.est && CFG.est(r, k) ? "≈ " : "");
const val = (r, k) => { const v = F(k)[2](r); return typeof v === "number" && Number.isFinite(v) ? v : null; };

// ---------- loading: the chart area says what is coming and how far it got ----------
async function _load(url) {
  const plot = document.querySelector(".plot"), el = document.createElement("div"); el.className = "loading";
  el.innerHTML = `<b>Loading ${esc(CFG.noun || "records")}…</b><span></span><i><i></i></i>`; plot && plot.appendChild(el);
  try {
    const res = await fetch(url, { cache: "no-cache" }), tot = +res.headers.get("Content-Length") || 0;
    if (!res.body || !res.body.getReader) return await res.json();
    const rd = res.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length;
      el.querySelector("span").textContent = (got / 1e6).toFixed(1) + (tot ? ` of ${(tot / 1e6).toFixed(1)} MB` : " MB");
      if (tot) el.querySelector("i i").style.width = Math.min(100, 100 * got / tot) + "%"; }
    el.querySelector("span").textContent = "Drawing…"; await new Promise((r) => setTimeout(r));
    const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
    return JSON.parse(new TextDecoder().decode(buf));
  } finally { el.remove(); }
}
// ---------- panes: collapsible filter pane (left) and detail pane (right), both resizable; kept per library ----------
// Owner 2026-12-15/16: filters start open; the detail pane starts open too (12-16, it is useful). A folded pane takes no
// room and leaves a small button floating over the chart.
const _UIK = "lib2-ui-" + (CFG.rows || "x"), _UI = (() => { try { return JSON.parse(localStorage.getItem(_UIK)) || {}; } catch (e) { return {}; } })();
if (_UI.noside == null) _UI.noside = false; // owner 2026-12-16: the detail pane is useful, so it starts open
const _saveUI = () => { try { localStorage.setItem(_UIK, JSON.stringify(_UI)); } catch (e) {} };
function _panes() {
  const m = $("v-chart"), rail = $("rail"), side = $("side"), plot = document.querySelector(".plot"); if (!m || !rail || !side) return;
  const c = document.createElement("div"); c.id = "sidec"; while (side.firstChild) c.appendChild(side.firstChild);
  side.innerHTML = `<button class="ptog" id="stog" title="Collapse or expand the detail pane" aria-label="Collapse or expand the detail pane">${_ICON}</button>`; side.appendChild(c);
  const hz = (id) => { const h = document.createElement("div"); h.className = "hz"; h.id = id; h.title = "Drag to resize"; return h; };
  if ($("v-table")) plot.after($("v-table")); // the table sits in the chart's place, beside the filter pane
  m.insertBefore(hz("hz1"), plot); m.insertBefore(hz("hz2"), side);
  const apply = (side) => { m.classList.toggle("nofilt", !!_UI.nofilt); if (side) m.classList.toggle("noside", !!_UI.noside);
    const f = $("ftog"), s = $("stog"); f && f.classList.toggle("float", !!_UI.nofilt); s && s.classList.toggle("float", m.classList.contains("noside"));
    if (_UI.wf) m.style.setProperty("--wf", _UI.wf + "px"); if (_UI.wr) m.style.setProperty("--wr", _UI.wr + "px"); };
  apply(true);
  $("stog").onclick = () => { _UI.noside = !m.classList.contains("noside"); _saveUI(); apply(true); draw(); };
  m.addEventListener("click", (e) => { if (e.target.closest("#ftog")) { _UI.nofilt = !_UI.nofilt; _saveUI(); apply(); draw(); } });
  for (const [id, k, sgn] of [["hz1", "wf", 1], ["hz2", "wr", -1]]) $(id).onpointerdown = (e) => {
    const h = $(id), x0 = e.clientX, w0 = (k === "wf" ? rail : side).getBoundingClientRect().width; h.setPointerCapture(e.pointerId); h.classList.add("on");
    h.onpointermove = (ev) => { _UI[k] = Math.max(180, Math.min(560, w0 + sgn * (ev.clientX - x0))); apply(); draw(); };
    h.onpointerup = () => { h.onpointermove = null; h.classList.remove("on"); _saveUI(); }; };
}
const _ICON = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 2.5v11M8 2.5v11M12.5 2.5v11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';
const _sideSet = (h) => { const c = $("sidec") || $("side"); c.innerHTML = h; if (h && $("v-chart").classList.contains("noside")) { $("v-chart").classList.remove("noside"); const s = $("stog"); s && s.classList.remove("float"); draw(); } };

// ---------- detail shards: heavy keys (sources, notes, ...) load when a record is opened; meta.detail = {dir, n} ----------
const _SH = {};
function _full(r) { // a record with its detail shard merged in
  const dd = S.meta && S.meta.detail; if (!dd || r._full) return Promise.resolve(r);
  const k = Math.floor(r._i / dd.n);
  return (_SH[k] = _SH[k] || fetch(`${dd.dir}/${String(k).padStart(3, "0")}.json`).then((x) => x.json()))
    .then((a) => { Object.assign(r, a[r._i % dd.n] || {}); r._full = true; return r; })
    .catch((e) => { delete _SH[k]; throw e; });
}
function _open(r) {
  _sideSet(det(r)); if (r._full || !(S.meta && S.meta.detail)) return;
  _full(r).then(() => { if (S.sel === r) _sideSet(det(r)); }).catch(() => {});
}
// a picture clicked anywhere (strip card, gallery card, detail): its record's full-size photos if it has any (mobile.js opens them)
window.picsFor = (img) => {
  const h = img.closest("[data-r]"), r = h ? S.rows[+h.dataset.r] : img.closest("#side, #sidec") ? S.sel : img.closest("#gdlg") ? $("gdlg")._r : null;
  return r ? _full(r).then((x) => (Array.isArray(x.photos) ? x.photos.map((p) => ({ ...p, url: photoURL("../", p.src) })) : null)) : null;
};

// what select.js needs to know about this page
function useFind() {
  if (!FIND) return; const nn = CFG.noun || "records", one = nn.replace(/(ch|sh|x|ss)es$|s$/, "$1"), G0 = CFG.group, pic = CFG.gallery && CFG.gallery.pic;
  FIND.use({ rows: () => S.rows, id: (r) => r.id ?? r._i, name: (r) => r.name || r.part_number || r.id, co: (r) => r.vendor || r.supplier, fam: CFG.family || null, fame,
    text: (r) => `${r.vendor || r.supplier || ""} ${r.name || ""} ${r.part_number || ""} ${r.co || ""} ${CFG.gallery && CFG.gallery.search ? CFG.gallery.search(r) : ""}`, order: (a, b) => ROLE.order(a, b), noun: [one, nn],
    img: (r) => { const p = pic && pic(r), t = !p && thumbOf(r); return p ? p.html : t ? `<img src="${esc(t)}" alt="">` : ""; }, fields: CFG.fields, est: CFG.est, estTip: CFG.estTip, first: [...new Set([...CFG.table, ...CFG.presets.slice(0, 3).flatMap((p) => [p[1], p[2]])])].slice(0, 10), fmt,
    facts: [[G0.label, (r) => G0.get(r)], ...(CFG.also || []).concat(CFG.facet || []).filter((f) => f.label !== G0.label).map((f) => [f.label, (r) => f.get(r)]), ...(CFG.buy ? [["How to buy", (r) => RT(r)[0]]] : [])],
    filters: () => { const o = OFF0(), n = (s) => (s.size ? 1 : 0); return n({ size: +(S.cat.size !== o.size || [...S.cat].some((g) => !o.has(g))) }) + (S.g ? n(S.off) : 0) + n(S.foff) + S.aoff.reduce((a, s) => a + n(s), 0) + (S.rt ? 1 : 0) + (S.ck ? 1 : 0) + (S.q ? 1 : 0) + (S.fam ? 1 : 0) + (LIM ? LIM.on(S.lim) : 0); },
    show: (r) => { S.sel = r; S.stsel = null; _open(r); draw(); }, cur: () => S.sel, side: () => $("side"), before: () => $("sidec"), open: (r) => { S.sel = r; S.stsel = null; if (location.hash === "#table") { location.hash = "chart"; route(); } _open(r); draw(); },
    changed: (what) => { if (what === "query") { S.st0 = 0; S.stsel = S.sel; const l = document.querySelector("#strip .sl"); if (l) l.scrollLeft = 0; } /* the matches come first */ if (what === "mode") { rail(); draw(); } else { what === "pick" && FIND.refill(); draw(); } } });
  axisTips();
}
// the names on the axes: point at one to read what it is, click it to choose another
function axisTips() { const pl = $("cv").parentElement; for (const [id, k] of [["axx", "x"], ["axy", "y"]]) { const b = document.createElement("button"); b.type = "button"; b.id = id; b.className = "axb"; pl.append(b); b.onclick = () => window.VARPICK && VARPICK.open(k + "s", b); } }
async function boot() {
  _panes();
  const d = await _load(CFG.data);
  S.rows = d[CFG.rows]; S.meta = d.meta; const _D = Object.entries(S.meta.defaults || {}); S.rows.forEach((r, i) => { r._i = i; for (const [k, v] of _D) if (r[k] == null) r[k] = v; if (!r.co && S.meta.companies && S.meta.companies[r.vendor]) r.co = r.vendor; });
  window.setStamp ? setStamp(CFG.stamp(d.meta)) : ($("stamp").textContent = CFG.stamp(d.meta)); ROLE.menu && ROLE.menu(S.rows);
  setPreset(0); window.VARPICK && VARPICK.use(CFG.fields); useFind();
  window.addEventListener("resize", draw);
  // a picture that loads late makes the strip taller and the chart shorter: draw again at the new size
  new ResizeObserver(() => { const c = $("cv"), h = c.parentElement.getBoundingClientRect(); if (h.height > 0 && Math.abs(h.height - parseFloat(c.style.height || 0)) > 1) requestAnimationFrame(draw); }).observe($("cv").parentElement); window.addEventListener("hashchange", route);
  route(); keyBtn(); if (window.SHARE) { SHARE.use(shared); SHARE.go(); }
  // the dot/diamond choice needs the pictures index: draw again once it has loaded
  if (CFG.gallery && CFG.gallery.wait && !CFG.gallery.wait()) { let n = 0; const t = setInterval(() => { if (CFG.gallery.wait() || ++n > 40) { clearInterval(t); draw(); FIND && FIND.refresh(); } }, 150); }
  // #id=<id> (a link from another library) opens that record; links load after the records, so redraw with their rings
  const go = () => { const id = window.linkedTarget && linkedTarget(), r = id && S.rows.find((x) => x.id === id); if (!id) return;
    if (!r) { history.replaceState(null, "", "#chart"); route(); return; } // gone from this library: open the chart as usual
    history.replaceState(null, "", "#chart"); route(); S.sel = r; S.stsel = null; _open(r); draw(); };
  go(); window.addEventListener("hashchange", go);
  if (window.linkedReady) linkedReady.then(() => { route(); if (S.sel) _open(S.sel); }); // redraw: the rings, and the key that names them
}
// Sources tab: who the records come from. How the search was run stays in COVERAGE.md and SEARCHED.md, not on the page.
function makers() {
  const by = new Map(), name = CFG.maker || ((r) => r.vendor || r.supplier || "Not stated");
  S.rows.forEach((r) => { const k = name(r), m = by.get(k) || by.set(k, { n: 0, c: 0, co: "", f: 0, x: null, xs: new Set() }).get(k); m.n++; m.f = Math.max(m.f, fame(r)); m.x = m.x || CO(r); m.xs.add(r.co || ""); m.c += r.checked === true; m.co = m.co || r.country || ""; });
  for (const m of by.values()) if (m.xs.size > 1) m.x = null; // a shop with several brands is none of them
  const co = [...by.values()].some((m) => m.co), cf = [...by.values()].some((m) => m.x);
  return `<h3>Makers and sellers</h3><p>Open a record to see each value with a link to the page it came from.</p>
    <table><tr><th>Name</th>${co ? "<th>Country</th>" : ""}<th>Records</th><th>Checked</th>${cf ? "<th>Company</th>" : ""}</tr>${[...by].sort((a, b) => b[1].f - a[1].f || b[1].n - a[1].n || a[0].localeCompare(b[0]))
      .map(([k, m]) => `<tr><td>${esc(k)}</td>${co ? `<td>${esc(m.co || "–")}</td>` : ""}<td>${m.n.toLocaleString("en-US")}</td><td>${m.c ? m.c.toLocaleString("en-US") : "–"}</td>${cf ? `<td>${m.x ? esc(coFacts(m.x)) || "–" : "–"}</td>` : ""}</tr>`).join("")}</table>`;
}
// a data field as a reader would say it: "payload_max_kg" -> "Payload max, kg"
const _UNIT = { mm: "mm", mm2: "mm²", mm4: "mm⁴", mm3: "mm³", kg: "kg", g: "g", W: "W", V: "V", A: "A", Pa: "Pa", rpm: "rpm", dBA: "dB(A)", m3h: "m³/h", usd: "USD", deg: "°", dps: "°/s", mps: "m/s", Nm: "N·m" };
// doubts are plain sentences written at build time (common/flag_text.py); a library not rebuilt yet shows its codes as words
const doubtsOf = (r) => r.doubts || (r.flags || []).filter((x) => !/^(converted_units|from_drawing|traced)/.test(x)).map((x) => { const [k, v, ...t] = String(x).split(":");
  return k === "implausible" && v ? `${fieldName(v).split(",")[0]} looks implausible.` : /conflict/.test(k) && v ? `Sources disagree on ${fieldName(v).split(",")[0].toLowerCase()}${t.length ? ` (${t.join(":").replace(/_/g, " ")})` : ""}.` : String(x).replace(/_/g, " "); });
const doubtsHTML = (r) => { const d = doubtsOf(r); return d.length ? `<details><summary>Doubts (${d.length})</summary><ul class="doubts">${d.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""; };
// how sure a record is, in words (tier T4: two independent websites agree)
const sureText = (r) => r.tier === "T4" ? "two independent sources agree" : "not yet confirmed by a second source";
const _NAMES = { J_in_kgm2: "Input inertia, kg·m²", J_out_kgm2: "Output inertia, kg·m²", J_rotor_kgm2: "Rotor inertia, kg·m²", speed_in_rated_rpm: "Rated input speed, rpm", speed_in_max_rpm: "Max input speed, rpm", speed_out_max_rpm: "Max output speed, rpm",
  life_h: "Service life, h", load_moment_Nm: "Moment load, N·m", temp_min_C: "Lowest temperature, °C", temp_max_C: "Highest temperature, °C", T_max_Nm: "Momentary max torque, N·m", ip_rating: "IP rating" }; // codes whose words alone would not read well
const fieldName = (k) => { const own = CFG.fields[k]; if (own) return own[0] + (own[1] ? ", " + own[1] : ""); if (_NAMES[k]) return _NAMES[k];
  let u = "", w = k.split("_"); if (/_kg_m$/.test(k)) { u = "kg/m"; w = w.slice(0, -2); } else if (/_usd_m$/.test(k)) { u = "USD/m"; w = w.slice(0, -2); } else if (w.length > 1 && _UNIT[w.at(-1)]) u = _UNIT[w.pop()];
  const t = w.join(" ").replace(/\bdof\b/i, "axes").replace(/\btcp\b/i, "tool").replace(/\borig\b/, "as listed"); return t[0].toUpperCase() + t.slice(1) + (u ? ", " + u : ""); };
// ---------- a shared view (share.js): everything a reader can choose here, by name, and back ----------
const shared = {
  get built() { return S.meta.built || ""; },
  get() {
    const t = (location.hash || "#chart").slice(1), z = S.zoom && S.zoom.k === `${S.x}|${S.y}|${+S.lx}|${+S.ly}` ? S.zoom : null, off0 = [...OFF0()].sort().join("\n"), o = { ...SHARE.role.put(), ...(FIND ? FIND.put() : {}), p: S.p, x: S.x, y: S.y, l: +S.lx + 2 * +S.ly }, set = (s) => [...s].map(String).sort();
    if (t !== "chart") o.t = t; if (S.g) o.g = G().label; if (S.cat.size || off0) o.c = set(S.cat); if (S.g && S.off.size) o.h = set(S.off); if (S.foff.size) o.f = set(S.foff);
    const al = {}; S.aoff.forEach((s, i) => { if (s.size) al[CFG.also[i].label] = set(s); }); if (Object.keys(al).length) o.a = al;
    if (S.q) o.q = S.q; if (S.rt) o.b = S.rt; if (S.ck) o.k = S.ck; if (S.fam) o.m = S.fam; if (S.sm !== "each") o.s = S.sm; if (S.sx) o.w = 1; if (S.all) o.e = 1; if (LIM && LIM.on(S.lim)) o.n = S.lim;
    if (z) o.z = [z.x.map(SHARE.r5), z.y.map(SHARE.r5)]; if (S.sel && S.sel.id) o.i = S.sel.id; if (t === "gallery" && window.gallery) o.v = gallery.state(); if (picking() && !z && S.pk && S.pk.ids && t === "chart") o.u = SHARE.picks.put(S.pk.ids);
    return o;
  },
  set(o) {
    const { str, num, list, pair, lims, picks, role, has, pick } = SHARE, fk = (k) => typeof k === "string" && Object.hasOwn(CFG.fields, k), of = (x) => new Set(list(x)), fams = CFG.family ? new Set(S.rows.map((r) => CFG.family(r))) : new Set();
    role.get(o); FIND && FIND.take(o); setPreset(pick(CFG.presets, o.p)); if (fk(o.x)) S.x = o.x; if (fk(o.y)) S.y = o.y; const l = num(o.l); if (l != null) { S.lx = !!(l & 1); S.ly = !!(l & 2); }
    S.g = Math.max(0, GS().findIndex((g) => g.label === o.g)); S.cat = "c" in o ? of(o.c) : OFF0(); S.off = S.g ? of(o.h) : S.cat; S.foff = of(o.f);
    S.aoff = (CFG.also || []).map((f) => of(has(o.a || {}, f.label) ? o.a[f.label] : null)); S.q = str(o.q); S.rt = has(ROUTES, o.b) ? o.b : null; S.ck = ["yes", "no"].includes(o.k) ? o.k : ""; S.fam = fams.has(o.m) ? o.m : null; S.sm = o.s === "fam" ? "fam" : "each";
    S.sx = o.w ? "1" : ""; S.all = !!o.e; S.lim = lims(o.n, fk); S.st0 = 0; S.tsig = null; S.pk = S.want = null; const zk = `${S.x}|${S.y}|${+S.lx}|${+S.ly}`, zx = o.z && pair(o.z[0], false, S.lx ? 15 : 1e12), zy = o.z && pair(o.z[1], false, S.ly ? 15 : 1e12); S.zoom = zx && zy ? { k: zk, x: zx, y: zy } : null;
    if (o.u) { const ids = picks.get(o.u, S.rows); if (ids.size) S.want = { k: zk, ids }; }
    if (window.gallery) gallery.set((o.v || {}).m, fams.has((o.v || {}).f) ? o.v.f : null);
    const r = o.i && S.rows.find((x) => x.id === o.i), t = ["table", "sources", ...(CFG.gallery ? ["gallery"] : [])].includes(o.t) ? o.t : "chart"; S.sel = r || null; S.stsel = null;
    if (location.hash !== "#" + t) { history.replaceState(null, "", "#" + t); dispatchEvent(new Event("hashchange")); } else route(); // the gallery listens for the address too
    if (r) { _open(r); draw(); }
  },
};
function setPreset(i) { const p = CFG.presets[i]; S.p = i; [, S.x, S.y, S.lx, S.ly] = p; }
function route() {
  const t = (location.hash || "#chart").slice(1);
  document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.t === t));
  ["chart", "table", "sources"].forEach((k) => ($("v-" + k).hidden = k !== t && !(k === "chart" && (t === "gallery" || t === "table")))); // the gallery and the table sit in the chart's place, beside the filter pane
  const pl = document.querySelector("#v-chart .plot"); if (pl) pl.hidden = t === "gallery" || t === "table"; $("v-chart").classList.toggle("tab", t === "table");
  if (t === "gallery") { rail(); window.gallery && window.gallery.draw(true); } else if (t === "table") { rail(); table(); } else if (t === "sources") $("v-sources").innerHTML = (CFG.sources || makers)(S.meta); else rail(), draw();
  FIND && FIND.paint(); // the selection box moves to where this view has room for it
}
function visible() {
  const q = S.q.toLowerCase(), free = FIND && FIND.free; // search mode hides nothing: it lights up what matches
  return S.rows.filter((r) => (!FIND || FIND.pass(r)) && (free || !S.off.has(gv(r)) && (S.g === 0 || !S.cat.has(String(CFG.group.get(r) ?? "unknown"))) && (!CFG.facet || !S.foff.has(String(CFG.facet.get(r) ?? "unknown"))) && S.aoff.every((s, i) => !s.size || !s.has(String(CFG.also[i].get(r) ?? "unknown"))) && (!S.rt || (CFG.buy(r) || {}).route === S.rt) && (!S.fam || CFG.family(r) === S.fam) && (!S.ck || (S.ck === "no") === (r.checked === false)) && (!LIM || LIM.pass(S.lim, r, val)) && (!q || `${r.vendor || r.supplier} ${r.name} ${r.part_number || ""}`.toLowerCase().includes(q))));
}
const _OPEN = _UI.open || (_UI.open = { facet: 1, view: 1, buy: 1, group: 1 });
const _bar = (w) => `<div class="sbbar"><span class="muted"></span><button type="button" class="tg" data-all="${w}">Show all</button><button type="button" class="tg" data-all="${w}" data-none="1">Hide all</button></div>`; // every checkbox group: all on, or all off, in one click
const _sec = (k, title, body, badge = "") => `<details data-k="${k}"${_OPEN[k] ? " open" : ""}><summary>${esc(title)}${badge ? ` <em>${badge}</em>` : ""}</summary>${body}</details>`;
const _n = (v) => (typeof v === "number" ? v.toLocaleString("en-US") : v ?? "");
const _pre = (attr, items) => `<div class="pre">${items.map(([v, label, n, on, tip]) => `<button data-${attr}="${esc(v)}"${tip ? ` title="${esc(tip)}"` : ""} class="${on ? "on" : ""}" aria-pressed="${!!on}"><span>${label}</span><span>${_n(n)}</span></button>`).join("")}</div>`;
(CFG.also || []).forEach((f, i) => (_OPEN["also" + i] ??= 1)); _OPEN.lim ??= 1; _OPEN.axes ??= 1;
const _fset = (w) => (w === "f" ? S.foff : S.aoff[+w.slice(1)]);
function rail() {
  const opts = (sel) => Object.entries(CFG.fields).map(([k, f]) => `<option value="${k}"${k === sel ? " selected" : ""}>${esc(f[0])}${f[1] ? " [" + esc(f[1]) + "]" : ""} (${S.cnt[k]})</option>`).join("");
  if (!S.cnt) { S.cnt = {}; for (const k of Object.keys(CFG.fields)) S.cnt[k] = S.rows.filter((r) => val(r, k) != null).length; }
  const cnt = {}; S.rows.forEach((r) => (cnt[gv(r)] = (cnt[gv(r)] || 0) + 1)); const ord = G().order || [], groups = Object.keys(cnt).sort((a, b) => (ord.indexOf(a) + 1 || 99) - (ord.indexOf(b) + 1 || 99) || cnt[b] - cnt[a]);
  const ticks1 = (f, key, w, off) => { const fc = {}; S.rows.forEach((r) => { const k = String(f.get(r) ?? "unknown"); fc[k] = (fc[k] || 0) + 1; });
    const fo = f.order || [], fk = Object.keys(fc).sort((a, b) => (fo.indexOf(a) + 1 || 99) - (fo.indexOf(b) + 1 || 99) || fc[b] - fc[a]);
    return _sec(key, f.label, `${_bar(w)}<div class="cks">${fk.map((g) => `<label class="ck"><input type="checkbox" data-f="${esc(g)}" data-w="${w}"${off.has(g) ? "" : " checked"}><span>${esc(g)}</span><span>${_n(fc[g])}</span></label>`).join("")}</div>`, off.size ? `${fk.length - off.size} of ${fk.length}` : ""); };
  const facet = (CFG.facet ? ticks1(CFG.facet, "facet", "f", S.foff) : "") + (CFG.also || []).map((f, i) => (f.label === G().label ? "" : ticks1(f, "also" + i, "a" + i, S.aoff[i]))).join("");
  const nNo = S.rows.filter((r) => r.checked === false).length, nYes = S.rows.filter((r) => r.checked === true).length;
  const off0 = OFF0(), active = !!(S.q || S.cat.size !== off0.size || [...S.cat].some((g) => !off0.has(g)) || (S.g !== 0 && S.off.size) || S.foff.size || S.aoff.some((s) => s.size) || S.rt || S.ck || S.fam || S.lim.length);
  const lo = { opts: opts(null), name: (k) => F(k)[0], unit: (k) => F(k)[1], missing: (k) => S.rows.length - S.cnt[k] }; // "Add filter" (limits.js)
  let buy = ""; const byBuy = G() === BUYG; // coloured by it, this one list carries the colours: its choice outlives the colour
  if (CFG.buy) { const n = {}; S.rows.forEach((r) => { const k = (CFG.buy(r) || {}).route || "none"; n[k] = (n[k] || 0) + 1; });
    buy = _sec("buy", "How to buy", _pre("r", [["", "Any", S.rows.length, !S.rt], ...Object.keys(ROUTES).filter((k) => n[k]).map((k) => [k, (byBuy ? `<i class="dot" style="background:${ROUTES[k][1]}"></i>` : "") + ROUTES[k][0], n[k], S.rt === k])]), S.rt ? "1" : ""); }
  const find = !!(FIND && FIND.on);
  const grp = byBuy ? "" : _sec("group", G().label, `${_bar("g")}<div class="cks">${groups.map((g) => `<label class="ck"><input type="checkbox" data-g="${esc(g)}"${S.off.has(g) ? "" : " checked"}><span><i class="dot" style="background:${col(g)}"></i>${esc(g)}</span><span>${_n(cnt[g])}</span></label>`).join("")}</div>`, S.off.size ? `${groups.length - S.off.size} of ${groups.length}` : "");
  $("rail").innerHTML = `<div class="ftop"><button class="ptog" id="ftog" title="Collapse or expand the filter pane" aria-label="Collapse or expand the filter pane">${_ICON}</button>${FIND ? FIND.tabs() : ""}</div>
    ${find ? FIND.pane() : `<input id="q" type="search" placeholder="Filter by name" aria-label="Show only makers and models with this in the name" value="${esc(S.q)}">`}
    ${CFG.sister ? `<a class="sis" href="${esc(CFG.sister.href)}" target="_top">${esc(CFG.sister.label)} ›</a>` : ""}
    ${find ? "" : (CFG.group.top ? grp : "") + facet}${_sec("view", "View", _pre("p", CFG.presets.map((p, i) => [i, esc(p[0]), "", i === S.p, `${F(p[2])[0]} up, ${F(p[1])[0]} across`])))}
    ${_sec("axes", "Axes", `<label>Y <select id="ys">${opts(S.y)}</select><button id="lyb" class="${S.ly ? "on" : ""}" aria-pressed="${S.ly}">log</button></label>
      <label>X <select id="xs">${opts(S.x)}</select><button id="lxb" class="${S.lx ? "on" : ""}" aria-pressed="${S.lx}">log</button></label>`)}
    ${LIM && !find ? _sec("lim", "Filters", LIM.html(S.lim, lo), LIM.on(S.lim) || " ") : ""}
    ${find ? "" : buy}
    ${GS().length > 1 ? _sec("colour", "Colour by", `<div class="seg">${GS().map((g, i) => `<button data-c="${i}" class="${i === S.g ? "on" : ""}" aria-pressed="${i === S.g}">${esc(g.label)}</button>`).join("")}</div>`) : ""}
    ${CFG.group.top || find ? "" : grp}
    ${nNo && !find ? _sec("checked", "Checked", _pre("k", [["", "All", S.rows.length, !S.ck], ["yes", "Checked", nYes, S.ck === "yes"], ["no", "Not checked yet", nNo, S.ck === "no"]]), S.ck ? "1" : "") : ""}
    ${active && !find ? `<button id="reset">Clear filters</button>` : ""}
    <p class="legend"><button type="button" class="keylink" data-key>What do the markers mean?</button>${nNo ? ` <span class="ckl"><i></i>Not checked yet: a second look against the source is still due (${nNo}). Shown, never hidden; their cards carry this mark.</span>` : ""}</p>`;
  const R = $("rail"), redo = () => { rail(); draw(); };
  const kl = R.querySelector("[data-key]"); if (kl) kl.onclick = (e) => { e.stopPropagation(); const b = document.querySelector(".keyb"); b && b.click(); };
  R.querySelectorAll("details").forEach((d) => (d.ontoggle = () => { _OPEN[d.dataset.k] = d.open ? 1 : 0; _saveUI(); }));
  if (!find) $("q").oninput = (e) => { S.q = e.target.value; draw(); };
  FIND && FIND.bind(R); LIM && !find && LIM.bind(R, S.lim, { ...lo, redo, live: () => { const e = R.querySelector('[data-k="lim"] summary em'); if (e) e.textContent = LIM.on(S.lim) || ""; draw(); } });
  $("ys").onchange = (e) => { S.y = e.target.value; draw(); }; $("xs").onchange = (e) => { S.x = e.target.value; draw(); };
  $("lyb").onclick = () => { S.ly = !S.ly; redo(); }; $("lxb").onclick = () => { S.lx = !S.lx; redo(); };
  R.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { setPreset(+b.dataset.p); redo(); }));
  R.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => { S.rt = b.dataset.r || null; redo(); }));
  R.querySelectorAll("[data-k]").forEach((b) => b.tagName === "BUTTON" && (b.onclick = () => { S.ck = b.dataset.k; redo(); }));
  R.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { const at = () => (CFG.also || []).findIndex((f) => f.label === G().label), a = at(); if (a >= 0) S.aoff[a] = new Set(S.off); // what was hidden stays hidden
    S.g = +b.dataset.c; S.off = _offFor(); const z = at(); if (z >= 0) { S.off = S.aoff[z]; S.aoff[z] = new Set(); } redo(); }));
  R.querySelectorAll("[data-all]").forEach((b) => (b.onclick = () => { const w = b.dataset.all, f = w !== "g", set = f ? _fset(w) : S.off, all = [...R.querySelectorAll(f ? `[data-f][data-w="${w}"]` : "[data-g]")].map((x) => x.dataset[f ? "f" : "g"]); all.forEach((g) => (b.dataset.none ? set.add(g) : set.delete(g))); redo(); }));
  R.querySelectorAll("[data-g]").forEach((b) => (b.onchange = () => { const g = b.dataset.g; b.checked ? S.off.delete(g) : S.off.add(g); redo(); }));
  R.querySelectorAll("[data-f]").forEach((b) => (b.onchange = () => { const g = b.dataset.f, set = _fset(b.dataset.w); b.checked ? set.delete(g) : set.add(g); redo(); }));
  $("reset") && ($("reset").onclick = () => { S.zoom = null; S.q = ""; S.cat = OFF0(); S.off = _offFor(); S.foff.clear(); S.aoff.forEach((s) => s.clear()); S.rt = null; S.ck = ""; S.fam = null; S.lim = []; redo(); });
  window.VARPICK && VARPICK.enhance(R);
}
const low = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t); // a name inside a sentence: symbols such as C0 keep their capitals
const axn = (k) => { const t = F(k)[0], h = t.split(",")[0], twin = Object.keys(CFG.fields).some((o) => o !== k && F(o)[0].split(",")[0] === h); return low(twin ? t : h); }; // short, unless another field starts the same (static and dynamic load)
function scale(vals, log, a, b) {
  let v = vals.filter((x) => x != null && (!log || x > 0)); if (!v.length) v = [1, 10];
  let lo = Math.min(...v), hi = Math.max(...v); if (hi === lo) { hi = lo * 1.5 + 1; }
  if (log) { lo = Math.log10(lo); hi = Math.log10(hi); } const pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
  return scaleAt(lo, hi, log, a, b);
}
function scaleAt(lo, hi, log, a, b) { // lo, hi in plotted units (log10 on a log axis); a, b in pixels
  const f = (x) => a + ((log ? Math.log10(x) : x) - lo) / (hi - lo) * (b - a);
  return { f, lo, hi, log, a, b, inv: (px) => lo + ((px - a) / (b - a)) * (hi - lo) };
}
function ticks(s) {
  if (!Number.isFinite(s.lo) || !Number.isFinite(s.hi) || !(s.hi > s.lo) || (s.log && s.hi - s.lo > 60)) return []; // nothing sensible to mark, and a loop that would never end
  if (s.log) { const out = []; for (let e = Math.floor(s.lo); e <= Math.ceil(s.hi); e++) for (const m of [1, 2, 5]) { const v = m * 10 ** e; if (Math.log10(v) >= s.lo && Math.log10(v) <= s.hi) out.push(v); } if (out.length > 2) return out; const l = ticks({ lo: 10 ** s.lo, hi: 10 ** s.hi, log: false }); return l.filter((v) => v > 0); } // a short log axis: plain steps say more
  const st = 10 ** Math.floor(Math.log10((s.hi - s.lo) / 5)), k = [1, 2, 5].find((m) => (s.hi - s.lo) / (m * st) <= 7) || 10, step = k * st, out = [];
  for (let v = Math.ceil(s.lo / step) * step; v <= s.hi && out.length < 60; v += step) out.push(+v.toPrecision(6)); return out;
}
function draw() {
  FIND && FIND.paint();
  if (FIND && /^#(gallery|table)$/.test(location.hash)) FIND.lit(null);
  if (location.hash === "#gallery") { window.gallery && window.gallery.draw(); return; } // the filters drive the gallery when it is on screen
  if (location.hash === "#table") { table(); return; } // and the table
  const rs = visible().filter((r) => val(r, S.x) != null && val(r, S.y) != null && (!S.lx || val(r, S.x) > 0) && (!S.ly || val(r, S.y) > 0));
  const pk = picking(); picksBtn();
  FIND && FIND.absent && FIND.absent({ box: $("cv").parentElement, x: S.x, y: S.y, lx: S.lx, ly: S.ly, val, views: CFG.presets, go: (i) => { setPreset(i); rail(); draw(); } });
  for (const [i, k, n] of [["axx", S.x, "X axis"], ["axy", S.y, "Y axis"]]) if ($(i) && $(i).dataset.var !== k) { $(i).dataset.var = k; $(i).setAttribute("aria-label", `${n}: ${F(k)[0]}. Choose another`); }
  $("count").textContent = `${rs.length.toLocaleString("en-US")} of ${S.rows.length.toLocaleString("en-US")} shown (the rest lack ${axn(S.y)} or ${axn(S.x)}${(S.lx && S.rows.some((r) => val(r, S.x) === 0)) || (S.ly && S.rows.some((r) => val(r, S.y) === 0)) ? ", are 0 on a log scale" : ""}${FIND && FIND.free ? "" : ", or are filtered"})${FIND && FIND.asked ? `. ${rs.filter((r) => FIND.hit(r)).length.toLocaleString("en-US")} match the search` : ""}`; // before sizing: the count line's height sets the canvas box
  S.stn = 120; strip(); // the strip first: it takes its height before the canvas measures what is left
  const cv = $("cv"); cv.style.height = cv.style.width = "0px"; const box = cv.parentElement.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = box.width * dpr; cv.height = box.height * dpr; cv.style.width = box.width + "px"; cv.style.height = box.height + "px";
  const g = cv.getContext("2d"); g.scale(dpr, dpr); const W = box.width, H = box.height, kb = document.querySelector(".keyb"), L = 64, R = 16, B = 44,
    T = Math.max(14, kb ? Math.round(kb.getBoundingClientRect().bottom - box.top) + 12 : 0); // the plot starts below the Key button, so it never covers a point
  const css = getComputedStyle(document.body), ink = css.getPropertyValue("--ink"), mut = css.getPropertyValue("--muted"), line = css.getPropertyValue("--line");
  // zoom and pan (owner 2026-12-20): the wheel zooms about the pointer, the middle button drags; kept per axis pair
  const zk = `${S.x}|${S.y}|${+S.lx}|${+S.ly}`, Z = S.zoom && S.zoom.k === zk ? S.zoom : null;
  // by picture, a few far-out records (a $7 kit, a $119,000 hand) do not set the range: it spans the middle 95 % of the pictured ones
  const mid95 = (k, log) => { const v = rs.filter(thumbOf).map((r) => val(r, k)).sort((a, b) => a - b), c = Math.floor(v.length * 0.025); return log && v.length > 40 ? v.slice(c, v.length - c) : v; };
  const range = (k, log) => (pk ? mid95(k, log) : rs.map((r) => val(r, k)));
  const sx = Z ? scaleAt(Z.x[0], Z.x[1], S.lx, L, W - R) : scale(range(S.x, S.lx), S.lx, L, W - R),
    sy = Z ? scaleAt(Z.y[0], Z.y[1], S.ly, H - B, T) : scale(range(S.y, S.ly), S.ly, H - B, T);
  let zr = $("zr"); if (!zr) { zr = document.createElement("button"); zr.id = "zr"; zr.className = "zr"; zr.textContent = "Reset zoom"; zr.title = "Back to every point (wheel zooms, middle button pans)"; cv.parentElement.appendChild(zr); zr.onclick = () => { S.zoom = null; draw(); }; }
  zr.hidden = !Z;
  g.font = "11px system-ui"; g.strokeStyle = line; g.fillStyle = mut; g.lineWidth = 1;
  let last = -1e9; // grid lines stay; tick labels that would collide (narrow phone charts) are skipped
  for (const v of ticks(sx)) { const x = sx.f(v), lab = fmt(v, S.x), w = g.measureText(lab).width; g.beginPath(); g.moveTo(x, T); g.lineTo(x, H - B); g.stroke();
    if (x - w / 2 > last + 6) { g.textAlign = "center"; g.fillText(lab, x, H - B + 14); last = x + w / 2; } }
  last = 1e9;
  for (const v of ticks(sy)) { const y = sy.f(v); g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke(); if (last - y > 14) { g.textAlign = "right"; g.fillText(fmt(v, S.y), L - 6, y + 4); last = y; } }
  g.fillStyle = ink; g.textAlign = "center"; g.font = "600 12px system-ui";
  g.fillText(`${F(S.x)[0]}${F(S.x)[1] ? " [" + F(S.x)[1] + "]" : ""}`, (L + W - R) / 2, H - 8);
  g.save(); g.translate(14, (T + H - B) / 2); g.rotate(-Math.PI / 2); g.fillText(`${F(S.y)[0]}${F(S.y)[1] ? " [" + F(S.y)[1] + "]" : ""}`, 0, 0); g.restore();
  S.pts = rs.map((r) => ({ r, x: sx.f(val(r, S.x)), y: sy.f(val(r, S.y)) }));
  if (FIND) FIND.lit(FIND.asked ? S.pts.filter((p) => FIND.hit(p.r)).length : null, `${axn(S.y)} or ${axn(S.x)}`);
  if (FIND && (FIND.size || FIND.asked)) S.pts = [...S.pts.filter((p) => FIND.dim(p.r)), ...S.pts.filter((p) => !FIND.dim(p.r) && !FIND.has(p.r)), ...S.pts.filter((p) => FIND.has(p.r))]; // what matches, then what is selected, on top
  if (Z || pk) S.pts = S.pts.filter((p) => p.x >= L - 2 && p.x <= W - R + 2 && p.y >= T - 2 && p.y <= H - B + 2);
  if (CFG.same && !pk) { S.pts = stack(S.pts); // a merged marker sits where its first record was: what matches, then what is selected, back on top
    if (FIND && (FIND.size || FIND.asked)) { const t = (p) => (FIND.has(p.r) ? 2 : FIND.dim(p.r) ? 0 : 1); S.pts.sort((a, b) => t(a) - t(b)); } }
  if (pk) { // chosen once per axis pair and chart size, so opening a record may drop a few but never swaps them; zooming chooses again,
    // and so does a chart that had no size yet when it was first drawn (a page opened by a link to a record)
    if (!Z && S.want && S.want.k === zk && !(S.pk && S.pk.k === zk && S.pk.W === W)) S.pk = { k: zk, W, H, ids: S.want.ids }; // a shared view brings its own picks (share.js)
    const had = !Z && S.pk && S.pk.k === zk && S.pk.W === W && H <= S.pk.H + 60 && S.pk.ids; S.pts = pickPts(S.pts, L, T, W - R, H - B, W, had);
    if (!Z && !had) S.pk = { k: zk, W, H, ids: new Set(S.pts.map((p) => p.r)) };
    $("count").textContent = `The ${S.pts.length} ${ROLE.what} that fit, of ${S.rows.length.toLocaleString("en-US")} ${CFG.noun || "records"}. “All” shows every one.`; }
  g.save(); g.beginPath(); g.rect(L, T, W - R - L, H - B - T); g.clip(); // markers stop at the plot's edge
  const lit = FIND && FIND.asked;
  if (pk) for (const p of S.pts) if (p.ax != null) { g.beginPath(); g.moveTo(p.ax, p.ay); g.lineTo(p.x, p.y); g.lineWidth = 1.2; g.strokeStyle = col(gv(p.r)); g.stroke(); }
  if (pk) for (const p of S.pts) {
    const q = pickR(W), z = q * 0.77, im = _img(thumbOf(p.r)), sel = p.r === S.sel || p.r === S.hov;
    g.beginPath(); g.arc(p.x, p.y, q, 0, 7); g.fillStyle = "#fff"; g.fill();
    if (im) { /* a wide or tall photo fills more of the circle, its ends cut */ const f = Math.min(2 * z / im.naturalWidth, 2 * z / im.naturalHeight), k = Math.min(f * 1.6, Math.max(f, 2 * q / Math.max(1, Math.min(im.naturalWidth, im.naturalHeight)))), w = im.naturalWidth * k, h = im.naturalHeight * k;
      g.save(); g.beginPath(); g.arc(p.x, p.y, q - 1, 0, 7); g.clip(); g.imageSmoothingQuality = "high"; g.drawImage(im, p.x - w / 2, p.y - h / 2, w, h); g.restore(); }
    if (FIND && FIND.has(p.r)) { g.beginPath(); g.arc(p.x, p.y, q + 4, 0, 7); g.lineWidth = 3; g.strokeStyle = css.getPropertyValue("--accent"); g.stroke(); }
    g.beginPath(); g.arc(p.x, p.y, q, 0, 7); g.lineWidth = sel ? 3.5 : 2.5; g.strokeStyle = sel ? ink : col(gv(p.r)); g.stroke();
    g.font = "600 10.5px system-ui"; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = css.getPropertyValue("--panel"); g.strokeText(brand(p.r), p.x, p.y + q + 11); g.fillStyle = ink; g.fillText(brand(p.r), p.x, p.y + q + 11);
  } else for (const p of S.pts) {
    const c = col(gv(p.r)), hol = CFG.hollow && CFG.hollow(p.r), had = FIND && FIND.has(p.r), dim = FIND && FIND.dim(p.r), sel = p.r === S.sel || p.r === S.hov || had;
    const z = (sel ? 6.5 : 4.5) + (p.n > 1 ? Math.min(4.5, 1.5 * Math.log2(p.n)) : 0); g.beginPath(); // the one marker grammar (owner 2026-12-18): a dot; a diamond when the record has no picture yet
    if (!hasPic(p.r)) { g.moveTo(p.x, p.y - z - 1); g.lineTo(p.x + z + 1, p.y); g.lineTo(p.x, p.y + z + 1); g.lineTo(p.x - z - 1, p.y); g.closePath(); }
    else g.arc(p.x, p.y, z, 0, 7);
    if (p.mix && p.mix.size > 1 && !dim) { let a = -Math.PI / 2; for (const [v, k] of p.mix) { const b = a + 2 * Math.PI * k / p.n; g.beginPath(); g.moveTo(p.x, p.y); g.arc(p.x, p.y, z, a, b); g.closePath(); g.fillStyle = col(v); g.globalAlpha = 0.9; g.fill(); a = b; }
      g.globalAlpha = 1; g.beginPath(); g.arc(p.x, p.y, z, 0, 7); if (sel || lit) { g.lineWidth = 2.5; g.strokeStyle = ink; g.stroke(); } if (had) { g.beginPath(); g.arc(p.x, p.y, z + 4, 0, 7); g.lineWidth = 2.5; g.strokeStyle = css.getPropertyValue("--accent"); g.stroke(); } continue; }
    if (dim) { g.fillStyle = line; g.fill(); continue; } // flat grey, so a crowd of them never adds up to a colour
    if (lit && !sel) { g.lineWidth = 3; g.strokeStyle = ink; g.stroke(); }
    g.globalAlpha = hol ? 1 : 0.85; g.lineWidth = sel ? 2.5 : 1.5; g.strokeStyle = c; g.fillStyle = c;
    hol ? g.stroke() : (g.fill(), sel && (g.strokeStyle = ink, g.stroke())); g.globalAlpha = 1;
    if (had) { g.beginPath(); g.arc(p.x, p.y, z + 4, 0, 7); g.lineWidth = 2.5; g.strokeStyle = css.getPropertyValue("--accent"); g.stroke(); } // selected: the accent ring
    else if (window.linkedOf && linkedOf(p.r.id).length) { g.beginPath(); g.arc(p.x, p.y, z + 3.5, 0, 7); g.lineWidth = 1.2; g.strokeStyle = ink; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1; } // a ring: this record links to others
  }
  if (pk) for (const p of S.pts) if (p.ax != null) { g.beginPath(); g.arc(p.ax, p.ay, 3, 0, 7); g.fillStyle = col(gv(p.r)); g.fill(); g.lineWidth = 1; g.strokeStyle = ink; g.stroke(); }
  g.restore();
  if (!pk && FIND && FIND.size && FIND.size <= 14) names(g, S.pts.filter((p) => FIND.has(p.r)), L, W - R, T, H - B, ink, css.getPropertyValue("--panel"));
  let raf = 0; const zoomTo = (x, y) => { S.zoom = { k: zk, x, y }; cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  cv.onwheel = (e) => { e.preventDefault(); const b = cv.getBoundingClientRect(), k = Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.004);
    const about = (s, m) => { const c = s.inv(m); return [c + (s.lo - c) * k, c + (s.hi - c) * k]; };
    zoomTo(about(sx, e.clientX - b.left), about(sy, e.clientY - b.top)); };
  cv.onmousedown = (e) => { if (e.button !== 1) return; e.preventDefault(); // the middle button drags the view
    const x0 = e.clientX, y0 = e.clientY, X = [sx.lo, sx.hi], Y = [sy.lo, sy.hi], kx = (sx.hi - sx.lo) / (sx.b - sx.a), ky = (sy.hi - sy.lo) / (sy.b - sy.a);
    cv.style.cursor = "grabbing";
    const mv = (ev) => { const dx = (ev.clientX - x0) * kx, dy = (ev.clientY - y0) * ky; zoomTo([X[0] - dx, X[1] - dx], [Y[0] - dy, Y[1] - dy]); };
    const up = () => { cv.style.cursor = ""; removeEventListener("mousemove", mv); removeEventListener("mouseup", up); };
    addEventListener("mousemove", mv); addEventListener("mouseup", up); };
  cv.onauxclick = (e) => e.button === 1 && e.preventDefault();
  const near = (cx, cy, rad) => { const b = cv.getBoundingClientRect(), mx = cx - b.left, my = cy - b.top; let best = null, bd = rad * rad;
    for (const p of S.pts) { const d = (p.x - mx) ** 2 + (p.y - my) ** 2; if (d <= bd) { bd = d; best = p; } /* at one distance the one drawn on top */ } return best; };
  const show = (best, e) => { const tip = $("tip"); S.hov = best && best.r; if (!best) { tip.hidden = true; return; }
    tip.hidden = false; tip.innerHTML = tipOf(best.r) + (best.n > 1 ? `<div class="tv"><b>${best.n} ${esc(CFG.noun || "records")} at this point${best.mix.size > 1 ? ":</b> " + [...best.mix].map(([v, k]) => `${k} ${esc(G() === CFG.group ? v[0].toLowerCase() + v.slice(1) : v)}`).join(", ") + "." : ".</b>"} Click to list them.</div>` : "") + `<div class="tv">${esc(F(S.x)[0])} ${ap(best.r, S.x)}${fmt(val(best.r, S.x), S.x)} · ${esc(F(S.y)[0])} ${ap(best.r, S.y)}${fmt(val(best.r, S.y), S.y)}</div>`;
    tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 8) + "px"; };
  cv.onmousemove = (e) => { if (!S.touch) show(near(e.clientX, e.clientY, pk ? pickR(W) : 10), e); };
  cv.onmouseleave = () => { if (!S.touch) { $("tip").hidden = true; S.hov = null; } };
  // touch / pen: a tap snaps to the nearest point within 28 px, opens the card (a bottom sheet on phones) and pins it
  cv.onpointerdown = (e) => { S.touch = e.pointerType !== "mouse"; S.td = S.touch ? { x: e.clientX, y: e.clientY } : null; };
  cv.onclick = (e) => {
    if (S.td) { const t = S.td; S.td = null; if (Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12) return;
      const best = near(e.clientX, e.clientY, pk ? pickR(W) + 6 : 28); show(best, e); if (best) { S.sel = best.r; _open(S.sel); } draw(); return; }
    const at = near(e.clientX, e.clientY, pk ? pickR(W) : 10); if (at && FIND && FIND.shift(at.r, e)) return; if (at) { S.sel = S.hov = at.r; _open(S.sel); draw(); } };
}
function stack(pts) { // CFG.same: one marker for the records that sit on one point
  // where those records differ in what the colour shows, the marker is a small pie of their colours: p.mix
  const at = new Map(), out = []; const w = (r) => (FIND && FIND.asked && FIND.hit(r) ? 8e6 : 0) + (r === S.sel ? 4e6 : 0) + (FIND && FIND.has(r) ? 2e6 : 0) + ROLE.score(r);
  for (const p of pts) { const k = `${Math.round(p.x)}|${Math.round(p.y)}`, o = at.get(k);
    const v = gv(p.r); if (!o) { p.n = 1; p.mix = new Map([[v, 1]]); at.set(k, p); out.push(p); } else { o.n++; o.mix.set(v, (o.mix.get(v) || 0) + 1); if (w(p.r) > w(o.r)) o.r = p.r; } }
  return out;
}
function names(g, P, x0, x1, y0, y1, ink, halo) { // the selected products by name beside their points, each where it covers no other name
  const put = []; g.font = "600 11px system-ui"; g.lineJoin = "round";
  for (const p of P) { const t = String(p.r.name || p.r.part_number || "").slice(0, 34), w = g.measureText(t).width;
    for (const [dx, dy] of [[12, 4], [-12 - w, 4], [-w / 2, -14], [-w / 2, 22], [12, -12], [12, 20], [-12 - w, -12], [-12 - w, 20]]) { const b = [p.x + dx, p.y + dy - 10, p.x + dx + w, p.y + dy + 3];
      if (b[0] < x0 || b[2] > x1 || b[1] < y0 || b[3] > y1 || put.some((o) => b[0] < o[2] + 3 && b[2] > o[0] - 3 && b[1] < o[3] && b[3] > o[1])) continue;
      put.push(b); g.textAlign = "left"; g.lineWidth = 3.5; g.strokeStyle = halo; g.strokeText(t, p.x + dx, p.y + dy); g.fillStyle = ink; g.fillText(t, p.x + dx, p.y + dy); break; } }
}
function strip() { // cards of the filtered records in x-axis order: scroll through what the filters left
  if (!CFG.card) return;
  let el = $("strip"); if (!el) { el = document.createElement("div"); el.id = "strip"; document.querySelector(".plot").appendChild(el); }
  const inX = (a, b) => (val(a, S.x) ?? Infinity) - (val(b, S.x) ?? Infinity), known = S.rows.some(fame) || (ROLE.key || "explore") !== "explore", kn = known && !S.sx;
  const rs = kn ? ROLE.mix(visible(), inX) : visible().sort(inX), fams = CFG.family && S.sm === "fam" && !S.fam;
  const by = new Map(); if (fams) rs.forEach((r) => { const k = CFG.family(r); by.has(k) ? by.get(k).push(r) : by.set(k, [r]); });
  if (FIND && FIND.asked && !fams) rs.sort((a, b) => FIND.rank(a) - FIND.rank(b));
  S.strow = fams ? [...by.values()] : rs; const old = el.querySelector(".sl"), keep = old ? old.scrollLeft : 0;
  const at = S.strow.indexOf(S.sel); if (S.st0 >= S.strow.length) S.st0 = 0; // only a window of cards is built: the picked one and its neighbours, never thousands
  if (at >= 0 && S.sel !== S.stsel && (at < S.st0 || at >= S.st0 + S.stn)) { S.st0 = Math.max(0, at - 40); S.stn = 120; }
  el.innerHTML = `<div class="sh"><b>${fams ? _n(by.size) + (by.size === 1 ? " family" : " families") : _n(rs.length) + " " + esc(rs.length === 1 ? (CFG.noun || "records").replace(/(x)es$|s$/, "$1") : CFG.noun || "records")}${S.rt && !(FIND && FIND.free) ? " · " + ROUTES[S.rt][0].toLowerCase() : ""}</b>${CFG.family ? `<span class="seg"><button data-sm="each" class="${S.sm === "each" || S.fam ? "on" : ""}">Each</button><button data-sm="fam" class="${fams ? "on" : ""}">Families</button></span>` : ""}
    ${S.fam && !(FIND && FIND.free) ? `<button class="chip" data-fx>${esc(S.fam)} ✕</button>` : ""}${known ? `<span class="seg" title="Order of the cards"><button data-sx="" class="${kn ? "on" : ""}">${ROLE.label}</button><button data-sx="1" class="${kn ? "" : "on"}">By ${esc(low(F(S.x)[0]))}</button></span>` : `<span title="in order of ${esc(F(S.x)[0])}">by ${esc(F(S.x)[0])}<i class="sw"> · swipe</i></span>`}</div>
    <div class="sl">${S.strow.slice(S.st0, S.st0 + S.stn).map((x, j, _, i = S.st0 + j) => fams ? `<button class="sc" data-k="${i}" data-r="${x[0]._i}">${CFG.card(x[0])}<span class="n">${esc(CFG.family(x[0]))} · ${x.length} ›</span></button>`
      : `<button class="sc${x === S.sel ? " on" : ""}${FIND ? FIND.cls(x) : ""}${x.checked === false ? " unck" : ""}" data-k="${i}" data-r="${x._i}">${CFG.card(x)}${buyHTML(x)}${window.linkedTip ? linkedTip(x.id) : ""}${x.checked === false ? `<span class="ckl"><i></i>Not checked yet</span>` : ""}</button>`).join("")}</div>`;
  el.querySelectorAll(".sc").forEach((c) => { c.title = [...c.querySelectorAll(":scope > b, :scope > .n")].map((x) => x.textContent.trim()).join(" · "); }); // the full name, if the card cuts it
  const sl = el.querySelector(".sl"); sl.scrollLeft = S.stw ? keep + sl.scrollWidth - S.stw : keep; S.stw = 0; // cards render in pages: more as the strip scrolls to either end
  sl.onscroll = () => { if (sl.scrollLeft + sl.clientWidth > sl.scrollWidth - 400 && S.st0 + sl.children.length < S.strow.length) { S.stn = sl.children.length + 120; strip(); }
    else if (sl.scrollLeft < 400 && S.st0 > 0) { const add = Math.min(120, S.st0); S.st0 -= add; S.stn += add; S.stw = sl.scrollWidth; strip(); } };
  el.querySelectorAll("[data-sm]").forEach((b) => (b.onclick = () => { S.sm = b.dataset.sm; S.fam = null; S.st0 = 0; strip(); }));
  el.querySelectorAll("[data-sx]").forEach((b) => (b.onclick = () => { S.sx = b.dataset.sx; S.st0 = 0; strip(); el.querySelector(".sl").scrollLeft = 0; }));
  el.querySelectorAll("[data-fx]").forEach((b) => (b.onclick = () => { S.fam = null; S.sm = "fam"; S.st0 = 0; draw(); }));
  el.querySelectorAll(".sc").forEach((b) => (b.onclick = (e) => { const x = S.strow[+b.dataset.k]; if (FIND && FIND.shift(fams ? x[0] : x, e, fams ? "f" : "i")) return;
    if (fams) { S.fam = CFG.family(x[0]); S.sm = "each"; S.st0 = 0; draw(); el.querySelector(".sl").scrollLeft = 0; return; }
    S.sel = x; _open(x); S.stsel = x; draw();
    if (matchMedia("(max-width: 760px)").matches) { const tip = $("tip"); tip.innerHTML = tipOf(x); tip.hidden = false; } }));
  const on = sl.querySelector(".sc.on"); // a point picked on the chart brings its card into view
  if (on && S.sel !== S.stsel) { sl.scrollLeft = on.offsetLeft - sl.offsetLeft - (sl.clientWidth - on.offsetWidth) / 2; S.stsel = S.sel; }
}
function table() {
  const ks = CFG.table.filter((k) => !(CFG.buy && F(k)[0] === "Price")); // the Price column already says it
  const priced = (r) => CFG.buy && (CFG.buy(r) || {}).price != null, has = (r) => (val(r, ks[0]) == null ? 2 : 0) + (priced(r) ? 0 : 1), rs = visible().sort((a, b) => byFame(a, b) || has(a) - has(b)); // best known makers first, then rows with a size and a price
  if (FIND && FIND.asked) rs.sort((a, b) => FIND.rank(a) - FIND.rank(b)); // search mode: what matches first
  const g1 = G() === BUYG ? CFG.group : G(), g1v = (r) => String(g1.get(r) ?? "unknown"), g1c = (r) => (g1 === G() ? col(gv(r)) : (g1.colors || {})[g1v(r)] || "#9aa4a0"); // How to buy has its own column
  const more = (CFG.also || []).filter((f) => f.label !== g1.label); // each extra filter is a column too
  const sig = S.g + "|" + rs.map((r) => r._i).join(); if ($("vt") && S.tsig === sig) { FIND && $("vt").querySelectorAll("tbody tr").forEach((t) => (t.className = FIND.cls(S.rows[+t.dataset.i]).trim())); return; } S.tsig = sig; $("v-table").scrollTop = 0; // same rows: keep the reader's place
  const ROWS = 250, rowOf = (r) => `<tr data-i="${r._i}"${FIND && FIND.cls(r) ? ` class="${FIND.cls(r).trim()}"` : ""}><td><i class="dot" style="background:${g1c(r)}"></i>${esc(g1v(r))}</td><td class="mk">${esc(r.vendor || r.supplier)}</td><td class="nm">${esc(r.name || r.part_number)}</td>${more.map((f) => `<td>${esc(f.get(r) ?? "–")}</td>`).join("")}${CFG.buy ? `<td class="n">${(CFG.buy(r) || {}).price != null ? money(CFG.buy(r).price) + esc(CFG.buy(r).unit || "") : "–"}</td><td><i class="dot" style="background:${RT(r)[1]}"></i>${RT(r)[0]}</td>` : ""}${ks.map((k) => `<td class="n">${CFG.est && val(r, k) != null && CFG.est(r, k) ? "≈ " : ""}${fmt(val(r, k), k)}</td>`).join("")}<td class="fl" title="${esc(doubtsOf(r).join("\n"))}">${doubtsOf(r).length || ""}</td></tr>`;
  $("v-table").innerHTML = `<table id="vt"><thead><tr><th>${esc(g1.label)}</th><th>Maker</th><th>Model</th>${more.map((f) => `<th>${esc(f.label)}</th>`).join("")}${CFG.buy ? "<th>Price</th><th>How to buy</th>" : ""}${ks.map((k) => `<th data-var="${k}">${esc(F(k)[0])}${F(k)[1] ? "<br><small>" + esc(F(k)[1]) + "</small>" : ""}</th>`).join("")}<th>Doubts</th></tr></thead><tbody>
    ${rs.slice(0, ROWS).map(rowOf).join("")}</tbody></table><p class="legend" id="vtn"></p>`;
  const t = $("vt"), p = 3 + more.length, o = p + (CFG.buy ? 2 : 0);
  const few = CFG.buy && rs.filter(priced).length < rs.length * 0.3; // hardly any prices: a size tells more
  fitTable(t, $("v-table"), { text: `<b>${rs.length.toLocaleString("en-US")}</b> of ${S.rows.length.toLocaleString("en-US")} ${esc(CFG.noun || "records")}. Select a row to open its record.`, drop: [...new Set([...ks.map((k, i) => o + i).reverse().slice(0, -1), o + ks.length, 0, ...(CFG.buy ? [p + 1] : []), ...(few ? [p] : []), o])] });
  // 15,000 rows at once is 200,000 elements and slows every later click: the first 250, then more as the reader scrolls
  const box = $("v-table"), note = () => { $("vtn").textContent = rs.length > shown ? `Showing the first ${shown.toLocaleString("en-US")} of ${rs.length.toLocaleString("en-US")} rows. Scroll for more, or filter.` : ""; }; let shown = Math.min(ROWS, rs.length); note();
  box.onscroll = () => { if (shown < rs.length && box.scrollTop + box.clientHeight > box.scrollHeight - 700) { t.tBodies[0].insertAdjacentHTML("beforeend", rs.slice(shown, shown + ROWS).map(rowOf).join("")); shown = Math.min(shown + ROWS, rs.length); note(); } };
  t.tBodies[0].onclick = (e) => { const tr = e.target.closest("tr"), r = tr && S.rows[+tr.dataset.i]; if (!r || (FIND && FIND.shift(r, e))) return; // the record opens beside the chart
    S.sel = r; location.hash = "chart"; route(); _open(r); draw(); if (matchMedia("(max-width: 760px)").matches) { const tip = $("tip"); tip.innerHTML = tipOf(r); tip.hidden = false; } };
}
boot();
