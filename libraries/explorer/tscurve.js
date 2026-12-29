// The torque-speed curves of an open record (owner 2026-12-26; common/curves.py): peak, continuous, measured and calculated lines on one chart, the
// speed under the pointer read out below it, and the page each curve was read from.
//   tsCurveHTML(r, side)   side: "output" or "shaft"; "" when the record has no curve
"use strict";
(() => {
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const NAME = { peak: "Peak limit", continuous: "Continuous limit", measured: "Measured", calculated: "Calculated by the maker", published: "Maker's chart, basis not stated" }, DASH = ["", "6 3", "2 3", "9 3 2 3"];
  const W = 280, H = 170, X0 = 34, X1 = 272, Y0 = 138, Y1 = 8, f = (v) => +(+v).toPrecision(3);
  const nice = (m) => { const p = 10 ** Math.floor(Math.log10(m || 1)), k = m / p; return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 2.5 ? 2.5 : k <= 4 ? 4 : k <= 5 ? 5 : k <= 8 ? 8 : 10) * p; };
  const at = (p, x) => { if (x < p[0][0] || x > p[p.length - 1][0]) return null;
    for (let i = 1; i < p.length; i++) if (x <= p[i][0]) { const [a, b] = p[i - 1], [c, d] = p[i]; return c === a ? d : b + (d - b) * (x - a) / (c - a); } return p[p.length - 1][1]; };
  const css = document.createElement("style");
  css.textContent = `.tsc { margin:8px 0 } .tsc svg { width:100%; height:auto; display:block; touch-action:pan-y } .tsc text { fill:var(--muted); font-size:9.5px } .tsc .g { stroke:var(--line) } .tsc .c { fill:none; stroke-width:2; stroke-linejoin:round; stroke-linecap:round }
    .tsc .peak { stroke:light-dark(#c2570c,#d9742a) } .tsc .continuous { stroke:light-dark(#1d6fd1,#4a90e2) } .tsc .measured { stroke:light-dark(#b0307a,#d05a9c) } .tsc .calculated { stroke:var(--muted) } .tsc .published { stroke:var(--ink) } .tsc a { color:var(--accent) } .tsc .x[hidden] { display:none } .tsc .x { stroke:var(--muted); stroke-dasharray:2 2 }
    .tsc ul { list-style:none; margin:4px 0 0; padding:0; font-size:12px } .tsc li { display:flex; gap:7px; align-items:center; padding:1px 0 } .tsc li svg { flex:none; width:22px; height:6px } .tsc li span { flex:1; min-width:0; overflow-wrap:anywhere } .tsc li small { display:block; color:var(--muted) } .tsc li b { flex:none; font-weight:500; font-variant-numeric:tabular-nums } .tsc p { margin:2px 0; font-size:11.5px; color:var(--muted); min-height:16px }`;
  document.head.append(css);
  const LIVE = new Map(); let id = 0;
  window.tsCurveHTML = (r, side) => {
    const cs = r.ts_curve || []; if (!cs.length) return "";
    const xm = nice(Math.max(...cs.map((c) => c.points[c.points.length - 1][0]))), ym = nice(Math.max(...cs.flatMap((c) => c.points.map((p) => p[1]))));
    const X = (v) => X0 + (X1 - X0) * v / xm, Y = (v) => Y0 - (Y0 - Y1) * v / ym, n = {};
    const dash = cs.map((c) => DASH[(n[c.kind] = (n[c.kind] ?? -1) + 1) % DASH.length]), k = "ts" + ++id; LIVE.set(k, { cs, xm }); if (LIVE.size > 6) LIVE.delete(LIVE.keys().next().value);
    const q = /^[248]/.test((+ym.toPrecision(2)).toExponential()) && !/^2\.5/.test((+ym.toPrecision(2)).toExponential()) ? 4 : 5;   // quarters of 2, 4, 8; fifths of 1, 2.5, 5
    const grid = [...Array(q + 1).keys()].map((i) => i / q).map((t) => `<line class="g" x1="${X0}" x2="${X1}" y1="${Y(t * ym)}" y2="${Y(t * ym)}"/><text x="${X0 - 4}" y="${Y(t * ym) + 3}" text-anchor="end">${f(t * ym)}</text>`).join("")
      + [0, .5, 1].map((t) => `<text x="${X(t * xm)}" y="${Y0 + 12}" text-anchor="${t === 1 ? "end" : "middle"}">${f(t * xm)}</text>`).join("");
    const line = (c, i) => `<polyline class="c ${c.kind}" stroke-dasharray="${dash[i]}" points="${c.points.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(" ")}"/>`;
    const li = (c, i) => `<li><svg viewBox="0 0 22 6" aria-hidden="true"><line class="c ${c.kind}" stroke-dasharray="${dash[i]}" x1="1" x2="21" y1="3" y2="3"/></svg><span>${NAME[c.kind]}${c.V ? `, ${f(c.V)} V` : ""} <a href="${E(c.url)}" target="_blank" rel="noopener">source ↗</a>${c.cond || c.read === "traced" ? `<small>${E([c.cond, c.read === "traced" && "traced from the chart"].filter(Boolean).join("; "))}</small>` : ""}</span><b data-i="${i}"></b></li>`;
    return `<div class="tsc" data-ts="${k}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Torque against speed: ${E(cs.map((c) => `${NAME[c.kind]} ${f(Math.max(...c.points.map((p) => p[1])))} N·m, to ${f(c.points[c.points.length - 1][0])} rpm`).join("; "))}">${grid}${cs.map(line).join("")}<line class="x" y1="${Y1}" y2="${Y0}" hidden/><text x="${(X0 + X1) / 2}" y="${H - 6}" text-anchor="middle">speed at the ${side}, rpm · torque, N·m</text></svg><p>Point at the chart to read it</p><ul>${cs.map(li).join("")}</ul></div>`;
  };
  document.addEventListener("pointermove", (e) => { const s = e.target.closest && e.target.closest(".tsc > svg"); if (!s) return;
    const b = s.parentElement, L = LIVE.get(b.dataset.ts), q = s.getBoundingClientRect(); if (!L) return;
    const px = Math.max(X0, Math.min(X1, (e.clientX - q.left) * W / q.width)), v = (px - X0) / (X1 - X0) * L.xm, x = s.querySelector(".x");
    x.removeAttribute("hidden"); x.setAttribute("x1", px); x.setAttribute("x2", px); b.querySelector("p").textContent = `at ${f(v)} rpm`;
    b.querySelectorAll("[data-i]").forEach((el) => { const t = at(L.cs[+el.dataset.i].points, v); el.textContent = t == null ? "–" : `${f(t)} N·m`; }); }, { passive: true });
})();
