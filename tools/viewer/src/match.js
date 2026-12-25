// Parts named by pattern (MODULES.md, Preset): `group/name` with * for anything, capitals ignored, so a preset survives a
// new version of a model. A pattern with ! in front takes out what the ones before it named: ["Motors/*", "!*/Base*"].
// cadview/presets.py `matching` is the same rule in Python; tests/presets.test.mjs and test_presets.py hold both to one list.
export function matching(patterns) {
  const list = patterns.map((p) => { const not = p[0] === '!'; return [not, new RegExp('^' + (not ? p.slice(1) : p).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'is')]; });
  return (...names) => { let on = false; for (const [not, re] of list) if (names.some((n) => n && re.test(n))) on = !not; return on; };
}
