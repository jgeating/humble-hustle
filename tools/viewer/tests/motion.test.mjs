import test from 'node:test';
import assert from 'node:assert/strict';
import { valueAt, poseAt } from '../src/motion.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
test('a wave: middle, size, phase, whole multiples', () => {
  near(valueAt({ c: 5, a: 70 }, 0), 5); near(valueAt({ c: 5, a: 70 }, 0.25), 75); near(valueAt({ a: 70 }, 0.75, 10), -60);
  near(valueAt({ a: 60, ph: 90 }, 0), 60); near(valueAt({ a: 10, x: 2 }, 0.125), 10);
});
test('squared off: reaches its size, holds it longer than a sine', () => { near(valueAt({ a: 60, k: 2 }, 0.25), 60); assert.ok(valueAt({ a: 60, k: 2 }, 0.1) > valueAt({ a: 60 }, 0.1)); });
test('sampled values close on the first', () => { const j = { q: [0, 10, 20, 10] }; near(valueAt(j, 0.25), 10); near(valueAt(j, 0.125), 5); near(valueAt(j, 0.875), 5); near(valueAt(j, 1), 0); });
test('every joint of a motion', () => assert.deepEqual(Object.keys(poseAt({ joints: { a: { a: 1 }, b: { a: 2 } } }, 0)), ['a', 'b']));
