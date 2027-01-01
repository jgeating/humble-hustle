// Share a view (owner 2026-12-28): a link and a code that open the same page with the same filters, axes, order, zoom, open record
// and picks, for anyone, on any library page. Nothing is stored on a server: the code IS the view.
//   code  HH-<library>-<text>     text = "1" + base64url(deflate(JSON)) + three check letters ("0": not deflated, for an old browser)
//   link  <page address>#v=<code>  (the site's frame passes the #address to the page inside it)
// A page plugs in with  SHARE.use({ lib, built, get(), set(state) })  once its data is in: get() returns a plain object holding only what
// differs from how the page opens, set() applies one. A code comes from a stranger, so set() must check every key against the page's own
// lists and never put a value into the page unescaped. SHARE.go() then opens the view the address asks for, if any.
// Loaded after role.js; copied beside every page by sync.py.
"use strict";
window.SHARE = (() => {
  const PAGE = { shops: "manufacturing", vendors: "components", printers: "3d-printers", flying: "flying-machines", hub_motors: "hub-motors", gearboxes: "rotary-transmissions",
    linear_transmissions: "linear-transmissions", controllers: "motor-controllers", robots: "robots", arms: "arms", grippers: "grippers", collectors: "collectors", actuators: "actuators",
    motors: "motors", tires: "tires", encoders: "encoders", fans: "fans", extrusions: "extrusions", gears: "gears", bearings: "bearings", companies: "actuator-companies" };
  const seg = location.pathname.replace(/[^/]*$/, "").split("/").filter(Boolean), own = seg.at(-1) === "explorer" ? seg.at(-2) : seg.at(-1), LIB = Object.hasOwn(PAGE, own || "") ? own : "actuators"; // libraries/explorer/ is the actuator page
  const MAX = 12000; let A = null;
  // ---------- text <-> state ----------
  const b64 = (u) => btoa(Array.from(u, (c) => String.fromCharCode(c)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const hash = (s) => { let h = 2166136261; for (const c of new TextEncoder().encode(s)) { h ^= c; h = Math.imul(h, 16777619); } return h >>> 0; };
  const short = (s, n) => (hash(s) % 36 ** n).toString(36).padStart(n, "0"); // n letters that stand for a text
  const pipe = async (u, T) => { const r = new Blob([u]).stream().pipeThrough(T).getReader(), parts = []; let n = 0;
    for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > 200000) { r.cancel(); throw new Error("too long"); } parts.push(value); }
    const out = new Uint8Array(n); let o = 0; parts.forEach((p) => { out.set(p, o); o += p.length; }); return out; };
  async function encode(st) {
    const u = new TextEncoder().encode(JSON.stringify(st)); let t = "0" + b64(u);
    try { const z = "1" + b64(await pipe(u, new CompressionStream("deflate-raw"))); if (z.length <= t.length) t = z; } catch (e) { /* no compression here: the plain form opens everywhere */ }
    return `HH-${LIB}-${t}${short(LIB + t, 3)}`;
  }
  // a code, a whole link, or either with spaces or line breaks a chat put in -> { lib, st }; throws a sentence for the reader
  async function decode(text) {
    const m = String(text).replace(/\s+/g, "").replace(/[^\w-]+$/, "").match(/HH-([a-z_]+)-([01])([\w-]*)$/), n = m ? m[3].length - 3 : 0; if (!m || !Object.hasOwn(PAGE, m[1])) throw new Error("That is not a library code. It starts with HH- and has no spaces.");
    const body = m[3].slice(0, Math.max(0, n));
    if (m[0].length > MAX || short(m[1] + m[2] + body, 3) !== m[3].slice(-3)) throw new Error("Part of this code is missing or changed. Copy it again, all of it.");
    let u; try { u = un64(body); if (m[2] === "1") u = await pipe(u, new DecompressionStream("deflate-raw")); const st = JSON.parse(new TextDecoder().decode(u)); if (!st || typeof st !== "object" || Array.isArray(st)) throw 0; return { lib: m[1], st, code: m[0] }; }
    catch (e) { throw new Error("This code can't be read by this browser. Try a newer one."); }
  }
  // ---------- addresses ----------
  const framed = (() => { try { return window.top !== window.self && !!window.top.location.pathname; } catch (e) { return false; } })();
  const site = /(^|\.)humblehustle\.dev$/.test(location.hostname);
  const page = (lib) => site ? `https://humblehustle.dev/libraries/${PAGE[lib]}/` // the public address, also from the owner's signed-in copy: anyone can open it
    : framed ? `${window.top.location.origin}/libraries/${PAGE[lib]}/` : new URL((seg.at(-1) === "explorer" ? (LIB === "actuators" ? "../" : "../../") : LIB === "companies" ? "../../" : "../") + (lib === "actuators" ? "explorer/" : lib === "companies" ? "actuators/companies/" : lib + (/^(shops|vendors)$/.test(lib) ? "/" : "/explorer/")), location.href).href;
  function visit(lib, code) { const u = new URL(page(lib)); if (site) u.host = location.host; u.hash = "v=" + code; (framed ? window.top : window).location.assign(u.href); }
  // ---------- opening ----------
  function say(t, reset) {
    document.querySelector(".sh-say")?.remove(); const d = document.createElement("div"); d.className = "sh-say"; d.setAttribute("role", "status"); d.append(Object.assign(document.createElement("span"), { textContent: t }));
    if (reset && window.resetView) d.append(Object.assign(document.createElement("button"), { type: "button", textContent: "Back to the usual view", onclick: () => window.resetView() }));
    d.append(Object.assign(document.createElement("button"), { type: "button", textContent: "×", ariaLabel: "Close", onclick: () => d.remove() })); document.body.append(d); setTimeout(() => d.remove(), 12000);
  }
  async function open(text) { // returns "" or what went wrong
    let c; try { c = await decode(text); } catch (e) { return e.message; }
    if (c.lib !== LIB) { visit(c.lib, c.code); return ""; }
    if (!A) return "The library is still loading. Try again in a moment.";
    try { A.set(c.st); } catch (e) { console.error(e); try { A.set({}); } catch (e2) { /* the message says it */ } return "This view could not be opened. The library may have changed since it was made."; }
    if (typeof c.st.j === "string") jump(c.st.j.slice(0, 80));
    say(c.st.d && A.built && c.st.d !== A.built ? `Shared view opened. It was made with the library of ${c.st.d}; today's is from ${A.built}, so some records may be new or changed.` : "Shared view opened.", true);
    return "";
  }
  // {j: "..."} in a code points the reader at one thing after the view has opened (the how-to-use page): "key", "share", "list:x", "list:y", or the
  // first words of a section or an opened product's part, which is unfolded, scrolled to and outlined for a moment
  function jump(j, n = 0) {
    const again = () => n < 25 && setTimeout(() => jump(j, n + 1), 200), q = (s) => [...document.querySelectorAll(s)].find((e) => e.offsetParent !== null);
    if (j === "share") return setTimeout(() => { if (p.hidden) b.click(); }, 300);
    if (j === "key") { const k = q(".keyb"); return k ? k.getAttribute("aria-expanded") === "true" || setTimeout(() => k.click(), 150) : again(); }
    if (/^list:[xy]$/.test(j)) { const y = j.endsWith("y"), k = q(y ? "#yk-b, #ys-b" : "#xk-b, #xs-b"); return k ? setTimeout(() => k.click(), 150) : again(); }
    const w = j.toLowerCase(), e = ["#side summary, #detail .fomh, #side .prog h3, #dBuild", "#rail summary, #filters summary, #filt summary"].flatMap((g) => [...document.querySelectorAll(g)]).find((x) => x.textContent.trim().toLowerCase().startsWith(w)); if (!e || document.getElementById("dLoad")) return again();
    const box = e.closest("details") || e.closest(".foms, .prog") || e; if (box.tagName === "DETAILS") box.open = true;
    setTimeout(() => { box.scrollIntoView({ block: "start" }); box.classList.add("sh-at"); setTimeout(() => box.classList.remove("sh-at"), 3500); }, 80);
  }
  const asked = () => { const m = location.hash.match(/^#v=(.+)$/); try { return m && decodeURIComponent(m[1]); } catch (e) { return null; } };
  async function go() { const t = asked(); if (!t) return; history.replaceState(null, "", location.pathname + location.search); const e = await open(t); if (e) say(e); }
  addEventListener("hashchange", () => { if (A && asked()) go(); });
  // ---------- the button and its panel ----------
  const css = document.createElement("style");
  css.textContent = `.sh-b { display:inline-flex; align-items:center; gap:5px; flex:none; white-space:nowrap; min-height:0; margin:0; padding:4px 9px; border:1px solid rgb(128 128 128/.35); border-radius:7px; background:none; color:inherit; font:500 12px/1.3 system-ui; cursor:pointer } .sh-b:hover, .sh-b:focus-visible, .sh-b[aria-expanded=true] { border-color:currentColor }
    .sh-p { position:fixed; z-index:90; width:min(400px, calc(100vw - 24px)); box-sizing:border-box; padding:14px 16px 16px; border:1px solid var(--line, var(--rule)); border-radius:12px; background:var(--panel); color:var(--ink); box-shadow:0 10px 40px rgb(0 0 0/.28); font:13px/1.45 system-ui } .sh-p[hidden] { display:none !important }
    .sh-p h4 { margin:0 0 4px; font-size:14px } .sh-p p { margin:0 0 10px; color:var(--muted, var(--mute)) } .sh-p label { display:block; font-weight:600; margin:8px 0 3px } .sh-p .sh-r { display:flex; gap:6px }
    .sh-p input { flex:1 1 0; min-width:0; width:0; box-sizing:border-box; font:12.5px ui-monospace, Menlo, monospace; padding:7px 8px; border:1px solid var(--line, var(--rule)); border-radius:7px; background:var(--soft, var(--bg)); color:var(--ink); min-height:34px }
    .sh-p .sh-r button { flex:none; min-width:84px; min-height:34px; font:600 12.5px system-ui; padding:6px 10px; border:1px solid var(--line, var(--rule)); border-radius:7px; background:var(--panel); color:var(--ink); cursor:pointer } .sh-p .sh-r button:hover { border-color:var(--muted, var(--mute)) } .sh-p .sh-go { background:var(--accent) !important; color:light-dark(#fff,#0f1a18) !important; border-color:var(--accent) !important }
    .sh-p hr { border:0; border-top:1px solid var(--line, var(--rule)); margin:14px 0 6px } .sh-p .sh-e { color:var(--bad, #d0453a); margin:6px 0 0 } .sh-p .sh-e:empty { display:none }
    .sh-say { position:fixed; z-index:89; left:18px; bottom:18px; display:flex; align-items:center; gap:10px; max-width:calc(100vw - 32px); box-sizing:border-box; padding:9px 10px 9px 14px; border:1px solid var(--line, var(--rule)); border-radius:10px; background:var(--panel); color:var(--ink); box-shadow:0 8px 30px rgb(0 0 0/.25); font:13px/1.4 system-ui } .sh-say button { flex:none; min-height:28px; font:600 12.5px system-ui; border:1px solid var(--line, var(--rule)); border-radius:7px; background:none; color:inherit; padding:3px 9px; cursor:pointer }
    .sh-at { outline:3px solid var(--accent) !important; outline-offset:4px; border-radius:6px; scroll-margin:10px }
    @media (max-width:1360px) { .sh-b span, .role > span { display:none } } /* the bar is full beside the site menu: the arrow alone, with its name on hover */
    @media (max-width:760px) { .sh-b { padding:8px 10px } .sh-b span { display:none } .sh-p input { font-size:16px } .sh-p .sh-r button, .sh-p input { min-height:42px } }`;
  document.head.append(css);
  const b = document.createElement("button"); b.type = "button"; b.className = "sh-b"; b.title = "Get a link or code for exactly this view, or open one"; b.setAttribute("aria-label", "Share this view"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-haspopup", "dialog"); b.disabled = true;
  b.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v8h14v-8"/></svg><span>Share</span>`;
  const p = document.createElement("div"); p.className = "sh-p"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Share this view");
  p.innerHTML = `<h4>Share this view</h4><p>The same filters, axes, order and open record, for anyone. No sign-in.</p>
    <label for="sh-l">Link, for a browser</label><div class="sh-r"><input id="sh-l" readonly><button type="button" data-c="sh-l">Copy link</button></div>
    <label for="sh-c">Code, for the box below</label><div class="sh-r"><input id="sh-c" readonly><button type="button" data-c="sh-c">Copy code</button></div>
    <hr><label for="sh-o">Got a code or link? Paste it</label><form class="sh-r"><input id="sh-o" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="HH-…"><button class="sh-go">Open</button></form><p class="sh-e" role="alert"></p>`;
  const q = (s) => p.querySelector(s), err = (t) => { q(".sh-e").textContent = t; };
  const place = () => { const r = b.getBoundingClientRect(), w = p.offsetWidth; p.style.top = Math.min(r.bottom + 6, Math.max(8, innerHeight - p.offsetHeight - 8)) + "px"; p.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.right - w)) + "px"; };
  const shut = () => { p.hidden = true; b.setAttribute("aria-expanded", "false"); };
  const fill = async () => { const c = await encode({ d: A.built, ...A.get() }); q("#sh-c").value = c; q("#sh-l").value = page(LIB) + "#v=" + c; };
  b.onclick = async () => { if (!p.hidden) return shut(); err(""); q("#sh-o").value = ""; await fill(); p.hidden = false; b.setAttribute("aria-expanded", "true"); place(); q('[data-c="sh-l"]').focus({ preventScroll: true }); };
  p.querySelectorAll("[data-c]").forEach((x) => (x.onclick = async () => { const i = q("#" + x.dataset.c), t = x.textContent; let ok = true;
    try { await navigator.clipboard.writeText(i.value); } catch (e) { i.focus(); i.select(); try { ok = document.execCommand("copy"); } catch (e2) { ok = false; } }
    x.textContent = ok ? "Copied" : "Press Ctrl+C"; setTimeout(() => (x.textContent = t), 1600); }));
  p.querySelectorAll("input[readonly]").forEach((i) => (i.onfocus = () => i.select()));
  q("form").onsubmit = async (e) => { e.preventDefault(); const t = q("#sh-o").value.trim(); if (!t) return err("Paste a code first."); const bad = await open(t); err(bad); if (!bad) shut(); };
  document.addEventListener("pointerdown", (e) => { if (!p.hidden && !p.contains(e.target) && !b.contains(e.target)) shut(); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !p.hidden) { shut(); b.focus(); } }); addEventListener("resize", () => { if (!p.hidden) place(); });
  const at = document.getElementById("stamp"); if (at) at.after(b); document.body.append(p);
  // ---------- helpers for the pages' set(): a value only passes when the page knows it ----------
  const str = (x, n = 200) => (typeof x === "string" ? x.slice(0, n) : ""), num = (x) => (typeof x === "number" && Number.isFinite(x) ? x : null), list = (x) => (Array.isArray(x) ? x.filter((v) => typeof v === "string").slice(0, 5000) : []);
  // a zoom: two rising numbers of a size a chart can draw. pos: on a log axis kept in plain units, both above 0; big: the largest allowed
  const pair = (x, pos = false, big = 1e12) => (Array.isArray(x) && x.length === 2 && x.every((v) => num(v) != null && Math.abs(v) <= big && (!pos || v >= 1e-12)) && x[1] - x[0] > 1e-9 * Math.max(Math.abs(x[0]), Math.abs(x[1]), 1e-9) ? [x[0], x[1]] : null), has = (o, k) => typeof k === "string" && Object.hasOwn(o, k), pick = (a, i) => (Number.isInteger(i) && i >= 0 && i < a.length ? i : 0), r5 = (x) => +x.toPrecision(5);
  const lims = (x, isNum, isCat) => (Array.isArray(x) ? x.slice(0, 40) : []).map((l) => (l && typeof l === "object" ? (l.op === "any" ? (isCat && isCat(l.k) ? { k: l.k, op: "any", set: list(l.set) } : null) : ["le", "ge", "in"].includes(l.op) && isNum(l.k) ? { k: l.k, op: l.op, a: num(l.a), b: num(l.b) } : null) : null)).filter(Boolean);
  const picks = { put: (rows) => [...rows].map((r) => short(r.id, 5)).join(""), get: (s, rows, max = 400) => { const w = new Set(str(s, max).match(/.{5}/g) || []); return new Set(rows.filter((r) => r.id && w.has(short(r.id, 5)))); } };
  const role = { put: () => (window.ROLE && ROLE.state ? { r: ROLE.now, ...(ROLE.state() ? { o: ROLE.state() } : {}) } : {}), get: (st) => { if (window.ROLE && ROLE.set) ROLE.set(str(st.r), str(st.o)); } };
  return { lib: LIB, has, pick, use(a) { A = a; b.disabled = false; }, go, open, encode, decode, str, num, list, pair, r5, lims, picks, role };
})();
