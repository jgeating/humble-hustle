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
    /^mate/i.test(text) ? 'mate' : /^curve/i.test(text) ? 'curve' : /^surface/i.test(text) ? 'surface' : 'part';
  const featureKind = icon =>
    /sketch/.test(icon) ? 'sketch' : /plane-button/.test(icon) ? 'plane'
      : /origin/.test(icon) ? 'origin' : /mate-connector/.test(icon) ? 'connector' : 'other';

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
  // Returns {stuck, lost}: how many would not change, and whether Onshape replaced rows under us (read them again).
  async function setHidden(jobs, cancelled) {
    const wrong = j => j.row.isConnected && isHidden(j.row) !== j.hide;
    let live = jobs;
    for (let round = 0; round < 3; round++) {
      const todo = live.filter(wrong);
      if (!todo.length || cancelled()) break;
      todo.forEach(j => hover(j.row, true));
      await until(() => todo.every(j => j.row.querySelector(SEL.eye)), 200);
      live = todo.filter(j => !j.row.isConnected || j.row.querySelector(SEL.eye)); // no eye: Onshape cannot hide it
      live.filter(wrong).forEach(j => j.row.querySelector(SEL.eye).click());
      await until(() => !live.some(wrong), 1500);
      todo.forEach(j => hover(j.row, false));
    }
    return { stuck: live.filter(wrong).length, lost: jobs.some(j => !j.row.isConnected) };
  }

  // Walk every row, top to bottom, opening closed groups on the way and closing them again after.
  // decide(item) returns true (hide), false (show) or null (leave). Returns {items, stuck}.
  async function walk(decide, cancelled = () => false) {
    const out = { items: [], stuck: 0 };
    const assembly = !!document.querySelector(SEL.row + '.is-instance');
    for (const pane of panes()) {
      if (!pane.clientHeight) continue;
      const start = pane.scrollTop, opened = [];
      let done = -1, kindHere = null, parent = '', retries = 0;
      await scrollTo(pane, 0);
      await settle(pane);
      while (!cancelled()) {
        const limit = pane.scrollTop + pane.clientHeight;
        const mark = { done, kindHere, parent, n: out.items.length };
        const jobs = [];
        let toOpen = null;
        for (const { row, y, h } of drawn(pane)) {
          if (y <= done || y + h > limit + h) continue;
          const name = nameOf(row), icon = iconOf(row), child = row.classList.contains('child-feature');
          const title = /^(Items|Mate features|Parts|Surfaces|Curves|Composite parts|Meshes) \(\d+\)$/.test(name)
            || row.classList.contains(SEL.heading);
          // In an assembly only folders and section titles open: sub-assemblies and mates count as one item each.
          const canOpen = row.querySelector(SEL.expander)
            && (!assembly || title || row.classList.contains('is-folder') || /folder/.test(icon));
          done = y;
          if (title) kindHere = headingKind(name);
          else if (canOpen) parent = name.replace(/ \(\d+\)$/, '');
          else if (name && !row.classList.contains('ns-rollbackbar-holder')) {
            const own = featureKind(icon);
            const kind = own !== 'other' ? own : kindHere || (row.classList.contains('is-instance') ? 'part' : 'other');
            const base = `${kind}|${child ? parent + '>' : ''}${name}`;
            const nth = out.items.reduce((n, i) => n + (i.base === base), 1);
            const item = { base, key: `${base}#${nth}`, kind, name, hidden: isHidden(row) };
            out.items.push(item);
            const hide = decide ? decide(item) : null;
            if (hide !== null && hide !== item.hidden) jobs.push({ row, hide });
          }
          if (canOpen && !isOpen(row)) { toOpen = { row, y }; break; } // opening it moves the rows below
        }
        const res = await setHidden(jobs, cancelled);
        if (res.lost && retries++ < 5) {
          ({ done, kindHere, parent } = mark);
          out.items.length = mark.n;
          await settle(pane);
          continue;
        }
        out.stuck += res.stuck;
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
        await scrollTo(pane, Math.max(0, y - 60));
        const hit = drawn(pane).find(r => Math.abs(r.y - y) < 3);
        if (hit && hit.row.querySelector(SEL.expander) && isOpen(hit.row)) await toggleOpen(hit.row);
      }
      pane.scrollTop = start;
    }
    return out;
  }
  return { walk };
})();
