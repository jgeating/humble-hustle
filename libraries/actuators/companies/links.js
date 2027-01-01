// Who sells to whom: one company in the middle, its suppliers on the left, its customers on the right. A line's style says how sure it is.
// data/links.json: links = [seller, buyer, what, certainty 0-4, year, value, share, url, company whose file says so, name as written, 1 when that file is checked, the researcher's note, how many parties that line names, what one of the two said to deny it]; certainty 4: called confirmed, but its own words doubt it;
// "@id" is a company with a file here, a plain word a named company without one, "" a party the source does not name.
"use strict";
(() => {
  const { $, E, N, lazy } = PAGE, CAP = 12, all = { l: false, r: false }; let J = null, last = "";
  const nameOf = (k) => (k[0] === "@" ? PAGE.BY[k.slice(1)].n : J.names[k] || k);
  function side(me, sell) { // the other end of every link of `me`, one node per party
    const M = new Map(); let i = 0;
    for (const e of J.links) { if (e[sell ? 0 : 1] !== me) continue; const o = e[sell ? 1 : 0], k = o || "?" + i++; if (!M.has(k)) M.set(k, { k: o, n: o ? nameOf(o) : e[9], f: [] }); M.get(k).f.push(e); }
    const L = [...M.values()]; L.forEach((n) => { n.f.sort((a, b) => a[3] - b[3] || b[10] - a[10] || (b[4] || 0) - (a[4] || 0)); n.c = n.f[0][3]; n.sh = Math.max(0, ...n.f.map((e) => e[6] || 0)); });
    return L.sort((a, b) => !a.k - !b.k || a.c - b.c || b.f[0][10] - a.f[0][10] || (b.k[0] === "@") - (a.k[0] === "@") || b.sh - a.sh || b.f.length - a.f.length || a.n.localeCompare(b.n));
  }
  const near = (k) => new Set(J.links.filter((e) => e[0] === k || e[1] === k).map((e) => (e[0] === k ? e[1] : e[0])).filter(Boolean)).size;
  const node = (n, s, i) => { const e = n.f[0], no = (n.f.find((x) => x[13]) || [])[13], inn = n.k[0] === "@", m = n.k && !inn && near(n.k) > 1, more = n.f.length - 1, title = inn ? `<a class="go" href="#" data-co="${E(n.k.slice(1))}">${E(n.n)}</a>` : m ? `<a class="go" href="#" data-who="${E(n.k)}">${E(n.n)}</a>` : `<b>${E(n.n)}</b>`;
    return `<div class="nd${inn ? " in" : ""}${n.k ? "" : " no"}" data-i="${s}${i}"><div class="h">${title}${PANEL.src(e[7], "source")}</div>${no ? `<p class="deny"><b>Denied:</b> ${E(no)}</p>` : ""}<small title="${E(n.f.map((x) => [x[2], x[11], x[5], x[4]].filter(Boolean).join(", ")).join("\n"))}">${e[12] > 1 ? `<i>said of ${e[12]} firms together:</i> ` : ""}${E([e[2] || (e[11] ? "" : "what was sold is not said"), e[11], e[5], e[6] ? `${+(e[6] * 100).toFixed(1)}% of sales` : "", e[4]].filter(Boolean).join(" · "))}</small>${PANEL.cert(n.c)}${e[10] ? "" : ` <span class="chip un" title="Nobody has compared the file this comes from with its sources yet">unchecked file</span>`}${more ? ` <span class="sm mute">and ${more} more source${more > 1 ? "s" : ""}</span>` : ""}${m ? ` <span class="sm mute">${near(n.k)} companies here deal with it</span>` : ""}</div>`; };
  function start() { // open on the fullest picture: most parties named on both sides, a checked file before an unchecked one
    const named = (r, sell) => side("@" + r.id, sell).filter((n) => n.k).length, L = Object.values(PAGE.BY).filter((r) => r.nc + r.ns > 0).map((r) => [r, Math.min(named(r, true), named(r, false))]);
    return ((L.sort((a, b) => b[0].ok - a[0].ok || b[1] - a[1] || b[0].nc + b[0].ns - a[0].nc - a[0].ns)[0] || [{}])[0].id) || ""; }
  PAGE.VIEWS.links = async (el) => {
    if (!J) { el.innerHTML = `<p class="pad mute">Loading…</p>`; try { J = await lazy("data/links.json"); } catch (e) { el.innerHTML = `<p class="pad">The links could not be loaded: ${E(e.message)}</p>`; return; } if (PAGE.S.view !== "links") return; }
    if (PAGE.S.who && !Object.hasOwn(J.names, PAGE.S.who) && !Object.hasOwn(J.ids, PAGE.S.who)) { const w = PAGE.S.who.toLowerCase(), k = [J.names, J.ids].flatMap((o) => Object.keys(o)).find((x) => x.toLowerCase() === w); if (k) { history.replaceState(null, "", PAGE.hash({ who: k })); return PAGE.read(); } } // typed with other capitals
    if (PAGE.S.who && !Object.hasOwn(J.names, PAGE.S.who) && Object.hasOwn(J.ids, PAGE.S.who)) { history.replaceState(null, "", PAGE.hash({ id: J.ids[PAGE.S.who], who: "" })); return PAGE.read(); } // that customer has a file of its own since the link was made
    const lost = PAGE.S.who && !Object.hasOwn(J.names, PAGE.S.who) ? PAGE.S.who : "";
    const who = PAGE.S.who && Object.hasOwn(J.names, PAGE.S.who) ? PAGE.S.who : "", id = who ? "" : PAGE.S.id || start(), me = who || "@" + id; if (me === "@") { el.innerHTML = `<p class="pad mute">No company here names a customer or supplier.</p>`; return; }
    if (me !== last) { all.l = all.r = false; last = me; }
    const S = side(me, false), B = side(me, true), cut = (L, s) => (all[s] ? L : L.slice(0, CAP)), l = cut(S, "l"), r = cut(B, "r"), ul = S.length - l.length, ur = B.length - r.length;
    const mine = E(who ? nameOf(who) : PAGE.BY[id].n);
    const opts = [...Object.values(PAGE.BY).filter((x) => x.nc + x.ns).map((x) => x.n), ...Object.keys(J.names).filter((k) => near(k) > 1).map((k) => J.names[k])].sort((a, b) => a.localeCompare(b));
    const keep = el.querySelector(".dw") && el.dataset.me === me ? el.querySelector(".dw").scrollTop : 0; el.dataset.me = me;
    el.innerHTML = `<div class="bar find"><label style="margin:0" for="fw">Put in the middle:</label><input id="fw" list="fwl" type="search" placeholder="company or customer, like Tesla" autocomplete="off"><datalist id="fwl">${opts.map((n) => `<option value="${E(n)}">`).join("")}</datalist><span id="fwno" role="status">${lost ? `The link asks for “${E(lost)}”, which is not here. This is another company.` : ""}</span><span class="mute sm hp">Goods run from left to right. Click a linked name to move it to the middle.</span></div>
      <div class="key">${PANEL.CERT.map((t, i) => PANEL.cert(i)).join("")}<span>dashed box: the source does not name it</span><span><span class="chip un">unchecked file</span> nobody has compared that file with its sources yet, so even “Confirmed” there is one researcher's word</span></div>
      <div class="dw"><div class="dh"><span>Suppliers: who it buys from</span><span>Customers: who buys from it</span></div><div class="dia"><svg aria-hidden="true"></svg>
      <div class="col l" data-t="Suppliers: who ${mine} buys from">${l.map((n, i) => node(n, "l", i)).join("") || `<div class="nd no">${who ? "None of the companies here says so" : "No supplier found yet"}</div>`}${ul ? `<button type="button" data-all="l">Show ${ul} more</button>` : ""}</div>
      <div class="col c"><div class="nd me">${mine}<small>${who ? "no file of its own here" : `${N(B.length)} customer${B.length === 1 ? "" : "s"}, ${N(S.length)} supplier${S.length === 1 ? "" : "s"}`}</small></div></div>
      <div class="col r" data-t="Customers: who buys from ${mine}">${r.map((n, i) => node(n, "r", i)).join("") || `<div class="nd no">${who ? "None of the companies here says so" : "No customer found yet"}</div>`}${ur ? `<button type="button" data-all="r">Show ${ur} more</button>` : ""}</div></div></div>`;
    const dw = el.querySelector(".dw"), mid = el.querySelector(".col.c"); if (innerWidth > 760) { mid.style.alignSelf = "start"; mid.style.marginTop = Math.max(0, (Math.min(dw.clientHeight - 60, el.querySelector(".dia").clientHeight) - mid.clientHeight) / 2) + "px"; } // in sight at the top of a long list
    const dia = el.querySelector(".dia"), b0 = dia.getBoundingClientRect(), c = dia.querySelector(".me").getBoundingClientRect(), cy = c.top + c.height / 2 - b0.top;
    let p = ""; dia.querySelectorAll(".nd[data-i]").forEach((n) => { const b = n.getBoundingClientRect(), L = n.dataset.i[0] === "l", x = (L ? b.right : b.left) - b0.left, y = b.top + b.height / 2 - b0.top, x2 = (L ? c.left : c.right) - b0.left, h = (x + x2) / 2, d = (L ? l : r)[+n.dataset.i.slice(1)]; p += `<path class="c${d.c}" data-l="${n.dataset.i}" d="M${x},${y}C${h},${y} ${h},${cy} ${x2},${cy}"/>`; });
    dia.querySelector("svg").innerHTML = p; dw.scrollTop = keep;
    dia.onpointerover = (e) => { const n = e.target.closest(".nd[data-i]"); dia.querySelectorAll("path.hi").forEach((x) => x.classList.remove("hi")); if (n) dia.querySelector(`[data-l="${n.dataset.i}"]`).classList.add("hi"); };
    dia.onclick = (e) => { const a = e.target.closest("[data-who]"), b = e.target.closest("[data-all]"); if (a) { e.preventDefault(); PAGE.go({ who: a.dataset.who, id: "" }); } else if (b) { all[b.dataset.all] = true; PAGE.view(); } };
    $("#fw").onchange = (e) => {
      const q = e.target.value.trim(), v = q.toLowerCase(); if (!v) return;
      const co = (t) => Object.values(PAGE.BY).find((x) => t(x.n.toLowerCase())), pa = (t) => Object.keys(J.names).find((k) => t(J.names[k].toLowerCase())), is = (n) => n === v || n === `${v} (brand)`, starts = (n) => n.startsWith(v);
      const c = co(is), k = c ? "" : pa(is), c2 = c || (k ? null : co(starts)), k2 = k || (c2 ? "" : pa(starts)); // the whole name, of either sort, before one that only starts with it
      if (c2) PAGE.go({ id: c2.id, who: "" }); else if (k2) PAGE.go({ id: "", who: k2 }); else $("#fwno").textContent = `Nobody here is called “${q}”. The picture below has not changed.`;
    };
    $("#fw").oninput = () => { $("#fwno").textContent = ""; };
  };
})();
