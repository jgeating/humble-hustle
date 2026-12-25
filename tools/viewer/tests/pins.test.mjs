import test from 'node:test'; import assert from 'node:assert/strict';
import { crosses } from '../src/pins.js';
test('label lines: two that cross, two that do not', () => {
  assert.equal(crosses([0, 0, 10, 10], [0, 10, 10, 0]), true);
  assert.equal(crosses([0, 0, 10, 10], [0, 5, 4, 9]), false);
  assert.equal(crosses([0, 0, 1, 1], [5, 0, 5, 9]), false);
});
