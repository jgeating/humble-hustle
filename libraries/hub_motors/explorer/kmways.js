// "Ways to Km" in an open record: the count first, then one short line per way (owner 2026-12-26; actuators/km_methods.py).
//   kmWaysHTML(w)  w = r.km_ways: {v: {way: Km}, agree, off, open, ind, load, load_high} or {why}
"use strict";
window.kmWaysHTML = (w) => {
  const WAY = { flux: "flux linkage", kv: "speed constant", emf: "back-EMF", kt: "torque constant", noload: "no-load speed", maker: "maker's own Km", listed: "Km as listed", peak: "peak torque", rated: "rated torque" };
  const E = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  if (w.why) return `not worked out again<br><small class="muted">${E(w.why)}</small>`;
  const a = w.agree || [], o = w.off || [], p = w.open || [], f = (v) => +(+v).toPrecision(3);
  const head = a.length ? `${a.length} agree${o.length ? `, ${o.length} off` : ""}` : o.length ? `${o.length} ways, none agree` : "one way";
  const line = (k, v, t) => `<br><small class="muted">${WAY[k] || E(k)} ${f(v)}${t ? ` · ${t}` : ""}</small>`;
  return head + Object.keys(w.v).map((k) => line(k, w.v[k], a.length && o.includes(k) ? "off" : p.includes(k) ? (k === "maker" ? "other definition" : "speed may be limited") : "")).join("")
    + (a.length > 1 && w.ind < 2 ? `<br><small class="muted">the same to within 0.5 %, so probably one number printed twice</small>` : "")
    + Object.keys(w.load || {}).map((k) => line(k, w.load[k], (w.load_high || []).includes(k) ? "too high" : "under load")).join("");
};
