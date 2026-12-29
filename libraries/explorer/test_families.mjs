// Checks families.js over every actuator and motor:  node libraries/explorer/test_families.mjs   (no packages; exit 1 = a check failed)
import fs from "node:fs";
import vm from "node:vm";
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
const page = { window: {} };
vm.runInNewContext(read("families.js"), page);
const familyOf = page.window.familyOf;

// motors.json says each repeated wording once ({words, rows}); app.js turns the numbers back into words before anything reads a record
const records = (file) => {
  const j = JSON.parse(read(file)); if (Array.isArray(j)) return j; if (j.actuators) return j.actuators;
  for (const r of j.rows) for (const [k, list] of Object.entries(j.words)) if (typeof r[k] === "number") r[k] = list[r[k]];
  return j.rows;
};
const all = [...records("actuators.json"), ...records("motors.json")];
const bad = [], families = new Map(), makers = new Map();
const t0 = performance.now();
const named = all.map((r) => [r, familyOf(r)]);
const ms = performance.now() - t0;
for (const [r, f] of named) {
  const at = `${r.vendor} / ${r.name} -> "${f}"`;
  if (!f || !f.trim() || f === "Unknown maker") bad.push("empty: " + at);
  else {
    if (/undefined|null|\$\d/.test(f)) bad.push("undefined: " + at);
    if (f !== f.trim() || /\s{2}/.test(f)) bad.push("stray space: " + at);
    const w = f.toLowerCase().split(/[\s-]+/), v = String(r.vendor).toLowerCase().split(/[\s-]+/)[0]; // the maker's first word twice, or any word twice in a row
    if (w.filter((x) => x === v).length > 1 || w.some((x, i) => i && x === w[i - 1])) bad.push("maker doubled: " + at);
  }
  if (!families.has(f)) families.set(f, []); families.get(f).push(r);
  if (!makers.has(r.vendor)) makers.set(r.vendor, []); makers.get(r.vendor).push(f);
}
let big = 0, alone = 0; const lonely = [];
for (const [v, fs_] of makers) if (fs_.length > 20) { big += fs_.length; for (const f of fs_) if (families.get(f).length === 1) { alone++; lonely.push(f); } }
const share = (100 * alone) / big;
if (share > 2) bad.push(`${share.toFixed(1)} % of the records of makers with over 20 records are in a family of one (limit 2 %)`);

for (const [f, rs] of [...families].sort((a, b) => b[1].length - a[1].length).slice(0, 60)) {
  const n = [...new Set(rs.map((r) => r.name))];
  console.log(String(rs.length).padStart(4), f.padEnd(38), [n[0], n[n.length >> 1], n[n.length - 1]].join(" | "));
}
console.log(`\n${all.length} records, ${makers.size} makers, ${families.size} families, ${ms.toFixed(0)} ms`);
console.log(`families of one among makers with over 20 records: ${alone} of ${big} (${share.toFixed(2)} %): ${lonely.join(", ")}`);
if (bad.length) { console.error(`\nFAILED (${bad.length})\n` + bad.slice(0, 40).join("\n")); process.exit(1); }
console.log("ok");
