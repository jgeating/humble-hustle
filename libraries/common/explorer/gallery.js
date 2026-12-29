// Gallery view for the scatter explorers: every record's picture in a scrolling grid. One file for every library;
// a page turns it on with CFG.gallery and loads this after scatter.js (with gallery.css). It adds its own tab,
// view and detail dialog, reuses the rows scatter.js already downloaded (S.rows) and never fetches the list again.
//
// CFG.gallery = {
//   noun, famNoun            "fans", "families": the count line in each mode
//   pic(r)                   -> { html, k? } or null. html = <img> or inline SVG; k = a small caption under the card
//   title(r), lines(r)       one record's card: bold title (HTML) and its grey lines (array of HTML)
//   famLines(g)              a family card's lines; g = the family's rows
//   search(r)                text the search box matches
//   rank(r)?                 lower sorts first (default: with a picture before without)
//   sort(a, b)?              order within a rank (default: by family name)
//   none?                    words shown where there is no picture
//   wait()?                  truthy once the pictures index is loaded (the grid draws anyway after 4 s)
//   first?                   false = the chart opens first and the gallery is the second tab
// }
// Family = one card per CFG.family(r); All = every record. The gallery sits where the chart sits, beside the same
// filter and detail panes, and shows what the filters let through (visible() in scatter.js; owner 2026-12-16). Records with checked === false carry the same red edge as the chart's strip cards.
"use strict";
(() => {
  const C = window.CFG && CFG.gallery; if (!C) return;
  const id = (x) => document.getElementById(x), STEP = 240;
  const h = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const G = { rows: [], mode: "fam", fam: null, q: "", fv: null, items: [], fams: false, shown: 0 };

  const tabs = id("tabs");
  if (!tabs.querySelector('[data-t="gallery"]')) {
    const link = '<a href="#gallery" data-t="gallery">Gallery</a>', chart = tabs.querySelector('[data-t="chart"]');
    C.first === false && chart ? chart.insertAdjacentHTML("afterend", link) : tabs.insertAdjacentHTML("afterbegin", link);
  }
  let el = id("v-gallery");
  if (!el) { el = document.createElement("div"); el.className = "card"; el.id = "v-gallery"; el.hidden = true; document.querySelector("#v-chart .plot").after(el); }
  el.innerHTML = '<div class="gbar"></div><div class="ggrid"></div><div class="gmore" hidden>Loading more…</div>';
  const bar = el.children[0], grid = el.children[1], more = el.children[2];
  const dlg = document.body.appendChild(Object.assign(document.createElement("dialog"), { id: "gdlg" }));
  if (C.first !== false && !location.hash) history.replaceState(null, "", "#gallery");

  const fam = (r) => CFG.family(r), fget = (r) => String(CFG.facet.get(r) ?? "unknown");
  const rank = C.rank || ((r) => (C.pic(r) ? 0 : 1));

  function compute() {
    const rs = (typeof visible === "function" ? visible() : G.rows).filter((r) => !G.fam || fam(r) === G.fam);
    const fo = (CFG.facet && CFG.facet.order) || [], fi = (r) => (CFG.facet ? fo.indexOf(fget(r)) + 1 || 99 : 0); // the first-order filter is also the first-order sort
    const rk = new Map(rs.map((r) => [r, rank(r) * 100 + fi(r)]));
    const nf = (r) => (r.derived || {}).n_fields || 0, then = (a, b) => rk.get(a) - rk.get(b) || nf(b) - nf(a) || (C.sort ? C.sort(a, b) : fam(a).localeCompare(fam(b)));
    window.ROLE && !G.fam ? rs.splice(0, rs.length, ...ROLE.mix(rs, then)) : rs.sort(then); // best known first, or the order of the reader's role (role.js)
    if (FD() && FD().asked) rs.sort((a, b) => FD().rank(a) - FD().rank(b)); // search mode: what matches first
    G.fams = G.mode === "fam" && !G.fam;
    if (G.fams) { const by = new Map(); rs.forEach((r) => { const k = fam(r); by.has(k) ? by.get(k).push(r) : by.set(k, [r]); }); G.items = [...by.values()]; }
    else G.items = rs.map((r) => [r]);
  }
  const FD = () => window.SEL || null;
  function card(g, i) {
    const r = g[0], p = C.pic(r), one = !G.fams || g.length === 1, un = one && r.checked === false;
    return `<button class="gc${FD() ? FD().cls(one || G.fams && g.some((x) => FD().has(x)) ? g.find((x) => FD().has(x)) || r : g.find((x) => FD().hit(x)) || r) : ""}${un ? " unck" : ""}" data-i="${i}" data-r="${r._i}"><div class="pic${p ? "" : " none"}">${p ? p.html : h(C.none || "No picture yet")}</div>`
      + `<b>${one ? C.title(r) : h(fam(r))}</b>${(one ? C.lines(r) : C.famLines(g)).map((s) => `<span>${s}</span>`).join("")}`
      + `${one ? "" : `<span class="n">See all ${g.length} ›</span>`}${p && p.k ? `<span class="k">${h(p.k)}</span>` : ""}`
      + `${un ? '<span class="ckl"><i></i>Not checked yet</span>' : ""}</button>`;
  }
  function fill() { // the next slice of cards; the rest wait until the reader scrolls near the end
    const end = Math.min(G.items.length, G.shown + STEP);
    grid.insertAdjacentHTML("beforeend", G.items.slice(G.shown, end).map((g, k) => card(g, G.shown + k)).join(""));
    G.shown = end; more.hidden = end >= G.items.length;
  }
  el.addEventListener("scroll", () => { if (G.shown < G.items.length && el.scrollHeight - el.scrollTop - el.clientHeight < 1500) fill(); }, { passive: true });

  function drawGrid() {
    compute(); grid.innerHTML = ""; G.shown = 0; el.scrollTop = 0; fill();
    const n = G.items.length, withPic = G.items.filter((g) => (CFG.hasPic ? CFG.hasPic(g[0]) : C.pic(g[0]))).length;
    id("gcount").innerHTML = `<b>${n.toLocaleString("en-US")} ${h(G.fams ? C.famNoun : C.noun)}</b> <span>${withPic.toLocaleString("en-US")} with a picture${FD() && FD().asked ? `. ${G.rows.filter((r) => FD().hit(r)).length.toLocaleString("en-US")} ${h(C.noun)} match, shown first` : ""}</span>`;
    if (!n) grid.innerHTML = '<p class="gnone">Nothing matches.</p>';
  }
  function drawBar() {
    const chips = ""; // the filters live in the filter pane beside the gallery
    const fams = G.mode === "fam" && !G.fam;
    bar.innerHTML = `${chips}<div class="grow"><span class="seg"><button data-m="fam" class="${fams ? "on" : ""}">Family</button><button data-m="all" class="${fams ? "" : "on"}">All</button></span>
      <span id="gcount"></span>${G.fam ? `<button class="chip" data-fx>${h(G.fam)} ✕</button>` : ""}</div>`;
    bar.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { G.mode = b.dataset.m; G.fam = null; draw(); }));
    const fx = bar.querySelector("[data-fx]"); if (fx) fx.onclick = () => { G.fam = null; G.mode = "fam"; draw(); };
  }
  let sig = "";
  function draw(force) { // filters, resizes and theme changes all call this; the grid is rebuilt only when what it shows changes
    if (!G.rows.length) { bar.innerHTML = `<p>Loading ${h(C.noun)}…</p>`; return; }
    const rs = typeof visible === "function" ? visible() : G.rows, s = [rs.length, rs[0] && rs[0]._i, rs.at(-1) && rs.at(-1)._i, G.mode, G.fam, window.ROLE && ROLE.key, FD() && FD().qsig].join("|");
    if (!force && s === sig && G.shown) { if (FD()) grid.querySelectorAll(".gc").forEach((b) => { const g = G.items[+b.dataset.i], c = FD().cls(g.find((x) => FD().has(x)) || g[0]); for (const k of ["sl-pick", "sl-hit", "sl-dim"]) b.classList.toggle(k, c === " " + k); }); return; } sig = s; drawBar(); drawGrid(); }
  window.gallery = { draw, state: () => ({ m: G.mode, f: G.fam }), set: (m, f) => { G.mode = m === "all" ? "all" : "fam"; G.fam = f || null; } };

  function open(r) { // the detail card; heavy fields come from the record's shard, the same cache the chart uses
    const body = () => (typeof det === "function" ? det(r) : CFG.detail(r));
    const put = () => { dlg.innerHTML = `<button class="x" aria-label="Close">✕</button>${body()}`; dlg.querySelector(".x").onclick = () => dlg.close(); };
    put(); dlg._r = r; if (!dlg.open) dlg.showModal();
    const dd = S.meta && S.meta.detail; if (!dd || r._full) return;
    const sh = typeof _SH !== "undefined" ? _SH : (open.sh = open.sh || {}), k = Math.floor(r._i / dd.n);
    (sh[k] = sh[k] || fetch(`${dd.dir}/${String(k).padStart(3, "0")}.json`).then((x) => x.json()))
      .then((a) => { Object.assign(r, a[r._i % dd.n] || {}); r._full = true; if (dlg.open && dlg._r === r) put(); })
      .catch(() => { delete sh[k]; });
  }
  dlg.onclick = (e) => e.target === dlg && dlg.close();
  grid.onclick = (e) => {
    const b = e.target.closest(".gc"); if (!b) return;
    const g = G.items[+b.dataset.i]; if (FD() && FD().shift(g[0], e, G.fams && g.length > 1 ? "f" : "i")) return;
    if (G.fams && g.length > 1) { G.fam = fam(g[0]); draw(); return; }
    // the record opens in the detail pane beside the grid, as on the chart; a phone has no room for it, so a dialog
    if (typeof _open === "function" && !matchMedia("(max-width: 760px)").matches) { S.sel = g[0]; _open(g[0]); grid.querySelectorAll(".gc.gsel").forEach((x) => x.classList.remove("gsel")); b.classList.add("gsel"); } else open(g[0]);
  };

  function show() {
    const on = location.hash === "#gallery";
    el.hidden = !on; const plot = document.querySelector("#v-chart .plot"); if (plot) plot.hidden = on; id("v-chart").classList.toggle("gal", on);
    // the detail pane asks for a card, not a point, while the gallery shows (the chart's own words come back with the chart)
    const sc = id("sidec"); if (sc && !S.sel) { if (on) { sc._chart = sc._chart || sc.innerHTML; sc.innerHTML = `<h2>Click a card</h2><p class="legend">Its record, with each value and its source, opens here.</p>`; } else if (sc._chart) sc.innerHTML = sc._chart; }
    if (!on) return;
    tabs.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.t === "gallery"));
    ["v-table", "v-sources"].forEach((x) => id(x) && (id(x).hidden = true)); id("v-chart").hidden = false;
    draw(true);
  }
  const start = () => { clearInterval(poll); if (G.rows.length) return; G.rows = S.rows; if (!el.hidden) draw(); };
  const poll = setInterval(() => { if (typeof S !== "undefined" && S.rows.length && (!C.wait || C.wait())) start(); }, 60);
  setTimeout(() => { if (typeof S !== "undefined" && S.rows.length) start(); }, 4000); // pictures index missing: show the records anyway
  window.addEventListener("hashchange", show); show();
})();
