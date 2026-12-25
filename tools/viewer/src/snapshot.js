// Pictures of the current view, made to be drawn on.
//
//   const shot = await snapshot(viewer, { style: 'light', scale: 3, background: '#ffffff' });
//   shot.blob (PNG), shot.width, shot.height, shot.pxPerUnit (parallel views only: pixels per mm at the view plane),
//   shot.frame {right, up, look, centre}: the camera's axes and the point at the picture's centre (model units)
//
// style  'shaded'  the view as on screen, inked
//        'light'   pale shading, black ink, hatched cut faces: the default for sketching over
//        'lines'   white faces, black ink, hatched cut faces: a line drawing
// The ink is found in the image, not drawn from mesh edges: a line wherever the part under the pixel changes, a
// face turns by more than `crease` degrees, or a cut face meets the body. So outlines are a constant width at any
// scale and tangent edges (fillet boundaries) are left out, as on a drawing.

const ID_FLAG_CAP = 0x800000;

export async function snapshot(v, o = {}) {
  const THREE = v.THREE, { renderer, scene } = v, style = o.style || 'light';
  const gl = renderer.getContext(), lim = Math.min(8192, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE), gl.getParameter(gl.MAX_TEXTURE_SIZE));
  const cw = v.host.clientWidth || 800, ch = v.host.clientHeight || 600;
  let scale = o.scale || 2, W = Math.round((o.width || cw) * scale), H = Math.round((o.height || ch) * scale);
  const shrink = Math.min(1, lim / W, lim / H, Math.sqrt(40e6 / (W * H)));
  if (shrink < 1) { if (o.ortho) throw new Error(`${W} x ${H} px is more than this browser renders (${lim} px a side)`); W = Math.floor(W * shrink); H = Math.floor(H * shrink); scale *= shrink; }
  const ink = o.ink ?? Math.max(1, 0.9 * scale), crease = Math.cos((o.crease ?? 28) * Math.PI / 180);
  const bg = o.background ?? '#ffffff', transparent = bg === 'transparent';

  // The camera: an exact drawing view when o.ortho is given ({center, right, up, look, pxPerUnit}: pixel (x, y) is at
  // center + ((x + 0.5 - W/2) right - (y + 0.5 - H/2) up) / pxPerUnit), else the view on screen at the picture's aspect.
  let cam = v.camera; const saved = { l: cam.left, r: cam.right, t: cam.top, b: cam.bottom, a: cam.aspect };
  if (o.ortho) {
    const V = THREE.Vector3, q = o.ortho, c = new V(...q.center), look = new V(...q.look).normalize(), up = new V(...q.up).normalize();
    const hw = W / 2 / q.pxPerUnit, hh = H / 2 / q.pxPerUnit, box = new THREE.Box3();
    for (const it of v.items) if (it.holder.visible) box.expandByObject(it.holder);
    const R = box.isEmpty() ? 1000 : box.getSize(new V()).length() + c.distanceTo(box.getCenter(new V())), D = 2 * R + 10;
    cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 0.1, 2 * D + 2 * R);
    cam.position.copy(c).addScaledVector(look, -D); cam.up.copy(up); cam.lookAt(c); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const sun = scene.children.find((x) => x.isDirectionalLight);        // light over the viewer's left shoulder, as on screen
    if (sun) { sun.position.copy(cam.position).addScaledVector(new V().setFromMatrixColumn(cam.matrixWorld, 0), -0.4 * D).addScaledVector(new V().setFromMatrixColumn(cam.matrixWorld, 1), 0.6 * D);
      sun.target.position.copy(c); sun.target.updateMatrixWorld(); }
  } else {
    if (cam.isOrthographicCamera) { const h = (cam.top - cam.bottom) / 2; cam.left = -h * W / H; cam.right = h * W / H; }
    else cam.aspect = W / H;
    cam.updateProjectionMatrix();
  }

  const items = v.items, hid = [], only = [];      // only: hidden while parts are told apart (ghosts, a module's layers), drawn in the picture
  if (cam.view?.enabled) cam.clearViewOffset();      // the picture is of the model, not of what a panel leaves free
  const hide = (o3) => { if (o3 && o3.visible) { o3.visible = false; hid.push(o3); } };
  for (const it of items) { if (it.gh) for (const o3 of [it.line, it.gp]) { if (o3?.visible) { o3.visible = false; only.push(o3); } } else hide(it.line); hide(it.soft); }
  for (const o3 of v.layers || []) if (o3.visible) { o3.visible = false; only.push(o3); }
  for (const o3 of v.marks || []) hide(o3);
  hide(v.cutLines); hide(v.cutFaint);
  const bgWas = scene.background, tmWas = renderer.toneMapping, csWas = renderer.outputColorSpace;

  // Render with swapped materials into a plain render target (no antialiasing: ids must stay exact) and read it back.
  const rt = new THREE.WebGLRenderTarget(W, H, { stencilBuffer: true, depthBuffer: true });
  const read = (mesh, cap, background) => {
    const mw = items.map((it) => it.mesh.material), cw2 = items.map((it) => it.cap.material), vis = items.map((it) => it.mesh.visible);
    items.forEach((it, k) => { const m = mesh(it, k); if (m) it.mesh.material = m; else it.mesh.visible = false; it.cap.material = cap(it, k); });
    scene.background = new THREE.Color(background); renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
    const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null);
    items.forEach((it, k) => { it.mesh.material = mw[k]; it.cap.material = cw2[k]; it.mesh.visible = vis[k]; });
    return px;                                    // rows bottom-up
  };
  const clipOpts = { clippingPlanes: [v.clip], side: THREE.DoubleSide };
  const capLike = (it, color) => { const m = it.capMat.clone(); m.color = new THREE.Color(color); m.transparent = false; m.opacity = 1; m.toneMapped = false; return m; };
  const made = [];
  const keep = (m) => { made.push(m); return m; };

  const tm = {}, t0 = performance.now(); let tl = t0; const lap = (k) => { const t = performance.now(); tm[k] = Math.round(t - tl); tl = t; };
  // 1. which part is under each pixel (opaque parts only; ghosts are drawn but not inked)
  const ids = read((it, k) => (it.p.a < 1 || it.gh || it.noLine ? null : keep(new THREE.MeshBasicMaterial({ color: k + 1, toneMapped: false, ...clipOpts }))),
    (it, k) => keep(capLike(it, ID_FLAG_CAP | (k + 1))), 0x000000);
  // 2. which way each pixel faces, in view space
  const capN = v.clip.normal.clone().transformDirection(cam.matrixWorldInverse);
  const capNc = new THREE.Color(capN.x * 0.5 + 0.5, capN.y * 0.5 + 0.5, capN.z * 0.5 + 0.5);
  const nor = read((it) => (it.p.a < 1 || it.gh || it.noLine ? null : keep(new THREE.MeshNormalMaterial(clipOpts))), (it) => keep(capLike(it, capNc)), 0x000000);
  rt.dispose();
  // 3. how far away each pixel is (a float target holds 1 - depth exactly): steps inside one part, such as a wall
  // standing on a flange seen square on, change neither the part nor the facing, only the depth
  let dep = null;
  try {
    const rtf = new THREE.WebGLRenderTarget(W, H, { stencilBuffer: true, depthBuffer: true, type: THREE.FloatType });
    const capDepth = (it) => { const c = it.capMat, m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
      for (const k of ['stencilWrite', 'stencilRef', 'stencilFunc', 'stencilFail', 'stencilZFail', 'stencilZPass', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits']) m[k] = c[k];
      return keep(m); };
    const mw = items.map((it) => it.mesh.material), cw2 = items.map((it) => it.cap.material), vis = items.map((it) => it.mesh.visible);
    items.forEach((it) => { if (it.p.a < 1 || it.see || it.gh || it.noLine) it.mesh.visible = false; else it.mesh.material = keep(new THREE.MeshDepthMaterial(clipOpts)); it.cap.material = capDepth(it); });
    scene.background = new THREE.Color(0x000000);
    renderer.setRenderTarget(rtf); renderer.clear(); renderer.render(scene, cam);
    const f = new Float32Array(W * H * 4); renderer.readRenderTargetPixels(rtf, 0, 0, W, H, f); renderer.setRenderTarget(null);
    items.forEach((it, k) => { it.mesh.material = mw[k]; it.cap.material = cw2[k]; it.mesh.visible = vis[k]; });
    rtf.dispose(); dep = f;
  } catch (e) { dep = null; }               // no float targets here: outlines from parts and facing only
  lap('id, normal and depth passes');

  // 4. the shading
  for (const o3 of only) o3.visible = true;
  const out = document.createElement('canvas'); out.width = W; out.height = H;
  const ctx = out.getContext('2d', { willReadFrequently: true });
  scene.background = new THREE.Color(transparent ? '#ffffff' : bg); v.tint?.(); renderer.toneMapping = tmWas;
  if (style === 'lines') { ctx.fillStyle = transparent ? '#ffffff' : bg; ctx.fillRect(0, 0, W, H); }
  else {
    const mw = items.map((it) => it.mesh.material), cw2 = items.map((it) => it.cap.material);
    if (style === 'light') items.forEach((it) => {
      if (it.gh) return;
      const c = new THREE.Color(it.vc || it.p.c).lerp(new THREE.Color(1, 1, 1), it.vc ? 0.15 : 0.72)      /* a colour given by a module says something */;
      it.mesh.material = keep(new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, metalness: 0, transparent: it.p.a < 1 || !!it.see, opacity: it.see ? 0.15 : it.p.a, depthWrite: it.p.a >= 1 && !it.see, ...clipOpts,
        polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
      it.cap.material = keep(capLike(it, '#ffffff'));
    });
    const pr = renderer.getPixelRatio(), size = renderer.getSize(new THREE.Vector2());
    renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.render(scene, cam);
    ctx.drawImage(renderer.domElement, 0, 0);
    renderer.setPixelRatio(pr); renderer.setSize(size.x, size.y, false);
    items.forEach((it, k) => { it.mesh.material = mw[k]; it.cap.material = cw2[k]; });
  }
  for (const m of made) m.dispose();
  scene.background = bgWas; v.tint?.(); renderer.toneMapping = tmWas; renderer.outputColorSpace = csWas;
  for (const x of hid) x.visible = true;
  if (o.ortho) v.place();
  else { Object.assign(cam, { left: saved.l, right: saved.r, top: saved.t, bottom: saved.b }); if (saved.a) cam.aspect = saved.a; cam.updateProjectionMatrix(); v.place(); }
  v.redraw();

  lap('shading');
  // 5. ink: find the lines, widen them, soften their edges, lay them over with hatching on the cut faces
  const img = ctx.getImageData(0, 0, W, H), D = img.data, N = W * H;
  const idAt = new Int32Array(N), nx = new Float32Array(N), ny = new Float32Array(N), nz = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const s = ((H - 1 - y) * W + x) * 4, i = y * W + x;
    idAt[i] = (ids[s] << 16) | (ids[s + 1] << 8) | ids[s + 2];
    nx[i] = nor[s] / 127.5 - 1; ny[i] = nor[s + 1] / 127.5 - 1; nz[i] = nor[s + 2] / 127.5 - 1;
  }
  despeckle(idAt, W, H);
  const line = new Uint8Array(N);
  const edge = (i, j) => idAt[i] !== idAt[j] || (idAt[i] && (nx[i] * nx[j] + ny[i] * ny[j] + nz[i] * nz[j]) < crease);
  // depth steps: distance along the view in model units. A step is a spike in the pixel-to-pixel change of distance:
  // the change across the pair differs by more than about a pixel's worth from the changes on either side of it, so
  // a facet kink on a curved face (the slope changes and stays) or a steep smooth face is not inked. The nearer
  // pixel of the pair takes the ink, as a silhouette does.
  let dist = null, stepAt = 0;
  if (dep) {
    dist = new Float32Array(N); const n = cam.near, f = cam.far, orthoCam = cam.isOrthographicCamera;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const z = 1 - dep[((H - 1 - y) * W + x) * 4];            // depth buffer value, 0 near to 1 far
      dist[y * W + x] = orthoCam ? n + z * (f - n) : n * f / (f - z * (f - n));
    }
    stepAt = (o.stepPx ?? 1) * (orthoCam ? (cam.top - cam.bottom) / H : 2 * Math.tan(cam.fov * Math.PI / 360) / H);   // perspective: times the distance
  }
  const step = (h, i, j, k) => {          // pixels h, i, j, k in a row; the step is between i and j
    if (!dist || !idAt[h] || !idAt[i] || !idAt[j] || !idAt[k]) return;
    const t = cam.isOrthographicCamera ? stepAt : stepAt * dist[i];
    const d0 = dist[i] - dist[h], d1 = dist[j] - dist[i], d2 = dist[k] - dist[j];
    if (Math.abs(d1) > t && Math.abs(d1 - d0) > t && Math.abs(d1 - d2) > t) line[d1 > 0 ? i : j] = 1;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (x + 1 < W && edge(i, i + 1)) line[i] = 1;
    if (y + 1 < H && edge(i, i + W)) line[i] = 1;
    if (x > 0 && x + 2 < W) step(i - 1, i, i + 1, i + 2);
    if (y > 0 && y + 2 < H) step(i - W, i, i + W, i + 2 * W);
  }
  const cover = widen(line, W, H, ink);
  const hatch = o.hatch ?? style !== 'shaded', gap = Math.max(5, 7 * scale), hw = Math.max(0.6, 0.45 * scale);
  const inkRGB = hexRGB(o.inkColor || '#1a1a1a'), inkA = style === 'shaded' ? 0.6 : 1;
  for (let i = 0; i < N; i++) {
    const p = i * 4; let a = cover[i] / 255 * inkA;
    const id = idAt[i];
    if (hatch && id & ID_FLAG_CAP) {
      const k = (id & 0xffff), x = i % W, y = (i / W) | 0;
      const u = (k % 2 ? x + y : x - y + 1e6) + (k * 2.3 * scale);       // alternate 45 degree directions part by part
      const d = Math.abs(((u % gap) + gap) % gap - gap / 2);
      a = Math.max(a, Math.min(1, Math.max(0, hw - (gap / 2 - d) + 0.5)) * 0.55);
    }
    if (a > 0) for (let c = 0; c < 3; c++) D[p + c] = D[p + c] * (1 - a) + inkRGB[c] * a;
    if (transparent) D[p + 3] = id || cover[i] ? 255 : 0;
  }
  ctx.putImageData(img, 0, 0); lap('ink');

  // 6. scale bar and label (parallel views: the picture is to scale at the view plane)
  const ortho = cam.isOrthographicCamera, pxPerUnit = ortho ? H / (cam.top - cam.bottom) : null;
  // where the picture is: the camera's axes (look = from the eye into the scene) and a point on its axis at the
  // depth of the view's centre, so pixel (x, y) of a parallel view is centre + ((x - W/2) right - (y - H/2) up) / pxPerUnit
  cam.updateMatrixWorld();
  const col = (i) => new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, i).normalize(), look = col(2).negate();
  const centre = cam.position.clone(), aim = o.ortho ? new THREE.Vector3(...o.ortho.center) : (v.cam?.target || centre);
  centre.addScaledVector(look, aim.clone().sub(centre).dot(look));
  const frame = { right: col(0).toArray(), up: col(1).toArray(), look: look.toArray(), centre: centre.toArray() };
  if ((o.scaleBar ?? true) && ortho) scaleBar(ctx, W, H, pxPerUnit, scale, v.model?.units || 'mm');
  if (o.label) { ctx.font = `${Math.round(12 * scale)}px system-ui, sans-serif`; ctx.fillStyle = '#333'; ctx.fillText(o.label, 14 * scale, 22 * scale); }

  const blob = await new Promise((r) => out.toBlob(r, 'image/png')); lap('png');
  // ids (o.ids): which part each pixel shows, rows top-down: 0 background, k + 1 for part k; cut faces also carry 0x800000
  return { blob, width: W, height: H, pxPerUnit, frame, canvas: out, ids: o.ids ? idAt : undefined, timing: tm };
}

