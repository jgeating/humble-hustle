// The heat model behind the Thermals module, and nothing else: no drawing, no names. The same as cadview/thermals.py, which
// explains it: one joint is a winding inside a housing, heat goes winding -> housing -> air. All numbers come from the study.
export const STEP = 1, LONG = 8 * 3600;

export const torqueOf = (j, pose, load) => { const t = j.torque?.[pose]; return t ? Math.abs(t[0] + t[1] * load) : null; };
export const watts = (heat, torque, tw) => ('fixed' in heat ? heat.fixed : heat.k * torque * torque * (1 + heat.alpha * (tw - 20)));

// From cold at a steady load. every: seconds between the points kept; until: seconds the curve runs on, also past a limit
// (stopped in truth, drawn faint by the caller). -> { min, by, end, curve: { w, h, made, out } }
export function run(j, { pose, load = 0, kase = 'likely', room = 25, every = 10, until = 1800, watch = LONG }) {
  if (!j.heat) return null;
  const [cool, r] = j.cases[kase], [cw, ch] = j.store, [lw, lh] = j.limits, idle = j.heat.idle || 0, T = torqueOf(j, pose, load) ?? 0, n = Math.floor(until / every) + 1;
  const curve = { w: new Float32Array(n), h: new Float32Array(n), made: new Float32Array(n), out: new Float32Array(n) }; let w = room, h = room, min = null, by = null, end = null, k = 0;
  for (let s = 0; s < watch; s++) {
    const q = watts(j.heat, T, w), over = w >= lw || h >= lh;
    if (s % every === 0 && k < n) { curve.w[k] = w; curve.h[k] = h; curve.made[k] = q + idle; curve.out[k] = cool * (h - room); k++; }
    if (over && min === null) { min = s / 60; by = w >= lw ? 'winding' : 'housing'; end = { made: q, housing: h, winding: w }; }
    if (k >= n && min !== null) break;
    const f = (w - h) / r, dw = (q - f) / cw, dh = (f + idle - cool * (h - room)) / ch;
    if (k >= n && dw < 1e-6 && dh < 1e-6) break;                    // settled: nothing more will happen
    w = Math.min(w + dw, 900); h += dh; if (min === null) end = { made: q, housing: h, winding: w };
  }
  return { min, by, end, torque: torqueOf(j, pose, load), curve, every };
}

// The most load it can hold for ever in this pose; 0 when not even its own weight.
export function forGood(j, { pose, kase = 'likely', room = 25, top = 20 }) {
  let lo = 0, hi = top; const ok = (m) => run(j, { pose, load: m, kase, room, until: 0, every: 60 }).min === null; if (!ok(0)) return 0;
  for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } return lo;
}

// Every joint at one pose and load, with its range, and which one stops the machine: the first to reach a limit, or the one
// nearest to its limit in the end when none does.
export function all(study, pose, load, until = 1800) {
  const room = study.room, rows = study.joints.map((j) => { const o = { j }; if (j.heat) for (const kase of ['likely', 'best', 'worst']) o[kase] = run(j, { pose, load, kase, room, until }); return o; });
  const known = rows.filter((r) => r.likely && r.likely.torque !== null); let lead = null;
  for (const r of known) if (r.likely.min !== null && (!lead || r.likely.min < lead.likely.min)) lead = r;
  if (!lead) for (const r of known) if (!lead || near(r.j, r.likely.end, room) > near(lead.j, lead.likely.end, room)) lead = r;
  return { rows, lead, pose, load };
}
// How far from the room to its limit, 0 to 1, by whichever of winding and housing is nearer to its own.
export const near = (j, s, room) => Math.max((s.winding - room) / (j.limits[0] - room), (s.housing - room) / (j.limits[1] - room));
export function at(r, sec) { const c = r.curve, i = Math.min(c.w.length - 1, Math.max(0, sec / r.every)), a = Math.floor(i), b = Math.min(c.w.length - 1, a + 1), f = i - a, m = (x) => x[a] + (x[b] - x[a]) * f; return { winding: m(c.w), housing: m(c.h), made: m(c.made), out: m(c.out) }; }

// 11.3 -> "11", 3.42 -> "3.4": no more digits than the model is worth
export const mins = (m) => (m === null ? 'for good' : m < 5 ? (Math.round(m * 2) / 2).toString() : Math.round(m).toString());
