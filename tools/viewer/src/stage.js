// The stage: one recorded run under every mode that has a time. It moves the model, follows it with the camera, draws the
// ground, the path and stills along it, and holds the bar at the bottom: play, speed, trim, camera, save as video.
// Switching mode keeps the record, the moment, the speed and the trim, so one instant can be seen as force, then heat, then stress.
import * as THREE from './three.js';
import { Records } from './record.js';
import { createClock, speedName, SPEEDS } from './clock.js';
import { strip, fmt, LINES } from './strip.js';

const V3 = THREE.Vector3, M4 = THREE.Matrix4;
export const CAMS = [['still', 'Hold it still', 'The world turns round it. Best for reading forces and loads'], ['follow', 'Follow', 'Keeps up with it, looking from the side you chose.'], ['chase', 'Chase', 'Stays behind it as it turns'], ['ground', 'From one spot', 'Seen from a fixed place on the ground, turning to follow it'], ['path', 'Whole path', 'The camera stands still and the whole path is in view']];

// a file to the reader: through the host's own way where the page runs in a frame that blocks downloads, else a plain link
async function saveFile(blob, filename) {
  try { const d = await Promise.race([window.claude?.use?.('downloads') ?? null, new Promise((f) => setTimeout(f, 4000, null))]); if (d) { await d.save({ filename, data: blob }); return true; } } catch (e) { console.warn('cadview: save:', e.message); return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); return true;
}

const GRID = { vertexShader: 'varying vec2 u; varying float d; void main(){ u=position.xy; vec4 p=modelViewMatrix*vec4(position,1.); d=-p.z; gl_Position=projectionMatrix*p; }',
    fragmentShader: 'varying vec2 u; varying float d; uniform float cell, far; uniform vec3 ink, fill; float g(vec2 p,float w){ vec2 q=abs(fract(p-.5)-.5)/fwidth(p); return 1.-min(min(q.x,q.y)/w,1.); } void main(){ float a=g(u/cell,1.)*.35*(1.-smoothstep(.0,.5,fwidth(u.x/cell)*1.5))+g(u/(cell*10.),1.6)*.55; float f=1.-smoothstep(far*.25,far*.5,length(u)); float o=max(a,.22)*f; if(o<.004) discard; gl_FragColor=vec4(mix(fill,ink,a),o); }' };
