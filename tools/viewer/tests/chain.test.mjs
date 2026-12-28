// The Structures module's sums (src/modules/chain.js) against beams worked by hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chain, fraction, powers, vec } from '../src/modules/chain.js';

// Two equal rods in a row along x, each held at its start: end movement per unit force and moment (Euler beam), own weight evenly spread.
const L = 500, E = 70000, I = 40000, A = 500, KG = 2, G = 9.80665, near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t * Math.max(1e-12, Math.abs(b)), `${a} is not ${b}`);
function rod() {
  const X = new Array(54).fill(0), put = (r, c, v) => { X[9 * r + c] = v; }, a = L ** 3 / 3 / E / I, b = L * L / 2 / E / I, c = L / E / I, q = KG * G / L;
  put(0, 0, L / E / A); put(1, 1, a); put(2, 2, a); put(5, 1, b); put(1, 5, b); put(4, 2, -b); put(2, 4, -b); put(3, 3, c * 1.3); put(4, 4, c); put(5, 5, c);
  put(1, 7, q * L ** 4 / 8 / E / I); put(5, 7, q * L ** 3 / 6 / E / I); put(2, 8, q * L ** 4 / 8 / E / I); put(4, 8, -q * L ** 3 / 6 / E / I); return X;
}
const K = 5e8;
const study = (k = K, play = 0.2) => ({ g: G, bodies: [{ n: 'one', kg: KG, com: [L / 2, 0, 0] }, { n: 'two', kg: KG, com: [1.5 * L, 0, 0], inertia: [0, KG * L * L / 12, KG * L * L / 12, 0, 0, 0] }],
  joints: [{ o: [L, 0, 0], axes: [[0, 0, 1], [1, 0, 0], [0, 1, 0]], turn: { o: [L, 0, 0], d: [0, 1, 0], home: 0 }, k: { likely: [1e9, 1e9, 1e9, 1e14, 1e14, k], soft: [1e9, 1e9, 1e9, 1e14, 1e14, k / 2] }, play: { deg: play } }],
  tip: { o: [2 * L, 0, 0] }, bars: [{ id: 'a', body: 0 }, { id: 'b', body: 1 }, { id: 'g', joint: 0, part: 'gear' }, { id: 'r', joint: 0, part: 'bearing' }] });
const X = { a: rod(), b: rod() }, down = [0, 0, -20, 0, 0, 0];

test('two rods in a row bend like one twice as long, and the parts add up', () => {
  const r = chain(study(), X).solve({ tip: down }), whole = 20 * (2 * L) ** 3 / 3 / E / I, gear = 20 * L * L / K;
  near(r.t[2], -(whole + gear + 20 / 1e9), 1e-6); near(r.share.g, gear); near(Object.values(r.share).reduce((a, b) => a + b), r.total);
  near(r.share.a + r.share.b, whole);
});
test('the rods’ own weight, evenly spread', () => {
  const q = KG * G / L, r = chain(study(1e30), X).solve({ weight: true }, { on: (b) => b.id !== 'r' }); near(-r.t[2], q * (2 * L) ** 4 / 8 / E / I, 1e-9);
});
test('a part made twice as stiff, or rigid: the whole is solved again', () => {
  const C = chain(study(), X), a = C.solve({ tip: down }), half = C.solve({ tip: down }, { on: (b) => (b.id === 'a' ? 0.5 : 1) }), none = C.solve({ tip: down }, { on: (b) => (b.id === 'a' ? 0 : 1) });
  near(half.total, a.total - a.share.a / 2, 1e-6); near(half.share.a, a.share.a / 2); near(none.total, a.total - a.share.a, 1e-6); const m = C.carried(half, 1, (b) => (b.id === 'a' ? 0.5 : 1)), w = C.carried(a, 1, (b) => b.id === 'a'), g = C.carried(a, 1, (b) => b.id !== 'a'); near(m.t[2], w.t[2] / 2 + g.t[2]);
});
test('softer gears, or none, change only the gears’ share', () => {
  const C = chain(study(), X), a = C.solve({ tip: down }), b = C.solve({ tip: down }, { est: 'soft' }), c = C.solve({ tip: down }, { on: (x) => x.part !== 'gear' });
  near(b.share.g, 2 * a.share.g); near(b.share.a, a.share.a); near(c.total, a.total - a.share.g, 1e-6);
});
test('a bent elbow: the load’s arm at the joint gets shorter, the first rod still carries it all', () => {
  const r = chain(study(), X).solve({ tip: down, pose: { two: 90 } });       // the second rod hangs straight down
  near(r.O[1][0], L); near(r.O[1][2], -L); near(r.W[0][1][1] + 1, 1, 1e-6); near(-r.bars.a.tip[2], 20 * L ** 3 / 3 / E / I); near(r.bars.b.tip[2], -20 * L / E / A, 1e-6);
});
test('a joint pushing with a set torque: that torque, and no other, goes through its gears', () => {
  const T = 30000, r = chain(study(), X).solve({ tip: [0, 0, 0, 0, 0, 0], spin: { joint: 0, torque: T, kg: 2 } }), I0 = 2 * L * L + KG * L * L / 3;
  near(r.spin.al, T * 1000 / I0); near(Math.abs(r.W[0][1][1]), T); near(r.share.g, T / K * L, 1e-6);
});
test('free play is a range about the joint’s own axis, kept out of the bending', () => {
  const C = chain(study(), X), r = C.solve({ tip: down }), p = C.play({}, r.dir); near(p.half, L * 0.1 * Math.PI / 180, 1e-6); assert.equal(C.solve({ tip: down }).total, r.total);
});
test('a load at the tool moves the next piece as one: what is carried is the bars before it', () => {
  const C = chain(study(), X), on = () => true, r = C.solve({ tip: down }, { on }), m = C.carried(r, 1, on), at = vec.add(m.t, vec.cross(m.r, [2 * L, 0, 0])); near(at[2] + r.bars.b.tip[2], r.t[2]);
});
test('shares in words, and the order of the polynomial’s terms', () => {
  assert.equal(fraction(0.34), 'a third'); assert.equal(fraction(0.52), 'half'); assert.equal(fraction(0.02), 'a little');
  assert.deepEqual(powers(1), [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]]); assert.equal(powers(3).length, 20);
});

test('the stress of a load is the sum of its parts, and only then von Mises', async () => {
  const { sum, mises, creased } = await import('../src/modules/skins.js'), S = new Int16Array(54), k = new Float32Array(54).fill(2); S[0] = 32767; S[6 * 3 + 3] = 32767;       // 2 MPa pull per N along x, 2 MPa shear per N mm about x
  const s = sum(S, k, [3, 0, 0, 4, 0, 0, 0, 0, 0]); near(s[0], 6, 1e-6); near(s[3], 8, 1e-6); near(mises(...s), Math.hypot(6, 8 * Math.sqrt(3)), 1e-6);
  const P = [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1], I = [0, 2, 1, 0, 1, 3, 1, 2, 3, 0, 3, 2], c = creased(P, I); assert.equal(c.src.length, 12); assert.equal(c.ev.length, 12);      // a sharp solid: every corner split three ways, every edge drawn once
});
