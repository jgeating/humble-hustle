import test from 'node:test'; import assert from 'node:assert/strict';
import { crosses, leans } from '../src/pins.js';
test('label lines: two that cross, two that do not', () => {
  assert.equal(crosses([0, 0, 10, 10], [0, 10, 10, 0]), true);
  assert.equal(crosses([0, 0, 10, 10], [0, 5, 4, 9]), false);
  assert.equal(crosses([0, 0, 1, 1], [5, 0, 5, 9]), false);
});
test('a label keeps its side while its dot rocks about the middle', () => {
  let was, turns = 0; for (let i = 0; i < 40; i++) { const now = leans(was, 500 + (i % 2 ? 30 : -30), 0, 1000); if (was !== undefined && now !== was) turns++; was = now; }
  assert.equal(turns, 0); assert.equal(leans(false, 700, 0, 1000), true); assert.equal(leans(true, 300, 0, 1000), false);
});
