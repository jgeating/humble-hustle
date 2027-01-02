// node libraries/explorer/test_share.mjs   a shared view brings back every choice, and the robot filter says when it hides what you look for. Needs Chrome and `npm ci` in site/. About 15 s.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const libs = join(dirname(fileURLToPath(import.meta.url)), '..'), { chromium } = createRequire(join(libs, '..', 'site', 'package.json'))('playwright');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = createServer(async (q, r) => { let p = normalize(decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; try { const b = await readFile(join(libs, p)); r.writeHead(200, { 'content-type': TYPE[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch({ channel: 'chrome' }), bad = [];
const check = (what, ok, got = '') => { if (!ok) bad.push(`${what}: ${String(got).slice(0, 400)}`); };
async function open(path) {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } }); p.on('pageerror', (e) => bad.push(`${path}: ${e.message}`));
  await p.goto(base + path); await p.waitForFunction(() => window.SHARE && document.querySelector('.sh-b') && !document.querySelector('.sh-b').disabled, null, { timeout: 30000 }); return p;
}
// set a view with every kind of choice, read it back, clear the page, set it again: same code, same products
async function round(path, axes, groupBy) {
  const p = await open(path), r = await p.evaluate(([axes, groupBy]) => {
    const some = (S.tab === 'motors' ? S.M : S.A).slice(0, 2).map((x) => x.vendor);
    const want = { ...axes, f: { drv: 'yes' }, h: { [groupBy]: [some[0]] }, e: 1, ne: 1, q: 'a', b: 1 };
    shared.set(want); const a = shared.get(), n = rows().length; shared.set({}); const clear = rows().length; shared.set(JSON.parse(JSON.stringify(a)));
    return { want, a, b: shared.get(), n, n2: rows().length, clear };
  }, [axes, groupBy]);
  for (const k of ['r2', 'n', 'h', 'e', 'ne', 'f', 'q', 'b', ...(axes.ft ? ['ft'] : [])]) check(`${path}: the shared view keeps "${k}"`, JSON.stringify(r.a[k]) === JSON.stringify(r.want[k]), `${JSON.stringify(r.want[k])} became ${JSON.stringify(r.a[k])}`);
  check(`${path}: twice the same`, JSON.stringify(r.a) === JSON.stringify(r.b), JSON.stringify([r.a, r.b])); check(`${path}: same products`, r.n === r.n2 && r.n > 0 && r.n < r.clear, [r.n, r.n2, r.clear]); await p.close();
}
await Promise.all([
  round('/explorer/', { x: 'mass_g', y: 'Km_out', r2: { Km_out: [0.5, 500] }, n: [{ k: 'mass_g', op: 'le', a: 5000, b: null }], ft: ['sensor', 'yes'] }, 'vendor'),
  round('/motors/explorer/', { x: 'mass_g', y: 'Km', r2: { Km: [0.001, 5] }, n: [{ k: 'mass_g', op: 'le', a: 5000, b: null }] }, 'vendor'),
  (async () => { const p = await open('/explorer/'); const all = await p.evaluate(() => { shared.set({}); return rows().length === S.A.length; }); check('a code older than the robot filter shows everything', all);
    const pics = async (o) => { await p.evaluate((o) => shared.set(o), o); await p.waitForTimeout(600); return p.$$eval('#center .pk', (L) => L.length); };
    await p.waitForFunction(() => S.img && Object.keys(S.img.by_id || {}).length > 99, null, { timeout: 20000 });
    for (const [name, o] of [['the robot filter on', { ft: ['yes'] }], ['an older code', {}], ['one hidden group', { ft: ['sensor'] }]]) { const n = await pics(o); check(`pictures on the chart with ${name}`, n >= 4, n); }
    await p.evaluate(() => shared.set({ q: 'maxon' })); await p.waitForTimeout(400); await p.click('button[data-a="0"]'); await p.waitForTimeout(600); check('Picks keeps the hidden groups on show', await p.evaluate(() => rows().length === S.A.length));
    await p.evaluate(() => { shared.set({ ft: ['yes'] }); }); check('no note while products show', await p.isHidden('#fitnil'));
    await p.fill('#q', 'Harmonic Drive'); await p.waitForFunction(() => !document.querySelector('#fitnil').hidden, null, { timeout: 5000 }).catch(() => {}); const t = await p.innerText('#fitnil'); check('the empty chart says what hides the products', /\d+ products that match are hidden by the robot filter/.test(t), t);
    const sum = await p.$$eval('#filters [data-fit]', (L) => L.reduce((a, b) => a + +b.parentNode.lastElementChild.textContent.replace(/,/g, ''), 0)), n = +t.match(/[\d,]+/)[0].replace(/,/g, ''); check('the groups add up to the hidden ones', sum === n, [sum, n]);
    await p.click('#fitnil button'); await p.waitForFunction(() => document.querySelector('#fitnil').hidden, null, { timeout: 5000 }); check('and brings them back', await p.evaluate(() => rows().length) === n);
    const s = await p.evaluate(() => S.A.filter((r) => r.derived.fit === 'sensor' && r.derived.sense === 'opt').length); check('no product is both "no load sensor" and "optional"', s === 0, s); })(),
]);
await browser.close(); server.close(); console.log(bad.length ? `FAILED\n${bad.join('\n')}` : 'ok: shared views and the robot filter'); process.exit(bad.length ? 1 : 0);
