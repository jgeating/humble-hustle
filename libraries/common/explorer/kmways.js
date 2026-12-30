// "Ways to Km" in an open record: the count, then one line per way (owner 2026-12-26; actuators/km_methods.py).
//   kmWaysHead(w)   the count in a few words          kmWaysList(w)   the ways, one line each, as wide as its box
//   w = r.km_ways: {v: {way: Km}, agree, off, open, ind, load, load_high} or {why}
"use strict";
(() => {
  const WAY = { flux: "flux linkage", kv: "speed constant", emf: "back-EMF", kt: "torque constant", noload: "no-load speed", hold: "torque held at standstill and its heat", slope: "speed/torque gradient", tau: "inertia and time constant", maker: "maker's own Km", listed: "torque constant, A rms assumed", peak: "peak torque", rated: "rated torque" };
  const E = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = document.createElement("style");
  css.textContent = `.kmw { display:block; text-align:left; padding-left:12px; font-size:12px; color:var(--muted); font-weight:400 } .kmw span { display:flex; gap:8px; padding:1px 0 } .kmw i { flex:1; font-style:normal; min-width:0 } .kmw b { flex:none; font-weight:500; color:var(--ink); font-variant-numeric:tabular-nums }`;
  document.head.append(css);
  window.kmWaysHead = (w) => { if (w.why) return "can't be checked";
    const a = w.agree || [], o = w.off || [], n = Object.keys(w.v).length, p = w.open || [];
    return a.length ? `${a.length} agree${o.length ? `, ${o.length} off` : ""}${w.ind < 2 ? ", same number" : ""}` : o.length ? `${o.length} ways, none agree` : p.length === n ? "not confirmed" : "one way"; };
  window.kmWaysList = (w) => { if (w.why) return `<span class="kmw">${E(w.why)}</span>`;
    const a = w.agree || [], o = w.off || [], p = w.open || [], f = (v) => +(+v).toPrecision(3);
    const line = (k, v, t) => `<span><i>${WAY[k] || E(k)}${t ? ` (${t})` : ""}</i><b>${f(v)}</b></span>`;
    return `<span class="kmw">${Object.keys(w.v).map((k) => line(k, w.v[k], a.length && o.includes(k) ? "off" : !p.includes(k) || k === "listed" ? "" : k === "maker" ? "as Kt/√R" : "reads high if the drive limits speed")).join("")}${Object.keys(w.load || {}).map((k) => line(k, w.load[k], (w.load_high || []).includes(k) ? "under load, too high" : "under load")).join("")}</span>`; };
})();
