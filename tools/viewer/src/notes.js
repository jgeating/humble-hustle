// Notes on the model (internal mode only): click a spot, write, and it goes to an agent, who answers in the same place.
// The sketches server keeps them (cadview/notes.py); when it cannot be reached they wait in this browser and go over the
// next time it can. A note holds its spot in its part's own coordinates, so its pin follows exploding, posing and the
// model's later versions; a version without that part lists the note but shows no pin.
//   mountNotes(ctx) -> {arm(), arming, place(x, y), load(), cancel(), menu(box), get count()}
// ctx: v, view, el, btn, api, say(text, act), model() {title, version, name}, what(x, y) (the face in words), now()/apply(state).

const WAIT = 'cadview.notes.waiting', SEEN = 'cadview.notes.seen', AGENT = 'cadview.agent', POLL_MS = 15000;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const write = (k, x) => { try { localStorage.setItem(k, JSON.stringify(x)); return true; } catch (e) { return false; } };

// append() writes false and null out as words: these are left out
const put = (box, ...kids) => box.append(...kids.filter((k) => k || k === 0));

export function mountNotes({ v, view, el, btn, api, say, model, what, now, apply, onChange }) {
  const base = api.replace(/\/$/, ''), THREE = v.THREE, layer = el('div', { class: 'cv-notes' }), card = el('div', { class: 'cv-notecard', hidden: true, role: 'dialog', 'aria-label': 'Note' });
  view.append(layer, card);
  let list = [], agents = [], online = false, arming = false, open = null, draft = null, showDone = false, seq = 0, box = null, busy = false;
  async function call(path, body) {
    const r = await fetch(base + path, { cache: 'no-store', targetAddressSpace: 'loopback', signal: AbortSignal.timeout(body && path.endsWith('/send') ? 40000 : 6000),
      ...(body ? { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } } : {}) });
    const j = await r.json().catch(() => ({})); if (!r.ok || j.ok === false) throw new Error(j.error || `the sketches server answered ${r.status}`); return j;
  }
  const waiting = () => read(WAIT, []).filter((n) => n.model === model().title);
  const keyOf = (it) => (it.p.g || '') + '/' + (it.label || it.p.n);
  const itemOf = (n) => v.items.find((it) => keyOf(it) === (n.group || '') + '/' + n.part);
  const spot = (n) => { const it = itemOf(n); return it && n.at ? new THREE.Vector3(...n.at).applyMatrix4(it.holder.matrix) : null; };
  const seenOf = (n) => read(SEEN, {})[n.id] || 0, answers = (n) => (n.replies || []).filter((r) => r.by !== 'owner').length, fresh = (n) => n.id && answers(n) > seenOf(n);
  // an agent may answer and mark a note done in one go: it stays in sight, pin and list, until its answer has been read
  const live = (n) => n.status !== 'done' || fresh(n);
  const shownNotes = () => list.filter((n) => showDone || live(n) || n === open);

  // ---- the server: what it has for this model, and what waited here goes over first
  async function load() {
    const m = model().title, me = ++seq; if (!m) return;
    try {
      const held = read(WAIT, []);
      if (held.length) { await call('/api/notes?model=' + encodeURIComponent(m)); for (const n of held) { await call('/api/notes', n); write(WAIT, read(WAIT, []).filter((x) => x.key !== n.key)); } }
      const got = await call('/api/notes?model=' + encodeURIComponent(m)); if (!Array.isArray(got)) throw new Error('an older sketches server');
      if (!agents.length) agents = await call('/api/agents').catch(() => []);
      if (me !== seq) return; online = true; const was = JSON.stringify(list); list = got;
      if (open?.id) open = list.find((n) => n.id === open.id) || null;
      if (JSON.stringify(list) !== was) { draw(); if (open && !card.contains(document.activeElement)) fill(); else if (!open && !draft) card.hidden = true; }
    } catch (e) { if (me !== seq) return; online = false; list = waiting(); draw(); }
  }
  setInterval(() => { if (!document.hidden && !busy && v.model) load(); }, POLL_MS);

  // ---- pins: numbered, following the part; faint when the spot is behind something
  let pinT = 0;
  function draw() {
    layer.textContent = '';
    for (const n of shownNotes()) { n._pin = el('button', { type: 'button', class: 'cv-notepin' + (n.status === 'done' && !fresh(n) ? ' done' : '') + (fresh(n) ? ' fresh' : '') + (n === open ? ' on' : ''), 'aria-label': `Note ${n.k ?? ''}: ${n.text.slice(0, 60)}`, text: n.k ?? '•', onclick: () => show(n) }); layer.append(n._pin); }
    if (draft) { draft._pin = el('i', { class: 'cv-notepin on', text: '+' }); layer.append(draft._pin); }
    place(); if (box) fillMenu(); onChange?.();
  }
  function place() {
    for (const n of [...shownNotes(), ...(draft ? [draft] : [])]) { const p = n._pin && spot(n); if (!n._pin) continue; n._pin.hidden = !p || !v.shown(itemOf(n)); if (n._pin.hidden) continue; const [x, y] = v.toScreen(p); n._pin.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`; }
    placeCard(); clearTimeout(pinT); pinT = setTimeout(behind, 180);
  }
  function behind() {
    const r = v.canvas.getBoundingClientRect(), eye = v.camera.position;
    for (const n of shownNotes()) { const p = n._pin && !n._pin.hidden && spot(n); if (!p) continue; const [x, y] = v.toScreen(p), h = v.hitAt(x + r.left, y + r.top); n._pin.classList.toggle('back', !!h && h.h.point.distanceTo(eye) < p.distanceTo(eye) - 0.02 * v.cam.R); }
  }
  function placeCard() {
    const n = draft || open; if (card.hidden || !n) return; const W = view.clientWidth, H = view.clientHeight, w = card.offsetWidth, h = card.offsetHeight, p = spot(n), [x, y] = p ? v.toScreen(p) : [W - w - 40, 140];
    const left = x + 22 + w < W - 8 ? x + 22 : x - 22 - w; card.style.left = Math.max(8, Math.min(W - w - 8, left)) + 'px'; card.style.top = Math.max(8, Math.min(H - h - 8, y - 24)) + 'px';
  }

  // ---- writing one
  function arm(on = true) { arming = on; view.classList.toggle('cv-noting', on); if (on) say('Click the spot the note is about (Esc to stop)'); }
  function at(x, y) {
    const m = v.pointAt(x, y, true), hit = v.hitAt(x, y); if (!m || !hit) return say('Click on a part: a note needs a spot (Esc to stop)');
    arm(false);
    const it = hit.it, inv = it.holder.matrix.clone().invert(), nrm = m.onCut ? null : hit.h.face.normal.clone().transformDirection(it.mesh.matrixWorld).transformDirection(inv), mo = model();
    const near = (a) => a.toArray().map((q) => +q.toFixed(4));
    open = null; draft = { part: it.label || it.p.n, group: it.p.g || '', at: near(m.p.clone().applyMatrix4(inv)), normal: nrm && near(nrm), face: m.onCut ? 'on the cut face' : what(x, y), units: v.model.units,
      model: mo.title, version: mo.version, version_name: mo.name, result: v.model.results?.[v.state.result]?.n, view: now() };
    draw(); fill(); card.querySelector('textarea').focus();
  }
  // the view as it is, the spot ringed, at most 1400 px wide
  function picture(n) {
    v.renderNow(); const c = v.canvas, k = Math.min(1, 1400 / c.width), out = document.createElement('canvas'); out.width = c.width * k; out.height = c.height * k;
    const g = out.getContext('2d'); g.fillStyle = getComputedStyle(view).backgroundColor; g.fillRect(0, 0, out.width, out.height); g.drawImage(c, 0, 0, out.width, out.height);
    const p = spot(n), s = p && v.toScreen(p), z = out.width / c.clientWidth;
    if (s) for (const [col, w] of [['#ffffff', 7], ['#e5484d', 3.5]]) { g.strokeStyle = col; g.lineWidth = w * z; g.beginPath(); g.arc(s[0] * z, s[1] * z, 15 * z, 0, 7); g.stroke(); }
    return out.toDataURL('image/jpeg', 0.85).split(',')[1];
  }
  const who = () => { const id = localStorage.getItem(AGENT); return agents.find((a) => a.id === id) || agents[0]; };
  async function keep(text, send) {
    const { _pin, ...d } = draft, n = { ...d, text, key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), picture: picture(draft) };
    try {
      if (!online) throw new Error('offline');
      const got = await call('/api/notes', n); draft = null; card.hidden = true; await load(); if (send) await sendAll([got.id]); else say(`Note ${got.k} kept. Send it from the Notes menu`);
    } catch (e) {
      if (online && e.message !== 'offline' && !/fetch|timed? ?out|abort/i.test(e.message)) return say('Not kept: ' + e.message);
      const held = { ...n, time: new Date().toLocaleString() };
      if (!write(WAIT, [...read(WAIT, []), held])) { delete held.picture; if (!write(WAIT, [...read(WAIT, []), held])) return say('Not kept: this browser has no room'); }
      draft = null; card.hidden = true; online = false; list = waiting(); draw(); say('The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back');
    }
  }
  async function sendAll(ids) {
    const a = who(); if (!a) return say('Kept, not sent: no agent takes notes yet'); busy = true; say(`Sending to ${a.name}…`);
    try { const r = await call('/api/notes/send', { ids, agent: a.id }); say(r.told === false ? `In ${a.name}'s mailbox, but its chat could not be told: ${r.why || 'no reason given'}` : `Sent to ${r.to}`); }
    catch (e) { say('Kept, not sent: ' + e.message); }
    busy = false; await load();
  }

  // ---- the card beside a pin: the draft, or a note with its answers
  function show(n, go) {
    draft = null; if (open === n && !go) { open = null; card.hidden = true; return draw(); }
    open = n; if (go && n.view) apply(n.view); if (n.id) write(SEEN, { ...read(SEEN, {}), [n.id]: answers(n) }); draw(); fill();
  }
  function fill() {
    const n = draft || open; card.hidden = !n; if (!n) return; card.textContent = '';
    const close = btn('✕', 'Close', { label: 'Close', class: 'cv-x', onclick: cancel }), a = who(), where = `${n.part}${n.face ? ', ' + n.face : ''}`;
    if (draft) {
      const t = el('textarea', { rows: '3', 'aria-label': 'Note', placeholder: 'What should change here?' }), go = (send) => { const s = t.value.trim(); if (!s) return t.focus(); for (const b of card.querySelectorAll('button')) b.disabled = true; keep(s, send).finally(() => { for (const b of card.querySelectorAll('button')) b.disabled = false; }); };
      t.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') cancel(); else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) go(true); };
      put(card, el('div', { class: 'cv-khead' }, el('b', { text: 'New note' }), close), el('small', { text: where }), t,
        el('div', { class: 'cv-row' }, btn(online && a ? `Send to ${a.name}` : 'Keep', online && a ? 'Keep it and send it now' : 'Keep it in this browser until the sketches server can be reached', { class: 'cv-primary', 'data-key': 'Ctrl+Enter', onclick: () => go(true) }), online && a && btn('Send later', 'Keep it; the Notes menu sends several together', { onclick: () => go(false) })));
    } else {
      const act = (what2, text) => call('/api/notes/change', { id: n.id, do: what2, text }).then(load).then(() => { fill(); }).catch((e) => say('Not changed: ' + e.message)), reply = el('input', { type: 'text', class: 'cv-find', 'aria-label': 'Answer', placeholder: 'Answer…' });
      reply.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') cancel(); else if (e.key === 'Enter' && reply.value.trim()) { const s = reply.value; reply.value = ''; act('reply', s).then(() => sendAll([n.id])); } };
      put(card, el('div', { class: 'cv-khead' }, el('b', { text: n.k ? `Note ${n.k}` : 'Note, waiting in this browser' }), close), el('small', { text: `${where} · ${n.version != null ? 'v' + n.version + ' · ' : ''}${n.time || ''}` }), el('p', { text: n.text }),
        ...(n.replies || []).map((r) => el('div', { class: 'cv-reply' + (r.by === 'owner' ? ' mine' : '') }, el('small', { text: `${r.by === 'owner' ? 'You' : r.by} · ${r.time}` }), el('p', { text: r.text }))), !itemOf(n) && el('small', { text: 'This version has no such part.' }),
        n.id && el('small', { class: 'cv-sent', text: state(n) }), n.id && n.sent && n.status !== 'done' && reply,
        n.id && el('div', { class: 'cv-row' }, !n.sent && a && btn(`Send to ${a.name}`, 'Send it now', { class: 'cv-primary', onclick: () => sendAll([n.id]).then(fill) }), n.view && btn('Go to view', 'The view it was written in', { onclick: () => { apply(n.view); fill(); } }),
          btn(n.status === 'done' ? 'Reopen' : 'Done', n.status === 'done' ? 'Open it again' : 'Dealt with: the pin goes away', { onclick: () => act(n.status === 'done' ? 'reopen' : 'done').then(() => { if (open?.status === 'done') { open = null; card.hidden = true; draw(); } }) }),
          btn('Delete', 'Take it off the model', { onclick: () => { const id = n.id; open = null; card.hidden = true; act('delete').then(() => say('Note deleted', ['Undo', () => call('/api/notes/change', { id, do: 'restore' }).then(load)])); } })));
    }
    placeCard();
  }
  const state = (n) => (n.status === 'done' ? (fresh(n) ? 'Done, with an answer' : 'Done') : !n.id ? 'Waits in this browser' : answers(n) ? `${answers(n)} answer${answers(n) > 1 ? 's' : ''}` : n.sent ? (n.sent.told === false ? `In ${n.sent.to}'s mailbox` : `Sent to ${n.sent.to}, ${n.sent.time.slice(5)}`) : 'Not sent');
  function cancel() { const was = arming || draft || open; if (arming) arm(false); draft = open = null; card.hidden = true; draw(); return !!was; }

  // ---- the Notes menu
  function fillMenu() {
    box.textContent = ''; const open2 = list.filter(live), rows = showDone ? list : open2, unsent = open2.filter((n) => n.id && !n.sent), a = who();
    box.append(btn('+ Write a note', 'Then click the spot it is about. Or right-click a part', { class: 'cv-primary cv-noteadd', onclick: () => { menuClose?.(); arm(true); } }));
    if (!rows.length) box.append(el('p', { class: 'cv-none1', text: 'No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture.' }));
    box.append(el('div', { class: 'cv-noterows' }, ...[...rows].reverse().map((n) => el('button', { type: 'button', class: 'cv-noterow' + (fresh(n) ? ' fresh' : ''), onclick: () => { menuClose?.(); show(n, true); } }, el('i', { text: n.k ?? '•', class: n.status === 'done' ? 'done' : '' }), el('span', {}, el('b', { text: n.text }), el('small', { text: `${n.part}${n.version != null ? ' · v' + n.version : ''} · ${state(n)}${itemOf(n) ? '' : ' · not in this version'}` }))))));
    if (unsent.length && a) box.append(btn(`Send ${unsent.length} to ${a.name}`, 'Every note not sent yet, together', { onclick: () => sendAll(unsent.map((n) => n.id)) }));
    if (list.some((n) => n.status === 'done')) box.append(el('label', { class: 'cv-bend' }, el('input', { type: 'checkbox', checked: showDone, onchange: (e) => { showDone = e.target.checked; draw(); } }), 'Show the ones that are done'));
    if (!online) box.append(el('small', { class: 'cv-off', text: 'The sketches server on your Mac cannot be reached from here: new notes wait in this browser.' }));
  }
  let menuClose = null;
  return { arm, at, load, cancel, place, get arming() { return arming; }, get busy() { return !!(draft || open || arming); }, get list() { return list; }, get online() { return online; },
    get count() { return list.filter(live).length; }, get fresh() { return list.some(fresh); }, menu(b, close) { box = b; menuClose = close; fillMenu(); },
    forget() { seq++; list = []; open = draft = null; arming = false; card.hidden = true; draw(); load(); } };
}
