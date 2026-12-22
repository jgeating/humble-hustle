// Smooth shading: a shallow dome meshed with uneven slivers, its seam not welded (as some exporters write it), must
// come out with normals close to the true ones. On 2026-12-22 domed covers on the arms shaded in wedges.
import test from 'node:test';
import assert from 'node:assert/strict';
import { shaded } from '../src/viewer.js';

test('a dome with slivers and an open seam shades smoothly', () => {
  const R = 200, pos = [], idx = [], at = (r, a) => { pos.push(r * Math.cos(a), r * Math.sin(a), Math.sqrt(R * R - r * r)); return pos.length / 3 - 1; };
  const N = 40, ang = Array.from({ length: N + 1 }, (_, k) => 2 * Math.PI * (k === N ? 1 : (k + 0.45 * Math.sin(k * 5)) / N));   // uneven steps; the last column repeats the first
  let prev = null;
  for (const r of [0.01, 12, 30, 60]) {
    const ring = ang.map((a, k) => at(r, k === N ? 0 : a));
    if (prev) for (let k = 0; k < N; k++) idx.push(prev[k], ring[k], ring[k + 1], prev[k], ring[k + 1], prev[k + 1]);
    prev = ring;
  }
  const g = shaded(Float32Array.from(pos), Uint32Array.from(idx)), P = g.attributes.position.array, n = g.attributes.normal.array;
  let worst = 0, used = new Set(g.index.array);
  for (const v of used) {
    if (Math.hypot(P[3 * v], P[3 * v + 1]) > 50) continue;                  // the open rim has faces on one side only
    const d = (P[3 * v] * n[3 * v] + P[3 * v + 1] * n[3 * v + 1] + P[3 * v + 2] * n[3 * v + 2]) / Math.hypot(P[3 * v], P[3 * v + 1], P[3 * v + 2]);
    worst = Math.max(worst, Math.acos(Math.min(1, d)) * 180 / Math.PI);
  }
  assert.ok(worst < 2.5, `worst normal is ${worst.toFixed(2)} degrees off`);
});

test('a cylinder and a torus fillet get their true normals from the CAD faces', () => {
  const pos = [], idx = [], N = 12, add = (r, a, z) => { pos.push(r * Math.cos(a), r * Math.sin(a), z); return pos.length / 3 - 1; };
  const rings = [[20, 30], [20, 5], [20 - 5 * (1 - Math.cos(Math.PI / 4)), 5 - 5 * Math.sin(Math.PI / 4)], [15, 0]].map(([r, z]) => Array.from({ length: N }, (_, k) => add(r, 2 * Math.PI * k / N, z)));
  for (let j = 0; j < 3; j++) for (let k = 0; k < N; k++) { const a = rings[j], b = rings[j + 1], q = (k + 1) % N; idx.push(a[k], b[k], b[q], a[k], b[q], a[q]); }
  const faces = [{ t0: 0, n: 2 * N, type: 'c', v: [0, 0, 0, 0, 0, 1, 20, 0] }, { t0: 2 * N, n: 4 * N, type: 't', v: [0, 0, 5, 0, 0, 1, 15, 5] }];
  const g = shaded(Float32Array.from(pos), Uint32Array.from(idx), faces), P = g.attributes.position.array, n = g.attributes.normal.array;
  for (let v = 0; v < P.length / 3; v++) {
    const z = P[3 * v + 2], c = z >= 5 ? 0 : (z - 5) / 5, r = Math.hypot(P[3 * v], P[3 * v + 1]), s = Math.sqrt(1 - c * c);
    const d = (P[3 * v] * n[3 * v] + P[3 * v + 1] * n[3 * v + 1]) / r * s + c * n[3 * v + 2];
    assert.ok(d > 0.9999, `point ${v} (z ${z}): ${(Math.acos(Math.min(1, d)) * 180 / Math.PI).toFixed(2)} degrees off`);
  }
});
