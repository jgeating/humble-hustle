// Shared phone layer for the humble-hustle benchmark explorers (arms, extrusions, actuators). Load it after the page's
// own scripts, with mobile.css. Touches no data. It adds: a "filters & axes" toggle above the filter rail on
// phones; tap-to-show for SVG charts whose points carry class "pt" (snaps a finger tap to the nearest point within
// 28 px, then sends that point the same mousemove + click a mouse would); a tap on the bottom-sheet card jumps to
// the full details. Canvas charts (scatter.js) do their own tap snapping.
// Quick bar: on phones, one row of one-tap chips above the chart for the page's main choices (which chart, what the
// colour shows), mirrored from the page's own controls so the page keeps one source of truth. A page lists them in
// window.MQUICK = [{label, sel: "<buttons>"} | {label, select: "#id"}] before this file loads (scatter.js sets
// View + Colour for every scatter page).
"use strict";
(() => {
  const phone = matchMedia("(max-width: 760px)"), R = 28;
  const rail = document.querySelector("main > #rail, main > .filters");
  if (rail) {
    const main = rail.parentElement, b = document.createElement("button");
    b.type = "button"; b.className = "m-toggle"; b.setAttribute("aria-controls", rail.id || "");
    const label = () => { const hid = main.classList.contains("m-hide-rail"); b.innerHTML = `<span>${location.hash === "#gallery" ? "Filters" : "Filters &amp; axes"}</span><span>${hid ? "Show ▾" : "Hide ▴"}</span>`; b.setAttribute("aria-expanded", String(!hid)); };
    main.classList.add("m-hide-rail"); label(); rail.before(b);
    b.onclick = () => { main.classList.toggle("m-hide-rail"); label(); };
    addEventListener("hashchange", label);
  }
  const Q = window.MQUICK || [];
  if (rail && Q.length) {
    const bar = document.createElement("div"); bar.className = "m-quick"; rail.parentElement.insertBefore(bar, rail.nextSibling);
    const sync = () => {
      bar.innerHTML = ""; Q.forEach((q) => {
        const row = document.createElement("div"); row.className = "m-qrow";
        row.innerHTML = `<span class="m-ql">${q.label}</span>`;
        if (q.select) { const o = document.querySelector(q.select); if (!o) return; const s = document.createElement("select");
          s.innerHTML = o.innerHTML; s.value = o.value; s.onchange = () => { o.value = s.value; o.dispatchEvent(new Event("change", { bubbles: true })); };
          row.appendChild(s); }
        else { const bs = [...document.querySelectorAll(q.sel)]; if (!bs.length) return;
          bs.forEach((o) => { const b = document.createElement("button"); b.type = "button"; b.textContent = (o.querySelector("span") || o).textContent.trim();
            b.className = o.classList.contains("on") ? "on" : ""; b.onclick = () => o.click(); row.appendChild(b); }); }
        bar.appendChild(row);
      });
    };
    let queued = false;
    new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sync(); }); } })
      .observe(rail, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    sync();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".tip, #tip"); if (!t || !phone.matches) return;
    t.hidden = true; const d = document.querySelector("#side, #detail"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  let down = null, touch = false;
  document.addEventListener("pointerdown", (e) => {
    touch = e.pointerType !== "mouse";
    const svg = touch && e.target.closest && e.target.closest(".chart svg");
    down = svg ? { svg, x: e.clientX, y: e.clientY } : null;
    // a tap anywhere but a chart or the card closes the card
    if (touch && e.target.closest && !e.target.closest(".chart svg, #cv, .tip, #tip")) document.querySelectorAll(".tip, #tip").forEach((t) => (t.hidden = true));
  }, true);
  // after a touch, the browser's emulated mouse events (and the mouseleave when the card covers the finger) would
  // close the card at once; only our own synthetic events reach an SVG chart
  for (const t of ["mousemove", "mouseleave", "mouseout"])
    document.addEventListener(t, (e) => { if (touch && e.isTrusted && e.target.closest && e.target.closest(".chart svg")) e.stopPropagation(); }, true);
  document.addEventListener("click", (e) => {
    const d = down; down = null; if (!d || !d.svg.contains(e.target)) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return;
    e.stopPropagation(); e.preventDefault();
    let best = null, bd = R * R;
    for (const c of d.svg.querySelectorAll(".pt")) {
      const b = c.getBoundingClientRect(), dd = (b.left + b.width / 2 - e.clientX) ** 2 + (b.top + b.height / 2 - e.clientY) ** 2;
      if (dd < bd) { bd = dd; best = c; }
    }
    const fire = (el, type, x, y) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }));
    if (!best) { fire(d.svg, "mousemove", e.clientX, e.clientY); return; }
    const b = best.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    fire(best, "mousemove", x, y); fire(best, "click", x, y);
  }, true);
})();

