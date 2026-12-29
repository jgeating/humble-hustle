// The Thermals module's heat model: the same answers as cadview/thermals.py, and the physics it must keep.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { parseStudy } from '../src/study.js';
import { all, at, run, forGood, mins, torqueOf } from '../src/modules/thermalmodel.js';

const raw = gunzipSync(await readFile(new URL('../examples/arm-demo.thermals.cvs', import.meta.url))), study = parseStudy(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)), H = study.header, J = Object.fromEntries(H.joints.map((j) => [j.id, j]));

test('the browser gives the answers the study was written with', () => {
  assert.ok(H.check.length >= 6);
  for (const c of H.check) {
    const r = run(J[c.joint], { pose: c.pose, load: c.load, kase: c.case, room: H.room }), tag = `${c.joint} ${c.pose} ${c.case}`;
    if (c.min === null) assert.equal(r.min, null, tag); else assert.ok(Math.abs(r.min - c.min) < 0.02, `${tag}: ${r.min} against ${c.min}`);
    assert.equal(r.by, c.by, tag); for (const k of ['winding', 'housing', 'made']) assert.ok(Math.abs(r.end[k] - c[k]) < 0.1, `${tag} ${k}: ${r.end[k]} against ${c[k]}`);
  }
});
test('heat adds up: made = to the air + warming the motor, at every moment', () => {
  const j = J.shoulder, r = run(j, { pose: 'out', load: 2, every: 1, until: 900, room: H.room }), c = r.curve;
  for (const i of [30, 300, 800]) { const stored = j.store[0] * (c.w[i + 1] - c.w[i]) + j.store[1] * (c.h[i + 1] - c.h[i]); assert.ok(Math.abs(c.made[i] - c.out[i] - stored) < 0.1, `at ${i} s: ${c.made[i]} - ${c.out[i]} against ${stored}`); }
});
test('for good means it settles, and a little more does not', () => {
  const g = forGood(J.shoulder, { pose: 'out', room: H.room }), t = (m) => run(J.shoulder, { pose: 'out', load: m, room: H.room }).min;
  assert.equal(t(g), null); assert.notEqual(t(g + 0.1), null);
});
test('the first joint at its limit is the one that stops the machine', () => {
  const r = all(H, 'out', H.load.at); assert.equal(r.lead.j.id, 'shoulder'); assert.ok(r.lead.worst.min <= r.lead.likely.min && r.lead.likely.min <= r.lead.best.min);
  assert.equal(all(H, 'bent', 0).lead.likely.min, null); const cold = at(r.lead.likely, 0); assert.equal(cold.winding, H.room); assert.equal(cold.out, 0);
});
test('a joint nobody has worked out never sets the limit', () => {
  const s = { ...H, joints: [{ ...J.elbow, id: 'x', heat: { fixed: 500 }, torque: {} }, { id: 'y', n: 'no data' }, J.shoulder] }, r = all(s, 'out', 1); assert.equal(r.lead.j.id, 'shoulder'); assert.equal(torqueOf(s.joints[0], 'out', 1), null); assert.equal(r.rows[1].likely, undefined);
});
test('minutes keep no more digits than the model is worth', () => assert.deepEqual([11.34, 3.4, null].map(mins), ['11', '3.5', 'for good']));

test('every face of a solver mesh keeps its own flat colour, whatever its number of sides', async () => {
  const { faces } = await import('../src/modules/thermalair.js'), sides = Uint8Array.from([4, 4, 5, 3]), index = Uint32Array.from([0, 1, 4, 3, 1, 2, 5, 4, 3, 4, 5, 7, 6, 0, 3, 6]), F = faces(sides, index, 8), of = []; let at = 0;
  sides.forEach((n, f) => { for (let t = 0; t < n - 2; t++) { const [a, b, p] = F.tri.slice(3 * at, 3 * at + 3), src = (i) => (i < 8 ? i : F.extra[i - 8]), mine = [...index].slice([0, 4, 8, 13][f], [4, 8, 13, 16][f]); assert.ok([a, b, p].every((i) => mine.includes(src(i)))); assert.equal(F.of[p], f); of.push(f); at++; } }); assert.equal(at, 8); assert.equal(3 * at, F.tri.length);
});
