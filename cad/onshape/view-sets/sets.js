// What each number key does. 1 hides everything but solids. 2 to 9 turn a set on or off:
// the things saved in this tab, or else every item of the chosen types.
const Sets = (() => {
  const KINDS = { sketch: 'Sketches', plane: 'Planes', connector: 'Mate connectors', mate: 'Mates', origin: 'Origin',
    curve: 'Curves', surface: 'Surfaces', part: 'Parts' };
  const COUNT = { sketch: 'sketch', plane: 'plane', connector: 'mate connector', mate: 'mate', origin: 'origin',
    curve: 'curve', surface: 'surface', other: 'other item' };
  let run = 0, last = Promise.resolve();
  const dead = {}; // tab + number: items Onshape cannot show, which must not make a set look half on
  const searched = new Set(); // missing items already looked for everywhere since the tab was opened
  const on = {}; // tab + number: whether the set was last turned on. Only a first guess: the walk checks it.

  // A new key press stops the one still running, and waits for it to put the list back.
  async function start(work) {
    const mine = ++run, before = last;
    let free;
    last = new Promise(r => { free = r; });
    await before;
    try {
      const res = mine === run ? await work(() => mine !== run) : null;
      return mine === run ? res : null;
    } finally { free(); }
  }

  const tabId = () => (location.pathname.match(/\/e\/([0-9a-f]{24})/) || [])[1] || null;
  const get = async (key, fallback) => {
    // reloading the add-on cuts it off from tabs that were already open
    if (!chrome.runtime?.id) throw new Error('RELOAD');
    return (await chrome.storage.local.get(key))[key] ?? fallback;
  };
  const put = (key, value) => chrome.storage.local.set({ [key]: value });
  const types = () => get('types', {});
  const saved = () => get('sets:' + tabId(), {});
  const NO_LIST = 'No feature list found. Open the list on the left, then try again.';
  const label = k => k.replace(/^[^|]*\|(.*>)?/, '').replace(/#\d+$/, '');
  const loose = k => k.split('|')[0] + '|' + label(k); // kind and name, wherever it sits

  async function save(n) {
    if (n === '1') return 'Number 1 always hides everything but solids. Save on 2 to 9.';
    if (!tabId()) return 'Open a Part Studio or an assembly first.';
    const res = await start(stop => Rows.walk({ cancelled: stop, open: Rows.openAll }));
    if (!res) return null;
    if (!res.items.length) return NO_LIST;
    const shown = res.items.filter(i => !i.hidden && i.kind !== 'part' && (i.kind !== 'other' || i.eye));
    const counts = Object.entries(COUNT).map(([k, word]) => [shown.filter(i => i.kind === k).length, word])
      .filter(([c]) => c).map(([c, word]) => `${c} ${word}${c === 1 ? '' : word === 'sketch' ? 'es' : 's'}`);
    if (!counts.length) return `Nothing to save on ${n}: only solids are shown.`;
    const all = await saved();
    all[n] = shown.map(i => i.key);
    await put('sets:' + tabId(), all);
    on[tabId() + n] = true;
    return `Saved ${n}: ${counts.join(', ')}.`;
  }

  async function hideAll() {
    const res = await start(async stop => {
      if (await Rows.hideConstruction()) return { stuck: 0, items: [1] };
      return Rows.walk({ decide: i => (i.kind === 'part' ? null : true), cancelled: stop, open: Rows.openAll });
    });
    if (!res) return null;
    if (!res.items.length) return NO_LIST;
    return '1: only solids shown' + (res.stuck ? `. ${res.stuck} would not hide.` : '');
  }

  async function toggle(n) {
    if (n === '1') return hideAll();
    const set = (await saved())[n], kinds = (await types())[n] || [];
    if (!set && !kinds.length) return `${n} is empty. Show what you want, then add Shift to the same keys to save it.`;
    const keys = new Set(set || []), id = tabId() + n;
    let mine, open, done, lost = [];
    const found = new Set();
    if (set) {
      const paths = [...keys].map(k => k.slice(k.indexOf('|') + 1));
      mine = i => keys.has(i.key) && !!found.add(i.key);
      open = path => paths.some(p => p.startsWith(path)); // only the groups that hold something of this set
      done = () => found.size === keys.size;
    } else {
      mine = i => kinds.includes(i.kind);
      open = Rows.openAll;
      done = () => false;
    }
    const bodies = set ? [...keys].some(k => /^(curve|surface|part)\|/.test(k)) : kinds.some(k => /curve|surface|part/.test(k));

    const flip = async stop => {
      let mixed = false, out;
      const hide = () => {
        found.clear();
        return Rows.walk({ open, bodies, done, cancelled: () => mixed || stop(), decide: i => {
          if (!mine(i) || mixed) return null;
          if (i.hidden) { mixed ||= !dead[id]?.has(i.key); return null; } // something was already off: turn the set on
          return true;
        } });
      };
      const show = () => { found.clear(); return Rows.walk({ open, reveal: open, bodies, done, cancelled: stop,
        decide: i => (mine(i) ? false : i.revealed ? true : null) }); };
      if (on[id]) {
        out = await hide();
        if (!mixed) { on[id] = false; return out; }
      }
      out = await show();
      dead[id] = out.dead;
      on[id] = true;
      if (out.changed || stop()) return out;
      out = await hide(); // all of it was on already
      on[id] = false;
      return out;
    };

    const res = await start(async stop => {
      const out = await flip(stop);
      lost = [...keys].filter(k => !found.has(k));
      const search = lost.filter(k => !searched.has(id + k));
      if (!search.length || stop() || !out.items.length) return out;
      // moved to another group? look everywhere, once, and remember the new place
      search.forEach(k => searched.add(id + k));
      const byName = new Map(search.map(k => [loose(k), k])), moved = {};
      await Rows.walk({ open: Rows.openAll, cancelled: stop, decide: i => {
        const old = !keys.has(i.key) && byName.get(loose(i.key));
        if (!old) return null;
        byName.delete(loose(i.key));
        moved[old] = i.key;
        return !on[id];
      } });
      if (Object.keys(moved).length) {
        const all = await saved();
        all[n] = [...keys].map(k => moved[k] || k);
        await put('sets:' + tabId(), all);
        lost = lost.filter(k => !moved[k]);
      }
      return out;
    });
    if (!res) return null;
    if (!res.items.length) return NO_LIST;
    const names = lost.slice(0, 3).map(label).join(', ');
    return `${n} ${on[id] ? 'on' : 'off'}`
      + (lost.length ? `. Not found (renamed or deleted): ${names}${lost.length > 3 ? ` and ${lost.length - 3} more` : ''}` : '')
      + (res.stuck ? `. ${res.stuck} would not change.` : '');
  }

  async function clear(n) { const all = await saved(); delete all[n]; await put('sets:' + tabId(), all); }
  async function setType(n, kind, wanted) {
    const all = await types();
    all[n] = (all[n] || []).filter(k => k !== kind).concat(wanted ? [kind] : []);
    await put('types', all);
  }
  return { KINDS, save, toggle, clear, setType, types, saved };
})();
