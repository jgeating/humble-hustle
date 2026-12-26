// Saved views (the View menu): a name, a small picture and everything that makes the view up: the camera, section,
// explode, hidden and see-through parts, pose. Kept in this browser, per model (ui.js viewsKey), so they work across a
// model's versions: parts are stored by their name in the tree, not by number, and a part a version lacks is skipped.
// Every model also gets suggestions worked out from its parts: covers off, cut in half, pulled apart.
import { keyOf } from './match.js';

const PRE = 'cadview.views.', COVER = /\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i;

export function savedViews(v) {
  let name = '', list = [];
  const read = () => { try { const l = JSON.parse(localStorage.getItem(PRE + name) || '[]'); return Array.isArray(l) ? l.filter((x) => x && x.n && x.s) : []; } catch (e) { return []; } };
  const write = () => { try { localStorage.setItem(PRE + name, JSON.stringify(list)); return true; } catch (e) { return false; } };

  // the view on screen, parts by name
  function now() {
    const s = v.getState(), names = (ks) => ks.map((k) => keyOf(v.items[k])); const { hide, see, gh, ...rest } = s;
    return { ...rest, hide: names(hide), see: names(see), gh: gh && gh.map(([op, ks]) => [op, names(ks)]) };
  }
  // a view with its parts by name, as numbers of the model on screen
  function numbered(s) {
    const at = new Map(v.items.map((it) => [keyOf(it), it.k])), nums = (l) => (l || []).map((n) => at.get(n)).filter((k) => k !== undefined);
    return { ...s, x: s.x || 0, s: s.s || null, hide: nums(s.hide), see: nums(s.see), gh: (s.gh || []).map(([op, l]) => [op, nums(l)]) };
  }
  const apply = (s) => v.setState(numbered(s));
  // the suggestions: functions, since they are fitted to the window they open in
  function suggested() {
    const out = [], covers = v.items.filter((it) => COVER.test((it.p.g || '').replace(/[_/]/g, ' ') + ' ' + it.p.n.replace(/_/g, ' '))), base = { x: 0, s: null, see: [], hide: [], pose: v.getState().pose };
    const go = (s, after) => () => { v.setState({ ...base, ...s }); v.view('iso'); after?.(); };
    if (covers.length && covers.length < v.items.length) out.push({ n: 'Covers off', go: go({ hide: covers.map((it) => it.k) }) });
    out.push({ n: 'Cut in half', go: go({}, () => { v.section({ axis: 'y' }); v.view('iso'); }) });
    if (v.items.length > 1) out.push({ n: 'Pulled apart', go: go({}, () => { v.setExplode(0.6); v.fit(); }) });
    return out;
  }
  // a small picture of a view that is not on screen: go there, draw, come back, all before the browser paints
  function picture(go, w = 132, h = 88, close = true) {
    const was = v.getState(), cut = v.beforeCut;
    try { go(); return shoot(w, h, close); } finally { v.setState(was); v.beforeCut = cut; v.renderNow(); }
  }
  // close: crop to what is drawn, so the model fills the picture; else the view as it is on screen, its middle
  function shoot(w = 132, h = 88, close = false) {
    v.renderNow(); const c = v.canvas, out = document.createElement('canvas'); out.width = w * 2; out.height = h * 2;
    const g = out.getContext('2d'); g.fillStyle = getComputedStyle(v.host).backgroundColor; g.fillRect(0, 0, out.width, out.height);
    let [x, y, cw, ch] = [0, 0, c.width, c.height];
    if (close) {
      const p = document.createElement('canvas'), W = p.width = 160, H = p.height = Math.max(1, Math.round(160 * c.height / c.width)), k = p.getContext('2d', { willReadFrequently: true }); k.drawImage(c, 0, 0, W, H);
      const d = k.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = 4 * (j * W + i); if (Math.abs(d[q] - d[0]) + Math.abs(d[q + 1] - d[1]) + Math.abs(d[q + 2] - d[2]) + Math.abs(d[q + 3] - d[3]) > 24) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); } }
      if (x1 >= x0) { const z = c.width / W; [x, y, cw, ch] = [(x0 - 2) * z, (y0 - 2) * z, (x1 - x0 + 5) * z, (y1 - y0 + 5) * z]; }
    }
    const z = close ? Math.min(out.width / cw, out.height / ch) : Math.max(out.width / cw, out.height / ch); g.imageSmoothingQuality = 'high';
    g.drawImage(c, x, y, cw, ch, (out.width - cw * z) / 2, (out.height - ch * z) / 2, cw * z, ch * z);
    return out.toDataURL('image/jpeg', 0.8);
  }
  return {
    open(key, title) {
      if (key === name) return;
      try { const was = localStorage.getItem(PRE + title); if (was && key !== title && !localStorage.getItem(PRE + key)) { localStorage.setItem(PRE + key, was); localStorage.removeItem(PRE + title); } } catch (e) { /* private mode */ }      // the first day's views were kept by title
      name = key; list = read();
    }, get list() { return list; }, suggested, picture, apply, numbered, now, put: apply,
    add(n) { const x = { n, s: now(), img: shoot(), at: Date.now() }; list.push(x); if (!write()) { list.pop(); return null; } return x; },
    nextName() { let i = list.length + 1; while (list.some((x) => x.n === 'View ' + i)) i++; return 'View ' + i; },
    remove(x) { const i = list.indexOf(x); if (i < 0) return () => {}; list.splice(i, 1); write(); return () => { list.splice(i, 0, x); write(); }; },
  };
}