// Coplanar faces of two parts (a part sitting flush on another) fight for the same pixels and leave islands of a
// pixel or two of the wrong part, which would ink as specks. A pixel that at most one of its four neighbours
// shares takes the id at least three of them agree on. Two passes clear islands of up to two pixels; a real
// feature only loses a pixel or two at the tip of a one-pixel-wide line.
function despeckle(id, W, H) {
  for (let pass = 0; pass < 2; pass++) {
    const fix = [];
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x, c = id[i], a = id[i - 1], b = id[i + 1], u = id[i - W], d = id[i + W];
      if ((a === c) + (b === c) + (u === c) + (d === c) > 1) continue;
      for (const q of [a, b, u, d]) if (q !== c && (a === q) + (b === q) + (u === q) + (d === q) >= 3) { fix.push(i, q); break; }
    }
    if (!fix.length) break;
    for (let k = 0; k < fix.length; k += 2) id[fix[k]] = fix[k + 1];
  }
}

function hexRGB(h) { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }

// Lines `w` pixels wide with a soft edge: distance to the nearest line pixel, by two passes of a box max-filter
// on a 4x finer coverage scale, then a ramp.
function widen(line, W, H, w) {
  const r = Math.max(0, Math.ceil(w / 2) - 1), cover = new Uint8Array(W * H);
  if (r === 0) { for (let i = 0; i < line.length; i++) cover[i] = line[i] ? 255 : 0; }
  else {
    const tmp = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) { let last = -1e9; const o = y * W;            // horizontal: nearest line pixel within r
      for (let x = 0; x < W; x++) if (line[o + x]) last = x; else if (x - last <= r) tmp[o + x] = 1;
      last = 1e9; for (let x = W - 1; x >= 0; x--) { if (line[o + x]) { last = x; tmp[o + x] = 1; } else if (last - x <= r) tmp[o + x] = 1; } }
    for (let x = 0; x < W; x++) { let last = -1e9;
      for (let y = 0; y < H; y++) { const i = y * W + x; if (tmp[i]) last = y; if (y - last <= r) cover[i] = 255; }
      last = 1e9; for (let y = H - 1; y >= 0; y--) { const i = y * W + x; if (tmp[i]) last = y; if (last - y <= r) cover[i] = 255; } }
  }
  // soften: 3x3 average, keeps the centre solid
  const soft = new Uint8Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x; if (cover[i]) { soft[i] = 255; continue; }
    const s = cover[i - 1] + cover[i + 1] + cover[i - W] + cover[i + W] + (cover[i - W - 1] + cover[i - W + 1] + cover[i + W - 1] + cover[i + W + 1]) / 2;
    soft[i] = Math.min(255, s / 4);
  }
  return soft;
}

function scaleBar(ctx, W, H, ppu, s, units) {
  const want = W * 0.18 / ppu, p = 10 ** Math.floor(Math.log10(want)), len = [1, 2, 5, 10].map((k) => k * p).filter((k) => k <= want).pop() || p;
  const px = len * ppu, x = 16 * s, y = H - 16 * s, t = Math.max(1, 1.5 * s);
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(x, y - t, px, t);
  for (const q of [0, 0.5, 1]) ctx.fillRect(x + q * px - (q === 1 ? t : 0), y - (q === 0.5 ? 4 : 7) * s, t, (q === 0.5 ? 4 : 7) * s);
  ctx.font = `${Math.round(11 * s)}px system-ui, sans-serif`; ctx.textBaseline = 'bottom';
  ctx.fillText(`${+len.toPrecision(3)} ${units}`, x, y - 9 * s);
}
