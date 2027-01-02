// humble-hustle actuator / motor benchmark explorer. Dumb viewer: every number comes from actuators.json /
// motors_compact.json (build_actuators.py); pictures from thumbs.json (fetch_images.py). No physics here
// except the "Build one" synthesizer, whose formula is in its collapsed note. One code path for both chart
// tabs; what differs per tab lives in TAB (fields.js).
"use strict";
// a cached older page may not load role.js yet: fall back to the best known first
window.ROLE = window.ROLE || { now: "explore", label: "Best known first", what: "best known", score: (r) => r.fame || 0, order: (a, b) => (b.fame || 0) - (a.fame || 0), mix: (rows, then = () => 0) => rows.slice().sort((a, b) => (b.fame || 0) - (a.fame || 0) || then(a, b)) };
const T = () => TAB[S.tab], FT = () => TAB[S.tab].F;

// fetch JSON, reporting bytes received to onBytes(got, total|null); total is known when the server sends an
// uncompressed Content-Length (a gzip one counts compressed bytes, so it is not a total for the stream)
async function fetchJSON(url, onBytes) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  const len = +r.headers.get("content-length") || null, total = r.headers.get("content-encoding") ? null : len;
  if (!r.body || !window.TextDecoder) return r.json();
  const rd = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onBytes(got, total); }
  const buf = new Uint8Array(got); let o = 0; parts.forEach((p) => { buf.set(p, o); o += p.length; });
  return JSON.parse(new TextDecoder().decode(buf));
}
function loadingHTML(pct, txt) {
  return `<div class="card chart loading" id="loading" role="status" aria-live="polite"><div class="ld"><b>${txt}</b><div class="ldbar"><i style="width:${pct == null ? 100 : pct}%"${pct == null ? ' class="ind"' : ""}></i></div><span id="ldn">${pct == null ? "" : pct + " %"}</span></div></div>`;
}
// company fields come once per maker (actuators/explorer_data.py share_makers); every record gets its own back
function withMakers(j) { const by = j.makers || {}; j.actuators.forEach((r) => { const m = by[r.vendor]; if (m) Object.assign(r, m); }); return j.actuators; }
// motors.json says each repeated wording once (actuators/explorer_data.py by_number); every motor gets its own words back
function withWords(j) { if (Array.isArray(j)) return j; const w = Object.entries(j.words); j.rows.forEach((r) => { r.kind = "motor"; for (const [k, L] of w) if (typeof r[k] === "number") r[k] = L[r[k]]; }); return j.rows; }
function indexActs() {
  S.A.forEach((r, i) => { if (!S.byId.has(r.id)) S.byId.set(r.id, r); S.idx.set(r, i); }); // first wins, as S.A.find did (a few ids repeat)
  if (!S.meta.detail) { S.A.forEach((r) => S.full.add(r)); S.more = { drops: S.meta.drops || [] }; } // an old single-file build: everything is here
}
// the motor page fetches the actuator list only when it needs it: the ÷ ratio rings, or a link that opens an actuator
function ensureActs() {
  if (!S.mlazy || S.actsDone) return Promise.resolve();
  return (S.actsP = S.actsP || fetch("actuators.json").then((x) => x.json()).then((j) => { S.A = withMakers(j); indexActs(); S.actsDone = true; }).catch((e) => { S.actsP = null; throw e; }));
}
async function load() {
  const what = SHOWN[0] === "motors" ? "motors" : "actuators", got = {}, tot = {};
  $("center").innerHTML = loadingHTML(0, `Loading ${what}…`);
  const prog = (k) => (g, t) => { got[k] = g; tot[k] = t; const G = got.a + (got.m || 0), T = tot.a && tot.m ? tot.a + tot.m : null, el = $("loading");
    if (!el) return; const pct = T ? Math.min(99, Math.round((100 * G) / T)) : null;
    el.querySelector("i").style.width = (pct ?? 100) + "%"; el.querySelector("i").classList.toggle("ind", pct == null);
    $("ldn").textContent = `${pct != null ? pct + " % · " : ""}${(G / 1e6).toFixed(1)}${T ? " of " + (T / 1e6).toFixed(1) : ""} MB`; };
  got.a = 0;
  let a;
  if (SHOWN[0] === "motors") { // the motor page: a small meta and the slim motor list; the 4.6 MB actuator file waits until something needs an actuator (ensureActs)
    const [meta, m] = await Promise.all([fetchJSON("meta.json", () => {}), fetchJSON("motors.json", prog("m"))]);
    S.A = []; S.meta = meta; S.M = withWords(m); S.mlazy = true; a = { meta };
  } else {
    // the slim motor list here too (motors.json, 0.9 MB; was motors_compact.json, 2.9 MB): a motor's detail comes from its shard
    const [aa, m, meta] = await Promise.all([fetchJSON("actuators.json", prog("a")), fetchJSON("motors.json", prog("m")), fetchJSON("meta.json", () => {})]);
    a = aa; S.A = withMakers(a); S.meta = { ...a.meta, detail_motors: meta.detail_motors }; S.M = withWords(m); indexActs();
  }
  S.M.forEach((r, i) => S.midx.set(r, i)); S.mshard = true; // motors come slim on both pages; loadMotorDetail fills one in
  performance.mark("x:data"); ROLE.menu && ROLE.menu(SHOWN[0] === "motors" ? S.M : S.A);
  { const t = SHOWN[0] === "motors" ? `${a.meta.n_motors.toLocaleString("en-US")} motors · ${a.meta.built}` : `${a.meta.n_actuators.toLocaleString("en-US")} actuators · ${a.meta.n_vendors} brands · ${a.meta.built}`; window.setStamp ? setStamp(t) : ($("stamp").textContent = t); }
  document.querySelectorAll("#tabs a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); location.hash = a.dataset.t; }));
  window.addEventListener("hashchange", route);
  let rz = 0; window.addEventListener("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => TAB[S.tab] && draw()); });
  const theme = () => { CSSV.clear(); if (TAB[S.tab]) draw(); }; // colours are baked into the chart: redraw on a theme switch
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", theme);
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  route();
  // #id=<id> (a link from another library) opens that record; links load after the records, so redraw with them
  const go = () => { const id = window.linkedTarget && linkedTarget(); if (!id) return; const r = S.byId.get(id) || S.M.find((m) => m.id === id);
    if (!r && S.mlazy && !S.actsDone) { ensureActs().then(go).catch(() => {}); return; } // an actuator id on the motor page: fetch the list first
    history.replaceState(null, "", location.pathname + location.search); route(); if (r) { showTested(r); select(r); } };
  go(); window.addEventListener("hashchange", go); if (window.SHARE) { SHARE.use(shared); SHARE.go(); }
  if (window.linkedReady) linkedReady.then(() => { if (S.sel) detail(S.sel); });
  if (window.TESTED) TESTED.ready.then(() => { if (TESTED.all().length) { S.railKey = null; S.gal = S.tbl = null; render(true); if (S.sel) { showTested(S.sel); select(S.sel); } } });
  fetch(SHOWN[0] === "motors" ? "thumbs_motors.json" : "thumbs.json", { cache: "no-store" }).then((r) => r.json()).then((t) => { S.img = t; render(true); FIND && FIND.refresh(); }).catch(() => {});
}
// the heavy per-record detail (sources, links, specs_extra, lineage, ...) lives in shards fetched when a detail opens
const SHARDS = {};
function loadMotorDetail(r) { // motors_detail/NNN.json: {recs}, record i is recs[i % shard] of shard i // shard
  const D = S.meta.detail_motors, i = S.midx.get(r); if (!D || i == null) return Promise.resolve(r);
  const s = Math.floor(i / D.shard), f = `${D.dir}/${String(s).padStart(3, "0")}.json`;
  MSHARDS[s] = MSHARDS[s] || fetch(f).then((x) => x.json()).then((j) => j.recs.forEach((d, k) => { const o = S.M[s * D.shard + k]; if (o) { Object.assign(o, d); S.full.add(o); } })).catch((e) => { delete MSHARDS[s]; throw e; });
  return MSHARDS[s].then(() => r);
}
const MSHARDS = {};
function loadDetail(r) {
  if (S.mshard && isMotor(r)) return S.full.has(r) ? Promise.resolve(r) : loadMotorDetail(r);
  if (!isAct(r) || S.full.has(r) || !S.meta.detail || !S.idx.has(r)) return Promise.resolve(r);
  const D = S.meta.detail, s = Math.floor(S.idx.get(r) / D.shard), f = `${D.dir}/${String(s).padStart(3, "0")}.json`;
  SHARDS[s] = SHARDS[s] || fetch(f).then((x) => x.json()).then((j) => {
    j.recs.forEach((d, k) => { const o = S.A[s * D.shard + k]; if (o) { Object.assign(o, d); S.full.add(o); } });
    Object.assign(S.twins, j.twins || {});
  }).catch((e) => { delete SHARDS[s]; throw e; });
  return SHARDS[s].then(() => r);
}
// drops and lineage links for the Sources tab
function loadMore() {
  if (S.more) return Promise.resolve(S.more);
  return (S.moreP = S.moreP || fetch("actuators_more.json").then((x) => x.json()).then((j) => (S.more = j)));
}
// window.TABS: the tabs this page shows, first is the default ("actuators,link,sources" on the actuators page,
// "motors,sources" on the motors page, which loads this code through <base>). A cross-link may still open a hidden tab.
const ALL_TABS = ["actuators", "motors", "link", "sources"], SHOWN = (window.TABS || ALL_TABS.join(",")).split(",");
// Plot, Gallery and Table: three views of the page's own records, the same three every library has (owner 2026-12-18)
const VIEWS = ["plot", "gallery", "table"];
function route() {
  const t = (location.hash || "#" + SHOWN[0]).slice(1);
  if (VIEWS.includes(t)) { S.tab = SHOWN[0]; S.view = t; } else { S.tab = ALL_TABS.includes(t) ? t : SHOWN[0]; S.view = "plot"; }
  const on = TAB[S.tab] ? (S.tab === SHOWN[0] ? S.view : S.tab) : S.tab;
  document.querySelectorAll("#tabs a").forEach((a) => { const d = a.dataset.t; a.classList.toggle("on", d === on);
    a.hidden = VIEWS.includes(d) ? false : !SHOWN.includes(d) || (d === SHOWN[0] && !!TAB[d]); });
  S.sel = null; S.sort = null; useFind(); render();
}

const FIND = window.SEL || null; // search mode, several products picked, compare (select.js); a cached older page may not load it yet
const LIM = window.LIMITS || null; // the "Add filter" rows (limits.js); a cached older page may not load it yet
const inRange = (v, r) => !r || ((r[0] == null || (v != null && v >= r[0])) && (r[1] == null || (v != null && v <= r[1])));
function axes() {
  const v = V[S.tab], P = T().presets[Math.max(v.p, 0)];
  return { xk: v.xk || P[1], yk: v.yk || P[2], lx: v.lx ?? !!P[3], ly: v.ly ?? !!P[4] };
}
// hidden groups / rows per tab (sidebar.js); rows(skip) ignores the hides of one group so its list can count them
const HIDE = { actuators: { ids: new Set() }, motors: { ids: new Set() } };
const hiddenOut = (r, skip) => { const h = HIDE[S.tab]; return h.ids.has(r.id) || GROUPS[S.tab].some(([k, , f]) => k !== skip && h[k] && h[k].has(f(r))); };
const TRI = { yes: true, no: false, unk: null };
// rows() runs several times per render (field counts, colour options, sidebar counts, chart): memoised on every
// input that can change the answer
const ROWS = new Map();
function rows(skip) {
  const v = V[S.tab], { xk, yk } = axes(), h = HIDE[S.tab];
  const key = [S.tab, FIND ? `${+FIND.free}${FIND.only ? FIND.sig : ""}` : "", skip, v.q, [...v.types].join("|"), v.minSrc, v.focus, [...v.fit].join("|"), v.hasKm, v.drv, v.fw, v.risk, v.hol, v.enc, v.cad, S.useEst, xk, yk, JSON.stringify(v.rng), JSON.stringify(v.lim),
    Object.entries(h).map(([k, s]) => k + ":" + [...s].join("|")).join("/"), T().data().length].join("¦");
  let out = ROWS.get(key);
  if (!out) { if (ROWS.size > 40) ROWS.clear(); ROWS.set(key, (out = rowsNow(skip))); }
  return out;
}
function rowsNow(skip) {
  const v = V[S.tab], t = T(), F = t.F, q = v.q.trim().toLowerCase(), { xk, yk } = axes();
  const ranged = (r) => [xk, yk].every((k) => !v.rng[k] || inRange(F[k][2](r), v.rng[k]));
  const free = FIND && FIND.free; // search mode hides nothing: it lights up what matches
  return t.data().filter((r) => { const d = r.derived, ty = t.type.key(r); if (FIND && !FIND.pass(r)) return false; if (free) return true;
    return !hiddenOut(r, skip) && ranged(r) && (!LIM || LIM.pass(v.lim, r, (o, k) => F[k][2](o), (o, k) => CATF[k][1](o))) && (!q || `${r.vendor} ${r.name} ${r.vendor_local || ""} ${r.series || ""}`.toLowerCase().includes(q))
      && (v.types.has(ty) || !t.type.all.includes(ty)) && d.sourceability >= v.minSrc && (!v.focus || d.in_focus) && (skip === "fit" || !fitOn() || v.fit.has(fitOf(r)))
      && (!v.hasKm || F[t.kmKey][2](r) != null)
      && (v.drv === "any" || TRI[v.drv] === (d.driver ?? null)) && (v.fw === "any" || !isAct(r) || (v.fw === "unk" ? d.driver === true && d.fw == null : TRI[v.fw] === (d.fw ?? null))) && (v.risk === "any" || !isAct(r) || (riskOf(r) || [])[0] === v.risk || (v.risk === "lowmed" && d.risk != null && riskOf(r)[0] !== "high")) && (v.hol === "any" || TRI[v.hol] === (d.hollow ?? null)) && (v.cad === "any" || (v.cad === "file" ? d.cad === "open" || d.cad === "ask" : v.cad === "some" ? !!d.cad : d.cad === v.cad))
      && (!isAct(r) || v.enc === "any" || TRI[v.enc] === (d.enc2 ?? null)); });
}

// ---------- colour ----------
const PAL = ["--c-qdd", "--c-cyc", "--c-sw", "--c-high", "--c-dd", "--bad", "--good", "--warn", "--accent"], palMap = {};
// the commonest countries take the palette's colours first, so two big ones never share a colour
function madePal(r) { if (!palMap._made) { palMap._made = 1; const n = {}; T().data().forEach((x) => x.made_in && (n[madeKey(x)] = (n[madeKey(x)] || 0) + 1)); let i = 0;
  Object.keys(n).sort((a, b) => n[b] - n[a]).forEach((k) => (palMap["m:" + k] = PAL[i++ % PAL.length])); } return pal("m:" + madeKey(r)); }
function pal(k) { k = k || "?"; if (!(k in palMap)) palMap[k] = PAL[Object.keys(palMap).length % PAL.length]; return cssv(palMap[k]); }
function catOf(r) { // [legend label, colour], same categories on both tabs where they exist
  const c = V[S.tab].color, t = TAB[tabOf(r)], d = r.derived;
  if (c === "type") { const k = t.type.key(r); return [t.type.txt(k), cssv(t.type.col(k))]; }
  if (c === "tq") return TQ_COL(r);
  if (c === "src") return [BUY[d.sourceability], cssv(["--none", "--bad", "--warn", "--good"][d.sourceability])];
  if (c === "hol") { const x = HOL[String(d.hollow ?? null)]; return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "enc") { const x = encOf(r); return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "drv") { const x = drvOf(r); return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "fw") { const x = fwOf(r); return [x[0], cssv(x[1] ? "--" + x[1] : d.driver ? "--none" : "--line")]; }
  if (c === "risk") { const x = riskOf(r); return x ? [x[1] + " risk", cssv("--" + x[2])] : ["Not scored", cssv("--none")]; }
  if (c === "tier") { const [l, col] = t.evidence(r); return [l, cssv(col)]; }
  if (c === "made") return r.made_in ? [madeKey(r), madePal(r)] : ["Not stated", cssv("--none")];
  if (c === "clone") { const g = t.clone(r); return g ? [g[0], pal(g[1])] : [S.tab === "motors" ? "?" : "No known twin", cssv("--line")]; }
  return brandCC(r) ? [ccName(brandCC(r)), pal(brandCC(r))] : ["Not stated", cssv("--none")];
}
const colorOf = (r) => { const c = V[S.tab].color; return c.startsWith("n:") ? csColor(S.cs, FT()[c.slice(2)][2](r)) || cssv("--none") : catOf(r)[1]; };
function legendHTML(rs) {
  const v = V[S.tab];
  let h = "";
  if (v.color.startsWith("n:")) h = csLegendHTML(S.cs, rs.length - S.cs.n, fmt, esc);
  else { const items = new Map(); rs.forEach((r) => { const [k, col] = catOf(r); items.set(k, col); }); const ord = v.color === "type" ? T().type.all.map((k) => T().type.txt(k)) : []; // same order as the filter list
    h = [...items].sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0])).slice(0, 10).map(([k, col]) => `<span><i style="background:${col}"></i>${esc(k)}</span>`).join(""); }
  if (picking()) return h;
  if (S.tab === "motors" && v.reflect) h += `<span title="actuator ÷ gear ratio"><i style="border:1.5px solid var(--ink);background:none"></i>÷ N</span>`;
  h += `<span class="buyl" title="fill strength = how easy to buy">${[3, 2, 1, 0].map((s) => `<i style="background:var(--ink);opacity:${BUY_OP[s]}" title="${BUY_TIP[s]}"></i>`).join("")}buy: card → none</span>`;
  if (S.pts.some((p) => p.est && p.est.length)) h += `<span title="value estimated; hover a point for how"><i style="background:none;border:1.6px dashed var(--muted)"></i>estimated</span>`;
  if (v.refd && S.pts.some((p) => p.ref === 1)) h += `<span title="baseline target, unvalidated"><i style="background:none;border:2px solid var(--c-ref);border-radius:1px;transform:rotate(45deg)"></i>Reference</span>`;
  return h;
}

