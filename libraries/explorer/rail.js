// Filter rail and panes. Same structure, look and behaviour as the shared rail of the scatter pages
// (common/explorer/scatter.js, which copies the vendor master's filter pane): collapse button + search on top,
// collapsible sections whose open state is remembered, option rows with counts on the right, checkbox lists
// with counts, "Clear filters" only while a filter is on; the left and right panes collapse to a 46 px strip
// and resize by the drag handles between panes. All of it is kept in localStorage.
// Speed: the rail is rebuilt only when its structure changes (tab, axes, colour, ranges); every other click
// patches it in place (syncRail). Loaded after app.js, before sidebar.js and panels.js.
"use strict";
// Owner 2026-12-15/16: filters start open; the detail pane starts open too (12-16, it is useful). A folded pane takes no
// room and leaves a small button floating over the chart.
const UIK = "explorer2-ui-" + SHOWN[0], UI = (() => { try { return JSON.parse(localStorage.getItem(UIK)) || {}; } catch (e) { return {}; } })();
if (UI.noside == null) UI.noside = false; // owner 2026-12-16: the detail pane is useful, so it starts open
const saveUI = () => { try { localStorage.setItem(UIK, JSON.stringify(UI)); } catch (e) { /* private mode */ } };
const OPEN = UI.open || (UI.open = { view: 1, type: 1, buy: 1 }); OPEN.lim ??= 1; OPEN.risk ??= 1; OPEN.axes ??= 1; OPEN.fit ??= 1;
const ICON = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 2.5v11M8 2.5v11M12.5 2.5v11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>';

// ---------- static counts per tab (whole data set, like the scatter pages) ----------
const TYPES = {}; // tab -> [[type key, count], ...] for the types present
const CNT = {}; // tab -> { s: [n at least 0..3], drv: {...}, hol: {...}, enc: {...} }
function counts() {
  const t = T(), D = t.data();
  if (!TYPES[S.tab]) { const n = new Map(); D.forEach((r) => { const k = t.type.key(r); n.set(k, (n.get(k) || 0) + 1); });
    TYPES[S.tab] = [...new Set([...t.type.all, ...n.keys()])].filter((k) => n.has(k)).map((k) => [k, n.get(k)]); }
  if (!CNT[S.tab]) { const tri = (f) => { const c = { any: D.length, yes: 0, no: 0, unk: 0 }; D.forEach((r) => c[f(r) == null ? "unk" : f(r) ? "yes" : "no"]++); return c; };
    CNT[S.tab] = { fit: D.reduce((a, r) => { const k = fitOf(r); a[k] = (a[k] || 0) + 1; return a; }, {}), s: [0, 1, 2, 3].map((s) => D.filter((r) => r.derived.sourceability >= s).length), drv: tri((r) => r.derived.driver), fw: { any: D.length, yes: D.filter((r) => r.derived.fw === true).length, no: D.filter((r) => r.derived.fw === false).length, unk: D.filter((r) => r.derived.driver === true && r.derived.fw == null).length }, hol: tri((r) => r.derived.hollow), enc: tri((r) => r.derived.enc2), risk: D.reduce((a, r) => { const x = r.derived.risk != null && riskOf(r); if (x) { a[x[0]]++; a.any++; } return a; }, { any: 0, low: 0, med: 0, high: 0 }),
      cad: { any: D.length, open: D.filter((r) => r.derived.cad === "open").length, file: D.filter((r) => /^(open|ask)$/.test(r.derived.cad)).length, some: D.filter((r) => r.derived.cad).length } }; }
  return CNT[S.tab];
}

// ---------- building blocks ----------
const sec = (k, title, body) => `<details data-k="${k}"${OPEN[k] ? " open" : ""}><summary>${esc(title)} <em data-b="${k}"></em></summary>${body}</details>`;
const pre = (attr, items) => `<div class="pre">${items.map(([v, label, n, tip]) => `<button data-${attr}="${esc(v)}" data-n="${n == null ? "" : n.toLocaleString("en-US")}"${tip ? ` title="${esc(tip)}"` : ""}><span>${label}</span></button>`).join("")}</div>`;
const ck = (id, label, tip, n = "") => `<label class="ck"${tip ? ` title="${esc(tip)}"` : ""}><input type="checkbox" id="${id}"><span>${label}</span><span>${n}</span></label>`;
const TRI3 = (c, labels) => [["any", "Any", c.any], ["yes", labels[0], c.yes], ["no", labels[1], c.no], ["unk", "Not stated", c.unk]];
const logBtn = (id) => `<button id="${id}" title="log scale">log</button>`;

