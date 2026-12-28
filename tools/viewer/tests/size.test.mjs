// The viewer goes to every reader, so what one project needs does not grow it for all: such a mode lives with its project and is
// fetched when it is opened (MODULES.md, "A mode of your own"). Over the limit: move something out, or raise it here and say why.
// 300 to 320 on 2026-12-28: read-outs, the mesh, what drives the design and moving by itself are for every project (owner's 22 points).
import test from 'node:test'; import assert from 'node:assert/strict'; import { gzipSync } from 'node:zlib'; import { readFileSync } from 'node:fs';
test('the viewer stays under 320 kB on the wire', () => { const n = gzipSync(readFileSync(new URL('../dist/cadview.js', import.meta.url))).length; assert.ok(n < 320e3, `${n} bytes gzipped`); });
