// How it works (src/modules/works.js): where a part stands between pulled apart and put together.
import test from 'node:test'; import assert from 'node:assert/strict'; import { placeAt, known } from '../src/modules/works.js'; import { Vector3 } from '../src/three.js';
const at = (S, k, u, p = [0, 0, 0]) => new Vector3(...p).applyMatrix4(placeAt(S, k, u)).toArray(), near = (a, b) => a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) < 1e-9, `${a} is not ${b}`));
const S = [{ ks: [1], move: { by: [0, 0, -10] } }, { ks: [2], move: { by: [5, 0, 0], turn: [0, 0, 1, 90], about: [0, 0, 0] } }, { ks: [1], move: { by: [3, 0, 0] } }, { ks: [2], press: { by: [0, 4, 0] } }];
test('together, everything is where the model has it', () => { for (const k of [1, 2, 3]) near(at(S, k, 4, [7, 8, 9]), [7, 8, 9]); });
test('apart, every move is taken back, the last one first', () => { near(at(S, 1, 0), [-3, 0, 10]); near(at(S, 3, 0), [0, 0, 0]); });
test('a part waits between its two moves', () => { near(at(S, 1, 1), [-3, 0, 0]); near(at(S, 1, 2), [-3, 0, 0]); near(at(S, 1, 3), [0, 0, 0]); });
test('the turn and the way in, both taken back', () => { const [x, y] = at(S, 2, 0, [6, 0, 0]); near([x, y], [0, -1]); });
test('a press goes out and comes back within its step', () => { near(at(S, 2, 3), [0, 0, 0]); near(at(S, 2, 3.4), [0, 4, 0]); near(at(S, 2, 3.95), [0, 0, 0]); });
test('a turn about a line keeps the points on it', () => { const T = [{ ks: [1], move: { turn: [0, 0, 1, 70], about: [4, 5, 0] } }]; near(at(T, 1, 0.3, [4, 5, 2]), [4, 5, 2]); });
test('steps whose parts are not in the model are left out', () => { const w = console.warn, say = []; console.warn = (t) => say.push(t); const L = known({ match: (p) => (p === 'a' ? [1] : []) }, [{ n: 'x', steps: [{ parts: 'a' }, { parts: 'b' }] }, { n: 'y', steps: [{ parts: 'c' }] }]); console.warn = w; assert.equal(L.length, 1); assert.equal(L[0].steps.length, 1); assert.equal(say.length, 2); });
