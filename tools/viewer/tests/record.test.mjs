// The hub's sums that no picture would show wrong: finding a moment, the clock's trimming and looping, the heat of a record.
import test from 'node:test'; import assert from 'node:assert/strict';
import { createClock } from '../src/clock.js'; import { step, trace } from '../src/modules/heat.js';
test('the clock loops inside the trimmed stretch', () => { const c = createClock(); c.span(0, 10); c.trim(2, 4); c.set(3.9); c.speed = 1; c.play(); c.tick(0.3); assert.ok(Math.abs(c.t - 2.2) < 1e-9); });
test('without a loop it stops at the end of the stretch', () => { const c = createClock(); c.span(0, 10); c.trim(2, 4); c.loop = false; c.set(3.9); c.speed = 1; c.play(); c.tick(0.3); assert.equal(c.t, 4); assert.equal(c.playing, false); });
test('the ends of the stretch never cross', () => { const c = createClock(); c.span(0, 10); c.trim(8, 3); assert.ok(c.b > c.a); assert.ok(c.a >= 0 && c.b <= 10); });
test('speed goes through its list and stops at both ends', () => { const c = createClock(); for (let i = 0; i < 20; i++) c.faster(1); assert.equal(c.speed, 2); for (let i = 0; i < 20; i++) c.faster(-1); assert.equal(c.speed, 0.02); });
const M = { km: 4, C1: 50, R1: 0.4, C2: 300, R2: 1 };
test('a steady torque settles where the heat made equals the heat lost', () => { let a = [0, 0]; for (let i = 0; i < 4e5; i++) a = step(M, 1, a, 20, 0.01); const p = 25 * (1 + 0.0039 * a[0]); assert.ok(Math.abs(a[1] - p) < 0.01 && Math.abs(a[0] - 1.4 * p) < 0.02); });
test('heat made is heat stored plus heat lost', () => { let a = [0, 0], made = 0, lost = 0; const dt = 0.005; for (let i = 0; i < 4000; i++) { const b = a; a = step(M, 1, a, 60, dt); made += a[2] * dt; lost += b[1] * dt; } assert.ok(Math.abs(made - lost - 50 * a[0] - 300 * a[1]) / made < 1e-6); });
test('repeating a record stops at the limit and says when', () => { const r = trace(M, 1, new Float32Array(100).fill(80), 1, 0.01, 1000, 120); assert.ok(r.hot > 5 && r.hot < 30); });
