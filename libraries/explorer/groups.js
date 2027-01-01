// Families and companies: the same page with one mark, card or row per series or per maker instead of per product
// (owner 2026-12-30). The filters still work on products; a group is what is left of a series or a company after them.
//   S.lv  "item" | "fam" | "co"   what one mark stands for         S.grp  the open group's name
//   GS    the order per level: companies open on yearly revenue, families on the best known maker
// Where a group sits on the chart is its middle product (the median of each axis); opening it shows all its products.
// Company facts come from meta.companies (common/renown.py): f.rev the company's own revenue, f.grev the parent's.
// Loaded after families.js and before app.js, which calls GRP from draw(), route() and the shared view; detail() in panels.js.
"use strict";
S.lv = "item"; S.grp = null;
const GS = { co: "rev", fam: "fame" };
let FILES = null; // {company: id} of those with a file on the actuator companies page
const GRP = (() => {
  const N = (n) => n.toLocaleString("en-US"), on = () => S.lv !== "item" && !!TAB[S.tab];
  const factsOf = (r) => ROLE.facts(r) || {}, coOf = (r) => r.co || r.vendor, keyOf = (r) => (S.lv === "co" ? coOf(r) : familyOf(r));
  const med = (a) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const vals = (g, k) => { const f = FT()[k][2], o = []; for (const r of g.rs) { const v = f(r); if (typeof v === "number" && v > 0) o.push(v); } return o; };
  const span = (g, k) => { const c = g.sp || (g.sp = {}); if (!(k in c)) { const v = vals(g, k); c[k] = v.length ? { m: med(v), lo: Math.min(...v), hi: Math.max(...v), n: v.length } : null; } return c[k]; };
  const word = () => (S.lv === "co" ? ["company", "companies"] : ["family", "families"]);
  // ---------- the groups of the rows the filters let through ----------
  let memo = null;
  function groups(rs) {
    if (memo && memo.rs === rs && memo.lv === S.lv && memo.role === ROLE.key && memo.img === S.img && memo.est === S.useEst) return memo.list;
    const by = new Map(); for (const r of rs) { const k = keyOf(r), g = by.get(k) || by.set(k, { k, rs: [] }).get(k); g.rs.push(r); }
    const list = [...by.values()]; for (const g of list) { g.rs.sort(ROLE.order); g.lead = g.rs.find((r) => imgOf(r)) || g.rs[0]; g.co = coOf(g.rs[0]); g.f = factsOf(g.rs[0]); g.nf = S.lv === "co" ? new Set(g.rs.map(familyOf)).size : 1; g.fame = Math.max(...g.rs.map((r) => r.fame || 0)); }
    memo = { rs, lv: S.lv, role: ROLE.key, img: S.img, est: S.useEst, list }; return list;
  }
  // ---------- the order ----------
  const SORTS = { // key: [menu words, value, -1 high first, only companies]
    rev: ["Yearly revenue", (g) => (g.f.rev || [])[0] ?? null, -1], units: ["Units sold", (g) => g.f.units ?? null, -1], people: ["People", (g) => g.f.employees ?? null, -1],
    fame: ["Best known", (g) => g.fame, -1], n: ["Number of products", (g) => g.rs.length, -1], price: ["Lowest price", (g) => (span(g, "price_usd") || {}).lo ?? null, 1], name: ["Name, A to Z", (g) => g.k.toLowerCase(), 1] };
  const tier = (g) => ((g.f.rev || [])[0] ? 0 : (g.f.grev || [])[0] ? 1 : 2); // own revenue, only the parent's, none
  const pval = (s, g) => (s.startsWith("f:") ? (span(g, s.slice(2)) || {}).m ?? null : SORTS[s][1](g));
  function order(list) {
    const cur = GS[S.lv], k = cur.replace(/^-/, ""), flip = cur[0] === "-" ? -1 : 1, d = (k.startsWith("f:") ? -1 : SORTS[k][2]) * flip;
    const hits = FIND && FIND.asked, H = (g) => (hits ? (g.rs.some((r) => FIND.hit(r)) ? 0 : 1) : 0);
    return list.map((g) => [H(g), k === "rev" ? tier(g) : 0, pval(k, g) ?? (k === "rev" ? (g.f.grev || [])[0] ?? null : null), g]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || (a[2] == null) - (b[2] == null) || (a[2] < b[2] ? -d : a[2] > b[2] ? d : 0) || b[3].fame - a[3].fame || b[3].rs.length - a[3].rs.length || a[3].k.localeCompare(b[3].k)).map((e) => e[3]);
  }
  // ---------- words ----------
  const BASIS = { reported: "", press: "press figure", estimate: "outside estimate", band: "a range, not an exact figure" };
  const between = (a, b) => { const x = a.split(" "), y = b.split(" "); return x[1] === y[1] ? `${x[0]} to ${y[0].slice(1)} ${x[1]}` : `${a} to ${b}`; };
  const money = (r) => (r[3] && r[4] && r[4] / r[3] > 1.1 ? between(_big(r[3]), _big(r[4])) : r[3] && !r[4] ? `At least ${_big(r[3])}` : r[4] && !r[3] ? `Under ${_big(r[4])}` : _big(r[0]));
  const sold = (f) => esc(f.units_say || (f.units_cum ? "sold in all" : "sold a year"));
  const revShort = (f) => (f.rev ? `${money(f.rev)} a year${/forecast|expected/.test(f.rev[6] || "") ? ", forecast" : ""}` : f.grev ? `Parent: ${money(f.grev)} a year` : "Revenue not published");
  const revLong = (f) => { const r = f.rev || f.grev; if (!r) return ""; return `${money(r)}${r[1] ? ` in ${r[1]}` : ""}${f.rev ? (r[6] ? `, ${esc(r[6])}` : "") : `, all of ${esc(r[6] || f.parent || "its parent")}`}${BASIS[r[2]] ? `, ${BASIS[r[2]]}` : ""}`; };
  const unitsLong = (f) => (f.units ? `${N(f.units)} ${esc(f.units_what || "units")}` : "");
  const rng = (g, k, u = 1) => { const s = span(g, k); if (!s) return ""; const t = u && FT()[k][1] ? " " + FT()[k][1] : ""; return s.lo === s.hi ? fmt(s.m) + t : `${fmt(s.lo)} to ${fmt(s.hi)}${t}`; };
  // ---------- the bar over the centre ----------
  function bar() {
    const el = $("lvl"); if (!el) return; const list = on() ? groups(rows()) : null, cur = on() ? GS[S.lv].replace(/^-/, "") : "";
    const has = (k) => k === "name" || k === "n" || k === "fame" || list.some((g) => SORTS[k][1](g) != null);
    const sig = [S.tab, S.lv, on() ? GS[S.lv] : "", on() ? list.length : rows().length, on() ? N(list.filter((g) => tier(g) === 0).length) : ""].join(); if (bar.sig === sig && el.firstChild) return; bar.sig = sig;
    el.innerHTML = `<div class="lv" role="group" aria-label="What each mark, card and row stands for"><button type="button" data-lv="item">${S.tab === "motors" ? "Motors" : "Actuators"}</button><button type="button" data-lv="fam">Families</button><button type="button" data-lv="co">Companies</button></div>`
      + (on() ? `<label class="lvs">Sort by <select id="gsort">${Object.entries(SORTS).filter(([k]) => has(k)).map(([k, s]) => `<option value="${k}"${k === cur ? " selected" : ""}>${s[0]}</option>`).join("")}${cur.startsWith("f:") ? `<option value="${cur}" selected>${FT()[cur.slice(2)][0]}</option>` : ""}</select></label><span class="lvn">${N(list.length)} ${word()[list.length === 1 ? 0 : 1]}${S.lv === "co" ? `, ${N(list.filter((g) => tier(g) === 0).length)} with a published revenue` : ""}<span id="lvb"></span></span>` : "");
    el.querySelectorAll("[data-lv]").forEach((b) => { const x = b.dataset.lv === S.lv; b.classList.toggle("on", x); b.setAttribute("aria-pressed", x); b.onclick = () => level(b.dataset.lv); });
    const s = $("gsort"); if (s) s.onchange = () => { GS[S.lv] = s.value; S.picks = S.want = null; render(true); };
    if (ROLE.sel) ROLE.sel.hidden = on(); // one order at a time: the bar's own while groups are shown
  }
  function level(lv) { if (S.lv === lv) return; S.lv = lv; S.grp = null; S.sel = null; S.picks = S.want = null; S.tbl = S.gal = null; render(); }
  function open(k) { S.grp = k; S.sel = null; panes(); detail(null); draw(); }
  // ---------- plot: one point per group, at its middle product ----------
  function pts(rs, xk, yk, ck) {
    const F = FT(), cat = !ck, out = []; let i = 0; const rank = new Map(order(groups(rs)).map((g) => [g, i++]));
    for (const [g, at] of rank) { const both = g.rs.filter((r) => F[xk][2](r) > 0 && F[yk][2](r) > 0); if (!both.length) continue; const x = { m: med(both.map((r) => F[xk][2](r))) }, y = { m: med(both.map((r) => F[yk][2](r))) }; /* only products that state both */ const cv = ck ? (span(g, ck) || {}).m ?? null : undefined, n = new Map(); let c = null, best = 0;
      if (cat) for (const r of g.rs) { const col = colorOf(r), m = (n.get(col) || 0) + 1; n.set(col, m); if (m > best) { best = m; c = col; } } else c = csColor(S.cs, cv) || cssv("--none"); // the commonest kind gives the colour
      out.push({ r: g.lead, g, at, x: x.m, y: y.m, c, cv, est: [xk, yk].filter((k) => both.every((r) => isEst(r, k))) }); }
    drawn = out.length; return out;
  }
  let drawn = 0;
  const members = () => { if (!on() || !S.grp) return []; const g = groups(rows()).find((x) => x.k === S.grp); return g ? g.rs : []; };
  const label = (p) => (p.g ? p.g.k.replace(/ \(.*/, "").split(/\s+/).reduce((a, w) => (a && (a + " " + w).length > 22 ? a : a ? a + " " + w : w), "") : shortName(p.r.vendor));
  function tip(p, xk, yk, ck) {
    const g = p.g, ks = [...new Set([yk, xk, ck, "price_usd"].filter(Boolean))], row = (k) => { const t = rng(g, k); return t ? `<dt>${FT()[k][3]}</dt><dd>${t}</dd>` : ""; }, im = imgOf(g.lead);
    return `${im ? `<img src="${esc(im)}" alt="">` : ""}<div class="tt"><b>${esc(g.k)}</b><span class="v">${N(g.rs.length)} ${S.tab === "motors" ? "motor" : "actuator"}${g.rs.length === 1 ? "" : "s"}${S.lv === "co" ? ` · ${revShort(g.f)}` : ` · ${esc(g.co)}`}</span><dl class="kv">${ks.map(row).join("")}</dl></div>`;
  }
  // ---------- gallery and table ----------
  const cls = (g) => (FIND && FIND.asked && !g.rs.some((r) => FIND.hit(r)) ? " sl-dim" : "") + (FIND && FIND.size && g.rs.every((r) => FIND.has(r)) ? " sl-pick" : "") + (S.grp === g.k ? " on" : "");
  const HEAD = ["Largest yearly revenue first", "Only the parent company publishes a revenue", "No published revenue found, best known first"];
  const click = (g, e) => { if (!g) return; if (FIND && e.shiftKey) { const seen = new Set(); let done = false; for (const r of g.rs) { const v = S.lv === "co" ? r.vendor : g.k; if (!seen.has(v)) { seen.add(v); done = FIND.shift(r, e, S.lv === "co" ? "c" : "f") || done; } } if (done) return; } open(g.k); };
  function gallery(rs) {
    const el = $("agal"), { xk, yk } = axes(), L = order(groups(rs)), y = el.dataset.lv === S.lv + GS[S.lv] ? el.scrollTop : 0, F = FT(), byRev = S.lv === "co" && GS.co === "rev"; S.gal = null; el.onscroll = null; el.dataset.lv = S.lv + GS[S.lv];
    const card = (g, i) => `<button type="button" class="agc grp${cls(g)}" data-gg="${i}" data-nopic>${thumb(g.lead, "agp")}<b>${esc(g.k)}</b>${S.lv === "co" ? `<span class="rv${g.f.rev ? "" : " muted"}">${revShort(g.f)}</span>${g.f.units ? `<span title="${esc(unitsLong(g.f))}">${N(g.f.units)} ${sold(g.f)}</span>` : ""}` : `<span>${esc(g.co)}</span>`}`
      + `<span class="muted">${N(g.rs.length)} ${S.tab === "motors" ? "motor" : "actuator"}${g.rs.length === 1 ? "" : "s"}${g.nf > 1 ? `, ${N(g.nf)} families` : ""}</span>${[yk, xk].map((k) => { const t = rng(g, k); return t ? `<span class="muted" title="${esc(F[k][0])}">${F[k][3]} ${t}</span>` : ""; }).join("")}</button>`;
    let h = "", last = -1; L.forEach((g, i) => { const t = byRev && !(FIND && FIND.asked) ? tier(g) : 0; if (byRev && t !== last) { h += `${last >= 0 ? "</div>" : ""}<div class="agn">${HEAD[t]}</div><div class="agg">`; last = t; } else if (!i) h += `<div class="agg">`; h += card(g, i); });
    el.innerHTML = h ? h + "</div>" : `<div class="agn">Nothing left: the filters hide every product.</div>`; el.scrollTop = y;
    el.onclick = (e) => { if (!on()) return; const b = e.target.closest("[data-gg]"); if (b) click(L[+b.dataset.gg], e); };
  }
  const COLS = () => [...(S.lv === "co" ? ["rev", "units", "people"] : ["co"]), "n", ...T().cols.filter((k) => FT()[k] && k !== "n_fields" && k !== "risk").slice(0, 9)];
  const CLAB = { rev: "Revenue a year", units: "Units sold", people: "People", n: "Products", co: "Company" };
  function table(rs) {
    const L = order(groups(rs)), tb = $("tbl"), pane = $("tablepane"), cols = COLS(), k0 = GS[S.lv].replace(/^-/, ""), up = GS[S.lv][0] === "-", y = tb.dataset.lv === S.lv + GS[S.lv] ? pane.scrollTop : 0; S.tbl = null; pane.onscroll = null; tb.dataset.lv = S.lv + GS[S.lv];
    const kk = (c) => (CLAB[c] ? c : "f:" + c), arrow = (k) => { if (k !== k0) return ""; const d = (k.startsWith("f:") ? -1 : SORTS[k][2]) * (up ? -1 : 1); return d < 0 ? " ↓" : " ↑"; };
    const cell = (g, c) => { if (c === "co") return `<td class="nm">${esc(g.co)}</td>`; if (c === "n") return `<td class="n">${N(g.rs.length)}</td>`; if (c === "people") return `<td class="n">${g.f.employees ? N(g.f.employees) : "—"}</td>`;
      if (c === "rev") return `<td class="n${g.f.rev ? "" : " est"}" title="${revLong(g.f)}">${g.f.rev ? money(g.f.rev) : g.f.grev ? `parent ${money(g.f.grev)}` : "—"}</td>`;
      if (c === "units") return `<td class="n" title="${unitsLong(g.f)}">${g.f.units ? N(g.f.units) + (g.f.units_say || g.f.units_cum ? " " + (g.f.units_say || "in all").replace(" a year", "") : "") : "—"}</td>`;
      const s = span(g, c); return `<td class="n" title="${s ? `middle of ${N(s.n)}, from ${rng(g, c)}` : "not stated"}">${s ? fmt(s.m) : "—"}</td>`; };
    tb.innerHTML = `<thead><tr><th data-g=""></th><th data-g="name">${S.lv === "co" ? "Company" : "Family"}${arrow("name")}</th>${cols.map((c) => `<th${c === "co" ? "" : ` class="n" data-g="${kk(c)}"`}${CLAB[c] ? "" : ' title="The middle value of its products"'}>${CLAB[c] || FT()[c][3]}${arrow(kk(c))}</th>`).join("")}</tr></thead><tbody>${L.map((g, i) => `<tr data-gg="${i}" data-nopic class="${cls(g).replace(" on", " sel").trim()}"><td class="th">${thumb(g.lead)}</td><td class="nm">${esc(g.k)}</td>${cols.map((c) => cell(g, c)).join("")}</tr>`).join("")}</tbody>`;
    pane.scrollTop = y;
    tb.onclick = (e) => { const th = e.target.closest("th"), tr = e.target.closest("tbody tr"); if (th) { const k = th.dataset.g; if (!k) return; GS[S.lv] = k === k0 && !up ? "-" + k : k; bar.sig = null; draw(); return; } if (tr) click(L[+tr.dataset.gg], e); };
    fitTable(tb, pane, { drop: cols.map((c, i) => i + 2).filter((i) => i > (S.lv === "co" ? 5 : 4)).reverse(), keep: (i) => i > 1 && kk(cols[i - 2]) === k0 });
  }
  // ---------- the open group, in the right pane ----------
  function panel() {
    const el = $("detail"), g = groups(rows()).find((x) => x.k === S.grp); if (!g) { S.grp = null; return false; }
    const f = g.f, t = T(), one = S.tab === "motors" ? "motor" : "actuator", src = (u) => (u ? " " + link(u, "Source ↗") : ""), r = f.rev || f.grev, F = FT();
    const kv = [["Revenue", r ? revLong(f) + src(r[5]) : S.lv === "co" ? "not published, as far as we found" : ""], ["Sold", f.units ? unitsLong(f) + src(f.units_url) : S.lv === "co" ? "not published, as far as we found" : ""], ...(f.units2 ? [["Also", `${N(f.units2[0])} ${esc(f.units2[1])}${src(f.units2[2])}`]] : []), ["People", f.employees ? N(f.employees) : ""], ["Founded", f.founded || ""], ["Owned by", f.parent ? esc(f.parent) : ""], ["From", f.country ? esc(ccName(f.country)) : ""], ["Stock market", f.listed ? (f.listed === true ? "listed" : esc(f.listed)) : ""]].filter((x) => x[1]);
    const fams = S.lv === "co" ? [...g.rs.reduce((m, x) => m.set(familyOf(x), (m.get(familyOf(x)) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]) : [];
    const { xk, yk } = axes(), ks = [...new Set([yk, xk, ...t.tiles.map((x) => x[0]), "price_usd"])].filter((k) => F[k]).slice(0, 9);
    el.innerHTML = `<div class="dbar"><button class="tg" id="gBack">← Filters</button><span style="flex:1"></span>${S.lv === "fam" ? `<button class="tg" data-goco="1">See the company</button>` : ""}<button class="tg" id="gCmp">Compare its ${one}s</button></div>
      <div class="hero">${imgOf(g.lead) ? `<img src="${esc(imgOf(g.lead))}" alt="">` : `<div class="none">no picture</div>`}</div>
      <div><h2>${esc(g.k)}</h2><div class="sub">${S.lv === "co" ? esc(f.why || "") : esc(g.co)}</div></div><div id="coFile" hidden></div>
      <dl class="kv">${kv.map(([l, v]) => `<dt>${l}</dt><dd>${v}</dd>`).join("")}</dl>
      ${((h) => (h ? `<details open><summary>${g.rs.length === 1 ? "Its numbers" : `Range over its ${N(g.rs.length)} ${one}s`}</summary><div><dl class="kv">${h}</dl></div></details>` : ""))(ks.map((k) => { const s = rng(g, k); return s ? `<dt>${F[k][0]}</dt><dd>${s}</dd>` : ""; }).join(""))}
      ${fams.length > 1 ? `<details open><summary>Families (${N(fams.length)})</summary><div class="sblist">${fams.map(([k, n]) => `<button class="sbi" data-gofam="${esc(k)}"><span class="nm">${esc(k)}</span><span class="ct">${N(n)}</span></button>`).join("")}</div></details>` : ""}
      <details open><summary>${one[0].toUpperCase() + one.slice(1)}s (${N(g.rs.length)})</summary><div>${g.rs.slice(0, panel.cap || 30).map((x, i) => `<div class="rel" data-gi2="${i}" role="button" tabindex="0">${thumb(x)}<div>${esc(x.name)}<br><span class="muted">${[yk, xk].map((k) => { const v = F[k][2](x); return v == null ? "" : `${isEst(x, k) ? "≈ " : ""}${fmt(v)} ${F[k][1]}`; }).filter(Boolean).join(" · ") || "&nbsp;"}</span></div></div>`).join("")}${g.rs.length > (panel.cap || 30) ? `<button class="tg" id="gMore">Show all ${N(g.rs.length)}</button>` : ""}</div></details>`;
    if (S.lv === "co") (FILES = FILES || fetch("company_files.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({}))).then((m) => { const e = $("coFile"); if (e && S.grp === g.k && Object.hasOwn(m, g.k)) e.hidden = false, e.innerHTML = `<a href="${location.pathname.replace(/libraries\/(motors\/)?explorer\/.*$/, "")}libraries/actuator-companies/#id=${encodeURIComponent(m[g.k])}" target="_top">Sales, customers, suppliers and factories ›</a>`; }); // actuators/companies/
    $("gBack").onclick = () => { S.grp = null; render(); };
    $("gCmp").onclick = () => FIND && FIND.add(g.rs); if (!FIND) $("gCmp").hidden = true;
    const c = el.querySelector("[data-goco]"); if (c) c.onclick = () => { S.lv = "co"; S.picks = null; S.grp = g.co; render(true); };
    el.querySelectorAll("[data-gofam]").forEach((b) => (b.onclick = () => { S.lv = "fam"; S.picks = null; S.grp = b.dataset.gofam; render(true); }));
    el.querySelectorAll("[data-gi2]").forEach((b) => { b.onclick = (e) => { const x = g.rs[+b.dataset.gi2]; if (!(FIND && FIND.shift(x, e))) { select(x); $("side").scrollTop = 0; } }; b.onkeydown = (e) => { if (e.key === "Enter") b.onclick(e); }; });
    const m = $("gMore"); if (m) m.onclick = () => { panel.cap = 1e4; panel(); panel.cap = 0; };
    $("side").scrollTop = 0; return true;
  }
  // ---------- a shared view ----------
  const put = () => (on() ? { lv: S.lv, ...(GS[S.lv] !== (S.lv === "co" ? "rev" : "fame") ? { gs: GS[S.lv] } : {}), ...(S.grp ? { gk: S.grp } : {}) } : {});
  function take(o) { S.lv = ["fam", "co"].includes(o.lv) ? o.lv : "item"; GS.co = "rev"; GS.fam = "fame"; S.grp = null; if (S.lv === "item") return;
    const s = typeof o.gs === "string" ? o.gs.replace(/^-/, "") : ""; if (Object.hasOwn(SORTS, s) || (s.startsWith("f:") && Object.hasOwn(FT(), s.slice(2)))) GS[S.lv] = o.gs; if (typeof o.gk === "string") S.grp = o.gk.slice(0, 120); }
  // how many of them the chart can place, said beside the count
  const placed = () => { const e = $("lvb"); if (e) e.textContent = (S.view || "plot") === "plot" && memo && drawn < memo.list.length ? `; ${N(drawn)} state both numbers of this chart` : ""; };
  return { placed, get on() { return on(); }, get key() { return on() ? S.lv + GS[S.lv] : ""; }, bar, pts, members, label, tip, gallery, table, panel, click, put, take, groups, order };
})();