// ---------- picks: the opening view ----------
// Owner 2026-12-15: "a juicier start up view that's not so overwhelmingly populated". The page opens on a few dozen
// records spread over the chart, best known makers first (2026-12-22), then best documented, shown by their photo. "All", a search or any filter shows
// every record; clearing the filters brings the picks back.
ROLE.buy = (r) => (r.derived.sourceability || 0) * 3 + (r.price_usd != null ? 1 : 0); // 3 = card checkout
ROLE.facts = (r) => ((isMotor(r) ? S.meta.companies_motors : S.meta.companies) || {})[r.co] || null;
ROLE.changed = () => { S.picks = S.want = null; S.tbl = null; S.gal = null; render(true); };
const PICKS = 36;
// ---------- a shared view (share.js): everything a reader can choose on this page, by name, and back ----------
const shared = {
  get built() { return S.meta.built || ""; },
  get() {
    const o = { ...SHARE.role.put(), ...(FIND ? FIND.put() : {}) }, sorted = (s) => [...s].map(String).sort(); if (S.tab !== SHOWN[0]) o.t = S.tab; if (S.view && S.view !== "plot") o.w = S.view; Object.assign(o, GRP.put());
    if (S.sel && S.sel.id) o.i = S.sel.id; if (!TAB[S.tab]) return o;
    const v = V[S.tab], d = vDefault(S.tab), a = axes(), h = HIDE[S.tab], hid = Object.fromEntries(Object.entries(h).filter(([, s]) => s.size).map(([k, s]) => [k, sorted(s)]));
    Object.assign(o, { p: v.p, x: a.xk, y: a.yk, l: +a.lx + 2 * +a.ly }); if (v.color !== d.color) o.c = v.color; if (v.lc != null) o.cl = +v.lc; if (v.q) o.q = v.q;
    if (v.minSrc) o.b = v.minSrc; const tri = {}; TRIS.forEach((k) => { if (v[k] !== d[k]) tri[k] = v[k]; }); if (Object.keys(tri).length) o.f = tri; const sw = {}; SWS.forEach((k) => { if (!!v[k] !== !!d[k]) sw[k] = +!!v[k]; }); if (Object.keys(sw).length) o.s = sw;
    // o.ft is always written: a code without it is older than the robot filter
    const off = T().type.all.filter((k) => !v.types.has(k)); if (off.length) o.g = off.sort(); if (fitOn()) o.ft = [...v.fit].sort(); if (Object.keys(v.rng).length) o.r2 = v.rng; if (v.lim.length && LIM && LIM.on(v.lim)) o.n = v.lim; if (Object.keys(hid).length) o.h = hid; if (v.all) o.e = 1; if (!S.useEst) o.ne = 1;
    if (SB[S.tab] !== "vendor") o.v = SB[S.tab]; if (S.sort) o.k = S.sort; if (S.thr.held && S.thr.thr != null) o.m = SHARE.r5(S.thr.thr); if (S.zoom && S.zoom.k === [S.tab, a.xk, a.yk, +a.lx, +a.ly].join("|")) o.z = [S.zoom.x.map(SHARE.r5), S.zoom.y.map(SHARE.r5)];
    if (!o.z && picking() && (S.view || "plot") === "plot" && S.picks && S.picks.ids) o.u = SHARE.picks.put(S.picks.ids);
    return o;
  },
  set(o) {
    const { str, num, list, pair, lims, picks, role, has, pick } = SHARE; role.get(o);
    const tab = ALL_TABS.includes(o.t) ? o.t : SHOWN[0], w = VIEWS.includes(o.w) && tab === SHOWN[0] ? o.w : "plot"; S.picks = S.want = S.zoom = null; S.thr = { thr: null, held: false }; S.railKey = null;
    S.tab = tab; if (TAB[tab]) GRP.take(o); useFind(); FIND && FIND.take(o); history.replaceState(null, "", location.pathname + location.search + (w !== "plot" ? "#" + w : tab !== SHOWN[0] ? "#" + tab : "")); S.tab = tab;
    if (TAB[tab]) {
      const F = FT(), v = V[tab] = vDefault(tab), h = HIDE[tab], fk = (k) => typeof k === "string" && Object.hasOwn(F, k), ob = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {}), f = ob(o.f), sw = ob(o.s);
      Object.keys(h).forEach((k) => (k === "ids" ? h.ids.clear() : delete h[k])); if (fk(o.x)) v.xk = o.x; if (fk(o.y)) v.yk = o.y; const l = num(o.l); if (l != null) { v.lx = !!(l & 1); v.ly = !!(l & 2); }
      v.p = fk(o.x) && fk(o.y) ? T().presets.findIndex((q) => q[1] === o.x && q[2] === o.y) : o.p === -1 ? -1 : pick(T().presets, o.p); // a code names its axes: the order of the ready-made views may have changed since
      const c = str(o.c); if (T().cats.some(([k]) => k === c) || (c.startsWith("n:") && fk(c.slice(2)))) v.color = c; if (num(o.cl) != null) v.lc = !!o.cl; v.q = str(o.q); if ([1, 2, 3].includes(o.b)) v.minSrc = o.b;
      TRIS.forEach((k) => { if (typeof f[k] === "string" && /^[a-z]{2,8}$/.test(f[k])) v[k] = f[k]; }); SWS.forEach((k) => { if (k in sw) v[k] = !!sw[k]; }); const off = new Set(list(o.g)); v.types = new Set(T().type.all.filter((k) => !off.has(k))); if (fitOn()) v.fit = new Set(Array.isArray(o.ft) ? list(o.ft).filter((k) => fitAll().includes(k)) : fitAll()); // an older code still shows every product it showed
      Object.entries(ob(o.r2)).forEach(([k, r]) => { if (fk(k) && Array.isArray(r)) v.rng[k] = [num(r[0]), num(r[1])]; }); v.lim = lims(o.n, fk, (k) => typeof k === "string" && typeof CATF !== "undefined" && Object.hasOwn(CATF, k));
      Object.entries(ob(o.h)).forEach(([k, s]) => { if (k === "ids" || GROUPS[tab].some((g) => g[0] === k)) h[k] = new Set(list(s)); }); v.all = !!o.e; S.useEst = !o.ne;
      const a = axes(), zx = o.z && pair(o.z[0], a.lx), zy = o.z && pair(o.z[1], a.ly); if (zx && zy) S.zoom = { k: [tab, a.xk, a.yk, +a.lx, +a.ly].join("|"), x: zx, y: zy };
      SB[tab] = GROUPS[tab].some((g) => g[0] === o.v) ? o.v : "vendor"; if (num(o.m) != null) S.thr = { thr: o.m, held: true }; if (o.u) { const ids = picks.get(o.u, T().data()); if (ids.size) S.want = { k: [tab, a.xk, a.yk, a.lx, a.ly].join(), ids }; }
    }
    route(); if (Array.isArray(o.k) && TAB[tab] && T().cols.includes(o.k[0]) && [1, -1].includes(o.k[1])) { S.sort = [o.k[0], o.k[1]]; render(true); } // route() clears the table's order
    const r = o.i && TAB[tab] && T().data().find((x) => x.id === o.i); if (r) select(r);
  },
};
const TRIS = ["drv", "fw", "risk", "hol", "enc", "cad"], SWS = ["focus", "hasKm", "refd", "reflect"];
// pictures on the plot until a filter narrows it; the robot filter only sets which products they are chosen from
const picking = () => !(FIND && FIND.busy) && !V[S.tab].all && !Object.entries(activeFilters()).some(([k, x]) => x && k !== "fit") && !V[S.tab].color.startsWith("n:");
const shortName = (v) => v.replace(/ \(.*/, "").split(/\s+/).reduce((a, w) => (a && (a + " " + w).length > 15 ? a : a ? a + " " + w : w), "");
const pickR = (W) => (W < 480 ? 18 : W < 760 ? 22 : 26); // photo size follows the chart's width
// a name is drawn under its photo: half its width, and the box photo + name takes
const nameW = (p) => GRP.label(p).length * 2.9 + 3;
const clash = (a, b, R) => { const A = nameW(a), B = nameW(b), hit = (x, y, w, h) => Math.abs(x) < w && Math.abs(y) < h;
  return hit(a.X - b.X, a.Y - b.Y, 2 * R + 4, 2 * R + 4) || hit(a.X - b.X, a.Y - b.Y, A + B, 13) || hit(a.X - b.X, a.Y + R + 8 - b.Y, A + R, R + 7) || hit(a.X - b.X, b.Y + R + 8 - a.Y, B + R, R + 7); };
function pickPts(pts, sx, sy, W, H, Tp, B, keep) { // keep: only re-space picks already chosen, the open record first
  if (keep) pts = pts.filter((p) => keep.has(p.r) || (p.g ? p.g.k === S.grp : p.r === S.sel)); // pts not estimated, hollow or reference; kept apart on screen so no two overlap
  const photos = keep ? S.picks.photos : GRP.on || pts.filter((p) => imgOf(p.r)).length >= PICKS, R = pickR(W), dx = photos ? 2 * R + 8 : 118, dy = photos ? 2 * R + 16 : 30, by = {}, out = [];
  const score = (p) => p.g ? -p.at : ROLE.score(p.r) / 2 + (imgOf(p.r) ? 8 : 0) + (p.r.price_usd ? 3 : 0) + p.r.derived.sourceability + (p.r.tier === "T4" ? 1 : 0) + (p.r.derived.n_fields || 0) / 20;
  const c = pts.filter((p) => !p.ref && !p.hollow && !p.est.length && (!photos || imgOf(p.r))).map((p) => [p, score(p) + ((p.g ? S.grp === p.g.k : S.sel && S.sel.id === p.r.id) ? 1e6 : 0), sx(p.x), sy(p.y)]).sort((a, b) => b[1] - a[1]);
  for (const lim of [1, 2]) for (const [p, , X, Y] of c) { // one per maker first, then a second
    if (out.length >= PICKS || Y < Tp + R || X < 52 + R || X > W - 48 || Y > H - B - R - 12 || (by[p.r.vendor] || 0) >= lim || X - nameW(p) < 54 || X + nameW(p) > W - 6 || out.some((o) => (photos ? clash(o, { ...p, X, Y }, R) : Math.abs(o.X - X) < dx && Math.abs(o.Y - Y) < dy))) continue;
    by[p.r.vendor] = (by[p.r.vendor] || 0) + 1; p.X = X; p.Y = Y; out.push(p);
  }
  return out;
}
function syncPicks() {
  let b = $("picks"); const on = picking();
  if (!b) { b = document.createElement("div"); b.id = "picks"; b.className = "picks"; $("chart").append(b);
    b.onclick = (e) => { const x = e.target.closest("button"); if (!x) return; V[S.tab].all = x.dataset.a === "1"; if (x.dataset.a === "0" && FIND && FIND.busy) { FIND.quiet(); S.railKey = null; } if (x.dataset.a === "0" && !picking()) { const fit = fitOn() && V[S.tab].fit; $("reset").click(); if (fit) { V[S.tab].fit = fit; render(true); } } // the groups the reader chose to see stay
      else render(true); }; }
  b.innerHTML = `<button data-a="0" class="${on ? "on" : ""}" aria-pressed="${on}">Picks</button><button data-a="1" class="${on ? "" : "on"}" aria-pressed="${!on}">All</button>`;
}

// ---------- chart ----------
function ticks(lo, hi, log) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || !(hi > lo) || (log && lo <= 0)) return []; // nothing sensible to mark
  if (log) { const t = []; for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++) [1, 2, 5].forEach((m) => { const v = m * 10 ** e; if (v >= lo && v <= hi) t.push(v); }); if (t.length > 2) return t; } // a short log axis: plain steps say more
  const step = 10 ** Math.floor(Math.log10((hi - lo) / 5 || 1)), m = [1, 2, 5, 10].find((k) => (hi - lo) / (k * step) <= 7) * step, t = [];
  for (let v = Math.ceil(lo / m) * m; v <= hi && t.length < 60; v += m) t.push(+v.toPrecision(6)); return t;
}
// actuators drawn on the motor chart, divided by their ratio (hollow rings)
const REFLECT = { T_peak_Nm: (r) => r.derived.T_motor_side_Nm, Km: (r) => AF.Km_motor[2](r), OD_mm: own("OD_mm"), mass_g: own("mass_g"), L_mm: own("L_mm"), price_usd: own("price_usd") };
function draw() {
  if (!TAB[S.tab]) return;
  const svg = $("svg"), box = $("chart").getBoundingClientRect(), W = Math.max(box.width - 16, 200), H = Math.max(box.height - 16, 160);
  const pk = picking() && (S.view || "plot") === "plot"; let rs = rows(); const gr = GRP.on; GRP.bar(); // picks are chosen on the plot only; gr: families or companies (groups.js)
  const v = V[S.tab], F = FT(), { xk, yk, lx, ly } = axes(), fx = F[xk][2], fy = F[yk][2];
  const ck = v.color.startsWith("n:") ? v.color.slice(2) : null, fc = ck && F[ck][2];
  S.cs = ck ? csMake(ck, F[ck][0], F[ck][1], rs.map(fc), v.lc) : null;
  if (ck && $("lc")) { $("lc").classList.toggle("on", !!S.cs.log); $("lc").disabled = !S.cs.canLog; }
  const many = (p, f) => (p.g ? p.g.rs.some(f) : f(p.r)); // a group counts when one of its products does
  let pts = (gr ? GRP.pts(rs, xk, yk, ck) : rs.map((r) => ({ r, x: fx(r), y: fy(r), c: colorOf(r), cv: fc ? fc(r) ?? null : undefined, est: [xk, yk, ck].filter((k) => k && isEst(r, k)) }))).filter((p) => p.x > 0 && p.y > 0);
  if (ck) pts.sort((a, b) => (b.cv == null) - (a.cv == null));
  if (FIND) FIND.lit(FIND.asked && (S.view || "plot") === "plot" ? (gr ? rs.filter((r) => fx(r) > 0 && fy(r) > 0 && FIND.hit(r)).length : pts.filter((p) => !p.ref && !p.hollow && FIND.hit(p.r)).length) : null, [yk, xk].map((k) => F[k][0].replace(/^[A-Z](?=[a-z])(?!m\b|t\b|v\b)/, (c) => c.toLowerCase())).join(" or "));
  if (FIND && (FIND.size || FIND.asked)) { const L = (p) => (many(p, FIND.has) ? 2 : many(p, (r) => !FIND.dim(r)) ? 1 : 0); pts.sort((a, b) => L(a) - L(b)); } // what matches, then what is selected, on top
  else if (v.color === "tq") pts.sort((a, b) => /TQ/.test(a.r.vendor) - /TQ/.test(b.r.vendor));
  if (!pk && !gr && S.tab === "motors" && v.reflect && S.mlazy && !S.actsDone) ensureActs().then(() => draw()).catch(() => {}); // the rings need the actuator list
  if (!pk && !gr && S.tab === "motors" && v.reflect && REFLECT[xk] && REFLECT[yk])
    S.A.forEach((r) => { const x = REFLECT[xk](r), y = REFLECT[yk](r); if (x > 0 && y > 0) pts.unshift({ r, x, y, c: cssv("--muted"), hollow: 1 }); });
  const ref = S.tab === "motors" ? S.meta.reference_motor : S.meta.reference;
  if (!pk && !gr && v.refd && ref) { const z = { ...ref, derived: {} }, x = F[xk][2](z), y = F[yk][2](z); if (x > 0 && y > 0) pts.push({ r: ref, x, y, ref: 1 }); }
  if (S.ghost && !gr && S.tab === "actuators") { const g = S.ghost, x = AF[xk][2](g), y = AF[yk][2](g); if (x > 0 && y > 0) pts.push({ r: g, x, y, ref: 2 }); }
  // the legend gets its own room: above the plot, or below it on a phone
  S.pts = pts; $("legend").innerHTML = legendHTML(rs);
  const lg = $("legend").getBoundingClientRect(), top = lg.top < box.top + box.height / 2, over = getComputedStyle($("legend")).position === "absolute" && lg.height > 0;
  const L = 52, R = 12, Tp = over && top ? Math.max(40, lg.bottom - box.top) : 40, B = 36 + (over && !top ? lg.height + 6 : 0), pw = W - L - R, ph = H - Tp - B;
  const ext = (k, log) => { const a = pts.map((p) => p[k]); if (gr) GRP.members().forEach((r) => { const u = (k === "x" ? fx : fy)(r); if (u > 0) a.push(u); }); if (!a.length) return [1, 10]; let lo = Math.min(...a), hi = Math.max(...a); if (log) { lo /= 1.25; hi *= 1.25; } else { const pad = (hi - lo) * 0.06 || 1; lo = Math.max(0, lo - pad); hi += pad; } return [lo, hi]; };
  // zoom and pan (owner 2026-12-20): the wheel zooms about the pointer, the middle button drags; kept per tab and axis pair
  const zk = `${S.tab}|${xk}|${yk}|${+lx}|${+ly}`, Z = S.zoom && S.zoom.k === zk ? S.zoom : null;
  const [x0, x1] = Z ? Z.x : ext("x", lx), [y0, y1] = Z ? Z.y : ext("y", ly);
  if (Z) { pts = pts.filter((p) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1); }
  const sx = (a) => L + pw * (lx ? Math.log(a / x0) / Math.log(x1 / x0) : (a - x0) / (x1 - x0));
  const sy = (a) => Tp + ph * (1 - (ly ? Math.log(a / y0) / Math.log(y1 / y0) : (a - y0) / (y1 - y0)));
  if (pk) { // chosen once per chart, so opening a record narrows the chart and may drop a few, never swaps them
    const k = [S.tab, xk, yk, lx, ly, Object.keys(S.img.by_id || {}).length, GRP.key, fitOn() ? [...v.fit].sort().join("|") : ""].join();
    if (S.want && S.want.k === [S.tab, xk, yk, lx, ly].join() && !(S.picks && S.picks.k === k)) S.picks = { k, photos: gr || pts.filter((p) => imgOf(p.r)).length >= PICKS, ids: S.want.ids }; // a shared view brings its own picks (share.js)
    const had = S.picks && S.picks.k === k && S.picks.ids;
    const photos = had ? S.picks.photos : gr || pts.filter((p) => imgOf(p.r)).length >= PICKS; // families and companies: only those with a picture get a big mark, so none overlap
    const every = pts; pts = pickPts(pts, sx, sy, W, H, Tp, B, had); S.picks = { k, photos, ids: had || new Set(pts.map((p) => p.r)) }; rs = pts.map((p) => p.r);
    if (gr) { const shown = new Set(pts); pts = [...every.filter((p) => !shown.has(p)).map((p) => ({ ...p, dot: 1 })), ...pts]; } } // the families and companies without room for a photo stay as dots
  let over1 = ""; // products we tested, drawn last
  const had = (p) => FIND && !p.ref && !p.hollow && many(p, FIND.has), tag = [];
  let g = "", last = -1e9; // skip labels that would collide; grid lines stay
  ticks(x0, x1, lx).forEach((t) => { const X = sx(t), lab = fmt(t), ok = X - last > lab.length * 6.5 + 8 && X + lab.length * 3.3 < L + pw + 14; if (ok) last = X; g += `<line class="grid" x1="${X}" x2="${X}" y1="${Tp}" y2="${Tp + ph}"/>${ok ? `<text x="${X}" y="${Tp + ph + 15}" text-anchor="middle">${lab}</text>` : ""}`; });
  last = 1e9;
  ticks(y0, y1, ly).forEach((t) => { const Y = sy(t), ok = last - Y > 14; if (ok) last = Y; g += `<line class="grid" x1="${L}" x2="${L + pw}" y1="${Y}" y2="${Y}"/>${ok ? `<text x="${L - 7}" y="${Y + 3.5}" text-anchor="end">${fmt(t)}</text>` : ""}`; });
  g += `<text class="axl" data-var="${xk}" data-ax="xk" x="${L + pw / 2}" y="${Tp + ph + 32}" text-anchor="middle">${F[xk][0]}${F[xk][1] ? " · " + F[xk][1] : ""}</text>`;
  g += `<text class="axl" data-var="${yk}" data-ax="yk" transform="translate(12 ${Tp + ph / 2}) rotate(-90)" text-anchor="middle">${F[yk][0]}${F[yk][1] ? " · " + F[yk][1] : ""}</text>`;
  if (gr) GRP.members().forEach((r) => { const x = fx(r), y = fy(r); if (x > 0 && y > 0 && x >= x0 && x <= x1 && y >= y0 && y <= y1) g += `<circle class="mem" cx="${sx(x)}" cy="${sy(y)}" r="${r === S.sel ? 6 : 3.5}" fill="${colorOf(r)}" fill-opacity=".55"${r === S.sel ? ` stroke="${cssv("--ink")}" stroke-width="2"` : ""}/>`; }); // the open group's products
  pts.forEach((p, i) => {
    const X = sx(p.x), Y = sy(p.y), mine = had(p), sel = mine || (p.g ? p.g.k === S.grp : S.sel && p.r.id === S.sel.id), dim = !FIND || p.ref || p.hollow ? "" : !many(p, (r) => !FIND.dim(r)) ? " dim" : FIND.asked && !sel ? " lit" : "";
    if (mine) { tag.push([X, Y, p.g ? p.g.k : p.r.name]); g += `<circle cx="${X}" cy="${Y}" r="${pk && !p.dot ? pickR(W) + 4 : 11}" fill="none" stroke="${cssv("--accent")}" stroke-width="2.5"/>`; }
    if (window.TESTED && !p.g && !p.ref && !p.hollow && TESTED.of(p.r.id)) { if (!pk && !mine) tag.push([X, Y, p.r.name + " · tested"]);
      if (pk && !p.dot) { if (!mine) g += `<circle cx="${X}" cy="${Y}" r="${pickR(W) + 4}" fill="none" stroke="${cssv("--accent")}" stroke-width="2"/>`; }
      else over1 += `<circle cx="${X}" cy="${Y}" r="13" fill="${cssv("--panel")}" fill-opacity=".9" stroke="${cssv("--accent")}" stroke-width="2.5"/><circle class="pt${dim}" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 7.5 : 6}" fill="${p.c}" stroke="${sel ? cssv("--ink") : cssv("--panel")}" stroke-width="${sel ? 2.5 : 1}"/>`; } // on top of the crowd
    if (pk && !p.dot) { const im = imgOf(p.r), w = pickR(W), z = w * 0.77, mk = esc(GRP.label(p));
      g += im ? `<g class="pk${sel ? " sel" : ""}"><circle cx="${X}" cy="${Y}" r="${w}" fill="#fff"/><image href="${esc(im)}" x="${X - z}" y="${Y - z}" width="${2 * z}" height="${2 * z}" clip-path="circle(${z}px at ${z}px ${z}px)" preserveAspectRatio="xMidYMid meet"/><circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="${w}" fill="transparent" stroke="${sel ? cssv("--ink") : p.c}" stroke-width="${sel ? 3.5 : 2.5}"/><text class="pkl" x="${X}" y="${Y + w + 11}" text-anchor="middle">${mk}</text></g>`
        : `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 10 : 7}" fill="${p.c}" stroke="${cssv("--panel")}" stroke-width="1.5"/><text class="pkl" x="${X + (X > W - 150 ? -11 : 11)}" y="${Y + 4}"${X > W - 150 ? ' text-anchor="end"' : ""}>${esc(GRP.label(p))}</text>`; return; }
    if (p.ref) g += `<rect class="pt" data-i="${i}" x="${X - 7}" y="${Y - 7}" width="14" height="14" rx="2" transform="rotate(45 ${X} ${Y})" fill="${cssv("--panel")}" stroke="${p.ref === 1 ? cssv("--c-ref") : cssv("--accent")}" stroke-width="2.2"${p.ref === 2 ? ' stroke-dasharray="3 2"' : ""}/>`;
    else if (p.hollow) g += `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="4" fill="none" stroke="${p.c}" stroke-width="1.2" opacity=".55"/>`;
    else if (p.cv === null) g += `<circle class="pt${dim}" data-i="${i}" cx="${X}" cy="${Y}" r="3" fill="none" stroke="${cssv("--none")}" stroke-width="1.1" opacity=".6"/>`;
    else if (p.est && p.est.length) g += `<circle class="pt${dim}" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 7.5 : 5}" fill="${p.c}" fill-opacity="${(0.45 * buyOp(p.r)).toFixed(2)}" stroke="${sel ? cssv("--ink") : p.c}" stroke-width="${sel ? 2.5 : 1.6}" stroke-dasharray="2.2 1.6"/>`;
    else g += `<circle class="pt${dim}" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 7.5 : 5}" fill="${p.c}" fill-opacity="${dim ? 0.95 : buyOp(p.r)}" stroke="${sel ? cssv("--ink") : cssv("--panel")}" stroke-width="${sel ? 2.5 : 1}"/>`;
  });
  g += over1;
  if (!pk && tag.length && tag.length <= 14) g += tagNames(tag, L, L + pw, Tp, Tp + ph);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = g; FIND && FIND.paint();
  S.pts = pts; $("legend").innerHTML = legendHTML(rs);
  if (S.cs && S.cs.n) bindColorBar(S.cs, S.thr, applyThr, fmt); else S.thr = { thr: null, held: false };
  const tip = $("tip"); let shown = null; // rebuild the card only when the point under the cursor changes
  svg.onmousemove = (e) => { const i = e.target.dataset && e.target.dataset.i; if (i == null) { tip.hidden = true; shown = null; return; } const p = pts[+i];
    if (shown !== p) { tip.innerHTML = p.g ? GRP.tip(p, xk, yk, ck) : tipHTML(p, xk, yk, ck); shown = p; } tip.hidden = false;
    const cb = $("chart").getBoundingClientRect(), tw = 220, th = tip.offsetHeight; let x = e.clientX - cb.left + 14, y = e.clientY - cb.top + 14;
    if (x + tw > cb.width - 6) x = e.clientX - cb.left - tw - 14; if (y + th > cb.height - 6) y = Math.max(6, cb.height - th - 6);
    tip.style.left = x + "px"; tip.style.top = y + "px"; };
  svg.onmouseleave = () => { tip.hidden = true; shown = null; };
  const U = (a, log) => (log ? Math.log(a) : a), Ui = (u, log) => (log ? Math.exp(u) : u);
  const toU = (e) => { const b = svg.getBoundingClientRect(), k = W / b.width, px = (e.clientX - b.left) * k, py = (e.clientY - b.top) * k;
    return [U(x0, lx) + ((px - L) / pw) * (U(x1, lx) - U(x0, lx)), U(y0, ly) + (1 - (py - Tp) / ph) * (U(y1, ly) - U(y0, ly)), k]; };
  let raf = 0; const zoomTo = (x, y) => { S.zoom = { k: zk, x, y }; cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  svg.onwheel = (e) => { e.preventDefault(); const [cx, cy] = toU(e), k = Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.004);
    const about = (a, b, c, log) => [Ui(c + (U(a, log) - c) * k, log), Ui(c + (U(b, log) - c) * k, log)];
    zoomTo(about(x0, x1, cx, lx), about(y0, y1, cy, ly)); };
  svg.onmousedown = (e) => { if (e.button !== 1) return; e.preventDefault(); // the middle button drags the view
    const [, , k] = toU(e), sx0 = e.clientX, sy0 = e.clientY, X = [U(x0, lx), U(x1, lx)], Y = [U(y0, ly), U(y1, ly)];
    const kx = ((X[1] - X[0]) / pw) * k, ky = ((Y[1] - Y[0]) / ph) * k; svg.style.cursor = "grabbing";
    const mv = (ev) => { const dx = (ev.clientX - sx0) * kx, dy = (ev.clientY - sy0) * ky;
      zoomTo([Ui(X[0] - dx, lx), Ui(X[1] - dx, lx)], [Ui(Y[0] + dy, ly), Ui(Y[1] + dy, ly)]); };
    const up = () => { svg.style.cursor = ""; removeEventListener("mousemove", mv); removeEventListener("mouseup", up); };
    addEventListener("mousemove", mv); addEventListener("mouseup", up); };
  svg.onauxclick = (e) => e.button === 1 && e.preventDefault();
  let zr = $("zr"); if (!zr) { zr = document.createElement("button"); zr.id = "zr"; zr.className = "zr"; zr.textContent = "Reset zoom"; zr.title = "Back to every point (wheel zooms, middle button pans)"; $("chart").appendChild(zr); zr.onclick = () => { S.zoom = null; draw(); }; }
  zr.hidden = !Z;
  if (FIND && FIND.absent && (S.view || "plot") === "plot") FIND.absent({ positive: true, box: $("chart"), x: xk, y: yk, val: (r, k) => F[k][2](r), views: T().presets, go: (i) => { const v = V[S.tab]; v.p = i; ["xk", "yk", "lx", "ly"].forEach((k) => delete v[k]); render(true); } });
  svg.onclick = (e) => { const ax = e.target.dataset && e.target.dataset.ax; if (ax && window.VARPICK) return VARPICK.open(ax, e.target); const i = e.target.dataset && e.target.dataset.i; if (i == null) return; const p = pts[+i]; if (p.g) return GRP.click(p.g, e); if (p.ref || (!p.hollow && FIND && FIND.shift(p.r, e))) return; p.hollow ? openOther(p.r) : select(p.r); };
  applyThr(); if (gr) { GRP.placed(); if (S.view === "table") GRP.table(rows()); else if (S.view === "gallery") GRP.gallery(rows()); } else if (S.view === "table") table(pk ? rows() : rs); else if (S.view === "gallery") gallery(pk ? rows() : rs); // the plot's picks are a plot thing: table and gallery list every record the filters let through
  if (!S.drawn) { S.drawn = 1; void document.body.offsetHeight; performance.mark("x:chart"); } // first chart on screen (measured in the perf notes)
}
function tagNames(T, x0, x1, y0, y1) { // the selected products by name beside their points, each where it covers no other name
  const put = []; let h = "";
  for (const [X, Y, n] of T) { const t = String(n || "").slice(0, 34), w = t.length * 6.1;
    for (const [dx, dy] of [[14, 4], [-14 - w, 4], [-w / 2, -15], [-w / 2, 24], [12, -12], [12, 21], [-12 - w, -12], [-12 - w, 21]]) { const b = [X + dx, Y + dy - 10, X + dx + w, Y + dy + 3];
      if (b[0] < x0 || b[2] > x1 || b[1] < y0 || b[3] > y1 || put.some((o) => b[0] < o[2] + 3 && b[2] > o[0] - 3 && b[1] < o[3] && b[3] > o[1])) continue;
      put.push(b); h += `<text class="pkl" style="font-weight:600;font-size:11px;fill:var(--ink)" x="${X + dx}" y="${Y + dy}">${esc(t)}</text>`; break; } }
  return h;
}
// what select.js needs to know about this page
function useFind() {
  if (!FIND || !TAB[S.tab]) return; const t = T(), tab = S.tab, one = tab === "motors" ? "motor" : "actuator"; if (useFind.tab === tab) return; useFind.tab = tab; window.VARPICK && VARPICK.use(t.F, tab);
  FIND.use({ rows: () => t.data(), id: (r) => r.id, name: (r) => r.name, co: (r) => r.vendor, fam: window.familyOf || null, fame: (r) => r.fame || 0, order: (a, b) => ROLE.order(a, b), noun: [one, one + "s"],
    text: (r) => `${r.vendor} ${r.name} ${r.vendor_local || ""} ${r.series || ""} ${r.co || ""}`, img: (r) => (imgOf(r) ? `<img src="${esc(imgOf(r))}" alt="">` : ""), fields: t.F, fmt: (v) => fmt(v), est: isEst, estTip: (rs, k) => { const h = [...new Set(rs.map((r) => r.est[k].how))]; return `Our estimate, not published by the maker: ${h.length === 1 ? h[0] : "worked out product by product, open one to read how"}`; },
    first: [...new Set([...t.tiles.map((x) => x[0]), "FoM1", "FoM2", "FoM3"])], facts: [[t.type.label, (r) => t.type.txt(t.type.key(r))], ["How to buy", (r) => BUY[r.derived.sourceability]], ["Motor driver", (r) => ({ true: "Built in", false: "None" })[String(r.derived.driver)] || null], ["Hollow bore", (r) => ({ true: "Yes", false: "No" })[String(r.derived.hollow)] || null], ["Made in", (r) => (r.made_in ? madeKey(r) : null)]],
    filters: () => (TYPES[S.tab] ? Object.entries(activeFilters()).reduce((a, [k, x]) => a + (x ? (k === "lim" || k === "axes" || k === "show" ? +x || 1 : 1) : 0), 0) : 0),
    show: (r) => select(r), cur: () => S.sel, side: () => $("side"), before: () => $("detail"), open: (r) => { if ((S.view || "plot") !== "plot") { history.replaceState(null, "", location.pathname + location.search); route(); } select(r); },
    changed: (what) => { if (what === "mode") { S.railKey = null; render(true); } else { what === "pick" && FIND.refill(); draw(); syncRail(); } } });
}
function tipHTML(p, xk, yk, ck) {
  const r = p.r, F = FT(), im = p.ref ? null : imgOf(r), row = (k) => { const v = k === xk ? p.x : k === yk ? p.y : F[k][2](r), e = isEst(r, k) ? r.est[k] : null;
    return v == null ? "" : `<dt>${F[k][3]}</dt><dd>${e ? "≈ " : ""}${fmt(v)} ${F[k][1]}${e ? ` <span class="v">±${e.err_pct}%</span>` : ""}</dd>`; };
  const estNote = p.hollow || p.ref ? "" : [...new Set([xk, yk, ck].filter((k) => k && isEst(r, k)))].map((k) => `<div class="estn"><b>≈ ${F[k][3]}</b> ${esc(r.est[k].how)}</div>`).join("");
  const ks = [...new Set([yk, xk, ck, "price_usd"].filter(Boolean))].slice(0, 4);
  const d = r.derived || {}, sub = p.ref === 1 ? "baseline, unvalidated" : `${esc(r.vendor || "")}${p.hollow ? " · actuator ÷ ratio · click to open" : ""}${!p.hollow && !p.ref && d.driver != null ? " · " + drvOf(r)[0].toLowerCase() : ""}${!p.hollow && !p.ref && d.hollow ? " · hollow" : ""}${!p.ref && d.stages ? " · " + stageTxt(r) : ""}`;
  return `${im ? `<img src="${im}" alt="">` : ""}<div class="tt"><b>${p.ref === 1 ? "Reference" : esc(r.name)}</b><span class="v">${sub}</span><dl class="kv">${p.hollow ? `<dt>${F[xk][3]}</dt><dd>${fmt(p.x)}</dd><dt>${F[yk][3]}</dt><dd>${fmt(p.y)}</dd>` : ks.map(row).join("")}</dl>${estNote}${window.TESTED && !p.ref && !p.hollow ? TESTED.tip(r.id) : ""}</div>`;
}
function applyThr() { // dim points failing the colour-bar threshold; returns how many pass
  const t = S.thr.thr; let n = 0;
  document.querySelectorAll("#svg .pt").forEach((el) => { const p = S.pts[+el.dataset.i]; if (!p || p.ref || p.cv === undefined) return;
    const ok = t == null || csPass(S.cs, t, p.cv); n += t != null && ok; el.style.opacity = ok ? "" : "0.07"; });
  return n;
}