// a ground of lines a metre apart, bolder every ten, that fades with distance: a plane to put into a scene
export function ground(T, { size, cell, ink, fill }) { return new T.Mesh(new T.PlaneGeometry(size, size), new T.ShaderMaterial({ ...GRID, transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { cell: { value: cell }, far: { value: size }, ink: { value: new T.Color(ink) }, fill: { value: new T.Color(fill) } } })); }
export function createStage({ v, view, host, el, btn, pad, flash }) {
  const clock = createClock(); let F = null, fl = null, on = false, cam = 'follow', shown = { world: true, ghosts: true }, lines = [], user = null, off = [], url = null, yaw = 0, gone = null, pathCam = null, lastCam = null, moves = false, chose = null, tell = null, seen = null;
  const m = () => F?.h.m || 1000, root = () => v.bodies.filter((b) => !b.parent && !b.joint).map((b) => b.n);
  const R = new M4(), W = new M4(), T = new M4(), N = new M4(), q = new THREE.Quaternion(), tmp = new V3();

  // ---- the world
  const world = new THREE.Group(); world.matrixAutoUpdate = false; let parts = [], drop = null, low = 0, eye = null, box = null, headings = null;
  function clear() { for (const o of parts) { world.remove(o); o.traverse?.((x) => { x.geometry?.dispose(); [].concat(x.material || []).forEach((k) => k.dispose()); }); } parts = []; drop = null; }
  function theme() { const c = getComputedStyle(host), dark = c.colorScheme === 'dark'; return { ink: dark ? '#8fa7a5' : '#5d7472', fill: dark ? '#24302e' : '#c3d0cb', dark }; }
  function fk(pose) {          // every body's place for a pose, without touching the model on screen
    const out = new Map(); for (const b of v.bodies) { const M = new M4(); if (b.parent) M.copy(out.get(b.parent.n)); if (b.joint) { const x = (pose[b.n] ?? b.joint.home ?? 0) - (b.joint.home ?? 0); if (b.joint.type === 'slide') M.multiply(T.makeTranslation(b.d.x * x, b.d.y * x, b.d.z * x)); else M.multiply(T.makeTranslation(b.o.x, b.o.y, b.o.z)).multiply(new M4().makeRotationAxis(b.d, x * Math.PI / 180)).multiply(T.makeTranslation(-b.o.x, -b.o.y, -b.o.z)); } out.set(b.n, M); } return out;
  }
  const placed = (t, out = new M4()) => { const p = fl.place(t), k = m(); return out.makeRotationFromQuaternion(fl.turn(t, q)).setPosition(p[0] * k, p[1] * k, p[2] * k); };
  // the model as a few light shells, one per body, for the stills
  let shells = null, shellsOf = null;
  function shell() {
    if (shellsOf === v.model) return shells; shellsOf = v.model; const by = new Map(), want = new Set(v.match(F.h.ghosts || ['*']));
    for (const it of v.items) if (want.has(it.k)) { const n = it.body?.n || root()[0]; if (!by.has(n)) by.set(n, []); by.get(n).push(it); }
    shells = [...by].map(([n, its]) => { let c = 0; for (const it of its) c += it.idx.length; const P = new Float32Array(c * 3); let k = 0; for (const it of its) for (const j of it.idx) { P[k++] = it.world[3 * j]; P[k++] = it.world[3 * j + 1]; P[k++] = it.world[3 * j + 2]; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.computeVertexNormals(); return [n, g]; }); return shells;
  }
  function build() {
    clear(); if (!fl?.pos) return; const k = m(), t = theme(), P = fl.pos; box = new THREE.Box3(); for (let i = 0; i < fl.n; i++) box.expandByPoint(tmp.set(P[3 * i] * k, P[3 * i + 1] * k, P[3 * i + 2] * k)); const ext = box.getSize(new V3()).length();
    // the floor: where the run says (`ground`, metres), else under the lowest point it reaches
    let under = Infinity; if (!Number.isFinite(fl.f.ground)) { const all = new THREE.Box3(); for (const it of v.items) all.expandByPoint(it.lo).expandByPoint(it.hi); const M = new M4(); for (let i = 0; i < fl.n; i += Math.max(1, Math.floor(fl.n / 400))) under = Math.min(under, all.clone().applyMatrix4(placed(fl.t[i], M)).min.z); }          /* its box as it is tilted: never above its lowest point */
    low = Number.isFinite(fl.f.ground) ? fl.f.ground * k : under; v.setReach(3 * ext + 60 * k);
    const far = 2.4 * ext + 140 * k, c = box.getCenter(new V3()), grid = ground(THREE, { size: far, cell: k, ink: t.ink, fill: t.fill });
    grid.position.set(Math.round(c.x / k / 10) * k * 10, Math.round(c.y / k / 10) * k * 10, low); grid.renderOrder = -2; add(grid, 'world');
    path(); drop = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3)), new THREE.LineBasicMaterial({ color: t.ink, transparent: true, opacity: 0.7 })); drop.frustumCulled = false; if (!(fl.f.plumb ?? F.h.plumb)) { drop.geometry.dispose(); drop.material.dispose(); drop = null; } else add(drop, 'world');
    // where someone would stand: beside the record, across its widest side, eyes at 1.7 m
    const s = box.getSize(new V3()), side = s.x > s.y ? new V3(0, -1, 0) : new V3(1, 0, 0); eye = c.clone().addScaledVector(side, Math.max(12 * k, 0.9 * ext + 5 * k)); eye.z = low + 1.7 * k;
    ghosts();
    // which way it is going, smoothed over about half a second, for the chase camera
    const h = new Float32Array(fl.n); let was = null; for (let i = 0; i < fl.n; i++) { let a = i, b = i; while (a > 0 && fl.t[i] - fl.t[a] < 0.35) a--; while (b < fl.n - 1 && fl.t[b] - fl.t[i] < 0.35) b++; const dx = P[3 * b] - P[3 * a], dy = P[3 * b + 1] - P[3 * a + 1], dt = fl.t[b] - fl.t[a] || 1; let x = was ?? 0; if (Math.hypot(dx, dy) / dt > 1.5) x = Math.atan2(dy, dx); if (was !== null) { while (x - was > Math.PI) x -= 2 * Math.PI; while (x - was < -Math.PI) x += 2 * Math.PI; x = was + (x - was) * 0.25; } h[i] = was = x; } headings = h;
  }
  function add(o, kind) { o.userData.kind = kind; o.visible = visible(kind); world.add(o); parts.push(o); }
  const visible = (kind) => cam !== 'still' && (kind === 'world' ? shown.world : shown.world && shown.ghosts);
  function path() {
    const k = m(), P = fl.pos, pos = [], col = [], id = lines.find((l) => l.path)?.id || (fl.ch.speed ? 'speed' : null), A = id && fl.ch[id], [lo, hi] = A ? fl.bounds(id) : [0, 1], a = new THREE.Color('#2f7fc1'), b = new THREE.Color('#e8732c'), c = new THREE.Color(), step = Math.max(1, Math.floor(fl.n / 900));
    for (let i = 0; i + step < fl.n; i += step) for (const j of [i, i + step]) { pos.push(P[3 * j] * k, P[3 * j + 1] * k, P[3 * j + 2] * k); c.copy(a).lerp(b, A ? (Math.abs(A[j]) - Math.max(0, lo)) / (Math.max(Math.abs(hi), Math.abs(lo)) - Math.max(0, lo) || 1) : 0); col.push(c.r, c.g, c.b); }
    const g = new THREE.LineSegmentsGeometry(); g.setPositions(pos); g.setColors(col); const o = new THREE.LineSegments2(g, new THREE.LineMaterial({ vertexColors: true, linewidth: 3, transparent: true, opacity: 0.9 })); o.frustumCulled = false; add(o, 'world');
  }
  function ghosts() {
    for (const o of parts.filter((x) => x.userData.kind === 'ghost')) { world.remove(o); o.material.dispose(); o.dispose?.(); } parts = parts.filter((x) => x.userData.kind !== 'ghost'); if (!shown.ghosts || !fl?.pos) return;
    // spaced by distance as well as time, so that they never pile up where it stands still
    const t = [], k = m(), gap = 1.15 * v.cam.R / k; let last = null; for (let i = 0; i < fl.n; i++) { if (fl.t[i] < clock.a || fl.t[i] > clock.b) continue; const p = [fl.pos[3 * i], fl.pos[3 * i + 1], fl.pos[3 * i + 2]]; if (!last || Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) >= gap) { t.push(fl.t[i]); last = p; } } while (t.length > 40) for (let i = t.length - 2; i > 0; i -= 2) t.splice(i, 1);
    const poses = t.map((x) => [placed(x), fk(fl.pose(x))]), A = new M4(); for (const [n, g] of shell()) { const o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: theme().dark ? '#9db4c2' : '#8aa2b3', transparent: true, opacity: 0.3, roughness: 0.8, side: THREE.DoubleSide }), poses.length); poses.forEach(([X, B], i) => o.setMatrixAt(i, A.copy(X).multiply(B.get(n) || new M4()))); o.userData.times = t; o.frustumCulled = false; o.renderOrder = -1; add(o, 'ghost'); }
  }

  // ---- the moment on screen
  function show() {
    if (!on || !fl) return; const t = clock.t, k = m(), p = fl.place(t); placed(t, R); const at = new V3(p[0] * k, p[1] * k, p[2] * k);
    // W: from the world to the picture. The machine stays near the middle, where numbers are exact, and the world moves past.
    if (cam === 'still') W.copy(R).invert(); else if (cam === 'path') W.makeTranslation(...box.getCenter(tmp).negate().toArray()); else W.makeTranslation(-at.x, -at.y, -at.z);
    world.matrix.copy(W); world.matrixWorldNeedsUpdate = true; N.copy(W).multiply(R);
    if (drop) { const a = drop.geometry.attributes.position; a.setXYZ(0, at.x, at.y, at.z); a.setXYZ(1, at.x, at.y, low); a.needsUpdate = true; }
    for (const o of parts) if (o.userData.kind === 'ghost') { const T_ = o.userData.times; o.visible = visible('ghost'); if (cam !== 'path') { let n = 0; for (const x of T_) if (x <= t - 0.12) n++; o.count = n; } else o.count = T_.length; }
    v.setMoment(fl.pose(t), Object.fromEntries(root().map((n) => [n, N])));
    if (cam === 'chase' && headings) { const h = fl.num(headings, t), d = h - yaw; if (Math.abs(d) > 1e-5) { v.cam.q.premultiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 0, 1), d)); v.cam.target.applyAxisAngle(new V3(0, 0, 1), d); yaw = h; v.place(); } }
    if (cam === 'ground' && seen && Math.abs(seen.dot(v.cam.q)) < 0.99999) { seen = null; setCam('follow', false); return; }          // turned by hand: let go of the watcher's place, keep following
    if (cam === 'ground') { const d = eye.clone().sub(at); v.lookFrom(d.toArray()); v.place(); seen = v.cam.q.clone(); }
    readout(); user?.(t, fl); v.redraw();
  }
  function pickCam(c) { if (moves) chose = c; setCam(c); }
  function setCam(c, frame = true) {
    if (!fl?.pos && c !== 'still') c = 'still'; const was = cam; cam = c; seen = null; v.emit('camera', c); for (const o of parts) o.visible = visible(o.userData.kind); draw(); if (!frame || !on) { show(); return; }
    if (c === 'path') { pathCam ||= { q: v.cam.q.clone(), t: v.cam.target.clone(), d: v.cam.dist }; const s = box.getSize(new V3()), c0 = box.getCenter(new V3()), [w, h] = v.freeSize(), k = m(), P = fl.pos; v.cam.target.set(0, 0, 0); v.lookFrom([s.x > s.y ? 0.35 : 1, s.x > s.y ? -1 : 0.35, 0.28]);
      // the nearest the camera can stand with every point of the path in view, and room for the machine at its ends
      const rx = new V3(1, 0, 0).applyQuaternion(v.cam.q), ry = new V3(0, 1, 0).applyQuaternion(v.cam.q), rz = new V3(0, 0, 1).applyQuaternion(v.cam.q), tan = Math.tan(Math.PI / 12) * h / host.clientHeight, x = [1e12, -1e12], y = [1e12, -1e12]; for (let i = 0; i < fl.n; i++) { tmp.set(P[3 * i] * k, P[3 * i + 1] * k, P[3 * i + 2] * k).sub(c0); const a = tmp.dot(rx), b = tmp.dot(ry); x[0] = Math.min(x[0], a); x[1] = Math.max(x[1], a); y[0] = Math.min(y[0], b); y[1] = Math.max(y[1], b); }
      v.cam.target.addScaledVector(rx, (x[0] + x[1]) / 2).addScaledVector(ry, (y[0] + y[1]) / 2); let D = 0; const room = 0.9 * v.cam.R; for (let i = 0; i < fl.n; i++) { tmp.set(P[3 * i] * k, P[3 * i + 1] * k, P[3 * i + 2] * k).sub(c0).sub(v.cam.target); D = Math.max(D, (Math.max(Math.abs(tmp.dot(ry)) + room, (Math.abs(tmp.dot(rx)) + room) * h / w)) / tan + tmp.dot(rz)); } v.cam.dist = D; }
    else if (was === 'path' && pathCam) { v.cam.q.copy(pathCam.q); v.cam.target.copy(pathCam.t); v.cam.dist = pathCam.d; pathCam = null; }
    if (c === 'still') { show(); v.cam.target.set(0, 0, 0); v.lookFrom([0.75, -1.5, 0.5]); v.cam.dist = 1.05 * v.cam.R / Math.tan(Math.PI / 12); } else if (c === 'follow') { v.cam.target.set(0, 0, 0); const h = fl.num(headings, fl.t0 + 0.3); v.lookFrom([Math.sin(h) + 0.25 * Math.cos(h), -Math.cos(h) + 0.25 * Math.sin(h), 0.35]); } else if (c === 'chase') { yaw = fl.num(headings, clock.t); v.cam.target.set(0, 0, 0); v.lookFrom([-Math.cos(yaw), -Math.sin(yaw), 0.35]); }
    v.place(); show();
  }

  // ---- the bar
  const pick = el('select', { 'aria-label': 'Which run', class: 'cvs-pick', onchange: () => load(pick.value) }), playB = btn('', 'Play or pause', { class: 'cvs-play', 'data-key': 'Shift+Space', onclick: () => clock.toggle() }), time = el('span', { class: 'cvs-time' });
  const step = (n) => () => { if (!fl) return; clock.pause(); const [i, f] = fl.at(clock.t), k = Math.min(fl.n - 1, Math.max(0, n > 0 ? i + 1 + (f > 0.999 ? 1 : 0) : f > 0.001 ? i : i - 1)); clock.set(Math.min(clock.b, Math.max(clock.a, fl.t[k]))); };
  const slower = btn('−', 'Slower', { class: 'cvs-s', onclick: () => clock.faster(-1) }), rate = el('span', { class: 'cvs-rate' }), faster = btn('+', 'Faster', { class: 'cvs-s', onclick: () => clock.faster(1) });
  const camB = el('select', { 'aria-label': 'Camera', class: 'cvs-pick', 'data-tip': 'How the camera follows', onchange: () => pickCam(camB.value) }, ...CAMS.map(([id, n]) => el('option', { value: id, text: n })));
  const loopB = btn('Loop', 'Start again at the end', { class: 'cvs-t', onclick: () => { clock.loop = !clock.loop; draw(); } }), ghostB = btn('Stills', 'Copies of it along the path, to see the whole movement at once', { class: 'cvs-t', onclick: () => { shown.ghosts = !shown.ghosts; ghosts(); draw(); show(); } });
  const whole = btn('Untrim', 'Back to the whole run', { class: 'cvs-t', onclick: () => clock.trim(clock.lo, clock.hi) }), saveB = btn('Save video', 'A video of this stretch, at this speed and from this camera', { class: 'cvs-t', onclick: () => menu() });
  const line = strip({ el, clock, height: 50, handles: true, label: 'The run: drag to move through it, drag the ends to trim it', record: () => fl, lines: () => lines });
  const name = el('span', { class: 'cvs-name' }), pop = el('div', { class: 'cvs-pop', hidden: true });
  const bar = el('div', { class: 'cvs-bar', hidden: true, role: 'group', 'aria-label': 'Run' }, el('div', { class: 'cvs-row' }, playB, btn('‹', 'One step back', { class: 'cvs-s', 'data-key': ',', onclick: step(-1) }), btn('›', 'One step on', { class: 'cvs-s', 'data-key': '.', onclick: step(1) }), time, el('span', { class: 'cvs-speed' }, slower, rate, faster), pick, camB, ghostB, loopB, whole, saveB), el('div', { class: 'cvs-line' }, name, line.el), pop);
  const hud = el('div', { class: 'cvs-hud', hidden: true });
  function readout() { time.textContent = `${fmt(clock.t - (fl?.t0 || 0), 2)} s`; const h = F?.h.readout; if (!h || hud.hidden) return; hud.replaceChildren(...h.filter((id) => fl.ch[id]).map((id) => { const c = F.channel(id); return el('span', {}, el('i', { text: c.short || c.n }), el('b', { text: fmt(fl.value(id, clock.t), c.d) }), el('small', { text: c.u })); })); const ph = fl.phases.find((p) => clock.t >= p.t && clock.t < p.to); if (ph) hud.append(el('span', { class: 'cvs-ph' }, el('i', { text: 'Now' }), el('b', { text: ph.n }))); }
  function draw() {
    playB.textContent = clock.playing ? 'Pause' : 'Play'; playB.setAttribute('aria-pressed', String(clock.playing)); rate.textContent = speedName(clock.speed); slower.disabled = clock.speed <= SPEEDS[0]; faster.disabled = clock.speed >= SPEEDS[SPEEDS.length - 1]; camB.value = cam; loopB.setAttribute('aria-pressed', String(clock.loop)); ghostB.setAttribute('aria-pressed', String(shown.ghosts)); ghostB.hidden = cam === 'still'; whole.hidden = !clock.trimmed;
    const l = lines.filter((x) => fl?.ch[x.id]); name.replaceChildren(...(l.length > 1 ? l : l.slice(0, 1)).map((x) => el('span', {}, l.length > 1 ? el('i', { style: `background:${x.c}` }) : null, x.n || F.channel(x.id).n)));
  }
  let sized = 0; const room = () => { if (on) { const h = bar.offsetHeight + 12; if (h !== sized) { sized = h; host.style.setProperty('--cv-sth', h + 'px'); pad({ st: h }); } } }, ro = new ResizeObserver(room); ro.observe(bar);

  // ---- saving a video: the picture itself, cut to a shape, with its caption written in so it can never be shown without it
  const SHAPES = [['As on screen', 0], ['Wide 16:9', 16 / 9], ['Square', 1], ['Tall 9:16', 9 / 16]]; let rec = null;
  function menu() { pop.hidden = !pop.hidden; if (!pop.hidden) pop.replaceChildren(el('b', { text: 'Save this stretch as a video' }), el('div', { class: 'cvm-chips' }, ...SHAPES.map(([n, a]) => btn(n, null, { onclick: () => { pop.hidden = true; film(a); } }))), el('small', { text: `${fmt((clock.b - clock.a) / clock.speed, 0)} seconds long at this speed. Leave this page in front while it records.` })); }
  function film(asp) {
    const kind = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((x) => window.MediaRecorder?.isTypeSupported(x)); if (!kind) { flash('This browser cannot record video'); return; }
    const src = v.canvas, r = src.width / src.clientWidth, i = v.inset; let w = src.width - (i.l + i.r) * r, h = src.height - (i.t + i.b) * r, x = i.l * r, y = i.t * r; if (asp) { if (w / h > asp) { x += (w - h * asp) / 2; w = h * asp; } else { y += (h - w / asp) / 2; h = w / asp; } }
    const s = Math.min(1, 1920 / Math.max(w, h)), out = document.createElement('canvas'); out.width = Math.round(w * s / 2) * 2; out.height = Math.round(h * s / 2) * 2; const g = out.getContext('2d'), u = Math.max(14, Math.min(out.width, out.height) / 32), ink = getComputedStyle(host).colorScheme === 'dark' ? '#e8eeeb' : '#16201d', bits = [];
    const frame = () => { g.drawImage(src, x, y, w, h, 0, 0, out.width, out.height); g.fillStyle = ink; g.font = `600 ${u * 1.25}px system-ui`; g.fillText(fl.name, u, u * 1.9); g.font = `${u}px system-ui`; g.fillText(`${fmt(clock.t - fl.t0, 2)} s   ${speedName(clock.speed)}`, u, u * 3.4); g.globalAlpha = 0.75; g.font = `${u * 0.85}px system-ui`; g.fillText({ measured: 'Measured', simulated: 'Simulated, not tested', estimated: 'Estimated' }[F.h.known] || F.h.known, u, out.height - u); g.globalAlpha = 1; };
    const mr = new MediaRecorder(out.captureStream(60), { mimeType: kind, videoBitsPerSecond: 14e6 }), loop = clock.loop, stop = v.on('frame', frame); mr.ondataavailable = (e) => bits.push(e.data);
    mr.onstop = () => { stop(); clock.loop = loop; rec = null; draw(); const b = new Blob(bits, { type: kind }), name = `${fl.id}-${fl.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}${kind.includes('mp4') ? '.mp4' : '.webm'}`; saveFile(b, name).then((ok) => flash(ok ? 'Video saved' : 'The video was not saved')); };
    clock.loop = false; clock.pause(); clock.set(clock.a); rec = mr; v.renderNow(); frame(); mr.start(500); clock.play(); saveB.textContent = 'Recording…'; const end = clock.on(() => { if (!clock.playing) { end(); saveB.textContent = 'Save video'; setTimeout(() => mr.state !== 'inactive' && mr.stop(), 300); } });
  }

  function load(id) {
    const same = fl?.id, nf = F.get(id); if (!nf) return; clock.pause(); fl = nf; pick.value = fl.id; clock.span(fl.t0, fl.t1); if (on) { build(); setCam(cam, same !== fl.id && (cam !== 'still' || !same)); } draw(); line.fresh(); subsRecord.forEach((f) => f(fl));
  }
  const subsRecord = new Set();
  // open the stage for a mode. want: { cam, lines, world }
  function enter(study, want = {}) {
    const was = cam; moves = !!want.moves; if (moves && want.stay && cam === 'still' && chose !== 'still') want = { ...want, cam: chose || 'follow', stay: false };          // a mode about playback opens moving, unless you held it still there yourself
    if (!F || F.study !== study) { F = new Records(study); fl = null; pick.replaceChildren(); const gs = new Map(); for (const f of F.list) { if (!gs.has(f.group || '')) gs.set(f.group || '', f.group ? el('optgroup', { label: f.group }) : pick); gs.get(f.group || '').append(el('option', { value: f.id, text: f.n })); } for (const g of gs.values()) if (g !== pick) pick.append(g); }
    if (!bar.isConnected) view.append(bar, hud);              // in the page only once a record is shown
    on = true; bar.hidden = false; room(); hud.hidden = !want.hud; host.classList.add('cv-hasstage'); gone = v.addLayer(world, { keep: true }); lines = (want.lines || []).map((l, i) => ({ c: LINES[i], ...l })); cam = want.cam || (cam === 'path' ? 'still' : cam); tell = want.changed || null;
    off = [clock.on((w) => { if (w === 'time' || w === 'span' || w === 'trim') show(); if (w !== 'time') draw(); if (w !== 'time' && !clock.playing) tell?.(); if (w === 'trim') { clearTimeout(lastCam); lastCam = setTimeout(() => { if (on) { ghosts(); show(); } }, 120); } }), v.onFrame((dt) => clock.tick(dt)), v.on('theme', () => { if (on) { build(); show(); } })];
    const kept = want.stay && was !== 'path'; if (fl) { build(); setCam(cam, !kept); } else load(want.record || F.list[0]?.id); draw(); line.fresh(); if (want.play) clock.play();
  }
  function leave() { if (!on) return; if (rec) { clock.pause(); } on = false; clock.pause(); user = null; for (const f of off) f(); off = []; subsRecord.clear(); clear(); gone?.(); gone = null; v.setReach(0); pathCam = null; bar.hidden = hud.hidden = true; pop.hidden = true; sized = 0; host.classList.remove('cv-hasstage'); host.style.removeProperty('--cv-sth'); pad({ st: 0 }); }
  function key(e) { if (!on) return false; if (e.key === ' ' && e.shiftKey) { clock.toggle(); return true; } if (e.key === ',' || e.key === '.') { step(e.key === ',' ? -1 : 1)(); return true; } return false; }
  return { clock, enter, leave, key, show, setCam, pickCam, load, get on() { return on; }, get record() { return fl; }, get records() { return F; }, get cam() { return cam; }, onTime(f) { user = f; }, onRecord(f) { subsRecord.add(f); },
    setLines(l) { lines = l.map((x, i) => ({ c: LINES[i], ...x })); draw(); line.fresh(); }, get lines() { return lines; }, R, N, W, placed, fk, film,
    state() { return { f: fl?.id, t: +clock.t.toFixed(3), a: clock.trimmed ? +clock.a.toFixed(3) : undefined, b: clock.trimmed ? +clock.b.toFixed(3) : undefined, s: clock.speed, c: cam }; }, restore(s) { if (!s || !F) return; if (s.f && s.f !== fl?.id) load(s.f); if (s.a !== undefined) clock.trim(s.a, s.b); if (s.s) clock.speed = s.s; if (s.c) setCam(s.c); if (s.t !== undefined) clock.set(s.t); draw(); } };
}
export const stageCSS = `
.cvs-bar { position: absolute; left: 10px; right: calc(10px + var(--cv-modw, 0px)); bottom: calc(10px + var(--cv-modh, 0px)); z-index: 5; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 12px; box-shadow: 0 2px 14px rgb(0 0 0 / .12); padding: 7px 9px 8px; display: grid; gap: 6px; }
.cvs-row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 6px; } .cv .cvs-row button { height: 30px; } .cv .cvs-play { min-width: 66px; background: var(--cv-accent); color: var(--cv-accent-ink); border-color: transparent; font-weight: 650; } .cv .cvs-s { width: 28px; padding: 0; font-size: 16px; } .cvs-time { min-width: 58px; text-align: right; font-weight: 650; font-size: 14px; }
.cvs-speed { display: flex; align-items: center; gap: 3px; margin: 0 4px; } .cvs-rate { min-width: 86px; text-align: center; } .cvs-pick { font: inherit; height: 30px; max-width: 190px; color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; }
.cv .cvs-t[aria-pressed="true"] { color: var(--cv-accent); background: color-mix(in srgb, var(--cv-accent) 14%, transparent); border-color: transparent; }
.cvs-line { display: grid; gap: 2px; } .cvs-name { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: 11.5px; color: var(--cv-muted); } .cvs-name i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 4px; } .cv .cv-strip { position: static; width: 100%; display: block; touch-action: none; background: var(--cv-soft); border-radius: 6px; }
.cvs-pop { position: absolute; right: 8px; bottom: calc(100% + 6px); width: 270px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; padding: 11px; display: grid; gap: 8px; box-shadow: 0 4px 18px rgb(0 0 0 / .2); } .cvs-pop[hidden], .cvs-bar[hidden], .cvs-hud[hidden] { display: none; } .cvs-pop small { color: var(--cv-muted); }
.cvs-hud { position: absolute; left: 10px; top: calc(var(--cv-top, 56px) + 4px); z-index: 3; display: grid; gap: 4px; pointer-events: none; padding: 8px 12px; border-radius: 12px; background: color-mix(in srgb, var(--cv-panel) 78%, transparent); } .cvs-hud span { display: flex; align-items: baseline; gap: 5px; } .cvs-hud i { font-style: normal; color: var(--cv-muted); width: 62px; font-size: 12px; } .cvs-hud b { font-size: 20px; font-weight: 650; min-width: 46px; text-align: right; } .cvs-hud small { color: var(--cv-muted); } .cvs-hud .cvs-ph b { font-size: 14px; text-align: left; }
.cv-hasstage .cv-play { display: none; } .cv-hasstage .cv-triad, .cv-hasstage .cv-flip, .cv-hasstage .cv-measure, .cv-hasstage .cv-underbar { bottom: calc(14px + var(--cv-sth, 0px) + var(--cv-modh, 0px)); }
.cv-hasstage .cvm-panel { max-height: calc(100% - var(--cv-top, 56px) - 10px); }
@media (max-width: 760px) { .cvs-hud { display: none !important; } .cvs-bar .cvs-t { display: none; } .cvs-pick { max-width: 160px; flex: 1 1 100px; } .cvs-name { display: none; } }
`;
