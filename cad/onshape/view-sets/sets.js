// What each number key does. 1 hides everything but solids. 2 to 9 turn a set on or off:
// the things saved in this tab, or else every item of the chosen types.
const Sets = (() => {
  const KINDS = { sketch: 'Sketches', plane: 'Planes', connector: 'Mate connectors', mate: 'Mates', origin: 'Origin',
    curve: 'Curves', surface: 'Surfaces', part: 'Parts' };
  const COUNT = { sketch: 'sketch', plane: 'plane', connector: 'mate connector', mate: 'mate', origin: 'origin',
    curve: 'curve', surface: 'surface', derived: 'derived feature', other: 'other item' };

  // engine.js runs in Onshape's page; questions and answers go through page events
  let count = 0;
  const ask = (job, data) => new Promise((resolve, reject) => {
    const n = ++count, timer = setTimeout(() => finish(new Error('RELOAD')), 8000);
    function finish(error, result) {
      clearTimeout(timer);
      document.removeEventListener('viewsets:answer', hear);
      if (error) reject(error); else resolve(result);
    }
    function hear(e) {
      const a = JSON.parse(e.detail);
      if (a.n === n) finish(a.error && new Error(a.error), a.result);
    }
    document.addEventListener('viewsets:answer', hear);
    document.dispatchEvent(new CustomEvent('viewsets:ask', { detail: JSON.stringify({ n, job, data }) }));
  });
  // one at a time, in the order the keys were pressed
  let last = Promise.resolve();
  const queue = work => (last = last.catch(() => {}).then(work));

  const tabId = () => (location.pathname.match(/\/e\/([0-9a-f]{24})/) || [])[1] || null;
  const get = async (key, fallback) => {
    // reloading the add-on cuts it off from tabs that were already open
    if (!chrome.runtime?.id) throw new Error('RELOAD');
    return (await chrome.storage.local.get(key))[key] ?? fallback;
  };
  const put = (key, value) => chrome.storage.local.set({ [key]: value });
  const types = () => get('types', {});
  const saved = () => get('views:' + tabId(), {});

  const save = n => queue(async () => {
    if (n === '1') return 'Number 1 always hides everything but solids. Save on 2 to 9.';
    const all = await saved(), items = await ask('read');
    const shown = items.filter(i => i.visible && i.kind !== 'part');
    const counts = Object.entries(COUNT).map(([k, word]) => [shown.filter(i => i.kind === k).length, word])
      .filter(([c]) => c).map(([c, word]) => `${c} ${word}${c === 1 ? '' : word === 'sketch' ? 'es' : 's'}`);
    if (!counts.length) return `Nothing to save on ${n}: only solids are shown.`;
    all[n] = shown.map(({ id, name }) => ({ id, name }));
    await put('views:' + tabId(), all);
    return `Saved ${n}: ${counts.join(', ')}.`;
  });

  const toggle = n => queue(async () => {
    if (n === '1') {
      const left = await ask('hideAll');
      return '1: only solids shown' + (left ? `. ${left} would not hide.` : '');
    }
    const set = (await saved())[n], kinds = (await types())[n] || [];
    if (!set && !kinds.length) return `${n} is empty. Show what you want, then add Shift to the same keys to save it.`;
    const items = await ask('read'), ids = set && new Set(set.map(i => i.id));
    const mine = items.filter(i => (set ? ids.has(i.id) : kinds.includes(i.kind)));
    const show = mine.some(i => !i.visible); // partly on counts as off: this press turns the rest on
    const left = await ask('set', { ids: mine.map(i => i.id), show });
    const here = new Set(mine.map(i => i.id)), gone = (set || []).filter(i => !here.has(i.id));
    const names = gone.slice(0, 3).map(i => i.name).join(', ');
    return `${n} ${show ? 'on' : 'off'}`
      + (gone.length ? `. No longer in this tab: ${names}${gone.length > 3 ? ` and ${gone.length - 3} more` : ''}` : '')
      + (left ? `. ${left} would not change.` : '');
  });

  async function clear(n) { const all = await saved(); delete all[n]; await put('views:' + tabId(), all); }
  async function setType(n, kind, wanted) {
    const all = await types();
    all[n] = (all[n] || []).filter(k => k !== kind).concat(wanted ? [kind] : []);
    await put('types', all);
  }
  return { KINDS, save, toggle, clear, setType, types, saved };
})();
