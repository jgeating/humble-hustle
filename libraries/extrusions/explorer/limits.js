// "Add filter": any number of limits on any number field, whatever the chart plots (owner 2026-12-25: "mass < 2000 g",
// "outer diameter < 150 mm"). One list per page or tab: [{k: field key, op: "le" | "ge" | "in", a, b}]. A limit counts once
// it has a number; a record that does not state the field cannot pass it, and the row says how many that hides.
//   LIMITS.pass(list, r, get)        true when r passes every limit; get(r, k) -> number or null
//   LIMITS.on(list)                  how many limits are in force
//   LIMITS.html(list, o)             the section's body. o: {opts: <option>s of the field menu, name(k), unit(k), missing(k)}
//   LIMITS.bind(root, list, o)       o: as html(), plus {live() redraw while typing, redo() redraw and rebuild the pane}
//   LIMITS.later(fn)                 run a rebuild after the press or Tab that ended an edit, and give the focus back
// Loaded before scatter.js / app.js; copied beside every page by sync.py. Styles sit here so one file is the whole feature.
"use strict";
window.LIMITS = (() => {
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const OPS = [["le", "≤", "at most"], ["ge", "≥", "at least"], ["in", "between", "between two values"]];
  const live1 = (l) => l.a != null || (l.op === "in" && l.b != null);
  const ok = (l, v) => { if (v == null || !Number.isFinite(v)) return false;
    if (l.op === "le") return v <= l.a; if (l.op === "ge") return v >= l.a;
    const [lo, hi] = l.a != null && l.b != null && l.a > l.b ? [l.b, l.a] : [l.a, l.b]; return (lo == null || v >= lo) && (hi == null || v <= hi); };
  const css = document.createElement("style");
  css.textContent = `.lim { border:1px solid var(--line); border-radius:9px; padding:5px 7px 7px; margin:0 0 6px }
    .lim .lh { display:flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600 } .lim .lh span { flex:1; min-width:0; overflow-wrap:anywhere }
    .lim .lh button { flex:none; border:0; background:none; padding:0 5px; min-height:24px; min-width:24px; font-size:15px; line-height:1; color:var(--muted); cursor:pointer } .lim .lh button:hover { color:var(--ink) }
    .lim .lr { display:flex; align-items:center; gap:4px; margin-top:3px; font-size:12.5px } .lim .lr select { width:auto !important; flex:none; padding:4px 2px !important }
    .lim .lr input { flex:1 1 0; min-width:0; width:0 !important; padding:4px 6px !important } .lim .lr > span { flex:none; color:var(--muted); font-size:12px }
    .lim .lr.two { flex-wrap:wrap } .lim .lr.two select { flex:1 0 100% } .lim small:empty { display:none !important }
    .lim small { display:block; margin-top:4px; color:var(--muted); font-size:11.5px; line-height:1.35 }
    select.ladd { font-weight:600 !important; cursor:pointer; text-align:left; border-style:dashed !important }`;
  document.head.append(css);
  const box = (i, p, v, tip) => `<input type="number" step="any" inputmode="decimal" data-lim="${i}:${p}" value="${v ?? ""}" aria-label="${E(tip)}">`;
  const row = (l, i, o) => { const nm = o.name(l.k), u = o.unit(l.k);
    return `<div class="lim"><div class="lh"><span>${E(nm)}</span><button type="button" data-ldel="${i}" title="Remove this filter" aria-label="Remove the ${E(nm)} filter">×</button></div>
      <div class="lr${l.op === "in" ? " two" : ""}"><select data-lim="${i}:op" aria-label="${E(nm)}: at most, at least or between">${OPS.map(([k, t, tip]) => `<option value="${k}" title="${tip}"${k === l.op ? " selected" : ""}>${t}</option>`).join("")}</select>
      ${l.op === "in" ? box(i, "a", l.a, nm + ", from") + "<span>–</span>" + box(i, "b", l.b, nm + ", to") : box(i, "a", l.a, `${nm}, ${l.op === "le" ? "at most" : "at least"}`)}${u ? `<span>${E(u)}</span>` : ""}</div>
      <small data-lnote="${i}">${note(l, o)}</small></div>`; };
  const menu = (opts) => `<option value="">+ Add filter</option>${opts}`;
  const note = (l, o) => { const m = live1(l) ? o.missing(l.k) : 0; return m ? `${m.toLocaleString("en-US")} without this number ${m === 1 ? "is" : "are"} hidden too.` : ""; };
  // the pane is new elements after a rebuild: whatever had the focus gets it back, found by its id or data attributes
  const same = (e) => e && e !== document.body && (e.id ? "#" + CSS.escape(e.id) : Object.keys(e.dataset || {}).length ? e.tagName + Object.entries(e.dataset).map(([k, v]) => `[data-${k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}="${CSS.escape(v)}"]`).join("") : "");
  const focus = (e) => { if (e && e !== document.activeElement) e.focus({ preventScroll: true }); };
  const keep = (fn) => { const f = same(document.activeElement); fn(); if (f) focus(document.querySelector(f)); };
  // a press that ends an edit is still going on when "change" fires; a rebuild then would swallow its click
  let down = false; addEventListener("pointerdown", () => { down = true; }, true); ["pointerup", "pointercancel"].forEach((t) => addEventListener(t, () => { down = false; }, true));
  const later = (fn) => { const go = () => setTimeout(() => keep(fn)); if (!down) return go(); // after Tab has moved the focus, or after the click
    const end = () => { removeEventListener("pointerup", end, true); removeEventListener("pointercancel", end, true); go(); }; addEventListener("pointerup", end, true); addEventListener("pointercancel", end, true); };
  return {
    later, menu,
    on: (list) => list.filter(live1).length,
    pass: (list, r, get) => list.every((l) => !live1(l) || ok(l, get(r, l.k))),
    shape: (list) => list.map((l) => l.k + ":" + l.op).join(), // what the pane's rows look like; typing a number does not change it
    html: (list, o) => list.map((l, i) => row(l, i, o)).join("") + `<select class="ladd" data-ladd="" aria-label="Add a filter">${menu(o.opts)}</select>`,
    bind(root, list, o) {
      const all = (q) => root.querySelectorAll(q); let t = 0;
      const live = () => { clearTimeout(t); t = 0; o.live(); all("[data-lnote]").forEach((e) => { const l = list[+e.dataset.lnote]; e.textContent = l ? note(l, o) : ""; }); };
      const set = (el) => { const [i, p] = el.dataset.lim.split(":"), l = list[+i], v = p === "op" ? el.value : el.value === "" || !Number.isFinite(+el.value) ? null : +el.value, was = l && l[p]; if (l) l[p] = v; return !!l && was !== v; };
      all("input[data-lim]").forEach((el) => { // typing redraws the chart and never rebuilds the pane
        el.oninput = () => { if (set(el)) { clearTimeout(t); t = setTimeout(() => later(live), 250); } }; el.onchange = () => { if (set(el) || t) later(live); }; }); // the note may move what is below: not during a press
      all("select[data-lim]").forEach((el) => (el.onchange = () => { set(el); keep(o.redo); }));
      all("[data-ldel]").forEach((b) => (b.onclick = () => { const i = +b.dataset.ldel; clearTimeout(t); list.splice(i, 1); o.redo(); focus(document.querySelector(`[data-ldel="${Math.min(i, list.length - 1)}"]`) || document.querySelector("[data-ladd]")); }));
      const add = root.querySelector("[data-ladd]");
      if (add) add.onchange = () => { if (!add.value) return; list.push({ k: add.value, op: "le", a: null, b: null }); o.redo(); focus(document.querySelector(`[data-lim="${list.length - 1}:a"]`)); };
    },
  };
})();