// ---------- tables: as many columns as fit, least useful dropped first; a button above the table shows them all ----------
// fitTable(table, box, { drop: [column numbers, first to go first], keep: (n) => never drop, text: a line beside the button }).
// Runs again when the box changes width.
window.refit = () => document.querySelectorAll("table").forEach((t) => t._fit && fitTable(t, t._fitBox)); // after a column is resized (columns.js)
window.fitTable = (t, box, o) => {
  if (!t.tHead) return;
  if (o) t._fit = { ...o, all: t._fit ? t._fit.all : false };
  window.colWidths && window.colWidths(); // the reader's column widths first (columns.js)
  t._fitBox = box; o = t._fit; let bar = t.previousElementSibling; if (!bar || !bar.classList.contains("colbar")) { bar = document.createElement("div"); bar.className = "colbar"; t.before(bar); }
  const st = document.getElementById(t.id + "-fit") || document.head.appendChild(Object.assign(document.createElement("style"), { id: t.id + "-fit" }));
  st.textContent = ""; t.classList.remove("allcols"); t.classList.add("fitting"); const w = [...t.tHead.rows[0].cells].map((c) => c.offsetWidth); t.classList.remove("fitting");
  const cs = getComputedStyle(box), room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); let sum = w.reduce((a, b) => a + b, 0); const out = [], wide = sum > room;
  if (wide && !o.all) for (const i of o.drop) { if (sum <= room) break; if ((!o.keep || !o.keep(i)) && !(window.colSized && window.colSized(t.tHead.rows[0].cells[i]))) { sum -= w[i]; out.push(i); } }
  if (wide && o.all) t.classList.add("allcols");
  if (out.length) st.textContent = out.map((i) => `#${t.id} tr>:nth-child(${i + 1})`).join(",") + "{display:none}";
  bar.style.width = room + "px"; bar.hidden = !wide && !o.text;
  bar.innerHTML = `<span>${o.text || ""}</span>${wide ? `<button type="button">${o.all ? "Fewer columns" : `+${out.length} column${out.length > 1 ? "s" : ""}`}</button>` : ""}`;
  if (wide) bar.querySelector("button").onclick = () => { t._fit.all = !t._fit.all; box.scrollLeft = 0; fitTable(t, box); };
  if (!box._fitw) { box._fitw = box.clientWidth; new ResizeObserver(() => { const x = box.clientWidth, n = box.querySelector("table"); if (x && x !== box._fitw) { box._fitw = x; if (n && n._fit) fitTable(n, box); } }).observe(box); }
};

// ---------- how far a record has got: r.progress = [{k, label, state, note, who?}] (owner 2026-12-16) ----------
// A left-to-right chain of chips coloured by state, the note on hover; below it, what is still open and who can move it.
window.progressHTML = (r) => {
  const P = r && r.progress; if (!Array.isArray(P) || !P.length) return "";
  const e = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const W = { done: "done", part: "partly done", todo: "not tried yet", none: "searched, none published", blocked: "an agent cannot get it", human: "a person can unblock it" };
  const who = { agent: "an agent", owner: "the owner" }, open = P.filter((s) => s.state !== "done");
  // the one step that holds the record back most: a data sheet only a person can fetch, then missing key specs, then the
  // other steps that need a person, then what nobody publishes, then what was not tried yet
  const person = (s) => s.state === "human" || s.state === "blocked";
  const hold = (s) => (s.k === "datasheet" && person(s) ? 0 : s.k === "specs" ? 1 : person(s) ? 2 : s.state === "none" ? 3 : s.state === "todo" ? 4 : 5), KEY = { specs: 0, deep: 1, datasheet: 2, cad: 3 };
  const top = [...open].sort((a, b) => hold(a) - hold(b) || (KEY[a.k] ?? 4) - (KEY[b.k] ?? 4))[0];
  return `<div class="prog"><h3>Progress</h3><ol class="pchain">${P.map((s) => `<li class="ps ps-${e(s.state)}" title="${e(s.label)}: ${e(W[s.state] || s.state)}. ${e(s.note)}"><span>${e(s.label)}</span></li>`).join("")}</ol>`
    + (top && top.note ? `<p class="pblk"><b>Main blocker:</b> ${e(top.note)}</p>` : "")
    + (open.length ? `<details><summary>${open.length} step${open.length > 1 ? "s" : ""} still open</summary><ul class="popen">${open.map((s) => `<li><b class="ps-${e(s.state)}">${e(s.label)}</b> <span><i>${e(W[s.state] || s.state)}:</i> ${e(s.note)}${s.who ? ` <em>Next: ${who[s.who] || e(s.who)}.</em>` : ""}</span></li>`).join("")}</ul></details>` : `<p class="pdone">Every step is done.</p>`)
    + `</div>`;
};

