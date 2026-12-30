// Right sidebar when nothing is selected: hide / show whole groups (owner 2026-11-26: "easy buttons to
// hide/show vendors, topologies, etc. ... When clicking on a motor or actuator detail, it uses the sidebar
// instead. This also has a button to hide or show the entire vendor or just motor from the plot").
// Loaded after app.js (uses S, rows, HIDE, GROUPS, esc, render) and before panels.js.
"use strict";
const SB = { actuators: "vendor", motors: "vendor" };

const toFilter = () => { if (FIND && FIND.free) { FIND.quiet(); S.railKey = null; } }; // search mode hides nothing: hiding something goes back to Filter mode, where it applies
function groupPanel() {
  const G = GROUPS[S.tab], mode = SB[S.tab], g = G.find((x) => x[0] === mode), h = HIDE[S.tab], hs = h[mode] || new Set();
  const cnt = new Map(), fm = new Map(); // makers: the best known first (owner 2026-12-22), then by count
  rows(mode).forEach((r) => { const k = g[2](r); cnt.set(k, (cnt.get(k) || 0) + 1); if (mode === "vendor") fm.set(k, Math.max(fm.get(k) || 0, r.fame || 0)); });
  hs.forEach((k) => cnt.has(k) || cnt.set(k, 0));
  S.sbItems = [...cnt].sort((a, b) => (fm.get(b[0]) || 0) - (fm.get(a[0]) || 0) || b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
  const nh = Object.entries(h).reduce((a, [, s]) => a + s.size, 0);
  const ids = [...h.ids].map((id) => (S.tab === "actuators" ? S.A : S.M).find((r) => r.id === id)).filter(Boolean);
  return `<div class="seg">${G.map(([k, l]) => `<button data-sb="${k}" class="${k === mode ? "on" : ""}">${l}</button>`).join("")}</div>
    <div class="sbbar"><span class="muted">${S.sbItems.length} · click to hide</span><button class="tg" id="sbAll">Show all</button><button class="tg" id="sbNone">Hide all</button></div>
    <div class="sblist">${S.sbItems.map(([k, n], i) => `<button class="sbi${hs.has(k) ? " off" : ""}" data-i="${i}" title="${hs.has(k) ? "show" : "hide"} ${esc(k)}"><span class="eye">${hs.has(k) ? "○" : "●"}</span><span class="nm">${esc(k)}</span><span class="ct">${n}</span></button>`).join("")}</div>
    ${ids.length ? `<div><div class="shoph">Hidden one by one</div>${ids.map((r) => `<button class="sbi off" data-id="${esc(r.id)}"><span class="eye">○</span><span class="nm">${esc(r.vendor)} ${esc(r.name)}</span></button>`).join("")}</div>` : ""}
    ${nh ? `<button class="go" id="sbReset">Show everything (${nh} hidden)</button>` : ""}
    <p class="hint">Click a point for details</p>
    <details><summary>Summary</summary><div>${summary()}</div></details>`;
}
function bindGroupPanel() {
  const h = HIDE[S.tab], mode = SB[S.tab], set = () => (h[mode] = h[mode] || new Set());
  const again = () => { toFilter(); render(true); };
  document.querySelectorAll("[data-sb]").forEach((b) => b.onclick = () => { SB[S.tab] = b.dataset.sb; detail(null); });
  document.querySelectorAll(".sbi[data-i]").forEach((b) => b.onclick = () => { const k = S.sbItems[+b.dataset.i][0], s = set(); s.has(k) ? s.delete(k) : s.add(k); again(); });
  document.querySelectorAll(".sbi[data-id]").forEach((b) => b.onclick = () => { h.ids.delete(b.dataset.id); again(); });
  const on = (id, fn) => $(id) && ($(id).onclick = fn);
  on("sbAll", () => { delete h[mode]; again(); });
  on("sbNone", () => { h[mode] = new Set(S.sbItems.map((x) => x[0])); again(); });
  on("sbReset", () => { Object.keys(h).forEach((k) => (k === "ids" ? h.ids.clear() : delete h[k])); again(); });
}
// top bar of the detail view: back to the filter panel, hide this one, hide its whole vendor
function detailBar(r) {
  return `<div class="dbar"><button class="tg" id="dBack">← ${GRP.on && S.grp ? "Back" : "Filters"}</button><span style="flex:1"></span><button class="tg" id="dHide" title="hide this one from the plot">Hide</button><button class="tg" id="dHideV" title="hide every ${esc(r.vendor)} row">Hide ${esc(r.vendor)}</button></div>`;
}
function bindDetailBar(r) {
  const h = HIDE[S.tab], close = () => { S.sel = null; render(true); }, hide = () => { toFilter(); close(); };
  $("dBack").onclick = close;
  $("dHide").onclick = () => { h.ids.add(r.id); hide(); };
  $("dHideV").onclick = () => { (h.vendor = h.vendor || new Set()).add(r.vendor); hide(); };
}
