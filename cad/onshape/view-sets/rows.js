// Reads and clicks Onshape's own feature, parts and instance lists.
// Every Onshape class name this tool depends on is in this file: if Onshape changes its page, fix it here.
const Rows = (() => {
  const SEL = {
    row: '.os-list-item', name: '.os-list-item-name', inner: '.os-list-item-inner',
    eye: '.ns-visibility-icon', expander: '.node-expander', icon: '.os-list-item-icon use',
    hidden: 'ns-list-item-hidden', heading: 'os-parts-heading-item',
  };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const until = async (test, ms) => {
    const end = performance.now() + ms;
    while (!test()) { if (performance.now() > end) return false; await sleep(10); }
    return true;
  };
  const nameOf = row => (row.querySelector(SEL.name)?.textContent || '').trim();
  const isHidden = row => row.classList.contains(SEL.hidden);
  const isOpen = row => !!row.querySelector(SEL.expander + ' svg.expanded');
  const iconOf = row => {
    const u = row.querySelector(SEL.icon);
    return u ? (u.getAttribute('href') || u.getAttribute('xlink:href') || '') : '';
  };

  // The scrolling box has no class name of its own: it is the nearest scrollable box around the rows.
  function panes() {
    const found = new Set();
    for (const row of document.querySelectorAll(SEL.row)) {
      if (!row.offsetHeight) continue;
      let el = row.parentElement;
      while (el && !/auto|scroll/.test(getComputedStyle(el).overflowY)) el = el.parentElement;
      if (el) found.add(el);
    }
    return [...found];
  }

  const headingKind = text =>
    /^mate/i.test(text) ? 'mate' : /^surface/i.test(text) ? 'surface' : /part|mesh|item/i.test(text) ? 'part' : 'curve';
  // 'other' is any other feature. Onshape gives an eye only to those that are not solids (points, custom curves).
  const featureKind = icon =>
    /sketch/.test(icon) ? 'sketch' : /plane-button/.test(icon) ? 'plane'
      : /origin/.test(icon) ? 'origin' : /mate-connector/.test(icon) ? 'connector'
        : /curve(?!-pattern)|helix|spline/.test(icon) ? 'curve' : /icon-surface/.test(icon) ? 'surface'
          : /icon-(part|composite-part|mesh)/.test(icon) ? 'part' : 'other';

  function mouse(el, type, extra = {}) {
    const b = el.getBoundingClientRect();
    const Ev = type.startsWith('pointer') ? PointerEvent : MouseEvent;
    el.dispatchEvent(new Ev(type, {
      bubbles: !/enter|leave/.test(type), cancelable: true, view: window, button: 0, detail: 1,
      clientX: b.x + b.width / 2, clientY: b.y + b.height / 2, ...extra,
    }));
  }
  const hover = (row, on) => {
    const el = row.querySelector(SEL.inner);
    if (el) mouse(el, on ? 'mouseenter' : 'mouseleave');
  };
  async function toggleOpen(row) {
    const was = isOpen(row), el = row.querySelector(SEL.expander + ' svg') || row.querySelector(SEL.expander);
    for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) mouse(el, t);
    return until(() => !row.isConnected || isOpen(row) !== was, 600);
  }

  const topOf = (row, pane) =>
    Math.round(row.getBoundingClientRect().top - pane.getBoundingClientRect().top + pane.scrollTop);
  const drawn = pane => [...pane.querySelectorAll(SEL.row)]
    .map(row => ({ row, y: topOf(row, pane), h: row.getBoundingClientRect().height }))
    .filter(r => r.h > 0).sort((a, b) => a.y - b.y);
  // Onshape draws only the rows near the scroll position, and redraws a moment after a scroll.
  async function scrollTo(pane, y) {
    if (Math.abs(pane.scrollTop - y) < 1) return;
    pane.scrollTop = y;
    const inView = () => {
      const a = pane.scrollTop + 2, b = Math.min(pane.scrollTop + pane.clientHeight, pane.scrollHeight) - 30;
      const d = drawn(pane);
      return d.some(r => r.y <= a + r.h) && d.some(r => r.y + r.h >= b);
    };
    await until(inView, 500);
    await settle(pane);
  }
  // Wait until the drawn rows stop changing: Onshape swaps row elements shortly after a scroll or an opened group.
  async function settle(pane) {
    let last = null, same = 0;
    const end = performance.now() + 500;
    while (same < 2 && performance.now() < end) {
      await sleep(20);
      const now = drawn(pane), text = now.map(r => r.y + nameOf(r.row)).join('\n');
      same = last && text === last.text && now.every((r, i) => r.row === last.now[i].row) ? same + 1 : 0;
      last = { text, now };
    }
  }

  // Bring each {row, hide} to the wanted state by clicking its eye.
  // Returns {stuck, dead, changed, lost}: how many would not change, the items without an eye (suppressed, say),
  // how many changed, and whether Onshape replaced rows under us (read them again).
  async function setHidden(jobs, cancelled) {
    const wrong = j => j.row.isConnected && isHidden(j.row) !== j.hide;
    const dead = new Set(), clicked = new Set();
    let live = jobs;
    for (let round = 0; round < 3; round++) {
      const todo = live.filter(wrong);
      if (!todo.length || cancelled()) break;
      todo.forEach(j => hover(j.row, true));
      const sure = todo.filter(j => j.kind !== 'other'); // most other features have no eye, so do not wait for them
      await until(() => sure.every(j => j.row.querySelector(SEL.eye)), 300);
      if (sure.length < todo.length) await sleep(40);
      live = todo.filter(j => !j.row.isConnected || j.row.querySelector(SEL.eye)); // no eye: Onshape cannot hide it
      todo.filter(j => !live.includes(j)).forEach(j => dead.add(j.key));
      live.filter(wrong).forEach(j => { clicked.add(j); j.row.querySelector(SEL.eye).click(); });
      await until(() => !live.some(wrong), 1500);
      todo.forEach(j => hover(j.row, false));
    }
    return { stuck: live.filter(wrong).length, dead, changed: [...clicked].filter(j => !wrong(j)).length, lost: jobs.some(j => !j.row.isConnected) };
  }

  const TITLE = /^(Items|Mate features|Simulation features|Parts|Surfaces|Curves|Composite parts|Meshes) \(\d+\)$/;
  const isTitle = row => TITLE.test(nameOf(row)) || row.classList.contains(SEL.heading);
  const indentOf = row => parseFloat(row.querySelector('.node-indent')?.style.width) || 0;
  const isBodyPane = first => !!first && /^(Parts|Surfaces|Curves|Composite parts|Meshes) \(/.test(nameOf(first.row));

  // Walk the rows, top to bottom. Options, all optional:
  //   decide(item)  true = hide, false = show, null = leave. Without it the walk only reads, and says of each
  //                 'other' item whether it has an eye (points and custom curves do, extrudes do not).
  //   open(path, row)  whether to open a closed group; it is closed again afterwards. path = names of its groups + '>'
  //   reveal(path)     whether to show a hidden Derived feature first: its items cannot be shown one by one while it is
  //                    hidden. Items under it then carry revealed = true, so the extra ones can be hidden again.
  //   bodies = false   skip the parts list
  //   done()        true once nothing more is needed
  //   cancelled()   true when a newer key press took over
  // Returns {items, stuck, changed, dead}.
  async function walk({ decide = null, open = () => false, reveal = () => false, bodies = true, done = () => false, cancelled = () => false }) {
    const out = { items: [], stuck: 0, changed: 0, dead: new Set() };
    const stop = () => cancelled() || done();
    for (const pane of panes()) {
      if (!pane.clientHeight || stop()) continue;
      const start = pane.scrollTop, opened = [];
      let seenTo = -1, groups = [], retries = 0;
      await scrollTo(pane, 0);
      if (!bodies && isBodyPane(drawn(pane)[0])) { pane.scrollTop = start; continue; }
      while (!stop()) {
        const limit = pane.scrollTop + pane.clientHeight;
        const mark = { seenTo, groups, n: out.items.length };
        const jobs = [], unsure = [];
        let toOpen = null, toReread = false;
        for (const { row, y, h } of drawn(pane)) {
          if (y <= seenTo || y + h > limit + h) continue;
          seenTo = y;
          const name = nameOf(row), icon = iconOf(row), indent = indentOf(row);
          if (!name || row.classList.contains('ns-rollbackbar-holder')) continue;
          groups = groups.filter(g => g.indent < indent);
          const path = groups.map(g => g.name + '>').join('');
          const section = [...groups].reverse().find(g => g.kind)?.kind;
          const instance = row.classList.contains('is-instance');
          const title = isTitle(row), group = !!row.querySelector(SEL.expander);
          const own = featureKind(icon);
          const kind = own !== 'other' ? own : instance ? 'part' : section || 'other';
          if (!title && !/folder/.test(icon) && !(group && !instance && kind === 'other')) {
            const base = `${kind}|${path}${name}`;
            const nth = out.items.reduce((n, i) => n + (i.base === base), 1);
            const item = { base, key: `${base}#${nth}`, kind, name, hidden: isHidden(row), revealed: groups.some(g => g.revealed) };
            out.items.push(item);
            if (!decide && kind === 'other' && !item.hidden) unsure.push({ row, item });
            const hide = decide ? decide(item) : null;
            if (hide !== null && hide !== item.hidden) jobs.push({ row, hide, kind, key: item.key });
          }
          if (group || title) {
            const plain = name.replace(/ \(\d+\)$/, '');
            const covered = !title && !instance && isHidden(row) && reveal(`${path}${plain}>`);
            if (covered) await setHidden([{ row, hide: false, kind, key: '' }], cancelled);
            groups = [...groups, { indent, name: plain, kind: title ? headingKind(name) : null, revealed: covered }];
            if (covered && isOpen(row)) { out.changed++; toReread = true; break; }
            if (group && !isOpen(row) && open(`${path}${plain}>`, row)) { toOpen = { row, y }; break; } // the rows below move
          }
        }
        if (unsure.length) {
          unsure.forEach(u => hover(u.row, true));
          await sleep(60);
          unsure.forEach(u => { u.item.eye = !!u.row.querySelector(SEL.eye); hover(u.row, false); });
        }
        const res = await setHidden(jobs, cancelled);
        out.changed += res.changed;
        res.dead.forEach(k => out.dead.add(k));
        if (res.lost && retries++ < 5) {
          ({ seenTo, groups } = mark);
          out.items.length = mark.n;
          await settle(pane);
          continue;
        }
        out.stuck += res.stuck;
        if (stop()) break;
        if (toReread) { await settle(pane); continue; }
        if (toOpen) {
          const tall = pane.scrollHeight;
          if (await toggleOpen(toOpen.row)) {
            opened.push(toOpen.y);
            await until(() => pane.scrollHeight !== tall, 400);
            await settle(pane);
          }
          continue;
        }
        if (limit >= pane.scrollHeight - 1) break;
        const before = pane.scrollTop;
        await scrollTo(pane, Math.min(limit - 40, pane.scrollHeight - pane.clientHeight));
        if (pane.scrollTop <= before) break;
      }
      for (const y of opened.reverse()) {
        if (y < pane.scrollTop || y > pane.scrollTop + pane.clientHeight - 30) await scrollTo(pane, Math.max(0, y - 60));
        const hit = drawn(pane).find(r => Math.abs(r.y - y) < 3);
        if (hit && hit.row.querySelector(SEL.expander) && isOpen(hit.row)) await toggleOpen(hit.row);
      }
      pane.scrollTop = start;
    }
    return out;
  }

  // The rule for reading everything: open all groups, but in an assembly only folders and sections.
  const openAll = (path, row) => !document.querySelector(SEL.row + '.is-instance')
    || isTitle(row) || row.classList.contains('is-folder') || /folder/.test(iconOf(row));

  // Onshape's own "hide all construction" (Shift+P), then one click each for the Surfaces and Curves sections.
  // Nothing in the list is opened. Returns false if Onshape did not react (its shortcut was changed, say).
  async function hideConstruction() {
    const wire = r => /^(sketch|plane|origin|connector|curve)$/.test(featureKind(iconOf(r.row)));
    const shown = () => panes().flatMap(drawn).filter(r => wire(r) && !isHidden(r.row) && !r.row.classList.contains('not-computed'));
    const key = { key: 'P', code: 'KeyP', keyCode: 80, which: 80, shiftKey: true, bubbles: true, cancelable: true };
    document.body.dispatchEvent(new KeyboardEvent('keydown', key));
    document.body.dispatchEvent(new KeyboardEvent('keyup', key));
    const worked = await until(() => !shown().length, 1200);
    for (const pane of panes()) {
      const start = pane.scrollTop;
      if (pane.scrollHeight > pane.clientHeight) {
        if (start) await scrollTo(pane, 0);
        if (!isBodyPane(drawn(pane)[0])) { pane.scrollTop = start; continue; }
      } else if (!isBodyPane(drawn(pane)[0])) continue;
      for (let y = 0; ; y += pane.clientHeight - 60) {
        await scrollTo(pane, Math.min(y, pane.scrollHeight - pane.clientHeight));
        const heads = drawn(pane).filter(r => /^(Surfaces|Curves|Points|Wires) \(/.test(nameOf(r.row)));
        heads.forEach(r => hover(r.row, true));
        if (heads.length) await until(() => heads.every(r => r.row.querySelector(SEL.eye)), 200);
        heads.forEach(r => { r.row.querySelector(SEL.eye + '.eye_open')?.click(); hover(r.row, false); });
        if (y + pane.clientHeight >= pane.scrollHeight - 1) break;
      }
      pane.scrollTop = start;
    }
    return worked;
  }
  return { walk, openAll, hideConstruction };
})();
