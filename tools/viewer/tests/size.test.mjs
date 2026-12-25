// The viewer goes to every reader, so what one project needs does not grow it for all: such a mode lives with its project and is
// fetched when it is opened (MODULES.md, "A mode of your own"). Over the limit: move something out, or raise it here and say why.
import test from 'node:test'; import assert from 'node:assert/strict'; import { gzipSync } from 'node:zlib'; import { readFileSync } from 'node:fs';
test('the viewer stays under 300 kB on the wire', () => { const n = gzipSync(readFileSync(new URL('../dist/cadview.js', import.meta.url))).length; assert.ok(n < 300e3, `${n} bytes gzipped`); });
