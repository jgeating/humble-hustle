// Who is looking: one switch in the page header, remembered across every library (owner 2026-12-22). It changes only the
// order records come in (plot picks, card strip, gallery, table), never what is shown.
//   explore  the best known makers first                          r.fame (common/renown.py)
//   buy      the easiest to get first: card, distributor, quote;  ROLE.buy(r), set by the page; ties go to the best known
//            a listed price counts, what nobody can order comes last
//   design   the most published numbers first                     r.derived.n_fields; ties go to the best known
// Beside it a Sort menu (owner 2026-12-22: never alphabetical by default, but possible): the role's order, or company size,
// units shipped, price, name. It lasts for the visit only. The plot's picks always follow the role.
// Loaded before scatter.js / app.js. A page calls ROLE.menu(rows) once its records are in (the vendor and shop lists do not:
// their table headers sort). A page sets ROLE.facts (r -> the company's facts from meta.companies), ROLE.buy (r -> 0..10) and ROLE.changed (what to redraw).
"use strict";
window.ROLE = (() => {
  const K = "hh-role-ui", LIST = { explore: ["Exploring", "Best known first", "best known"], buy: ["Buying", "Easiest to buy first", "easiest to buy"], design: ["Designing", "Most data first", "best documented"] };
  let now = "explore"; try { const v = localStorage.getItem(K); if (LIST[v]) now = v; } catch (e) {}
  let by = "";
  const money = (r) => { const m = (R.facts(r) || {}).money || []; return m.length ? Math.max(...m.map((x) => x[1])) : null; };
  // key: [menu words, words over the cards, value, 1 = low first / -1 = high first]
  const SORT = { "": null, size: ["Company value", "Biggest company first", money, -1], units: ["Units shipped", "Most units shipped first", (r) => (R.facts(r) || {}).units ?? null, -1],
    price: ["Price, low first", "Cheapest first", (r) => r.price_usd ?? r.price_usd_m ?? null, 1], name: ["Name, A to Z", "A to Z", (r) => `${r.vendor || r.supplier || ""} ${r.name || r.part_number || ""}`.toLowerCase(), 1] };
  const cmp = (a, b) => { const [, , f, d] = SORT[by], x = f(a), y = f(b); return x == null || y == null ? (x == null) - (y == null) : (x < y ? -1 : x > y ? 1 : 0) * d; };
  const R = { buy: () => 0, facts: () => null, changed: () => {}, get now() { return now; }, get label() { return by ? SORT[by][1] : LIST[now][1]; }, get key() { return now + by; }, get what() { return LIST[now][2]; },
    // one number per record, higher first; fame (0-100) always settles ties. rank (0, 1, 2 ..., set by a library's builder) splits
    // the "best known" and "most data" orders into groups: air tires before solid ones, whoever makes them
    score: (r) => (r.fame || 0) - (now === "buy" ? 0 : (now === "design" ? 1e6 : 1000) * (r.rank || 0)) + (now === "buy" ? 1000 * R.buy(r) : now === "design" ? 1000 * ((r.derived || {}).n_fields || 0) : 0),
    order: (a, b) => (by && cmp(a, b)) || R.score(b) - R.score(a),
    // for cards: the same order with the makers mixed, so one maker's 100 variants never fill the first screens; each further
    // record of a maker counts 6 points less. then(a, b) settles ties
    mix: (rows, then = () => 0) => { if (by) return rows.slice().sort((a, b) => R.order(a, b) || then(a, b)); const n = new Map(), base = rows.map((r) => [r, R.score(r)]).sort((a, b) => b[1] - a[1] || then(a[0], b[0]));
      base.forEach((e) => { const k = e[0].co || e[0].vendor || e[0].supplier; const c = n.get(k) || 0; n.set(k, c + 1); e[1] -= 6 * c; });
      return base.sort((a, b) => b[1] - a[1]).map((e) => e[0]); },
    menu: (rows) => { if (el.querySelector("select")) return; const s = document.createElement("select"); s.setAttribute("aria-label", "Sort by"); s.title = "Sort by";
      s.innerHTML = `<option value="">Sort: by role</option>` + Object.entries(SORT).filter(([k, v]) => k && (k === "name" || rows.some((r) => v[2](r) != null))).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("");
      s.onchange = () => { by = s.value; R.changed(); }; el.append(s); R.sel = s; } };
  const el = document.createElement("div"); el.className = "role"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "What are you doing? Changes the order");
  // for a shared view (share.js): the order in use, and setting it for this visit only: the reader's own choice stays remembered
  R.state = () => by; R.set = (n, o) => { now = Object.hasOwn(LIST, n) ? n : "explore"; by = o && Object.hasOwn(SORT, o) && (!R.sel || [...R.sel.options].some((x) => x.value === o)) ? o : ""; paint(); };
  const paint = () => { const s = R.sel; el.innerHTML = `<span>I'm</span>` + Object.entries(LIST).map(([k, [n, t]]) => `<button type="button" data-role="${k}" class="${k === now ? "on" : ""}" aria-pressed="${k === now}" title="${t}">${n}</button>`).join(""); if (s) { s.value = by; el.append(s); } };
  el.onclick = (e) => { const b = e.target.closest("[data-role]"); if (!b || b.dataset.role === now) return; now = b.dataset.role; by = ""; try { localStorage.setItem(K, now); } catch (x) {} paint(); R.changed(); };
  paint(); const at = document.getElementById("stamp"); if (at) at.before(el);
  const css = document.createElement("style"); css.textContent = `.role { display:inline-flex; align-items:center; gap:2px; font-size:12.5px; color:var(--muted); margin-left:auto } .role span { margin-right:6px } .role + #stamp { margin-left:0 } @media (min-width: 861px) { .role { flex:none } #stamp { min-width:0; overflow:hidden; white-space:nowrap; text-overflow:clip } header:has(#stamp) { flex-wrap:nowrap } }
    .role button { font:600 12.5px system-ui; border:1px solid var(--line); background:var(--panel); color:var(--muted); padding:4px 10px; cursor:pointer; min-height:0; border-radius:0; margin-left:-1px }
    .role button:first-of-type { border-radius:8px 0 0 8px } .role button:last-of-type { border-radius:0 8px 8px 0 } .role select { font:600 12.5px system-ui; margin-left:8px; padding:4px 6px; border:1px solid var(--line); border-radius:8px; background:var(--panel); color:var(--ink); max-width:150px; min-height:0; width:auto } .role button.on { background:var(--accent); color:light-dark(#fff,#0f1a18); border-color:var(--accent) }
    @media (max-width: 760px) { .role { order:1; margin-left:0; width:100%; flex-wrap:wrap; row-gap:6px } .role > span { display:none } .role select { margin:0; max-width:none; flex:1 0 100% } .role button { flex:1; padding:8px 6px }
      header:has(.role), .hb-framed .hb-appbar:has(.role), .hb-framed .hb-apphead:has(.role) { flex-wrap:wrap; padding-left:0 !important } /* the name beside the site's menu button, everything else below it at full width */
      header:has(.role) h1 { flex:1 1 0; display:flex; align-items:center; gap:.3em; min-height:52px } .hb-framed header:has(.role) h1 { padding-left:52px } }`;
  document.head.append(css);
  // the count line drops its date, then its makers, when the bar has no room for all of it (never cut mid-word)
  window.setStamp = (t) => { const e = document.getElementById("stamp"), a = t.split(" · "); if (!e) return; e.title = t;
    e.innerHTML = a.map((x, i) => `<span class="${i === 0 ? "" : i === a.length - 1 ? "dt" : "md"}">${i ? " · " : ""}${x.replace(/</g, "&lt;")}</span>`).join(""); fitStamp(); };
  const fitStamp = () => { const e = document.getElementById("stamp"); if (!e) return; const q = (c) => e.querySelectorAll(c); q("span").forEach((x) => (x.hidden = false));
    for (const c of [".dt", ".md", ""]) { if (e.scrollWidth <= e.clientWidth + 1 && hd.scrollWidth <= hd.clientWidth + 1) return; q(c || "span").forEach((x) => (x.hidden = true)); } };
  const hd = document.getElementById("stamp") && document.getElementById("stamp").closest("header");
  if (hd) { // fitted again when the bar or anything in it changes size: the Sort menu and the site's Reset button arrive later
    const ro = new ResizeObserver(fitStamp), watch = () => { ro.observe(hd); for (const c of hd.children) if (c.id !== "stamp") ro.observe(c); fitStamp(); };
    watch(); new MutationObserver(watch).observe(hd, { childList: true }); }
  return R;
})();
