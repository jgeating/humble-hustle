// Pick a variable by typing, and say what every variable means (owner 2026-12-28).
//   VARPICK.use(fields, first)    the page's fields {key: [label, unit, get, short?]}: labels seen anywhere on the page get their tooltip
//   VARPICK.enhance(root)         every variable list in root (X, Y, colour, "Add filter") becomes a button that opens a searchable list. The
//                                 <select> stays in the page, hidden, as the one place the choice lives: choosing sets it and fires its "change".
//   VARPICK.info(key)             {tip, good, also} from glossary.js; good: 1 more is better, -1 less is better, 0 it depends
// A name on the page shows its tooltip when it is marked data-var="<key>", or when it is a table header, a row name or a tile name that reads
// exactly like a field's label. Words come from glossary.js only. Loaded after share.js; copied beside every page by sync.py.
"use strict";
window.VARPICK = (() => {
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const LIST = 'select#xs, select#ys, select#xk, select#yk, select#color, select.ladd', own = (o, k) => Object.hasOwn(o, k);
  let F = {}, LAB = new Map(), LIB = (window.SHARE && SHARE.lib) || "";
  const info = (k) => { const V = window.VARS || {}, v = own(V, `${LIB}.${k}`) ? V[`${LIB}.${k}`] : own(V, k) ? V[k] : null; return v ? { tip: v[0] || "", good: v[1] || 0, also: v[2] || "" } : { tip: "", good: 0, also: "" }; };
  const norm = (s) => String(s || "").replace(/[↑↓≈›]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  function use(fields, lib) { F = fields; if (lib) LIB = lib; LAB = new Map(); for (const [k, f] of Object.entries(F)) for (const t of [f[3] !== "plain" && f[3], f[0], `${f[0]}, ${f[1]}`]) if (t && norm(t).length > 1) LAB.set(norm(t), k); }
  // ---------- the look ----------
  const css = document.createElement("style");
  css.textContent = `.vp-b { flex:1 1 auto; min-width:0; width:100%; box-sizing:border-box; display:flex !important; align-items:center; gap:6px; text-align:left; min-height:30px; padding:5px 8px !important; border:1px solid var(--line); border-radius:7px; background:var(--soft); color:var(--ink); font:inherit; cursor:pointer } .vp-b span { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap } .vp-b::after { content:"▾"; color:var(--muted); font-size:11px } .vp-b:hover, .vp-b[aria-expanded=true] { border-color:var(--accent) }
    .vp-b.add { border-style:dashed !important; font-weight:600 } select.vp-s { display:none !important }
    .vp { position:fixed; z-index:95; display:flex; flex-direction:column; width:min(360px, calc(100vw - 16px)); max-height:min(520px, calc(100vh - 16px)); box-sizing:border-box; border:1px solid var(--line); border-radius:12px; background:var(--panel); color:var(--ink); box-shadow:0 12px 44px rgb(0 0 0/.3); font:13px/1.4 system-ui; overflow:hidden } .vp[hidden] { display:none !important }
    .vp input { flex:none; margin:10px 10px 6px; padding:8px 10px; font:14px system-ui; border:1px solid var(--line); border-radius:8px; background:var(--soft); color:var(--ink); min-width:0 } .vp .vl { overflow:auto; overscroll-behavior:contain; padding:0 6px 6px; min-height:80px }
    .vp .vg { position:sticky; top:0; background:var(--panel); padding:6px 6px 3px; font-size:11px; font-weight:650; color:var(--muted) } .vp .vo { display:flex; gap:8px; align-items:baseline; padding:5px 8px; border-radius:7px; cursor:pointer } .vp .vo b { font-weight:500; flex:1; min-width:0 } .vp .vo mark { background:none; color:var(--accent); font-weight:700 } .vp .vo small { color:var(--muted); font-size:11.5px; white-space:nowrap }
    .vp .vo.at { background:color-mix(in srgb, var(--accent) 15%, transparent) } .vp .vo[aria-selected=true] b { font-weight:700 } .vp .vd { flex:none; min-height:56px; padding:8px 12px 10px; border-top:1px solid var(--line); background:var(--soft); font-size:12.5px } .vp .vd b { display:block } .vp .vn { padding:14px; color:var(--muted) }
    .vt { position:fixed; z-index:99; max-width:300px; padding:8px 11px; border-radius:9px; border:1px solid var(--line); background:var(--panel); color:var(--ink); box-shadow:0 8px 28px rgb(0 0 0/.28); font:12.5px/1.4 system-ui; pointer-events:none; text-align:left; white-space:normal } .vt[hidden] { display:none !important } .vt b { display:block; margin-bottom:2px } .vt i { display:block; font-style:normal; color:var(--muted); margin-top:3px }
    [data-var] { cursor:help } th[data-var], th[data-k] { cursor:pointer }`;
  document.head.append(css);
  // ---------- searching ----------
  const words = (s) => norm(s).split(/[^\p{L}\p{N}²√]+/u).filter(Boolean);
  function rank(q, o) { // lower first; null = no match
    const l = norm(o.label), k = o.key.toLowerCase(), i = o.info;
    if (l === q || norm(o.short) === q) return 0; if (l.startsWith(q)) return 1; if (norm(o.short).startsWith(q) || k.replace(/_/g, " ").startsWith(q)) return 2;
    const ws = [...words(o.label), ...words(o.short)], as = words(i.also), qs = q.split(" ").filter(Boolean), every = (f) => qs.every(f);
    if (every((t) => ws.some((w) => w.startsWith(t)))) return 3; if (every((t) => [...ws, ...as].some((w) => w.startsWith(t)))) return 4;
    if (q.length > 1 && every((t) => l.includes(t) || norm(i.also).includes(t))) return 5; if (q.length > 2 && every((t) => norm(i.tip + " " + o.label).includes(t))) return 6; return null;
  }
  const keyOf = (v) => v.replace(/^n:/, "");
  const said = (t) => { const W = window.WORDS || {}, k = norm(t); return own(W, k) ? W[k] : ""; }; // choices and headings that are not numbers
  const optOf = (o) => { const key = keyOf(o.value), sel = o.closest("select"), f = own(F, key) && (key !== o.value || !sel || sel.id !== "color") ? F[key] : null, m = o.textContent.match(/^(.*?)(?: \(([\d,]+)\))?$/); return { v: o.value, key, label: f ? f[0] : m[1], unit: f ? f[1] : "", n: m[2] ? (+m[2].replace(/,/g, "")).toLocaleString("en-US") : "", short: (f && f[3] !== "plain" && f[3]) || "", info: f ? info(key) : { tip: o.title || said(m[1]), good: 0, also: "" } }; };
  // ---------- the list ----------
  const box = document.createElement("div"); box.className = "vp"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Choose a variable");
  box.innerHTML = `<input type="search" role="combobox" aria-expanded="true" aria-controls="vp-l" autocomplete="off" spellcheck="false" placeholder="Type to find a variable" aria-label="Find a variable"><div class="vl" id="vp-l" role="listbox" aria-label="Variables"></div><div class="vd"></div>`;
  const inp = box.children[0], list = box.children[1], desc = box.children[2]; let cur = null, btn = null, G = [], shown = [], at = -1;
  const mark = (t, q) => { const i = q ? t.toLowerCase().indexOf(q) : -1; return i < 0 ? E(t) : E(t.slice(0, i)) + `<mark>${E(t.slice(i, i + q.length))}</mark>` + E(t.slice(i + q.length)); };
  const say = (o) => { desc.innerHTML = o ? `<b>${E(o.label)}${o.unit ? `, ${E(o.unit)}` : ""}</b>${E(o.info.tip) || (own(F, o.key) ? "No description yet." : "")}` : "Point at a variable to read what it means."; };
  const move = (i, scroll) => { list.querySelectorAll(".at").forEach((x) => x.classList.remove("at")); at = i; const e = list.querySelector(`[data-i="${i}"]`); if (e) { e.classList.add("at"); inp.setAttribute("aria-activedescendant", e.id); if (scroll) e.scrollIntoView({ block: "nearest" }); } say(shown[i]); };
  function fill() {
    const q = norm(inp.value); shown = []; let h = "";
    const row = (o) => `<div class="vo" role="option" id="vp-${shown.push(o) - 1}" data-i="${shown.length - 1}" aria-selected="${o.v === cur.value}"><b>${mark(o.label, q)}${o.unit ? ` <small>${E(o.unit)}</small>` : ""}</b><small>${o.n}</small></div>`;
    if (!q) for (const [g, os] of G) h += (g ? `<div class="vg">${E(g)}</div>` : "") + os.map(row).join("");
    else h = G.flatMap(([, os]) => os).map((o, i) => [rank(q, o), i, o]).filter((x) => x[0] != null).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => row(x[2])).join("");
    list.innerHTML = h || `<div class="vn">No variable matches “${E(inp.value)}”.</div>`; list.scrollTop = 0; const i = q ? 0 : shown.findIndex((o) => o.v === cur.value); move(shown.length ? Math.max(0, i) : -1, !q);
  }
  const shut = (back) => { if (box.hidden) return; box.hidden = true; if (btn && btn.isConnected) { btn.setAttribute("aria-expanded", "false"); if (back) btn.focus({ preventScroll: true }); } cur = null; };
  function open(sel, from) {
    cur = sel; btn = sel._vb; G = []; for (const c of sel.children) { const os = (c.tagName === "OPTGROUP" ? [...c.children] : [c]).filter((o) => o.value !== ""); if (os.length) G.push([c.tagName === "OPTGROUP" ? c.label : "", os.map(optOf)]); }
    box.hidden = false; btn && btn.setAttribute("aria-expanded", "true"); inp.value = ""; fill();
    const r = (from || btn).getBoundingClientRect(), w = box.offsetWidth, h = box.offsetHeight; box.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px"; box.style.top = Math.max(8, r.bottom + 4 + h > innerHeight - 8 ? (r.top - h - 4 > 8 ? r.top - h - 4 : innerHeight - h - 8) : r.bottom + 4) + "px"; hush(); inp.focus({ preventScroll: true });
  }
  const choose = (i) => { const o = shown[i], s = cur; if (!o || !s) return; const id = s.id; shut(true); if (s.value !== o.v || s.classList.contains("ladd")) { s.value = o.v; s.dispatchEvent(new Event("change", { bubbles: true })); } if (id) document.getElementById(id + "-b")?.focus({ preventScroll: true }); };
  inp.oninput = fill;
  inp.onkeydown = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (shown.length) move((at + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length, true); } else if (e.key === "Enter") { e.preventDefault(); choose(at); } else if (e.key === "Escape") { e.stopPropagation(); shut(true); } else if (e.key === "Tab") shut(true); };
  list.onmousemove = (e) => { const o = e.target.closest(".vo"); if (o && +o.dataset.i !== at) move(+o.dataset.i); }; list.onclick = (e) => { const o = e.target.closest(".vo"); if (o) choose(+o.dataset.i); };
  document.addEventListener("pointerdown", (e) => { if (!box.hidden && !box.contains(e.target) && !(btn && btn.contains(e.target))) shut(); }, true); addEventListener("resize", () => shut());
  function enhance(root) {
    (root || document).querySelectorAll(LIST).forEach((s) => { if (s._vb && s._vb.isConnected) return;
      const add = s.classList.contains("ladd"), b = document.createElement("button"); b.type = "button"; b.className = "vp-b" + (add ? " add" : ""); if (s.id) b.id = s.id + "-b"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false");
      const name = add ? "Add a filter" : { xs: "X axis", xk: "X axis", ys: "Y axis", yk: "Y axis", color: "Colour" }[s.id] || "Variable", sp = document.createElement("span"); b.append(sp);
      const paint = () => { const o = s.selectedOptions[0], x = o && optOf(o), t = add ? "+ Add filter" : x ? x.label : "Choose"; if (sp.textContent !== t) sp.textContent = t; b.setAttribute("aria-label", add ? name : `${name}: ${t}`); if (!add && x && own(F, x.key)) b.dataset.var = x.key; else delete b.dataset.var; };
      s.classList.add("vp-s"); s.tabIndex = -1; s._vb = b; s.after(b); paint(); new MutationObserver(paint).observe(s, { childList: true }); s.addEventListener("change", paint);
      b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if (!box.hidden && cur === s) shut(true); else open(s); }; });
  }
  // ---------- what a variable means, on hover or keyboard focus ----------
  const tip = document.createElement("div"); tip.className = "vt"; tip.hidden = true; tip.setAttribute("role", "tooltip"); let on = null, t = 0;
  const hush = () => { clearTimeout(t); on = null; tip.hidden = true; };
  const first = (e) => { for (const n of e.childNodes) if (n.textContent.trim()) return n.textContent; return ""; };
  const keyAt = (e) => { if (!e || !e.closest) return null; const m = e.closest("[data-var]"); if (m) return [m, m.dataset.var];
    const c = e.closest("th, dt, .tile .l, .lim .lh span, td:first-child"); if (!c || c.closest("tbody") && c.matches("#tbl td, #vt td")) return null; if (c.dataset.k && own(F, c.dataset.k)) return [c, c.dataset.k];
    const k = LAB.get(norm(c.textContent)) || LAB.get(norm(first(c))); return k ? [c, k] : said(c.textContent) ? [c, "=" + c.textContent] : null; };
  const html = (k) => { if (k[0] === "=") return `<b>${E(k.slice(1).replace(/[↑↓]/g, "").trim())}</b>${E(said(k.slice(1)))}`; const f = own(F, k) ? F[k] : null, i = info(k); if (!f || !i.tip) return ""; return `<b>${E(f[0])}${f[1] ? `, ${E(f[1])}` : ""}</b>${E(i.tip)}${i.good ? `<i>${i.good > 0 ? "Higher" : "Lower"} is better.</i>` : ""}`; };
  function show(el, k, x, y) { const h = html(k); if (!h) return hush(); on = el; const top = el.closest("dialog[open]") || document.body; if (tip.parentNode !== top) top.append(tip); tip.innerHTML = h; tip.hidden = false; const r = el.getBoundingClientRect(), w = tip.offsetWidth, g = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, x ?? r.left)) + "px"; tip.style.top = (r.bottom + g + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - g - 6)) + "px"; }
  document.addEventListener("mouseover", (e) => { if (box.contains(e.target)) return; const a = keyAt(e.target); if (!a) return hush(); if (a[0] === on) return; hush(); on = a[0]; if (a[0].title && LAB.has(norm(a[0].title))) a[0].removeAttribute("title"); if (!a[0].dataset.var && !a[0].dataset.k) a[0].style.cursor = "help"; t = setTimeout(() => a[0].isConnected && show(a[0], a[1], e.clientX - 10), 220); });
  document.addEventListener("focusin", (e) => { const a = e.target.matches && e.target.matches(":focus-visible[data-var]") ? keyAt(e.target) : null; if (a && box.hidden) show(a[0], a[1]); }); document.addEventListener("focusout", hush); addEventListener("scroll", hush, true); document.addEventListener("pointerdown", hush, true);
  document.body.append(box, tip);
  return { use, enhance, info, open: (id, from) => { const s = document.getElementById(id); if (s) { if (!s._vb) enhance(s.parentNode); open(s, from); } } };
})();
