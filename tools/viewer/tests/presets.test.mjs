// Patterns: the same answers here and in cadview/presets.py (tests/test_presets.py reads this list too).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { matching } from '../src/match.js';
import { parseStudy } from '../src/study.js';

test('patterns match as written down', () => {
  for (const [patterns, name, yes] of JSON.parse(readFileSync(new URL('./patterns.json', import.meta.url)))) assert.equal(matching(patterns)(name), yes, `${JSON.stringify(patterns)} on ${name}`);
});
test('a study file reads back, whole numbers scaled', () => {
  const head = new TextEncoder().encode(JSON.stringify({ module: 'x', a: [0, 8, 'f4', [2]], q: [8, 4, 'u2', [2], [-1, 3]] })), pad = (4 - (head.length % 4)) % 4, buf = new ArrayBuffer(8 + head.length + pad + 12), u8 = new Uint8Array(buf);
  u8.set([67, 86, 83, 49]); new DataView(buf).setUint32(4, head.length, true); u8.set(head, 8); const at = 8 + head.length + pad, dv = new DataView(buf); dv.setFloat32(at, 1.5, true); dv.setFloat32(at + 4, -2, true); dv.setUint16(at + 8, 0, true); dv.setUint16(at + 10, 65535, true);
  const s = parseStudy(buf); assert.deepEqual([...s.array(s.header.a)], [1.5, -2]); assert.deepEqual([...s.array(s.header.q)], [-1, 3]); assert.deepEqual(s.array(s.header.a).shape, [2]); assert.throws(() => s.array('a')); assert.throws(() => parseStudy(new ArrayBuffer(16)));
});