// ---------- a record's photos: r.photos = [{src, w, h, credit, page}], best first (owner 2026-12-16) ----------
// photosHTML(r, base): the first photo large, the others small beside it; any of them opens a large view over the
// page (arrows or swipe for the next, Esc or a click outside to close). base: the library folder seen from the page.
window.photoURL = (base, src) => (/^https:/.test(src) ? src : base + src); // most photos live at photos.humblehustle.dev: the site build writes their full address
window.photosHTML = (r, base) => {
  const P = r && r.photos; if (!Array.isArray(P) || !P.length) return "";
  const e = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window._phs = window._phs || {}; const key = String(r.id ?? r._i); window._phs[key] = P.map((p) => ({ ...p, url: photoURL(base, p.src) }));
  const one = (p, i) => `<button type="button" class="phb${i ? " phs" : ""}" data-ph="${e(key)}" data-n="${i}" title="Open the photo large"><img src="${e(photoURL(base, p.src))}" alt="" loading="lazy"${p.w && p.h ? ` width="${p.w}" height="${p.h}"` : ""}></button>`;
  return `<div class="photos">${one(P[0], 0)}${P.length > 1 ? `<div class="phrow">${P.slice(1).map((p, i) => one(p, i + 1)).join("")}</div>` : ""}</div>`;
};
(() => {
  let box, L = [], n = 0;
  const e = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fit = (im) => { im.style.width = ""; const w = im.naturalWidth, h = im.naturalHeight; if (!w || w >= 640) return; // a small picture (only a thumbnail on file) is drawn larger, up to 3x
    im.style.width = Math.round(Math.min(innerWidth * 0.92, (innerHeight * 0.84 * w) / h, w * 3)) + "px"; };
  const show = () => { const p = L[n], im = box.querySelector("img"); im.onload = () => fit(im); im.style.width = ""; im.src = p.url; box.querySelector("img").alt = p.credit || "";
    box.querySelector(".phcap").innerHTML = `${L.length > 1 ? `<span>${n + 1} of ${L.length}</span> · ` : ""}${p.page && /^https?:/.test(p.page) ? `<a href="${e(p.page)}" target="_blank" rel="noopener">${e(p.credit || "source")} ↗</a>` : e(p.credit || "")}`;
    box.querySelectorAll(".phnav").forEach((b) => (b.hidden = L.length < 2)); };
  const go = (d) => { n = (n + d + L.length) % L.length; show(); };
  const make = () => { box = document.body.appendChild(Object.assign(document.createElement("dialog"), { id: "phbox", className: "phbox" }));
    box.setAttribute("aria-label", "Photo");
    box.innerHTML = `<button type="button" class="phx" aria-label="Close">✕</button><button type="button" class="phnav php" aria-label="Previous photo">‹</button><img alt="" draggable="false"><button type="button" class="phnav phn" aria-label="Next photo">›</button><div class="phcap"></div>`;
    box.querySelector(".phx").onclick = () => box.close(); box.querySelector(".php").onclick = () => go(-1); box.querySelector(".phn").onclick = () => go(1);
    let down = null; box.addEventListener("pointerdown", (ev) => (down = ev.target)); // a drag that ends outside is not a click outside
    box.addEventListener("click", (ev) => { if (ev.target === box && down === box) box.close(); });
    box.addEventListener("keydown", (ev) => { if (ev.key === "ArrowRight") go(1); else if (ev.key === "ArrowLeft") go(-1); });
    let x0 = null; box.addEventListener("pointerdown", (ev) => (x0 = ev.clientX)); box.addEventListener("pointercancel", () => (x0 = null));
    box.addEventListener("pointerup", (ev) => { if (x0 != null && Math.abs(ev.clientX - x0) > 50 && L.length > 1) { go(ev.clientX < x0 ? 1 : -1); down = null; } x0 = null; }); };
  // openPics([{url, credit?, page?}], n): the large view, from any page (owner 2026-12-20: every picture opens full size on click)
  const open = (list, k = 0) => { if (!list || !list.length) return; L = list; n = k; if (!box) make(); show(); if (!box.open) box.showModal(); };
  window.openPics = open;
  document.addEventListener("click", (ev) => { const b = ev.target.closest && ev.target.closest("[data-ph]"); if (!b) return;
    ev.preventDefault(); ev.stopPropagation(); open((window._phs || {})[b.dataset.ph] || [], +b.dataset.n || 0); }, true);
  // any other picture on the page: the page's window.picsFor(img) gives its record's photos (a promise of a list) or
  // null; else the picture itself, large. Pictures in links, buttons marked data-nopic and the viewer itself are left alone.
  document.addEventListener("click", (ev) => {
    if (ev.shiftKey) return; // Shift-click picks the product (select.js)
    const img = ev.target.closest && ev.target.closest("img"); if (!img || img.closest("[data-ph], #phbox, a[href], [data-nopic]")) return;
    if (img.naturalWidth && img.naturalWidth < 24) return; // icons
    ev.preventDefault(); ev.stopPropagation();
    const self = [{ url: img.currentSrc || img.src, credit: img.alt || "" }];
    const p = window.picsFor ? window.picsFor(img) : null;
    if (!p) return open(self);
    Promise.resolve(p).then((P) => open(P && P.length ? P : self)).catch(() => open(self));
  }, true);
})();