function filtersHTML() {
  const v = V[S.tab], t = T(), F = t.F, { xk, yk } = axes(), ty = t.type, c = counts();
  const opt = (sel) => fieldOptions(F, (k) => k, sel), find = !!(FIND && FIND.on);
  return `<div class="ftop"><button class="ptog" id="ftog" title="Collapse or expand the filter pane" aria-label="Collapse or expand the filter pane">${ICON}</button>${FIND ? FIND.tabs() : ""}</div>
  ${window.TESTED && S.tab === "actuators" ? TESTED.line() : ""}
  ${find ? FIND.pane() : `<input type="search" id="q" placeholder="Filter by name" aria-label="Show only makers and models with this in the name" value="${esc(v.q)}">`}
  ${find ? "" : fitHTML(v, c)}${sec("view", "View", pre("p", t.presets.map((p, i) => [i, esc(p[0]), null, `${F[p[2]][0]} up, ${F[p[1]][0]} across`])))}
  ${sec("axes", "Axes", `<div class="ax">Y<select id="yk">${opt(yk)}</select>${logBtn("ly")}</div>${find ? "" : rngHTML(yk, F)}<div class="ax">X<select id="xk">${opt(xk)}</select>${logBtn("lx")}</div>${find ? "" : rngHTML(xk, F)}`)}
  ${find ? sec("colour", "Colour", colorSel(t.cats, F, v)) + `<label class="ck"><input type="checkbox" id="useEst"><span>◌ Estimates</span><span></span></label>` : filterSecs(v, t, F, ty, c, opt)}`;
}
// "Fits dexterous robots" and the groups it leaves out, each with what it holds; one switch brings them all back
function fitHTML(v, c) {
  if (!fitOn()) return ""; const K = fitAll(), on = K.every((k) => v.fit.has(k));
  return sec("fit", "For dexterous robots", `<label class="ck" title="Everything the robot filter leaves out comes back"><input type="checkbox" id="fitall"${on ? " checked" : ""}><span><b>Show what is hidden</b></span><span>${K.filter((k) => k !== "yes").reduce((a, k) => a + (c.fit[k] || 0), 0).toLocaleString("en-US")}</span></label>
    <div class="cks">${K.filter((k) => c.fit[k]).map((k) => `<label class="ck" title="${esc(S.meta.fits[k][1])}"><input type="checkbox" data-fit="${k}"${v.fit.has(k) ? " checked" : ""}><span>${esc(S.meta.fits[k][0])}</span><span>${c.fit[k].toLocaleString("en-US")}</span></label>`).join("")}</div>`);
}
// nothing left to show, but the robot filter hides products that match: say so where the reader looks, with the way out
function fitNil(n) {
  const e = $("fitnil"); if (!e) return; e.hidden = !n; if (!n) return;
  e.innerHTML = `<span>${n === 1 ? "The one product that matches is" : `All ${n.toLocaleString("en-US")} products that match are`} hidden by the robot filter.</span> <button class="tg">Show ${n === 1 ? "it" : "them"}</button>`;
  e.querySelector("button").onclick = () => $("fitall").click();
}
function filterSecs(v, t, F, ty, c, opt) {
  return `${LIM ? sec("lim", "Filters", LIM.html(v.lim, { ...limOpt(), opts: opt(null) })) : ""}
  ${S.tab === "actuators" && c.risk.any ? sec("risk", "Supply chain risk", pre("risk", [["any", "Any", D0().length], ["low", "Low", c.risk.low, S.meta.risk && S.meta.risk.what], ["lowmed", "Low or medium", c.risk.low + c.risk.med], ["high", "High", c.risk.high]])) : ""}
  ${sec("colour", "Colour", colorSel(t.cats, F, v))}
  ${sec("type", ty.label, `<div class="sbbar"><span class="muted"></span><button class="tg" data-tyall="1">Show all</button><button class="tg" data-tyall="0">Hide all</button></div><div class="cks">${TYPES[S.tab].map(([k, n]) => `<label class="ck"><input type="checkbox" data-ty="${esc(k)}"><span><i class="dot" style="background:var(${ty.col(k)})"></i>${esc(ty.txt(k))}</span><span>${n.toLocaleString("en-US")}</span></label>`).join("")}</div>`)}
  ${sec("buy", "How to buy", pre("s", [0, 1, 2, 3].map((s) => [s, s ? BUY[s] + (s < 3 ? "+" : "") : "Any", c.s[s], +s ? "at least: " + BUY_TIP[s] : "everything"])))}
  ${sec("drv", "Motor driver", pre("drv", TRI3(c.drv, ["Built in", "None"])))}
  ${S.tab === "actuators" ? sec("fw", "Field weakening", pre("fw", [["any", "Any", c.fw.any], ["yes", "Driver can do it", c.fw.yes], ["no", "Driver cannot", c.fw.no], ["unk", "Not stated", c.fw.unk, "has a built-in driver, but the maker does not say"]])) : ""}
  ${sec("hol", "Hollow bore", pre("hol", TRI3(c.hol, ["Hollow", "Solid"])))}
  ${S.tab === "motors" ? sec("cad", "CAD and drawings", pre("cad", [["any", "Any", c.cad.any], ["open", "CAD, one-click download", c.cad.open, "the maker's CAD file downloads without signing in"], ["file", "CAD, any way", c.cad.file, "also where the maker asks for your details or an account"], ["some", "CAD or drawing", c.cad.some]])) : ""}
  ${S.tab === "actuators" ? sec("enc", "Second encoder", pre("enc", TRI3(c.enc, ["Output", "Motor only"]))) : ""}
  ${sec("show", "Show", ck("focus", t.size, t.hint) + ck("hasKm", "Has Km", `only rows with a ${F[t.kmKey][0]} (estimates count while ◌ is on)`)
    + ck("useEst", "◌ Estimates", `values estimated from similar ${t.noun}; drawn dashed, hover for how`) + ck("refd", "◇ Reference", "your reference design (reference.local.json), unvalidated")
    + (S.tab === "motors" ? ck("reflect", "○ Actuators ÷ N", "actuator torque and Km ÷ gear ratio") : ""))}
  ${S.tab === "motors" ? `<span class="pill warn" title="${S.M.filter((r) => r.tier === "T4").length} of ${S.M.length.toLocaleString("en-US")} motors have been matched against a second, independent source">Most motors have a single source</span>` : ""}
  <button id="reset" hidden>Clear filters</button>`;
}
const D0 = () => T().data(), CATO = {}; // tab -> the lists "Add filter" offers, with counts over the whole data set: made once
const catLists = () => (CATO[S.tab] = CATO[S.tab] || Object.entries(CATF).map(([k, [name, val, txt, tip]]) => { const n = new Map(), fm = new Map();
  D0().forEach((r) => [].concat(val(r)).forEach((v) => { n.set(v, (n.get(v) || 0) + 1); fm.set(v, Math.max(fm.get(v) || 0, r.fame || 0)); }));
  const known = (v) => v[0] !== "?", o = [...n].sort((a, b) => known(b[0]) - known(a[0]) || (k === "c:vendor" ? fm.get(b[0]) - fm.get(a[0]) : 0) || b[1] - a[1] || a[0].localeCompare(b[0])); // companies: best known first
  return { k, name, tip, opts: o.map(([v, c]) => [v, txt(v), c]) }; }));
