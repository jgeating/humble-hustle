// Test Data: the list of parts measured here (tests.json) and one report each (reports/<id>/report.json, built by build_test_data.py).
// Address: #all = the list, #id=<test id> = a report. Every number comes from the report file; this page only draws.
"use strict";
(() => {
  const $ = (id) => document.getElementById(id), E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const V = { match: ["✓", "Matches"], edge: ["≈", "At the limit"], over: ["≈", "Slightly over"], differs: ["≠", "Differs"], new: ["+", "Not in the data sheet"], part: ["◐", "Partly tested"], none: ["", "Not measured"] };
  const verdict = (v) => `<span class="v ${v}">${V[v][0] ? `<span aria-hidden="true">${V[v][0]}</span>` : ""}${V[v][1]}</span>`;
  const LIB = { actuators: ["../../../libraries/actuators/", "Actuator Library"] }, day = (d) => new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const site = (p) => p.replace("../../../", location.pathname.replace(/libraries\/test_data\/explorer\/.*$/, "")), css = (v) => `var(--${v})`, f = (x, d = 1) => (+x).toFixed(d).replace(/^-/, "−");
  let T = [];

  /** One line chart: o = {x:[min,max,step,label], y:[...], s:[{name,color,pts:[[x,y]],dash,label?}], band:[x0,x1,text], xf, yf, h}; hover reads the nearest point out. */
  function chart(el, o) {
    const W = o.w || 560, H = o.h || 320, L = 52, R = 14, Tp = 10, B = 42, X = (v) => L + ((v - o.x[0]) / (o.x[1] - o.x[0])) * (W - L - R), Y = (v) => H - B - ((v - o.y[0]) / (o.y[1] - o.y[0])) * (H - B - Tp);
    const ticks = ([a, b, s]) => { const r = []; for (let v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) r.push(Math.abs(v) < 1e-9 ? 0 : v); return r; }, fm = (v) => String(+v.toFixed(3)).replace("-", "−");
    const line = (p) => p.map((q, i) => (i ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join("");
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(o.alt)}">${o.band ? `<rect x="${X(o.band[0])}" y="${Tp}" width="${X(o.band[1]) - X(o.band[0])}" height="${H - B - Tp}" fill="${css("band")}"/>` : ""}
      ${ticks(o.y).map((v) => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${css(v === 0 ? "muted" : "line")}" stroke-width="1"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${fm(v)}</text>`).join("")}
      ${ticks(o.x).map((v) => `<text x="${X(v)}" y="${H - B + 17}" text-anchor="middle">${fm(v)}</text>`).join("")}
      <text x="${(L + W - R) / 2}" y="${H - 5}" text-anchor="middle">${E(o.x[3])}</text><text transform="translate(13 ${(H - B + Tp) / 2}) rotate(-90)" text-anchor="middle">${E(o.y[3])}</text>
      ${o.s.map((s) => `<path d="${line(s.pts)}" fill="none" stroke="${css(s.color)}" stroke-width="${s.wide || 2}" stroke-linejoin="round" stroke-linecap="round"/>${s.dots ? s.pts.map((q) => `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="4.5" fill="${css(s.color)}" stroke="${css("panel")}" stroke-width="2"/>`).join("") : ""}`).join("")}
      ${(o.text || []).map((t) => `<text class="lab" x="${X(t[0])}" y="${Y(t[1])}" text-anchor="${t[3] || "middle"}">${E(t[2])}</text>`).join("")}<circle r="5" fill="none" stroke="${css("ink")}" stroke-width="2" visibility="hidden"/></svg>`;
    const sv = el.firstChild, dot = sv.lastChild, tip = $("tip"), all = o.s.flatMap((s) => s.pts.map((q) => [X(q[0]), Y(q[1]), q, s]));
    sv.onpointermove = (e) => { const b = sv.getBoundingClientRect(), k = W / b.width, x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k; let m = null, d = 1e9; for (const a of all) { const z = (a[0] - x) ** 2 + (a[1] - y) ** 2; if (z < d) { d = z; m = a; } }
      if (!m || d > 3600) return sv.onpointerleave(); dot.setAttribute("cx", m[0]); dot.setAttribute("cy", m[1]); dot.setAttribute("visibility", "visible"); tip.hidden = false; tip.innerHTML = `<b>${E(m[3].name)}</b><br>${E(o.read(m[2]))}`; const w = tip.offsetWidth; tip.style.left = Math.min(e.clientX + 14, innerWidth - w - 8) + "px"; tip.style.top = e.clientY + 14 + "px"; };
    sv.onpointerleave = () => { dot.setAttribute("visibility", "hidden"); tip.hidden = true; };
  }
  const legend = (L) => `<div class="leg">${L.map(([n, c]) => `<span><i style="background:${css(c)}"></i>${E(n)}</span>`).join("")}</div>`;
  const box = (r, id, leg, csv, wide, extra) => !r.data[csv] ? "" : `<div class="card plot${wide ? " w" : ""}"><h4>${E(r.charts[csv][0])}</h4><p>${E(r.charts[csv][1])}</p>${leg ? legend(leg) : ""}${extra ? `<div class="side"><div id="${id}"></div>${extra}</div>` : `<div id="${id}"></div>`}<a class="csv" href="reports/${r.id}/${csv}.csv" download>Data (CSV)</a></div>`;

  function list() {
    $("stamp").textContent = `${T.length} test report${T.length === 1 ? "" : "s"}`; $("all").className = "on"; document.title = "Humble Hustle Test Data";
    $("m").innerHTML = `<h2>Parts we bought and measured</h2><p class="lead mut">Each report puts what we measured beside what the maker promises, and says how sure each number is.</p>
      <div class="list">${T.map((t) => `<a class="card tc" href="#id=${E(t.id)}"><img src="${E(t.photo)}" alt="${E(t.maker + " " + t.model)}"><div><b>${E(t.maker)} ${E(t.model)}</b><br><span class="mut">${E(t.kind)}, ${E(t.ratio)} · unit …${E(t.short)} · ${day(t.tested)}</span>
        <table>${t.key.map((k) => `<tr><td class="mut">${E(k.k)}</td><td style="text-align:right;font-weight:600">${E(k.m)}</td></tr>`).join("")}</table></div></a>`).join("")}</div>`;
  }
  async function report(id) {
    const r = await (await fetch(`reports/${encodeURIComponent(id)}/report.json`)).json(), D = r.data, [lp, ln] = LIB[r.lib], back = `${site(lp)}#id=${encodeURIComponent(r.part)}`;
    if (asked() !== id) return; // moved on while it loaded
    $("stamp").textContent = `Tested ${day(r.tested)}`; $("all").className = ""; document.title = `${r.maker} ${r.model} test report · Humble Hustle`;
    const st = r.stiffness;
    $("m").innerHTML = `<div class="top"><img src="${E(r.photo)}" alt="${E(r.maker + " " + r.model)}"><div><h2>${E(r.maker)} ${E(r.model)} test report</h2><p class="lead">${E(r.headline)}</p>
        <div class="id"><span><b>Serial number</b> ${E(r.serial)}</span><span>${E(r.version)}</span><span>Bought ${E(r.bought)}</span><span>Tested ${day(r.tested)}</span></div><p class="mut" style="font-size:13px;max-width:75ch">${E(r.serial_how)}</p><a class="btn" href="${E(back)}" target="_top">See it in the ${ln}</a></div></div>
      <div class="key">${r.key.map((k) => `<div class="card"><div class="k">${E(k.k)}</div><div class="m">${E(k.m)}</div><div class="d">${k.d ? "Data sheet: " + E(k.d) : "Data sheet: not given"}</div>${verdict(k.v)}<div class="n">${E(k.n)}</div></div>`).join("")}</div>
      <h3>Everything measured, beside the data sheet</h3><div class="card wrap"><table class="t"><thead><tr><th>What</th><th>Data sheet</th><th>Measured</th><th>Result</th></tr></thead><tbody>${r.table.map((g) => `<tr class="g"><td colspan="4">${E(g.g)}</td></tr>${g.rows.map((w) => `<tr><td>${E(w[0])}${w[4] ? `<small>${E(w[4])}</small>` : ""}</td><td>${w[1] ? E(w[1]) : '<span class="dash">not given</span>'}</td><td>${w[2] === "not measured" ? '<span class="dash" style="font-weight:400">not measured</span>' : E(w[2])}</td><td>${verdict(w[3])}</td></tr>`).join("")}`).join("")}</tbody></table></div>
      <h3>The curves</h3><p class="mut">Point at a line to read it.</p><div class="plots">
      ${box(r, "c1", [["pushed to 30 N·m", "t1"], ["60", "t2"], ["90", "t3"], ["120", "t4"]], "stiffness", 1, `<table><tr><th>Stiffness, 20 N·m up to</th><th>One way</th><th>Other way</th></tr>${st.map((w) => `<tr><td>${E(w[0])}</td><td>${w[1]}</td><td>${w[2]}</td></tr>`).join("")}<tr><td colspan="3" style="text-align:left;border:0" class="mut">${E(r.stiffness_note)}</td></tr></table>`)}
      ${box(r, "c2", [["one way", "s1"], ["back", "s2"]], "backlash_bare")}
      ${box(r, "c3", null, "friction")}
      ${r.inertia ? `<div class="card plot"><h4>${E(r.charts.inertia[0])}</h4><p>${E(r.charts.inertia[1])}</p><div class="bars">${[["Measured", r.inertia.measured, "s1"], ["Data sheet", r.inertia.sheet, "muted"]].map(([n, v, c]) => `<div>${n} <b>${v.toFixed(3)}</b><i style="width:${(100 * v) / Math.max(r.inertia.measured, r.inertia.sheet)}%;background:${css(c)}"></i></div>`).join("")}</div><p>${E(r.charts.inertia[2])}</p></div>` : ""}
      ${box(r, "c4", [["sensor 1, probably the drive", "s2"], ["sensor 2, probably the winding", "s1"]], "thermal")}
      ${box(r, "c5", [["one way", "s1"], ["back", "s2"]], "ripple")}
      ${box(r, "c6", [["asked", "muted"], ["20 N·m/rad", "s2"], ["100 N·m/rad", "s1"]], "impedance")}</div>
      <h3>How it was measured</h3><dl>${r.method.map((x) => `<dt>${E(x[0])}</dt><dd>${E(x[1])}</dd>`).join("")}</dl>
      <div class="two"><div><h3>What to be careful with</h3><ul>${r.limits.map((x) => `<li>${E(x)}</li>`).join("")}</ul></div><div><h3>Not tested</h3><p>${E(r.not_tested.join(", "))}.</p><h3>Data sheet values from</h3><ul>${r.sources.map((s) => `<li><a href="${E(s[1])}" target="_blank" rel="noopener">${E(s[0])}</a><br><span class="mut">${E(s[2])}</span></li>`).join("")}</ul></div></div>`;
    const by = (d, ...c) => d.rows.map((w) => c.map((k) => w[d.cols.indexOf(k)])), S = [], on = (k, go) => D[k] && go();
    on("stiffness", () => { for (const [A, c] of [[120, "t4"], [90, "t3"], [60, "t2"], [30, "t1"]]) for (const s of [1, -1]) S.push({ name: `Pushed to ${s < 0 ? "−" : ""}${A} N·m`, color: c, pts: by(D.stiffness, "push_Nm", "twist_arcmin", "torque_Nm").filter((w) => w[0] === s * A).map((w) => [w[1], w[2]]) });
    chart($("c1"), { w: 760, h: 430, x: [-14, 14, 2, "gearbox twist, arcmin"], y: [-125, 125, 25, "torque, N·m"], s: S, band: r.backlash_band, text: [[0, 8, r.backlash_band[2]]], alt: "Torque against gearbox twist in both directions up to 120 newton metres", read: (q) => `${f(q[1], 0)} N·m, ${f(q[0])} arcmin` }); });
    const two = (id, d, x, a, b, o) => chart($(id), { ...o, s: [{ name: "One way", color: "s1", pts: by(d, x, a) }, { name: "Back", color: "s2", pts: by(d, x, b) }] });
    on("backlash_bare", () => two("c2", D.backlash_bare, "output_deg", "forward_arcmin", "back_arcmin", { x: [4, 30, 5, "output angle, degrees"], y: [-12, 12, 4, "motor side minus output side, arcmin"], alt: "Encoder difference against output angle in both directions", read: (q) => `${f(q[1])} arcmin at ${f(q[0])}°` }));
    on("friction", () => { const F = by(D.friction, "speed_rad_s", "torque_Nm");
    chart($("c3"), { x: [-6.5, 6.5, 2, "output speed, rad/s"], y: [-2, 2, 0.5, "torque, N·m"], s: [{ name: "Forward", color: "s1", pts: F.filter((q) => q[0] > 0), dots: 1 }, { name: "Reverse", color: "s1", pts: F.filter((q) => q[0] < 0), dots: 1 }], alt: "Friction torque against speed", read: (q) => `${f(q[1], 2)} N·m at ${f(q[0], 2)} rad/s` }); });
    on("thermal", () => chart($("c4"), { x: [0, 10, 1, "minutes"], y: [22, 38, 2, "°C"], band: [0, 5], text: [[2.5, 36.7, "25 N·m on"], [7.5, 36.7, "off"]], s: [["sensor1_C", "Sensor 1", "s2"], ["sensor2_C", "Sensor 2", "s1"]].map(([k, n, c]) => ({ name: n, color: c, pts: by(D.thermal, "t_s", k).map((q) => [q[0] / 60, q[1]]) })), alt: "Temperature of two sensors during five minutes of load and five of cooling", read: (q) => `${q[1]} °C at ${f(q[0])} min` }));
    on("ripple", () => two("c5", D.ripple, "output_deg", "forward_Nm", "back_Nm", { x: [3, 25, 5, "output angle, degrees"], y: [-3, 3, 1, "torque, N·m"], alt: "Torque against output angle while turning slowly", read: (q) => `${f(q[1], 2)} N·m at ${f(q[0])}°` }));
    on("impedance", () => { const I = D.impedance, g = (k, c) => by(I, "stiffness_Nm_per_rad", "t_s", c).filter((w) => w[0] === k).map((w) => [w[1], w[2]]);
    chart($("c6"), { x: [0, 8, 1, "seconds"], y: [-14, 14, 5, "output angle, degrees"], s: [{ name: "Asked", color: "muted", wide: 5, pts: g(20, "asked_deg") }, { name: "Soft, 20 N·m/rad", color: "s2", pts: g(20, "measured_deg") }, { name: "Stiffer, 100 N·m/rad", color: "s1", pts: g(100, "measured_deg") }], alt: "Asked and measured output angle over eight seconds", read: (q) => `${f(q[1])}° at ${f(q[0])} s` }); });
  }
  const asked = () => { const m = location.hash.match(/^#id=([^&]+)/); return m ? decodeURIComponent(m[1]) : null; };
  const route = () => { const id = asked(); $("tip").hidden = true; scrollTo(0, 0); if (id && T.some((t) => t.id === id)) report(id).catch(() => { $("m").innerHTML = "<p>This report did not load. Reload the page to try again.</p>"; }); else list(); };
  fetch("tests.json").then((r) => r.json()).then((j) => { T = j.tests; route(); addEventListener("hashchange", route); }).catch(() => { $("m").innerHTML = "<p>The list did not load. Reload the page to try again.</p>"; });
})();
