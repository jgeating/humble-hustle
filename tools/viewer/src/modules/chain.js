// The sums behind the Structures module (MODULES.md, Structures): how a chain of bodies gives way under a load, split by what
// gives. No drawing here; checked in tests/chain.test.mjs. Everything is linear, so every answer is a sum of solved unit loads.
//
// Each body was solved alone, held at the joint before it and loaded at the joint after it. A local load is nine numbers: force
// and moment at that next joint's centre (last body: at the tool), then the body's own weight along x, y, z in g. All in the
// body's axes as drawn. A movement is six: shift and turn (radians) about a point.
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mul = (R, a) => [dot(R[0], a), dot(R[1], a), dot(R[2], a)], tmul = (R, a) => [0, 1, 2].map((i) => R[0][i] * a[0] + R[1][i] * a[1] + R[2][i] * a[2]);
const matmul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const norm = (a) => Math.hypot(...a), unit = (a) => { const n = norm(a) || 1; return a.map((x) => x / n); };
export const vec = { cross, add, dot, mul, norm, unit };
function turn(d, deg) {
  const [x, y, z] = unit(d), a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
  return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]];
}

// h: the study's header, with every bar's X as an array of 6 x 9 (row by row). est: which estimate of the motors, 'likely', 'soft', 'stiff'.
export function chain(h, X) {
  const nb = h.bodies.length, J = h.joints, G = h.g || 9.80665;
  const metal = h.bodies.map((_, i) => h.bars.filter((b) => b.body === i && X[b.id])), spring = J.map((_, i) => h.bars.filter((b) => b.joint === i));

  // where each body is when the joints stand at `q` ({body name: degrees}): point = R x + c
  function pose(q = {}) {
    const P = [{ R: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], c: [0, 0, 0] }];
    J.forEach((j, i) => { const A = P[i], Q = turn(j.turn.d, (q[h.bodies[i + 1].n] ?? j.turn.home ?? 0) - (j.turn.home ?? 0)), R = matmul(A.R, Q), o = add(mul(A.R, j.turn.o), A.c); P.push({ R, c: add(o, mul(R, j.turn.o), -1) }); });
    return P;
  }
  const at = (P, x) => add(mul(P.R, x), P.c), out = (i) => (i < nb - 1 ? J[i].o : h.tip.o);

  // the load each body and joint carries in a case: { pose, tip: [6] in the room's axes, weight: true, spin: { joint, torque, kg } }
  function loads(c) {
    const P = pose(c.pose), O = h.bodies.map((_, i) => at(P[i], out(i))), F = [c.tip?.slice(0, 3) || [0, 0, 0], c.tip?.slice(3) || [0, 0, 0]], cg = h.bodies.map((b, i) => at(P[i], b.com));
    let spin = null;
    if (c.spin) {                                             // the joint starts turning with `torque` through its gears: everything beyond it speeds up together
      const j = c.spin.joint, ax = mul(P[j].R, J[j].axes[2]), o = at(P[j], J[j].o), arm = (p) => { const r = add(p, o, -1); return norm(add(r, ax, -dot(r, ax))); }; let I = (c.spin.kg || 0) * arm(O[nb - 1]) ** 2;
      for (let i = j + 1; i < nb; i++) I += h.bodies[i].kg * arm(cg[i]) ** 2 + dot(tmul(P[i].R, ax), mul(tensor(h.bodies[i].inertia), tmul(P[i].R, ax)));
      const al = c.spin.torque / I * 1000;                    // N mm / (kg mm2) = 1000 rad/s2
      spin = { j, al, ax, o, acc: (p) => cross(ax.map((x) => x * al), add(p, o, -1)), tip: 0 }; const a = spin.acc(O[nb - 1]); spin.tip = norm(a) / 1000;
      if (c.spin.kg) F[0] = add(F[0], a, -c.spin.kg / 1000);
    }
    const L = [], W = []; let f = F[0], m = F[1];
    for (let i = nb - 1; i >= 0; i--) {
      const a = spin && i > spin.j ? spin.acc(cg[i]) : [0, 0, 0], g = add([0, 0, c.weight ? -1 : 0], a, -1 / (1000 * G)), w = g.map((x) => x * h.bodies[i].kg * G);
      L[i] = [...tmul(P[i].R, f), ...tmul(P[i].R, m), ...tmul(P[i].R, g)];
      if (!i) break;
      const o = O[i - 1]; m = add(add(m, cross(add(O[i], o, -1), f)), cross(add(cg[i], o, -1), w));
      if (spin && i > spin.j) m = add(m, mul(P[i].R, mul(tensor(h.bodies[i].inertia), tmul(P[i].R, spin.ax))), -spin.al / 1000);
      f = add(f, w); W[i - 1] = [f, m];
    }
    return { P, O, L, W, spin };
  }
  const tensor = (t) => (t ? [[t[0], t[3], t[4]], [t[3], t[1], t[5]], [t[4], t[5], t[2]]] : [[0, 0, 0], [0, 0, 0], [0, 0, 0]]);
  const local = (x, l) => [0, 1, 2, 3, 4, 5].map((r) => { let s = 0; for (let k = 0; k < 9; k++) s += x[9 * r + k] * l[k]; return s; });

  // how one bar moves everything beyond it, as a movement about that body's outer joint, in the room's axes
  function step(b, s, est) {
    if (b.joint === undefined) { const u = local(X[b.id], s.L[b.body]), R = s.P[b.body].R; return { t: mul(R, u.slice(0, 3)), r: mul(R, u.slice(3)), o: s.O[b.body], after: b.body }; }
    const j = J[b.joint], R = s.P[b.joint].R, A = j.axes.map((a) => mul(R, a)), [f, m] = s.W[b.joint], k = j.k[est] || j.k.likely; let t = [0, 0, 0], r = [0, 0, 0];
    A.forEach((a, i) => { const gear = i === 2; if (b.part === 'gear') { if (gear) r = add(r, a, dot(m, a) / k[5]); } else { t = add(t, a, dot(f, a) / k[i]); if (!gear) r = add(r, a, dot(m, a) / k[3 + i]); } });
    return { t, r, o: s.O[b.joint], after: b.joint };
  }
  const moved = (s, p) => add(s.t, cross(s.r, add(p, s.o, -1)));

  // The whole answer for one case. on(bar): counted or not, or how much of it: 0.5 is a part made twice as stiff, 0 one made rigid. -> the tool's shift and turn, and every bar's part of it.
  function solve(c, { on = () => true, est = 'likely' } = {}) {
    const s = loads(c), tip = s.O[nb - 1], bars = {}; let t = [0, 0, 0], r = [0, 0, 0];
    for (const b of h.bars) { if (b.joint === undefined && !X[b.id]) continue; const st = step(b, s, est), u = moved(st, tip); bars[b.id] = { ...st, tip: u }; const k = +on(b); if (k) { t = add(t, u, k); r = add(r, st.r, k); } }
    const v = c.read === 'turn' ? r : t, d = c.about && c.read === 'turn' ? unit(c.about) : unit(v), of = (b) => dot(c.read === 'turn' ? bars[b.id].r : bars[b.id].tip, d) * (+on(b) || 1);
    return { ...s, bars, t, r, dir: d, total: c.about && c.read === 'turn' ? Math.abs(dot(v, d)) : norm(v), share: Object.fromEntries(h.bars.filter((b) => bars[b.id]).map((b) => [b.id, of(b)])) };
  }

  // Free play: each joint rattles half its play to either side about its own axis. The most the tool can move along `dir`
  // (all joints at the wrong end together), and which way each joint goes for it. A range, never a bending.
  function play(c, dir) {
    const s = loads(c), tip = s.O[nb - 1]; let half = 0; const e = dir || [0, 0, 1];
    const joints = J.map((j, i) => { const a = mul(s.P[i].R, j.axes[2]), ang = (j.play?.deg || 0) / 2 * Math.PI / 180, r = c.read === 'turn' ? a : cross(a, add(tip, s.O[i], -1)), w = dot(r, e) * ang; half += Math.abs(w); return { r: a.map((x) => x * ang * (w < 0 ? -1 : 1)), o: s.O[i], after: i, half: Math.abs(w) }; });
    return { half, joints };
  }

  // Everything that moves body i as one piece: the bars before it, seen from the room. -> { t, r } about the origin
  function carried(res, i, on) {
    let t = [0, 0, 0], r = [0, 0, 0];
    for (const b of h.bars) { const st = res.bars[b.id]; const k = st && +on(b); if (!k || st.after >= i) continue; t = add(t, add(st.t, cross(st.r, st.o), -1), k); r = add(r, st.r, k); }
    return { t, r };
  }
  return { pose, loads, solve, play, carried, local, at };
}

// Terms of the polynomial a part's bending is kept as: 1, x, y, z, x², xy ... up to degree n, in the order the writer uses.
export function powers(n) { const out = []; for (let d = 0; d <= n; d++) for (let i = d; i >= 0; i--) for (let j = d - i; j >= 0; j--) out.push([i, j, d - i - j]); return out; }

// "a third", "half", "two thirds": shares in words, as near as they are known
export function fraction(x) {
  const w = [[0.1, 'a tenth'], [0.2, 'a fifth'], [0.25, 'a quarter'], [1 / 3, 'a third'], [0.4, 'two fifths'], [0.5, 'half'], [0.6, 'three fifths'], [2 / 3, 'two thirds'], [0.75, 'three quarters'], [0.9, 'nine tenths'], [1, 'nearly all']];
  return x < 0.07 ? 'a little' : w.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a))[1];
}