const limOpt = () => { const t = T(), F = t.F; return { cats: catLists(), name: (k) => F[k][0], unit: (k) => F[k][1], missing: (k) => t.data().filter((r) => F[k][2](r) == null).length }; };
const FCOUNT = new WeakMap(); // rows array -> per-field counts (the Y, X and colour lists share one count)
// owner 2026-11-26: show how many rows (under the other filters) have each field, most common first;
// owner 2026-12-16: two groups only, Total and Specific (SPECIFIC in fields.js), each sorted by that count
function fieldOptions(F, val, sel) {
  const rs = rows();
  let c = FCOUNT.get(rs);
  if (!c) FCOUNT.set(rs, (c = Object.entries(F).map(([k, f]) => [k, f, rs.reduce((a, r) => a + (f[2](r) != null), 0)]).sort((a, b) => b[2] - a[2])));
  const o = ([k, f, m]) => `<option value="${val(k)}"${val(k) === sel ? " selected" : ""}>${f[0]} (${m})</option>`;
  const grp = (label, xs) => xs.length ? `<optgroup label="${label}">${xs.map(o).join("")}</optgroup>` : "";
  return grp("Figures of merit", FOMS.map((k) => c.find((x) => x[0] === k)).filter(Boolean)) + grp("Total", c.filter(([k]) => !SPECIFIC.has(k))) + grp("Per kg, per dollar and other ratios", c.filter(([k]) => SPECIFIC.has(k) && !FOMS.includes(k)));
}
// owner 2026-11-26: every axis can be limited to a range (e.g. diameter < 50 mm, or 20-75 mm); kept per field
function rngHTML(k, F) {
  const r = V[S.tab].rng[k] || [], u = F[k][1];
  const box = (i, ph) => `<input class="rng" type="number" step="any" data-rk="${k}" data-ri="${i}" placeholder="${ph}" value="${r[i] ?? ""}" title="${i ? "max" : "min"} ${esc(F[k][0])} [${esc(u)}]">`;
  return `<div class="rngrow">${box(0, "min")}<span>–</span>${box(1, "max")}<span class="u">${esc(u)}</span>${r[0] != null || r[1] != null ? `<button data-rclear="${k}" title="clear range">×</button>` : ""}</div>`;
}
const colorOpts = (cats, F, v) => `<optgroup label="Category">${cats.map(([k, l]) => `<option value="${k}"${k === v.color ? " selected" : ""}>${l}</option>`).join("")}</optgroup>${fieldOptions(F, (k) => "n:" + k, v.color)}`;
const colorSel = (cats, F, v) => `<div class="ax" style="grid-template-columns:1fr auto"><select id="color">${colorOpts(cats, F, v)}</select><button id="lc" title="log colour scale"${v.color.startsWith("n:") ? "" : " hidden"}>log</button></div>`;