// ---------- table (columns per tab in TAB.cols; one renderer) ----------
const SPECIAL = {
  name: (r) => r.vendor + " " + r.name, type: (r) => T().type.key(r), src: (r) => r.derived.sourceability, made: (r) => (r.made_in ? madeKey(r) : null),
  drv: (r) => (r.derived.driver == null ? 0.5 : +r.derived.driver), enc: (r) => (r.derived.enc2 == null ? 0.5 : +r.derived.enc2), fw: (r) => (r.derived.fw == null ? (r.derived.driver ? 0.5 : -1) : +r.derived.fw), hol: (r) => (r.derived.hollow ? r.derived.bore_any_mm || 1 : r.derived.hollow === false ? 0 : -1),
};
const colVal = (r, k) => (SPECIAL[k] ? SPECIAL[k](r) : FT()[k] ? FT()[k][2](r) : r[k]);
const isNumCol = (k) => !!FT()[k];
function cellHTML(r, k) {
  const ty = T().type;
  if (k === "img") return `<td class="th">${thumb(r)}</td>`;
  if (k === "name") { const w = r.vendor.split(" ")[0] + " "; return `<td class="nm"><small>${esc(r.vendor)}</small>${esc(r.name.startsWith(w) ? r.name.slice(w.length) : r.name)}${window.TESTED ? TESTED.badge(r.id) : ""}</td>`; }
  if (k === "type") { const c = ty.key(r); return `<td><span class="dot" style="background:var(${ty.col(c)})"></span> ${esc(ty.txt(c))}</td>`; }
  if (k === "hol") { const x = holOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${r.derived.hollow ? (r.derived.bore_any_mm ? "Ø" + fmt(r.derived.bore_any_mm) : "✓") : r.derived.hollow === false ? "—" : "?"}</span></td>`; }
  if (k === "enc") { const x = encOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${r.derived.enc2 ? "✓" : r.derived.enc2 === false ? "—" : "?"}</span></td>`; }
  if (k === "drv") { const x = drvOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${x[0] === "Driver" ? "✓" : x[0] === "No driver" ? "—" : "?"}</span></td>`; }
  if (k === "fw") { const x = fwOf(r); return `<td title="${esc(x[2])}">${r.derived.driver ? `<span class="pill ${x[1]}">${r.derived.fw ? "✓" : r.derived.fw === false ? "—" : "?"}</span>` : ""}</td>`; }
  if (k === "src") { const s = r.derived.sourceability; return `<td title="${BUY_TIP[s]}"><span class="pill ${BUY_CLS[s]}">${BUY[s]}</span></td>`; }
  if (k === "risk") { const x = riskOf(r); return `<td class="n" title="Supply chain risk, 0 to 100: open the record for what it adds up">${x ? `<span class="pill ${x[2]}">${r.derived.risk}</span>` : "—"}</td>`; }
  const v = colVal(r, k);
  if (isNumCol(k)) { const e = isEst(r, k); return `<td class="n${e ? " est" : ""}"${e ? ` title="${esc(r.est[k].how)}"` : ""}>${v == null ? "—" : (e ? "≈" : "") + fmt(v)}</td>`; }
  return `<td>${esc(v ?? "—")}</td>`;
}
// The table holds thousands of rows; it renders the first TCHUNK and appends more as the pane scrolls near its
// end (one table of every row was ~100k DOM nodes and most of the cost of every click)
const TCHUNK = 40; // ~0.5 ms of layout per row (17 cells of text): render about two screens, append on scroll
function table(rs) {
  const cols = T().cols, label = (k) => (k === "img" ? "" : k === "type" ? T().type.label : COL_LABEL[k] || FT()[k][3]);
  const tb = $("tbl"), pane = $("tablepane"), same = S.tbl && S.tbl.rs === rs && S.tbl.sort === S.sort && S.tbl.tab === S.tab && S.tbl.img === S.img && tb.tBodies.length;
  const fs = FIND ? FIND.qsig : 0; if (same && S.tbl.useEst === S.useEst && !(FIND && FIND.asked && S.tbl.fs !== fs)) { // same rows, same order: only the highlighted row moves
    tb.querySelectorAll("tbody tr.sel").forEach((tr) => tr.classList.remove("sel"));
    if (FIND) { const by = new Map(S.tbl.data.slice(0, S.tbl.n).map((r) => [String(r.id), r])); tb.querySelectorAll("tbody tr").forEach((tr) => { const r = by.get(tr.dataset.id); tr.className = r ? FIND.cls(r).trim() : ""; }); }
    if (S.sel) { const tr = tb.querySelector(`tbody tr[data-id="${CSS.escape(S.sel.id)}"]`); if (tr) tr.classList.add("sel"); }
    return;
  }
  let data = S.sort ? rs : rs.slice().sort(ROLE.order); // best known first, or the order of the reader's role (role.js), until a column is chosen
  const hits = FIND && FIND.asked;
  if (S.sort) { const [k, d] = S.sort; data = rs.map((r) => [colVal(r, k), r]).sort(([x], [y]) => (x == null) - (y == null) || (x < y ? -d : x > y ? d : 0)).map((e) => e[1]); }
  if (hits) data = data.slice().sort((a, b) => FIND.rank(a) - FIND.rank(b)); // search mode: what matches first
  const n = same ? Math.max(S.tbl.n, TCHUNK) : TCHUNK, keep = same ? pane.scrollTop : 0;
  S.tbl = { fs, rs, data, sort: S.sort, tab: S.tab, img: S.img, useEst: S.useEst, n: Math.min(n, data.length), cols };
  tb.innerHTML = `<thead><tr>${cols.map((k) => `<th data-k="${k}"${isNumCol(k) ? ' class="n"' : ""}>${label(k)}${S.sort && S.sort[0] === k ? (S.sort[1] > 0 ? " ↑" : " ↓") : ""}</th>`).join("")}</tr></thead><tbody>${rowsHTML(0, S.tbl.n)}</tbody>`;
  pane.scrollTop = keep;
  tb.onclick = (e) => { const th = e.target.closest("th"), tr = e.target.closest("tbody tr");
    if (th) { const k = th.dataset.k; if (k === "img") return; S.sort = S.sort && S.sort[0] === k ? [k, -S.sort[1]] : [k, isNumCol(k) ? -1 : 1]; table(rs); return; }
    if (tr && tr.dataset.id) { const r = T().data().find((x) => x.id === tr.dataset.id); if (!(FIND && FIND.shift(r, e))) select(r); } };
  pane.onscroll = moreRows; moreRows();
  fitTable(tb, pane, { drop: TDROP.map((k) => cols.indexOf(k)).filter((i) => i >= 0), keep: (i) => S.sort && S.sort[0] === cols[i] });
}
// least useful first when the pane is too narrow for all of them
const TDROP = ["n_fields", "made", "risk", "hol", "enc", "drv", "usd_per_Nm", "Km_per_kg", "FoM2", "FoM1", "FoM3", "Tpk_per_kg", "L_mm", "T_rated_Nm", "src", "Km_out", "OD_mm", "ratio", "type", "T_peak_Nm", "Km", "img", "mass_g"];
const rowsHTML = (a, b) => S.tbl.data.slice(a, b).map((r) => `<tr data-id="${esc(r.id)}" class="${S.sel && S.sel.id === r.id ? "sel" : ""}${FIND ? FIND.cls(r) : ""}">${S.tbl.cols.map((k) => cellHTML(r, k)).join("")}</tr>`).join("");
function moreRows() { // append the next chunk while the last rendered row is within a screen of the bottom
  const pane = $("tablepane"), t = S.tbl; if (!t || !pane) return;
  if (t.n < t.data.length && pane.scrollTop + pane.clientHeight * 2 > pane.scrollHeight) {
    const b = Math.min(t.n + TCHUNK, t.data.length); $("tbl").tBodies[0].insertAdjacentHTML("beforeend", rowsHTML(t.n, b)); t.n = b;
    if (pane.scrollTop + pane.clientHeight * 2 > pane.scrollHeight) moreRows(); }
}
// the gallery: every record that passes the filters, with a picture first, as cards (the current axes' two values on each)
function gallery(rs) {
  const el = $("agal"); if (!el) return;
  const { xk, yk } = axes(), F = FT(), sig = `${ROLE.key}|${FIND ? FIND.qsig : ""}|${S.tab}|${xk}|${yk}|${rs.length}|${rs.map((r) => r.id).join(",")}`;
  if (S.gal && S.gal.sig === sig && S.gal.img === S.img) { el.querySelectorAll(".agc.on").forEach((b) => b.classList.remove("on")); const i = S.gal.rs.indexOf(S.sel); const b = i >= 0 && el.querySelector(`[data-gi="${i}"]`); b && b.classList.add("on"); if (FIND) el.querySelectorAll("[data-gi]").forEach((x) => { const c = FIND.cls(S.gal.rs[+x.dataset.gi]); x.classList.toggle("sl-pick", c === " sl-pick"); x.classList.toggle("sl-hit", c === " sl-hit"); x.classList.toggle("sl-dim", c === " sl-dim"); }); return; }
  const list = ROLE.mix(rs, (a, b) => !imgOf(a) - !imgOf(b) || (b.derived.n_fields || 0) - (a.derived.n_fields || 0) || `${a.vendor} ${a.name}`.localeCompare(`${b.vendor} ${b.name}`));
  if (FIND && FIND.asked) list.sort((a, b) => FIND.rank(a) - FIND.rank(b)); // search mode: what matches first
  S.gal = { sig, img: S.img, rs: list, n: 0 }; // a new thumbnail index (it loads after the records) redraws the cards
  const v = (r, k) => { const x = F[k][2](r); return x == null ? "" : `${fmt(x)}${F[k][1] ? " " + F[k][1] : ""}`; };
  const card = (r, i) => `<button type="button" class="agc${r === S.sel ? " on" : ""}${FIND ? FIND.cls(r) : ""}" data-gi="${i}">${thumb(r, "agp")}<b>${esc(r.name)}${window.TESTED ? TESTED.badge(r.id) : ""}</b><span>${esc(r.vendor)}</span>`
    + `<span class="muted">${[v(r, yk), v(r, xk)].filter(Boolean).map(esc).join(" · ") || "&nbsp;"}</span></button>`;
  const all = (S.tab === "motors" ? S.M : S.A).length;
  el.innerHTML = `<div class="agn">${list.length < all ? `${list.length.toLocaleString("en-US")} of ${all.toLocaleString("en-US")} ${S.tab} shown (the rest are filtered)` : `${all.toLocaleString("en-US")} ${S.tab}`}, ${FIND && FIND.asked ? `${list.filter((r) => FIND.hit(r)).length.toLocaleString("en-US")} that match first` : ROLE.label.toLowerCase()}</div><div class="agg"></div>`;
  const grid = el.lastChild, more = () => { const g = S.gal, b = Math.min(g.n + 120, g.rs.length); grid.insertAdjacentHTML("beforeend", g.rs.slice(g.n, b).map((r, k) => card(r, g.n + k)).join("")); g.n = b; };
  el.scrollTop = 0; el.onscroll = () => { if (S.gal.n < S.gal.rs.length && el.scrollTop + el.clientHeight > el.scrollHeight - 800) more(); };
  grid.onclick = (e) => { const b = e.target.closest("[data-gi]"); if (b && !(FIND && FIND.shift(S.gal.rs[+b.dataset.gi], e))) select(S.gal.rs[+b.dataset.gi]); };
  more(); if (el.scrollHeight <= el.clientHeight + 10 && S.gal.n < S.gal.rs.length) more();
}
// a link to a product we tested opens on a chart that can place it, when the current one cannot
function showTested(r) {
  if (!window.TESTED || !TESTED.of(r.id) || !isAct(r) || S.tab !== "actuators") return; const { xk, yk } = axes(), F = FT(), can = (x, y) => F[x][2](r) > 0 && F[y][2](r) > 0; if (can(xk, yk)) return;
  const i = T().presets.findIndex((p) => can(p[1], p[2])); if (i < 0) return; const v = V[S.tab]; v.p = i; ["xk", "yk", "lx", "ly"].forEach((k) => delete v[k]); render(true);
}
function select(r) { if (r && r !== S.sel) $("side").scrollTop = 0; S.sel = r; if (r && isAct(r) && fitOn() && !V.actuators.fit.has(fitOf(r)) && !(FIND && FIND.free)) { V.actuators.fit.add(fitOf(r)); S.railKey = null; render(true); } // opened by a link: its group comes along
  panes(); detail(r); draw(); }
// open a record that lives on the other tab (a reflected actuator, a related motor)
function openOther(r) { if (!r) return; const t = tabOf(r); if (t !== S.tab) { history.replaceState(null, "", location.pathname + location.search + "#" + t); route(); } select(r); }
