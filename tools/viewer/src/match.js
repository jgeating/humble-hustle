// Parts named by pattern (MODULES.md, Preset): `group/name` with * for anything, capitals ignored, so a preset survives a
// new version of a model. A pattern with ! in front takes out what the ones before it named: ["Motors/*", "!*/Base*"].
// cadview/presets.py `matching` is the same rule in Python; tests/presets.test.mjs and test_presets.py hold both to one list.
// A part's names. keyOf is the one that is its alone: its path with <1>, <2> where a name repeats, as the parts list shows it
// (saved views keep parts by it, hence the / in front of a part in no group). A pattern is tried on that and on the plain path,
// so "Screws/M3" is every M3 screw there and "Screws/M3 <2>" the second.
export const keyOf = (it) => (it.p.g || '') + '/' + (it.label || it.p.n);
export const pathOf = (it) => (it.p.g ? it.p.g + '/' : '') + it.p.n;
export const namesOf = (it) => [pathOf(it), keyOf(it).replace(/^\//, '')];
// the <1>, <2> of repeated names: called once when a model is built
export function label(items) {
  const count = {}, seen = {}; for (const it of items) count[pathOf(it)] = (count[pathOf(it)] || 0) + 1;
  for (const it of items) { const k = pathOf(it); seen[k] = (seen[k] || 0) + 1; it.label = count[k] > 1 ? `${it.p.n} <${seen[k]}>` : it.p.n; }
}
export function matching(patterns) {
  const list = patterns.map((p) => { const not = p[0] === '!'; return [not, new RegExp('^' + (not ? p.slice(1) : p).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'is')]; });
  return (...names) => { let on = false; for (const [not, re] of list) if (names.some((n) => n && re.test(n))) on = !not; return on; };
}