// ---------- state <-> rail ----------
const DEF = (t) => vDefault(t);
function activeFilters() { // per section: how many filters are on (badges, "Clear filters")
  const v = V[S.tab], d = DEF(S.tab), all = TYPES[S.tab] || [], h = HIDE[S.tab];
  const offT = all.filter(([k]) => !v.types.has(k)).length;
  return { fit: fitOn() && [...v.fit].sort().join() !== "yes" ? `${v.fit.size} of ${fitAll().length}` : "", type: offT ? `${all.length - offT} of ${all.length}` : "", buy: v.minSrc ? "1" : "", drv: v.drv !== "any" ? "1" : "", fw: v.fw !== "any" ? "1" : "", risk: v.risk !== "any" ? "1" : "", lim: v.lim.length ? String(LIM && LIM.on(v.lim) || "·") : "", hol: v.hol !== "any" ? "1" : "",
    enc: v.enc !== "any" ? "1" : "", cad: v.cad !== "any" ? "1" : "", axes: Object.keys(v.rng).length ? String(Object.keys(v.rng).length) : "",
    show: String(["focus", "hasKm"].filter((k) => v[k] !== d[k]).length || ""), q: v.q ? "1" : "", hid: Object.values(h).some((s) => s.size) ? "1" : "" };
}
function syncRail() { // patch the rail to the state without rebuilding it
  const R = $("filters"), v = V[S.tab], a = axes(), on = (el, x) => { el.classList.toggle("on", !!x); el.setAttribute("aria-pressed", String(!!x)); };
  if (!R.querySelector("#xk")) return;
  R.querySelectorAll("[data-p]").forEach((b) => on(b, +b.dataset.p === v.p));
  R.querySelectorAll("[data-s]").forEach((b) => on(b, +b.dataset.s === v.minSrc));
  ["drv", "fw", "risk", "hol", "enc", "cad"].forEach((k) => R.querySelectorAll(`[data-${k}]`).forEach((b) => on(b, b.dataset[k] === v[k])));
  R.querySelectorAll("[data-ty]").forEach((b) => (b.checked = v.types.has(b.dataset.ty)));
  R.querySelectorAll("[data-fit]").forEach((b) => (b.checked = v.fit.has(b.dataset.fit))); if ($("fitall")) { $("fitall").checked = fitAll().every((k) => v.fit.has(k)); const all = rows("fit"), n = all.length - rows().length, by = {}; all.forEach((r) => { by[fitOf(r)] = (by[fitOf(r)] || 0) + 1; });
    $("fitall").parentNode.lastElementChild.textContent = n.toLocaleString("en-US"); R.querySelectorAll("[data-fit]").forEach((b) => (b.parentNode.lastElementChild.textContent = (by[b.dataset.fit] || 0).toLocaleString("en-US")));
    fitNil(!rows().length && n); } else fitNil(0); // how many products the other filters would show
  ["focus", "hasKm", "refd", "reflect"].forEach((k) => $(k) && ($(k).checked = !!v[k])); if ($("useEst")) $("useEst").checked = S.useEst;
  on($("lx"), a.lx); on($("ly"), a.ly);
  if (S.railRows !== rows()) { // field counts in the axis / colour lists follow the other filters
    const t = T(), F = t.F; S.railRows = rows();
    $("yk").innerHTML = fieldOptions(F, (k) => k, a.yk); $("xk").innerHTML = fieldOptions(F, (k) => k, a.xk); $("color").innerHTML = colorOpts(t.cats, F, v);
    const la = $("filters").querySelector("[data-ladd]"); if (la) la.innerHTML = LIM.menu(fieldOptions(F, (k) => k, null), limOpt());
  }
  const f = activeFilters(); R.querySelectorAll("[data-b]").forEach((em) => (em.textContent = f[em.dataset.b] || ""));
  if ($("reset")) $("reset").hidden = !Object.values(f).some(Boolean); syncPicks();
}
const railKey = () => { const v = V[S.tab], a = axes(); return [S.tab, a.xk, a.yk, v.color, JSON.stringify(v.rng), LIM && LIM.shape(v.lim)].concat(FIND && FIND.on ? "find" : "").join("¦"); };
function rail() { // rebuild when the structure changed, else patch
  const k = railKey();
  if (S.railKey !== k || !$("xk")) { S.railKey = k; S.railRows = rows(); $("filters").innerHTML = filtersHTML(); bindFilters(); }
  syncRail();
}
function bindFilters() {
  const v = V[S.tab], R = $("filters"), on = (id, ev, fn) => $(id) && $(id).addEventListener(ev, fn), again = () => render(true);
  const typed = () => { draw(); syncRail(); if (!S.sel) detail(null); }; // while typing: chart, counts and the vendor list, never the filter pane itself
  const each = (sel, fn) => R.querySelectorAll(sel).forEach((b) => (b.onclick = () => { fn(b); again(); }));
  R.querySelectorAll("details").forEach((d) => (d.ontoggle = () => { OPEN[d.dataset.k] = d.open ? 1 : 0; saveUI(); }));
  each("[data-p]", (b) => { v.p = +b.dataset.p; ["xk", "yk", "lx", "ly"].forEach((k) => delete v[k]); });
  ["xk", "yk"].forEach((k) => on(k, "change", (e) => { const a = axes(); Object.assign(v, { xk: a.xk, yk: a.yk, lx: a.lx, ly: a.ly }); /* the other axis stays as it was */ v[k] = e.target.value; v.p = -1; again(); }));
  ["lx", "ly"].forEach((k) => on(k, "click", () => { v[k] = !axes()[k]; again(); }));
  on("q", "input", (e) => { v.q = e.target.value; typed(); });
  R.querySelectorAll("[data-rk]").forEach((el) => el.onchange = () => { const k = el.dataset.rk, cur = v.rng[k] || [null, null];
    cur[+el.dataset.ri] = el.value === "" ? null : +el.value; v.rng[k] = cur; if (cur[0] == null && cur[1] == null) delete v.rng[k]; LIM ? LIM.later(again) : again(); });
  each("[data-rclear]", (b) => delete v.rng[b.dataset.rclear]);
  FIND && FIND.bind(R); window.VARPICK && VARPICK.enhance(R);
  LIM && LIM.bind(R, v.lim, { ...limOpt(), live: typed, redo: again });
  on("color", "change", (e) => { v.color = e.target.value; v.lc = null; S.thr = { thr: null, held: false }; again(); });
  on("lc", "click", () => { v.lc = !(S.cs && S.cs.log); S.thr = { thr: null, held: false }; draw(); });
  each("[data-hol]", (b) => (v.hol = b.dataset.hol));
  each("[data-cad]", (b) => (v.cad = b.dataset.cad));
  each("[data-drv]", (b) => (v.drv = b.dataset.drv));
  each("[data-risk]", (b) => (v.risk = b.dataset.risk));
  each("[data-fw]", (b) => (v.fw = b.dataset.fw));
  each("[data-enc]", (b) => (v.enc = b.dataset.enc));
  each("[data-s]", (b) => (v.minSrc = +b.dataset.s));
  R.querySelectorAll("[data-tyall]").forEach((b) => (b.onclick = () => { TYPES[S.tab].forEach(([k]) => (b.dataset.tyall === "1" ? v.types.add(k) : v.types.delete(k))); again(); }));
  R.querySelectorAll("[data-ty]").forEach((b) => (b.onchange = () => { const c = b.dataset.ty; b.checked ? v.types.add(c) : v.types.delete(c); again(); }));
  R.querySelectorAll("[data-fit]").forEach((b) => (b.onchange = () => { b.checked ? v.fit.add(b.dataset.fit) : v.fit.delete(b.dataset.fit); again(); }));
  on("fitall", "change", (e) => { v.fit = new Set(e.target.checked ? fitAll() : ["yes"]); again(); });
  on("useEst", "change", (e) => { S.useEst = e.target.checked; again(); });
  ["focus", "refd", "hasKm", "reflect"].forEach((k) => on(k, "change", (e) => { v[k] = e.target.checked; again(); }));
  on("reset", "click", () => { S.zoom = null; const d = DEF(S.tab); ["q", "minSrc", "drv", "fw", "risk", "hol", "enc", "cad", "focus", "fit", "hasKm", "types", "rng", "lim"].forEach((k) => (v[k] = d[k]));
    const h = HIDE[S.tab]; Object.keys(h).forEach((k) => (k === "ids" ? h.ids.clear() : delete h[k])); if ($("q")) $("q").value = ""; S.railKey = null; again(); }); // the pane is rebuilt: its handlers hold the lists just replaced
}

