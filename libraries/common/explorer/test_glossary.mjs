// Every variable on every library page has its line in glossary.js, and glossary.js holds nothing else.
// Run: node libraries/common/explorer/test_glossary.mjs   (no packages; runs the pages' own scripts in a stub browser)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url)), LIB = path.resolve(HERE, "../..");
const MAX = 190, bad = [];
const read = (f) => fs.readFileSync(f, "utf8");

// a stand-in for the browser: any property, call or `new` on it gives itself back, so page set-up code runs and does nothing
const nothing = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? undefined : nothing), apply: () => nothing, construct: () => nothing, set: () => true });
function sandbox() {
  const c = { document: nothing, fetch: () => nothing, location: nothing, localStorage: nothing, matchMedia: () => nothing, getComputedStyle: () => nothing, addEventListener() {}, console, URL, URLSearchParams, setTimeout() {} };
  c.window = c;
  return vm.createContext(c);
}

// {library: {field key: label}}
const pages = {};
for (const lib of fs.readdirSync(LIB).sort()) {
  const f = path.join(LIB, lib, "explorer/index.html");
  if (!fs.existsSync(f)) continue;
  const code = [...read(f).matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((s) => /window\.CFG\s*=/.test(s));
  if (!code.length) continue; // the motor page: its fields are MF below
  const c = sandbox();
  code.forEach((s) => vm.runInContext(s, c, { filename: f }));
  pages[lib] = Object.fromEntries(Object.entries(c.CFG.fields).map(([k, v]) => [k, v[0]]));
}
{
  const f = path.join(LIB, "explorer/fields.js"), c = sandbox();
  const t = vm.runInContext(read(f) + "\n;({ actuators: AF, motors: MF })", c, { filename: f });
  for (const lib of ["actuators", "motors"]) pages[lib] = Object.fromEntries(Object.entries(t[lib]).map(([k, v]) => [k, v[0]]));
}
const libs = Object.keys(pages), total = libs.reduce((n, l) => n + Object.keys(pages[l]).length, 0);
if (libs.length < 17) bad.push(`only ${libs.length} pages found (${libs.join(", ")}): expected 17 or more`);
for (const l of libs) if (!Object.keys(pages[l]).length) bad.push(`${l}: no fields found`);

const source = read(path.join(HERE, "glossary.js")), g = sandbox();
vm.runInContext(source, g, { filename: "glossary.js" });
const VARS = g.VARS, used = new Set();

for (const l of libs) for (const k of Object.keys(pages[l])) {
  const key = Object.hasOwn(VARS, `${l}.${k}`) ? `${l}.${k}` : k;
  if (Object.hasOwn(VARS, key)) used.add(key);
  else bad.push(`${l}: no tip for ${k} ("${pages[l][k]}")`);
}
for (const [k, v] of Object.entries(VARS)) {
  if (!used.has(k)) bad.push(`${k}: no page uses this line`);
  if (!Array.isArray(v) || v.length !== 3) { bad.push(`${k}: must be [tip, good, other words]`); continue; }
  const [tip, good, words] = v;
  if (typeof tip !== "string" || !tip.trim()) bad.push(`${k}: empty tip`);
  else if ([...tip].length > MAX) bad.push(`${k}: tip is ${[...tip].length} characters, at most ${MAX}`);
  if (/[\u2013\u2014]/.test(tip)) bad.push(`${k}: a dash in the tip; use a comma or a new sentence`);
  if (![-1, 0, 1].includes(good)) bad.push(`${k}: good is ${good}, must be -1, 0 or 1`);
  if (typeof words !== "string") bad.push(`${k}: other words must be text`);
}
// a key written twice: the first line would be lost without a word
const seen = new Set();
for (const m of source.matchAll(/^  (?:"([^"]+)"|(\w+)): \[/gm)) { const k = m[1] || m[2]; if (seen.has(k)) bad.push(`${k}: written twice`); seen.add(k); }

if (bad.length) { console.error(`glossary: ${bad.length} problems\n  ` + bad.join("\n  ")); process.exit(1); }
const own = Object.keys(VARS).filter((k) => k.includes(".")).length;
console.log(`glossary ok: ${Object.keys(VARS).length} lines (${Object.keys(VARS).length - own} defaults, ${own} for one library), ${total} fields on ${libs.length} pages`);
