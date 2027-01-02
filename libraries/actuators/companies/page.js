// Actuator companies: the shared state, the filters, the table and the addresses. The other views are in chart.js, links.js and sites.js,
// the open company in panel.js. data/index.json is all this file needs; a company's own file loads when it is opened.
//   address: #id=<company>&view=table|chart|links|sites&who=<name of a customer that has no file here>
"use strict";
const PAGE = (() => {
  const $ = (s) => document.querySelector(s), E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), N = (n) => Number(n).toLocaleString("en-US");
  const FIND = window.SEL || null, VIEWS = {}, ROBOT = ["core", "some", "own", "parts"], F0 = () => ({ q: "", side: "", kinds: [], cc: "", sure: "", mk: [...ROBOT], sort: "act" }); // opens on companies with something for dexterous robots (owner 2027-01-01; markets.json)
  let D = null, V = [], BY = {}, F = F0(), S = { view: "table", id: "", who: "" }, shown = 500, sheet = true, bareOpen = false;
  // ---------- money ----------
  const r3 = (x) => (x >= 100 ? Math.round(x) : +x.toPrecision(2)), one = (v) => (v >= 999.5e6 ? `$${v >= 1e10 ? r3(v / 1e9) : +(v / 1e9).toFixed(1)}B` : v >= 999.5e3 ? `$${r3(v / 1e6)}M` : v >= 1e3 ? `$${r3(v / 1e3)}k` : `$${Math.round(v)}`);
  const FLAG = { plan: "a target or forecast", part: "part of a year, or part of a larger figure", wide: "counts more than actuators", own: "mostly sales inside its own group" }, COUNT = { sum: "total so far, not a year", part: "part of a year, or one order", base: "machines in use, not sales", plan: "a target or forecast", wide: "other goods, or not said what" };
  const range = (lo, hi) => (hi / (lo || 1e-9) < 1.06 ? one((lo + hi) / 2) : lo > 0 ? `${one(lo)} to ${one(hi)}` : `at most ${one(hi)}`);
  const MON = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const more = (v) => { const u = v >= 999.5e6 ? [1e9, "B"] : v >= 999.5e3 ? [1e6, "M"] : [1e3, "k"]; return `over $${+(v / u[0]).toPrecision(3)}${u[1]}`; }; // only known to be more than this
  const money = (a) => (a.ov ? more(a.lo) : range(a.lo, a.hi)), when = (y, to, nd) => (nd ? "year not given" : `${y || ""}${y && to && to !== 12 ? `, year to ${MON[to]}` : ""}`); // every year is the one in which the figure's period ends
  const BASIS = { reported: "reported", press: "press figure", claim: "company's claim", estimate: "estimated", sum: "ends count different things" }, WORKED = ["estimate", "sum"]; // sum: a range the researcher built from published parts
  const none = (a) => a.hi <= 0;
  const chip = (b, ceil) => `<span class="chip${WORKED.includes(b) ? " est" : ""}">${ceil ? "upper limit only" : BASIS[b] || E(b)}</span>`;
  const mid = (a) => (a.lo + a.hi) / 2, ceil = (a) => a.lo <= 0;
  // the actuator figure to show: the company's leading one, or with a kind chosen its figure of that kind
  const fig = (r) => { if (!F.kinds.length || (FIND && FIND.free)) return r.h == null ? null : r.a[r.h]; const L = ofKind(r, F.kinds); return L.find((a) => !a.f) || L[0] || null; };
  const ofKind = (r, K) => (r.a || []).filter((a) => K.includes(a.k) && a.hi > 0 && a.f !== "wide"); // a figure that counts whole robots never ranks among actuators
  const kind = (k) => (D.meta.kinds[k] || [k, ""]), cc = (c) => D.meta.countries[c] || c;
  const wv = (w) => (w.ov ? more(w.v) : w.lo ? range(w.lo, w.hi) : one(w.v));
  // ---------- which companies, in which order ----------
  const text = (r) => `${r.n} ${r.ln || ""} ${r.t} ${r.q || ""} ${cc(r.c)}`, low = (s) => s.toLowerCase().normalize("NFD").replace(/\p{M}+/gu, "");
  const pass = (r, skip) => (skip === "side" || !F.side || (F.side === "cn") === !!r.cn) && (skip === "kinds" || !F.kinds.length || ofKind(r, F.kinds).length) && (skip === "cc" || !F.cc || r.c === F.cc) && (skip === "mk" || !r.mk || F.mk.includes(r.mk))
    && (!F.sure || (F.sure === "ok" ? r.ok : F.sure === "act" ? !!fig(r) : !!fig(r) && fig(r).f !== "plan" && !WORKED.includes(fig(r).b))) && (!F.q || low(F.q).split(/\s+/).every((w) => (r._t = r._t || low(text(r))).includes(w)));
  const LAST = 9, tierU = (r) => (!r.u ? 6 : r.u.old ? 5 : { sum: 1, part: 1, base: 2, plan: 3, wide: 4 }[r.u.f] || 0); // LAST: no sales, customer, factory or unit figure at all (r.e, set by the build)
  const told = (r) => fig(r) || (r.h == null ? null : r.a[r.h]); // Compare: a company without the kind ticked on the left shows its main figure, as its record does; the next line names the kind
  const zero = (r) => { const a = fig(r); return a ? none(a) && a.z : r.z; }; // the words for a 0, written once by build_companies.py
  const plan = (r) => !!fig(r) && fig(r).f === "plan", guess = (r) => { const a = fig(r); return !!a && a.f !== "plan" && WORKED.includes(a.b) && !r.ok; }; // worked out by one researcher, and nobody has checked it
  const size = (a) => (ceil(a) ? a.hi : a.ends ? a.lo : mid(a)); // a range whose ends count different things ranks by its low end
  const tier = (r) => { const a = fig(r); return a ? (ceil(a) ? 3 : plan(r) ? 2 : guess(r) ? 1 : 0) : r.w ? 4 : 5; };
  const KEY = { act: (r) => { const a = fig(r); return a ? size(a) : r.w ? r.w.v : null; }, whole: (r) => (r.w ? r.w.v : null), units: (r) => (r.u ? r.u.n * (r.u.per || 1) : null), people: (r) => (r.p && !r.p.g ? r.p.n : null) };
  const SORTS = { act: "Actuator sales", whole: "Whole-company sales", units: "Units sold or made", people: "People", name: "Name" };
  function rows() {
    let L = V.filter((r) => (FIND ? FIND.pass(r) : true) && ((FIND && FIND.free) || pass(r)));
    const k = KEY[F.sort], t = (r) => (r.e ? LAST : F.sort === "act" ? tier(r) : F.sort === "units" ? tierU(r) : 0);
    L.sort((a, b) => (F.sort === "name" ? (a.e || 0) - (b.e || 0) || a.n.localeCompare(b.n) : t(a) - t(b) || (k(a) == null) - (k(b) == null) || k(b) - k(a) || (b.s || 0) - (a.s || 0) || a.n.localeCompare(b.n)));
    if (FIND && FIND.asked) { const m = new Map(L.map((r) => [r, FIND.rank(r)])); L.sort((a, b) => m.get(a) - m.get(b)); }
    return L;
  }
  // ---------- the table ----------
  const X0 = 5, X1 = 11, at = (v) => Math.max(0, Math.min(100, (100 * (Math.log10(Math.max(v, 1)) - X0)) / (X1 - X0))).toFixed(1); // $100k to $100B, each line ten times the one before
  function strip(r) {
    const a = fig(r), w = r.w; let h = "";
    if (a && a.hi > 0) h += ceil(a) ? `<i class="c" style="left:0;width:${at(a.hi)}%"></i>` : a.hi / a.lo > 1.06 ? `<i class="b" style="left:${at(a.lo)}%;width:${(at(a.hi) - at(a.lo)).toFixed(1)}%"></i><i class="m" style="left:${at(mid(a))}%"></i>` : `<i class="r" style="left:${at(mid(a))}%"></i>`;
    return `<div class="strip" aria-hidden="true">${w && !w.x ? `<i class="w" style="left:${at(w.v)}%"></i>` : ""}${h}</div>`;
  }
  const GROUP = ["Actuator sales published or checked <small>largest first, by the middle of a range, or its low end where the two ends count different things</small>", "Actuator sales estimated, not checked yet <small>rough figures by one researcher; they may be far off</small>", "Only a target or forecast of actuator sales <small>nobody has published what was really sold</small>", "Only an upper limit on actuator sales <small>the true figure may be far lower, even zero</small>", "No figure for actuator sales <small>ordered by whole-company sales, which are not actuator sales</small>", "No sales figure found <small>but customers, factories or units are</small>"];
  const GROUPU = ["Sold or made in one year <small>what is counted differs: whole joints, bare gears, motors and drives counted apart</small>", "Running totals, or less than a year <small>not a year's output, so not comparable with the group above</small>", "Machines in use <small>how many are running at customers, not how many were sold in a year</small>", "Targets and forecasts <small>nothing was sold yet</small>", "Other goods, or not said what <small>robots, cars, fans, electronics, or every product the company makes</small>", "Old counts <small>for years before 2021, more than five years ago; today's number may be very different</small>", "No count found"];
  // a parent and a daughter that both have a row: their sales must not be added
  const over = (r) => [[1, "Sales also counted inside"], [0, "Sales include"]].map(([k, t]) => { const L = (r.o || []).filter((o) => o[1] === k).map((o) => (o[2] ? `${E(o[2])}, shown for ` : "") + E(BY[o[0]].n)); return L.length ? `${t} ${L.join(" and ")}` : ""; }).filter(Boolean).join(". ");
  const whose = (r) => { const of = r.w.of || "", own = `${r.n} ${r.ln || ""}`.toLowerCase().split(/[\s,()]+/).filter((x) => x.length > 2); return of && of.length < 60 && !own.some((x) => of.toLowerCase().includes(x)) ? `: ${E(of)}` : ""; }; // named only when it is another company's
  const BARE = (n, open) => `<button type="button" id="bare" aria-expanded="${open}">${open ? "Hide" : "Show"}</button> ${N(n)} ${n === 1 ? "company" : "companies"} with little found so far <small>no sales, customers, factories or units</small>`;
  const PLAN = `<span class="chip un">${FLAG.plan}</span>`;
  const act = (r) => { const a = fig(r), more = (r.a || []).filter((x) => x.hi > 0).length - (a ? 1 : 0); const z = zero(r); if (z) return `<span class="mute">${E(z[0])}</span><small>${E(z[1])}</small>`; return a ? `<span class="v${WORKED.includes(a.b) ? " est" : ""}">${money(a)}</span> ${a.b === "reported" && !ceil(a) ? "" : chip(a.b, ceil(a))}${a.f === "plan" ? ` ${PLAN}` : ""}<span class="chip kind kin" title="${E(kind(a.k)[1])}">${E(kind(a.k)[0])}</span><small>${when(a.y, a.to)}${FLAG[a.f] && a.f !== "plan" ? ` · ${FLAG[a.f]}` : ""}${a.say ? ` · ${E(a.say)}` : ""}${r.up ? " · <b>more than the whole company's sales, so one of the two is wrong or only a part</b>" : ""}${more > 0 ? ` · ${more} more figure${more > 1 ? "s" : ""}` : ""}</small>` : `<span class="mute">not known</span>`; };
  const whole = (r) => (r.w ? `<span class="v" style="font-weight:500">${wv(r.w)}</span> ${r.w.b === "reported" ? "" : chip(r.w.b)}${r.w.pl ? ` ${PLAN}` : ""}<small>${when(r.w.y, r.w.to, r.w.nd)}${r.w.s === "group" ? ` · whole group${whose(r)}` : ""}${r.w.p ? ` · only a part of ${r.w.p === 2 ? "a year" : "it"}` : ""}${r.w.x ? " · without the maker of these actuators" : ""}</small>` : `<span class="mute">not known</span>`);
  const count = (u) => `${u.ov ? "over " : ""}${N(u.n)}${u.per ? (u.per === 12 ? " a month" : " a day") : ""}`;
  // on a phone three columns fit: the name, the one the list is ordered by, and the sales
  const narrow = () => innerWidth <= 760, cols = () => (!narrow() ? ["act", "cov", "whole", "st", "units", "people"] : { act: ["act", "whole"], name: ["act", "whole"], whole: ["whole", "act"], units: ["units", "act"], people: ["people", "act"] }[F.sort]);
  function table(el) {
    table.narrow = narrow();
    const L = rows(), th = (k, l, c = "") => `<th class="${c}${F.sort === k ? " on" : ""}"${F.sort === k ? ' aria-sort="descending"' : ""}><button type="button" data-sort="${k}">${l}${F.sort === k ? " ↓" : ""}</button></th>`;
    let last = -1, h = "";
    const bare = L.filter((r) => r.e).length, open = bareOpen || !!F.q || !!(FIND && FIND.asked) || bare === L.length || !!(BY[S.id] && BY[S.id].e), M = open ? L : L.filter((r) => !r.e); // a search or a link never hides what it found
    shown = Math.max(shown, M.indexOf(BY[S.id]) + 1); // the open company always has its row
    M.slice(0, shown).forEach((r) => {
      const t = FIND && FIND.asked ? -1 : r.e ? LAST : F.sort === "act" ? tier(r) : F.sort === "units" ? tierU(r) : -1, a = fig(r);
      if (t !== last && t >= 0) h += `<tr class="grp"><td colspan="${cols().length + 1}">${t === LAST ? BARE(bare, true) : (F.sort === "units" ? GROUPU : GROUP)[t]}</td></tr>`; last = t;
      const C = { act: `<td>${act(r)}</td>`, cov: `<td class="cl hp">${a ? `<span class="chip kind" title="${E(kind(a.k)[1])}">${E(kind(a.k)[0])}</span><small title="${E(a.cov)}">${E(a.cov)}</small>` : ""}</td>`, whole: `<td>${whole(r)}</td>`, st: `<td class="st">${strip(r)}</td>`,
        units: `<td class="opt un cl">${r.u ? `<span class="v" style="font-weight:500">${count(r.u)}</span>${r.u.f ? ` <span class="chip">${COUNT[r.u.f]}</span>` : ""}<small title="${E(r.u.what)}">${E([r.u.y, r.u.what].filter(Boolean).join(": "))}</small>` : ""}</td>`, people: `<td class="opt pe">${r.p ? `${r.p.ov ? "over " : ""}${N(r.p.n)}${r.p.g ? "<small>whole group</small>" : ""}` : ""}</td>` };
      h += `<tr class="row${S.id === r.id ? " sel" : ""}${FIND ? FIND.cls(r) : ""}" data-id="${E(r.id)}" tabindex="0"><td class="co"><b>${E(r.n)}</b>${r.ok ? "" : ` <span class="chip un" title="No second person or agent has compared this file with its sources yet">unchecked</span>`}<small>${E(cc(r.c))}</small>${r.o ? `<small class="ov">${over(r)}: do not add them</small>` : ""}</td>${cols().map((k) => C[k]).join("")}</tr>`;
    });
    if (bare && !open && M.length <= shown) h += `<tr class="grp"><td colspan="${cols().length + 1}">${BARE(bare, false)}</td></tr>`;
    const H = { act: th("act", "Actuator sales a year"), cov: `<th class="hp">What that figure covers</th>`, whole: th("whole", "Whole-company sales a year"), units: th("units", "Units", "opt un"), people: th("people", "People", "opt pe") };
    const ticks = [[1e6, "$1M"], [1e8, "$100M"], [1e10, "$10B"]].map(([v, t]) => `<span style="left:${at(v)}%">${t}</span>`).join("");
    const old = el.querySelector(".tw"), y = old ? old.scrollTop : 0;
    el.innerHTML = `${bar(L)}<div class="key"><span class="hp"><i class="k1"></i>actuator sales, published</span><span class="hp"><i class="k2"></i>actuator sales, estimated range</span><span class="hp"><i class="k3"></i>whole company</span><span class="hp">Figures cover different things: pick one kind on the left to compare like with like.</span></div>
      <div class="tw"><table class="by-${F.sort}"><thead><tr>${th("name", "Company")}${cols().map((k) => (k === "st" ? `<th class="st"><span class="ax">${ticks}</span></th>` : H[k])).join("")}</tr></thead><tbody>${h || `<tr><td colspan="${cols().length + 1}" class="mute">No company fits these filters.</td></tr>`}</tbody></table>${M.length > shown ? `<p class="pad"><button type="button" id="more">Show ${N(M.length - shown)} more</button></p>` : ""}</div>`;
    el.querySelector(".tw").scrollTop = table.top ? 0 : y; table.top = false;
    if (!table.seen && S.id) el.querySelector("tr.sel")?.scrollIntoView({ block: "center" }); table.seen = true; // opened from a link: show where the company stands
  }
  const bar = (L, extra = "") => `<div class="bar"><b>${N(L.length)} ${L.length === 1 ? "company" : "companies"}</b><span id="count">${N(L.filter((r) => fig(r) && !ceil(fig(r)) && !guess(r) && !plan(r)).length)} with a published or checked actuator figure, ${((n) => (n ? `${N(n)} with an unchecked estimate, ` : ""))(L.filter((r) => guess(r) && !ceil(fig(r))).length)}${((n) => (n ? `${N(n)} with only a forecast, ` : ""))(L.filter((r) => plan(r) && !ceil(fig(r))).length)}${((n) => (n ? `${N(n)} with only an upper limit, ` : ""))(L.filter((r) => fig(r) && ceil(fig(r))).length)}${N(L.filter((r) => !fig(r)).length)} with no actuator figure. ${((n) => `${N(n)} ${n === 1 ? "is" : "are"}`)(L.filter((r) => r.ok).length)} checked by a second reader</span>${extra || `<label>Order <select id="sort">${Object.entries(SORTS).map(([k, l]) => `<option value="${k}"${F.sort === k ? " selected" : ""}>${l}</option>`).join("")}</select></label>`}</div>`;
  // ---------- the filters ----------
  function filters() {
    const n = (skip, f) => V.filter((r) => pass(r, skip) && f(r)).length, by = {};
    V.filter((r) => pass(r, "cc")).forEach((r) => (by[r.c] = (by[r.c] || 0) + 1)); if (F.cc && !by[F.cc]) by[F.cc] = 0;
    const seg = [["", "All"], ["cn", "Chinese"], ["x", "Other"]].map(([k, l]) => `<button type="button" data-side="${k}" aria-pressed="${F.side === k}">${l} <span class="sm">${n("side", (r) => !k || (k === "cn") === !!r.cn)}</span></button>`).join("");
    const ks = Object.entries(D.meta.kinds).map(([k, [l, t]]) => [k, l, t, n("kinds", (r) => ofKind(r, [k]).length)]).filter((x) => x[3] || F.kinds.includes(x[0]));
    const mk = Object.entries(D.meta.markets || {}).map(([k, [l, t]]) => [k, l, t, n("mk", (r) => r.mk === k)]), all = mk.every((x) => F.mk.includes(x[0]));
    $("#groups").innerHTML = `${mk.length ? `<fieldset><legend>For dexterous robots</legend><div><label class="ck"><input type="checkbox" id="mkall"${all ? " checked" : ""}><span><b>Show what is hidden</b></span><span>${n("mk", (r) => r.mk && !F.mk.includes(r.mk))}</span></label>${mk.map(([k, l, t, c]) => `<label class="ck"><input type="checkbox" data-mk="${k}"${F.mk.includes(k) ? " checked" : ""}><span>${E(l)}<small>${E(t)}</small></span><span>${c}</span></label>`).join("")}</div></fieldset>` : ""}<fieldset><legend>Where the company is from</legend><div class="seg">${seg}</div><small class="hk">Chinese means mainland China. Hong Kong and Taiwan are under Other.</small><select id="cc" aria-label="Country" style="margin-top:6px"><option value="">Any country</option>${Object.keys(by).sort((a, b) => by[b] - by[a] || cc(a).localeCompare(cc(b))).map((c) => `<option value="${E(c)}"${F.cc === c ? " selected" : ""}>${E(cc(c))} (${by[c]})</option>`).join("")}</select></fieldset>
      <fieldset><legend>What the actuator figure covers</legend><div>${ks.map(([k, l, t, c]) => `<label class="ck"><input type="checkbox" data-kind="${k}"${F.kinds.includes(k) ? " checked" : ""}><span>${E(l)}<small>${E(t)}</small></span><span>${c}</span></label>`).join("")}</div></fieldset>
      <fieldset><legend>How sure</legend><select id="sure" aria-label="How sure">${[["", "Every company"], ["act", "With an actuator figure"], ["pub", "Published figures, no estimates"], ["ok", "Checked by a second reader"]].map(([k, l]) => `<option value="${k}"${F.sure === k ? " selected" : ""}>${l}</option>`).join("")}</select></fieldset>
      <button type="button" id="clear"${JSON.stringify({ ...F, sort: 0 }) === JSON.stringify({ ...F0(), sort: 0 }) ? " hidden" : ""}>Clear filters</button>`;
    if ($("#q").value !== F.q) $("#q").value = F.q;
  }
  // ---------- drawing, addresses ----------
  // no filter works in the diagram, so their pane makes room there and comes back after
  function view() { const el = $("#mid"); document.querySelectorAll("#views a").forEach((a) => { const on = a.dataset.view === S.view; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); a.href = hash({ view: a.dataset.view }); }); const L = S.view === "links"; if (L !== $("#main").classList.contains("links")) { const was = $("#main").classList.contains("nofilt"); $("#main").classList.toggle("links", L); if (L) view.back = was; fold("nofilt", "#ftog", L || !!view.back); } S.view === "table" ? table(el) : VIEWS[S.view](el); }
  function fold(c, b, on) { $(b).setAttribute("aria-expanded", !$("#main").classList.toggle(c, on)); }
  function render(pane) { filters(); view(); if (pane !== false) PANEL.show(S.id); else PANEL.sync(); FIND && FIND.paint(); }
  const hash = (o) => { const s = { ...S, ...o }, p = []; if (s.id) p.push("id=" + encodeURIComponent(s.id)); if (s.view !== "table" || !s.id) p.push("view=" + s.view); if (s.who && s.view === "links") p.push("who=" + encodeURIComponent(s.who)); return "#" + p.join("&"); };
  function go(o) { const h = hash(o); if (h === location.hash) return read(); location.hash = h; } // the hashchange below draws it, and Back undoes it
  function read() {
    const p = new URLSearchParams(location.hash.slice(1)); if (p.has("v")) return; // a shared view: share.js opens it
    const was = S; S = { view: VIEWS[p.get("view")] || p.get("view") === "table" ? p.get("view") : "table", id: Object.hasOwn(BY, p.get("id") || "") ? p.get("id") : "", who: (p.get("who") || "").slice(0, 120) };
    if (S.id && BY[S.id].mk && !F.mk.includes(BY[S.id].mk)) F.mk = [...F.mk, BY[S.id].mk]; // a company opened by a link brings its group along
    if (!read.done && S.view === "links") sheet = false; // a link to who sells to whom shows that first, the company's file on a tap
    if (S.id && S.id !== was.id) fold("noside", "#rtog", false); render(was.id !== S.id || !read.done); read.done = true; $("#right").classList.toggle("up", !!S.id && innerWidth <= 760 && sheet); sheet = false; // a phone shows the open company over the page, only when it was asked for
  }
  const open = (id, o = {}) => { sheet = o.view !== "links"; go({ id, ...o }); };
  function findUI() { if (!FIND) return; $("#slm").innerHTML = FIND.tabs(); $("#slbox").innerHTML = FIND.on ? FIND.pane() : ""; $("#slbox").hidden = !FIND.on; $("#filt").classList.toggle("srch", FIND.on); FIND.bind($("#filt")); }
  const HOST = { rows: () => V, id: (r) => r.id, name: (r) => r.n, sub: (r) => cc(r.c), noun: ["company", "companies"], text, skip: () => false, hint: "Type a name, a customer or a product. Nothing is hidden: matches light up and come first. Tick what you want to compare.",
    order: (a, b) => tier(a) - tier(b) || KEY.act(b) - KEY.act(a), fmt: N, first: ["people", "sites"], fields: { people: ["People", "", (r) => (r.p && !r.p.g ? r.p.n : null)], sites: ["Factory sites listed", "", (r) => r.nf || null], cust: ["Customers listed", "", (r) => r.nc || null], sup: ["Suppliers listed", "", (r) => r.ns || null] },
    facts: [["Actuator sales", (r) => { const a = told(r), z = zero(r); return z ? `${z[0]}: ${z[1]}` : !a ? "not known" : (`${money(a)}, ${when(a.y, a.to)}, ${ceil(a) ? "upper limit only" : BASIS[a.b] || a.b}${FLAG[a.f] && !(ceil(a) && a.f === "cap") ? `, ${FLAG[a.f]}` : ""}${a.say ? ` (${a.say})` : ""}`); }], ["Do not add", (r) => r.o && over(r)], ["That figure covers", (r) => { const a = told(r); return a && `${kind(a.k)[0]}: ${a.cov}`; }], ["Whole-company sales", (r) => r.w && `${wv(r.w)}, ${when(r.w.y, r.w.to, r.w.nd)}${r.w.pl ? `, ${FLAG.plan}` : ""}${r.w.s === "group" ? ", whole group" : ""}`], ["Units", (r) => r.u && `${count(r.u)}${r.u.f ? ` (${COUNT[r.u.f]})` : ""}${r.u.old ? " (old count)" : ""}: ${[r.u.y, r.u.what].filter(Boolean).join(", ")}`], ["Country", (r) => cc(r.c)], ["Checked", (r) => (r.ok ? "by a second reader" : "not yet")], ["About", (r) => r.t]],
    filters: () => { const a = F0(); return Object.keys(a).filter((k) => k !== "sort" && JSON.stringify(F[k]) !== JSON.stringify(a[k])).length; }, cur: () => BY[S.id] || null, side: () => (innerWidth > 760 ? $("#right") : null), before: () => $("#pane"), open: (r) => open(r.id),
    changed(what) { if (what === "mode") findUI(); else if (what === "pick") { FIND.refill(); fold("noside", "#rtog", false); } table.top = what !== "pick"; render(false); } };
  window.COMPANIES = { row: (id) => BY[id], act, fact: HOST.facts[0][1] }; // for test_page.mjs: how the table and Compare word a figure
  function set(o) { Object.assign(F, o); shown = 500; table.top = true; if (FIND && FIND.free) FIND.mode("filter"); render(false); }
  function wire() {
    $("#q").oninput = (e) => set({ q: e.target.value });
    $("#filt").addEventListener("click", (e) => { const b = e.target.closest("[data-side]"); if (b) set({ side: b.dataset.side, cc: "" }); else if (e.target.id === "clear") set({ ...F0(), sort: F.sort }); });
    $("#filt").addEventListener("change", (e) => { const t = e.target; if (t.dataset.kind) { const k = t.dataset.kind; set({ kinds: t.checked ? [...F.kinds, k] : F.kinds.filter((x) => x !== k) }); document.querySelector(`[data-kind="${k}"]`)?.focus(); } else if (t.dataset.mk) { const k = t.dataset.mk; set({ mk: t.checked ? [...F.mk, k] : F.mk.filter((x) => x !== k) }); document.querySelector(`[data-mk="${k}"]`)?.focus(); } else if (t.id === "mkall") { set({ mk: t.checked ? Object.keys(D.meta.markets) : [...ROBOT] }); $("#mkall")?.focus(); } else if (t.id === "cc") set({ cc: t.value }); else if (t.id === "sure") set({ sure: t.value }); });
    $("#ftog").onclick = () => fold("nofilt", "#ftog"); $("#rtog").onclick = () => { fold("noside", "#rtog"); view(); };
    const pick = (e) => { if (e.target.closest("a[href]")) return; const s = e.target.closest("[data-sort]"); if (s) return set({ sort: s.dataset.sort }); if (e.target.id === "bare") { bareOpen = e.target.getAttribute("aria-expanded") !== "true"; if (!bareOpen && BY[S.id] && BY[S.id].e) return go({ id: "" }); view(); return $("#bare")?.focus(); } if (e.target.id === "more") { shown += 250; return view(); } const t = e.target.closest("tr.row[data-id]"); if (t && !(FIND && FIND.shift(BY[t.dataset.id], e))) open(t.dataset.id); };
    $("#mid").addEventListener("click", pick); $("#mid").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("tr.row")) pick(e); }); $("#mid").addEventListener("change", (e) => e.target.id === "sort" && set({ sort: e.target.value }));
    document.addEventListener("click", (e) => { const a = e.target.closest("[data-co]"); if (a) { e.preventDefault(); open(a.dataset.co, a.closest(".dia") ? { view: "links", who: "" } : {}); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#right").classList.contains("up")) PANEL.close(); });
    addEventListener("hashchange", read); let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => (S.view !== "table" || table.narrow !== narrow()) && view(), 120); });
    const tip = $("#tip"); addEventListener("pointermove", (e) => { const m = e.target.closest && e.target.closest("[data-tip]"); tip.hidden = !m; if (!m) return; tip.innerHTML = m.dataset.tip; tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14)) + "px"; tip.style.top = Math.max(6, Math.min(innerHeight - tip.offsetHeight - 8, e.clientY + 14)) + "px"; });
  }
  const json = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); }), once = {}, lazy = (u) => (once[u] = once[u] || json(u));
  async function start() {
    try { D = await json("data/index.json"); } catch (e) { $("#loading").textContent = "The list could not be loaded: " + e.message; return; }
    V = D.companies; V.forEach((r) => (BY[r.id] = r)); $("#stamp").textContent = `${N(D.meta.n)} companies, ${N(D.meta.checked)} checked · built ${D.meta.built}`;
    if (innerWidth <= 1180) { $("#main").classList.add("nofilt"); $("#ftog").setAttribute("aria-expanded", false); }
    if (FIND) { FIND.use(HOST); findUI(); } wire(); read();
    if (window.SHARE) { SHARE.use({ built: D.meta.built, get() { const a = F0(), f = {}; for (const k in a) if (k === "mk" || JSON.stringify(F[k]) !== JSON.stringify(a[k])) f[k] = F[k]; return { ...(FIND ? FIND.put() : {}), ...(Object.keys(f).length ? { f } : {}), ...(S.id ? { i: S.id } : {}), ...(S.view !== "table" ? { w: S.view } : {}), ...(S.who ? { p: S.who } : {}) }; },
      set(o) { const f = o.f || {}, a = F0(); a.q = SHARE.str(f.q); a.side = ["cn", "x"].includes(f.side) ? f.side : ""; a.kinds = SHARE.list(f.kinds).filter((k) => SHARE.has(D.meta.kinds, k)); a.cc = SHARE.has(D.meta.countries, f.cc) ? f.cc : ""; a.sure = ["act", "pub", "ok"].includes(f.sure) ? f.sure : ""; a.mk = Array.isArray(f.mk) ? SHARE.list(f.mk).filter((k) => SHARE.has(D.meta.markets, k)) : Object.keys(D.meta.markets); /* a code older than the robot filter shows every company */ a.sort = SHARE.has(SORTS, f.sort) ? f.sort : "act"; F = a;
        if (FIND) { FIND.take(o); findUI(); } S = { view: "table", id: "", who: "" }; go({ id: SHARE.has(BY, o.i) ? o.i : "", view: SHARE.has(VIEWS, o.w) ? o.w : "table", who: SHARE.str(o.p, 120) }); } }); SHARE.go(); }
  }
  return { start, VIEWS, FLAG, COUNT, WORKED, over, $, E, N, one, range, money, more, when, count, read, chip, mid, ceil, fig, kind, cc, wv, rows, bar, lazy, open, go, view, hash, BASIS, get S() { return S; }, get BY() { return BY; }, get D() { return D; }, get F() { return F; }, LOG: { X0, X1 } };
})();