// ---------- panes: collapse to a strip, resize by dragging the handles ----------
// The side pane also opens while a record is selected (its details live there) and folds again on "← Filters".
function panes() {
  const m = $("main"), chartTab = !!TAB[S.tab], was = m.className;
  m.classList.toggle("nofilt", chartTab && !!UI.nofilt); m.classList.toggle("noside", chartTab && !!UI.noside && !S.sel);
  if (UI.wf) m.style.setProperty("--wf", UI.wf + "px"); if (UI.wr) m.style.setProperty("--wr", UI.wr + "px");
  $("hz1").hidden = $("hz2").hidden = !chartTab;
  return was !== m.className;
}
$("stog").innerHTML = ICON;
$("stog").onclick = () => { UI.noside = !$("main").classList.contains("noside"); saveUI(); if (UI.noside && S.sel) { S.sel = null; render(true); return; } if (panes() && TAB[S.tab]) draw(); };
$("main").addEventListener("click", (e) => { if (e.target.closest("#ftog")) { UI.nofilt = !UI.nofilt; saveUI(); if (panes() && TAB[S.tab]) draw(); } });
for (const [id, k, sgn] of [["hz1", "wf", 1], ["hz2", "wr", -1]]) $(id).onpointerdown = (e) => {
  const h = $(id), x0 = e.clientX, w0 = $(k === "wf" ? "filters" : "side").getBoundingClientRect().width; let raf = 0;
  h.setPointerCapture(e.pointerId); h.classList.add("on");
  h.onpointermove = (ev) => { UI[k] = Math.round(Math.max(180, Math.min(560, w0 + sgn * (ev.clientX - x0)))); panes();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(() => TAB[S.tab] && draw()); };
  h.onpointerup = () => { h.onpointermove = null; h.classList.remove("on"); saveUI(); };
};
