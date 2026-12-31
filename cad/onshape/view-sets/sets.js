// What each number key does. A set saved in a tab wins over the by-type rule for the same number.
const Sets = (() => {
  const KINDS = { sketch: 'Sketches', plane: 'Planes', connector: 'Mate connectors', mate: 'Mates', origin: 'Origin',
    curve: 'Curves', surface: 'Surfaces', part: 'Parts' };
  const WIRE = ['sketch', 'plane', 'connector', 'mate', 'origin', 'curve'];
  const DEFAULT_RULES = { 2: Object.fromEntries(WIRE.map(k => [k, 'hide'])) };
  let run = 0, last = Promise.resolve();
  // A new key press stops the one still running, and waits for it to put the list back.
  async function walk(decide) {
    const mine = ++run, before = last;
    let free;
    last = new Promise(r => { free = r; });
    await before;
    try {
      const res = mine === run ? await Rows.walk(decide, () => mine !== run) : null;
      return mine === run ? res : null;
    } finally { free(); }
  }

  const tabId = () => (location.pathname.match(/\/e\/([0-9a-f]{24})/) || [])[1] || null;
  const get = async (key, fallback) => (await chrome.storage.local.get(key))[key] ?? fallback;
  const put = (key, value) => chrome.storage.local.set({ [key]: value });
  const rules = () => get('rules', DEFAULT_RULES);
  const saved = () => get('tab:' + tabId(), {});

  async function save(n) {
    if (!tabId()) return 'Open a Part Studio or an assembly first.';
    const res = await walk(null);
    if (!res) return null;
    const { items } = res;
    if (!items.length) return 'No feature list found. Open the list on the left, then save again.';
    const all = await saved();
    all[n] = Object.fromEntries(items.map(i => [i.key, i.hidden ? 1 : 0]));
    await put('tab:' + tabId(), all);
    const shown = kind => items.filter(i => i.kind === kind && !i.hidden).length;
    return `Saved view ${n}: sketches shown ${shown('sketch')}, planes ${shown('plane')}, parts ${shown('part')}.`;
  }

  async function recall(n) {
    const set = (await saved())[n], rule = (await rules())[n];
    if (!set && !(rule && Object.keys(rule).length)) return `View ${n} is empty. Add Shift to the same keys to save it.`;
    const seen = new Set();
    const decide = set
      ? i => {
        seen.add(i.key);
        if (i.key in set) return !!set[i.key];
        return WIRE.includes(i.kind) ? true : null; // made after the save: hide lines, leave solids alone
      }
      : i => (rule[i.kind] ? rule[i.kind] === 'hide' : null);
    const res = await walk(decide);
    if (!res) return null;
    if (!res.items.length) return 'No feature list found. Open the list on the left, then try again.';
    // only things that were shown matter when they go missing
    const gone = set ? Object.keys(set).filter(k => !set[k] && !seen.has(k) && !k.startsWith('other|')) : [];
    const names = gone.slice(0, 3).map(k => k.replace(/^[^|]*\|/, '').replace(/#\d+$/, '')).join(', ');
    return `View ${n}` + (gone.length ? `. Not found (renamed or deleted): ${names}${gone.length > 3 ? ` and ${gone.length - 3} more` : ''}` : '')
      + (res.stuck ? `. ${res.stuck} would not change.` : '');
  }

  async function clear(n) { const all = await saved(); delete all[n]; await put('tab:' + tabId(), all); }
  async function setRule(n, kind, value) {
    const all = structuredClone(await rules());
    all[n] = all[n] || {};
    if (value) all[n][kind] = value; else delete all[n][kind];
    await put('rules', all);
  }
  return { KINDS, save, recall, clear, setRule, rules, saved };
})();
