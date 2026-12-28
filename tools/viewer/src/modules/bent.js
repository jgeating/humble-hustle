// The bent assembly the Structures module draws: the model's own parts again, each point carrying how far it moves, so the
// graphics card only has to scale it. The page's own parts stay behind as faint glass, where the shape was before the load.
import { powers, vec } from './chain.js';
const LONG = 28;                                    // mm: a flat tube wall has points only at its ends; cut finer, or it could not bend

// cut edges longer than LONG in half until none is left (neighbours share the new points)
function finer(P, N, I) {
  P = Array.from(P); N = Array.from(N); let T = Array.from(I); const half = new Map(), L2 = LONG * LONG;
  const mid = (a, b) => { const key = a < b ? a * 4194304 + b : b * 4194304 + a; let m = half.get(key); if (m === undefined) { m = P.length / 3; for (let k = 0; k < 3; k++) { P.push((P[3 * a + k] + P[3 * b + k]) / 2); N.push(N[3 * a + k] + N[3 * b + k]); } half.set(key, m); } return m; };
  const d2 = (a, b) => (P[3 * a] - P[3 * b]) ** 2 + (P[3 * a + 1] - P[3 * b + 1]) ** 2 + (P[3 * a + 2] - P[3 * b + 2]) ** 2;
  for (let round = 0; round < 12; round++) {
    const out = []; let cut = false;
    for (let t = 0; t < T.length; t += 3) {
      const [a, b, c] = [T[t], T[t + 1], T[t + 2]], e = [d2(a, b), d2(b, c), d2(c, a)], m = Math.max(...e);
      if (m <= L2) { out.push(a, b, c); continue; } cut = true;
      const i = e.indexOf(m), [p, q, r] = i === 0 ? [a, b, c] : i === 1 ? [b, c, a] : [c, a, b], h = mid(p, q); out.push(p, h, r, h, q, r);
    }
    T = out; if (!cut) break;
  }
  return { P: Float32Array.from(P), N: Float32Array.from(N), I: Uint32Array.from(T) };
}

// h, array: the study. sets: Map bar id -> { bar, chunks: [{ parts: [part numbers], bend }] }
// skins: solved surfaces drawn in place of the page's own parts (stress.js): { bar, bend (one of the bar's, or none: it moves
// as a rigid piece), P, N, I, edges, k, dress(mat) }.
export function bentModel({ v, addLayer, chain, study, sets, skins = [] }) {
  const T = v.THREE, u = { bend: { value: 0 }, play: { value: 0 } }, group = new T.Group(), groups = [];
  const move = (sh, a, b) => { sh.uniforms.kBend = u.bend; sh.uniforms.kPlay = u.play; sh.vertexShader = `uniform float kBend, kPlay; ${a}\n` + sh.vertexShader; };
  const tm = (x, at) => [x[0] * at[0] + x[1] * at[1] + x[2] * at[2] + (x[3] || 0), x[4] * at[0] + x[5] * at[1] + x[6] * at[2] + (x[7] || 0), x[8] * at[0] + x[9] * at[1] + x[10] * at[2] + (x[11] || 0)];
  const cat = (A, C) => { const o = new C(A.reduce((s, a) => s + a.length, 0)); let i = 0; for (const a of A) { o.set(a, i); i += a.length; } return o; };
  const add = (bar, chunks, rest, rn, I, er, runs, more = {}) => {
    const geom = new T.BufferGeometry(), at = (n, s) => { const a = new T.BufferAttribute(new Float32Array(n), 3); geom.setAttribute(s, a); return a; };
    const pos = at(rest.length, 'position'), nor = at(rest.length, 'normal'), bend = at(rest.length, 'aBend'), play = at(rest.length, 'aPlay'); geom.setIndex(new T.BufferAttribute(I, 1));
    const mat = v.standard({ color: '#b9c0c4', metalness: 0.05, roughness: 0.6 }), base = mat.onBeforeCompile; mat.customProgramCacheKey = () => 'cvm-bent';
    mat.onBeforeCompile = (sh) => { base(sh); move(sh, 'attribute vec3 aBend, aPlay;'); sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += kBend * aBend + kPlay * aPlay;'); };
    const mesh = new T.Mesh(geom, mat); mesh.frustumCulled = false;
    const lg = new T.LineSegmentsGeometry(); lg.setPositions(new Float32Array(er.length)); const ld = lg.getAttribute('instanceStart').data;
    const inst = (names) => { const d = new T.InstancedInterleavedBuffer(new Float32Array(er.length), 6, 1); lg.setAttribute(names + '0', new T.InterleavedBufferAttribute(d, 3, 0)); lg.setAttribute(names + '1', new T.InterleavedBufferAttribute(d, 3, 3)); return d; };
    const lb = inst('lBend'), lp = inst('lPlay'), lm = v.edgeMat.clone(), lbase = v.edgeMat.onBeforeCompile; lm.customProgramCacheKey = () => 'cvm-bentline'; lm.linewidth = 0.8 * v.edgeMat.linewidth; lm.resolution = v.edgeMat.resolution;
    lm.onBeforeCompile = (sh) => { lbase(sh); move(sh, 'attribute vec3 lBend0, lBend1, lPlay0, lPlay1;'); sh.vertexShader = sh.vertexShader.replace('modelViewMatrix * vec4( instanceStart, 1.0 )', 'modelViewMatrix * vec4( instanceStart + kBend * lBend0 + kPlay * lPlay0, 1.0 )').replace('modelViewMatrix * vec4( instanceEnd, 1.0 )', 'modelViewMatrix * vec4( instanceEnd + kBend * lBend1 + kPlay * lPlay1, 1.0 )'); };
    const line = new T.LineSegments2(lg, lm); line.frustumCulled = false; line.renderOrder = 1; group.add(mesh, line);
    groups.push({ bar, chunks, rest, rn, er, geom, pos, nor, bend, play, ld, lb, lp, mat, lm, mesh, line, runs, ...more }); return groups.at(-1);
  };
  for (const { bar, chunks } of sets.values()) {
    const Ps = [], Ns = [], Is = [], Es = [], runs = []; let nv = 0, ne = 0;
    for (const { parts, bend } of chunks) {
      const from = nv, efrom = ne;
      for (const k of parts) {
        const it = v.items[k], g = it.g.geom, x = it.p.x || [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], p = g.getAttribute('position').array, n = g.getAttribute('normal').array, P = new Float32Array(p.length), N = new Float32Array(n.length), dir = [...x]; dir[3] = dir[7] = dir[11] = 0;
        for (let i = 0; i < p.length; i += 3) { P.set(tm(x, [p[i], p[i + 1], p[i + 2]]), i); N.set(tm(dir, [n[i], n[i + 1], n[i + 2]]), i); }
        const f = finer(P, N, g.index ? g.index.array : Uint32Array.from({ length: p.length / 3 }, (_, i) => i)); Ps.push(f.P); Ns.push(f.N); Is.push(f.I.map((i) => i + nv)); runs.push({ k, i0: Is.slice(0, -1).reduce((a, q) => a + q.length, 0), n: f.I.length }); nv += f.P.length / 3;
        const e = it.g.edgesOf().getAttribute('instanceStart').data.array;
        for (let i = 0; i < e.length; i += 6) { const a = tm(x, [e[i], e[i + 1], e[i + 2]]), b = tm(x, [e[i + 3], e[i + 4], e[i + 5]]), m = Math.max(1, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / LONG)); for (let j = 0; j < m; j++) { for (const s of [j / m, (j + 1) / m]) Es.push(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s); ne += 2; } }
      }
      bend.range = [from, nv]; bend.erange = [efrom, ne];
    }
    const rest = cat(Ps, Float32Array); if (!rest.length) continue; add(bar, chunks, rest, cat(Ns, Float32Array), cat(Is, Uint32Array), Float32Array.from(Es), runs);
  }
  for (const q of skins) {
    const bend = q.bend ? { ...q.bend, range: [0, q.P.length / 3], erange: [0, q.edges.length / 3] } : { range: [0, q.P.length / 3], erange: [0, q.edges.length / 3] };
    const g = add(q.bar, [{ bend, parts: [q.k] }], q.P, q.N, q.I, q.edges, [{ k: q.k, i0: 0, n: q.I.length }], { skin: q }); q.dress(g);
  }
  addLayer(group);

  // points standing at pose P, moved by `res` (chain.solve) with only the bars on() counts, and by free play `pl`
  function set(res, on, pl) {
    const cr = res.P.map((_, i) => chain.carried(res, i, on)), pr = res.P.map((_, i) => { let t = [0, 0, 0], r = [0, 0, 0]; for (const j of pl?.joints || []) if (j.after < i) { t = vec.add(t, vec.cross(j.r, j.o), -1); r = vec.add(r, j.r); } return { t, r }; });
    for (const g of groups) {
      const i = g.bar.body, { R, c } = res.P[i], L = res.L[i], C = cr[i], Q = pr[i], o = i < study.header.joints.length ? study.header.joints[i].o : study.header.tip.o;
      let lt = [0, 0, 0], lr = [0, 0, 0];              // the other bars of this body move this one as a rigid piece
      for (const b of study.header.bars) if (b.body === i && b.id !== g.bar.id && on(b) && b.carry?.[g.bar.id]) { const m = chain.local(study.array(b.carry[g.bar.id]), L), q = +on(b); lt = vec.add(lt, m.slice(0, 3), q); lr = vec.add(lr, m.slice(3), q); }
      const self = +on(g.bar);
      const place = (src, from, to, bend, pos, nrm, out, off, outP) => {
        const n = bend.k ? bend.n : 0, E = bend.k ? powers(n) : [], k = bend.k && study.array(bend.k), A = new Float64Array(E.length * 3); for (let e = 0; e < E.length; e++) for (let d = 0; d < 3; d++) { let s = 0; for (let l = 0; l < 9; l++) s += k[(3 * e + d) * 9 + l] * L[l]; A[3 * e + d] = s * self; }
        const px = new Float64Array(n + 1).fill(1), py = px.slice(), pz = px.slice();
        for (let q = from; q < to; q++) {
          const x = src[3 * q], y = src[3 * q + 1], z = src[3 * q + 2]; let ux = lt[0] + lr[1] * (z - o[2]) - lr[2] * (y - o[1]), uy = lt[1] + lr[2] * (x - o[0]) - lr[0] * (z - o[2]), uz = lt[2] + lr[0] * (y - o[1]) - lr[1] * (x - o[0]);
          if (self && bend.k) { const X = (x - bend.at[0]) / bend.size[0], Y = (y - bend.at[1]) / bend.size[1], Z = (z - bend.at[2]) / bend.size[2]; for (let d = 1; d <= n; d++) { px[d] = px[d - 1] * X; py[d] = py[d - 1] * Y; pz[d] = pz[d - 1] * Z; }
            for (let e = 0; e < E.length; e++) { const w = px[E[e][0]] * py[E[e][1]] * pz[E[e][2]]; ux += w * A[3 * e]; uy += w * A[3 * e + 1]; uz += w * A[3 * e + 2]; } }
          const wx = R[0][0] * x + R[0][1] * y + R[0][2] * z + c[0], wy = R[1][0] * x + R[1][1] * y + R[1][2] * z + c[1], wz = R[2][0] * x + R[2][1] * y + R[2][2] * z + c[2], j = 3 * q;
          pos[j] = wx; pos[j + 1] = wy; pos[j + 2] = wz;
          out[j] = R[0][0] * ux + R[0][1] * uy + R[0][2] * uz + C.t[0] + C.r[1] * wz - C.r[2] * wy; out[j + 1] = R[1][0] * ux + R[1][1] * uy + R[1][2] * uz + C.t[1] + C.r[2] * wx - C.r[0] * wz; out[j + 2] = R[2][0] * ux + R[2][1] * uy + R[2][2] * uz + C.t[2] + C.r[0] * wy - C.r[1] * wx;
          outP[j] = Q.t[0] + Q.r[1] * wz - Q.r[2] * wy; outP[j + 1] = Q.t[1] + Q.r[2] * wx - Q.r[0] * wz; outP[j + 2] = Q.t[2] + Q.r[0] * wy - Q.r[1] * wx;
          if (nrm) { const a = g.rn[j], b = g.rn[j + 1], e = g.rn[j + 2]; for (let d = 0; d < 3; d++) nrm[j + d] = R[d][0] * a + R[d][1] * b + R[d][2] * e; }
        }
      };
      for (const { bend } of g.chunks) { place(g.rest, ...bend.range, bend, g.pos.array, g.nor.array, g.bend.array, 0, g.play.array); place(g.er, ...bend.erange, bend, g.ld.array, null, g.lb.array, 0, g.lp.array); }
      for (const a of [g.pos, g.nor, g.bend, g.play, g.ld, g.lb, g.lp]) a.needsUpdate = true;
    }
    v.redraw();
  }
  // which part is under the pointer, as it is drawn now
  function hit(x, y) {
    const r = v.canvas.getBoundingClientRect(), ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), v.camera); let best = null;
    for (const g of groups) {
      if (!g.mesh.visible) continue; const p = g.pos.array, keep = p.slice(); for (let i = 0; i < p.length; i++) p[i] += u.bend.value * g.bend.array[i] + u.play.value * g.play.array[i]; g.geom.boundingSphere = null; g.geom.boundingBox = null;
      const h = ray.intersectObject(g.mesh, false).find((q) => v.clip.distanceToPoint(q.point) >= 0); p.set(keep); if (h && (!best || h.distance < best.distance)) best = { distance: h.distance, p: h.point, bar: g.bar, k: g.runs.find((q) => h.faceIndex * 3 < q.i0 + q.n).k };
    }
    return best;
  }
  // the triangle under the pointer and how near each of its corners is; the unbent shape unless it is drawn bent
  function face(x, y) {
    const r = v.canvas.getBoundingClientRect(), ray = new T.Raycaster(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), w = new T.Vector3(); ray.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), v.camera); let best = null;
    for (const g of groups) {
      if (!g.mesh.visible) continue; const p = g.pos.array, bent = u.bend.value !== 0, keep = bent && p.slice(); if (bent) for (let i = 0; i < p.length; i++) p[i] += u.bend.value * g.bend.array[i]; g.geom.boundingSphere = g.geom.boundingBox = null;
      const h = ray.intersectObject(g.mesh, false).find((q) => v.clip.distanceToPoint(q.point) >= 0); if (h && (!best || h.distance < best.d)) { const f = h.face; [a, b, c].forEach((t, i) => t.fromArray(p, 3 * [f.a, f.b, f.c][i])); T.Triangle.getBarycoord(h.point, a, b, c, w); best = { d: h.distance, g, i: [f.a, f.b, f.c], w: [w.x, w.y, w.z], k: g.runs.find((q) => h.faceIndex * 3 < q.i0 + q.n).k }; }
      if (bent) p.set(keep);
    }
    return best;
  }
  const moved = (h) => { const o = [0, 0, 0]; h.i.forEach((i, n) => { for (let k = 0; k < 3; k++) o[k] += h.w[n] * h.g.bend.array[3 * i + k]; }); return Math.hypot(...o); };       // mm, true size
  return { set, hit, face, moved, groups, color(of) { for (const g of groups) { const c = of(g.bar); g.mat.color.set(c.color); g.line.visible = true; g.mat.emissive?.set(c.glow || '#000000'); } v.redraw(); }, scale(b, p) { u.bend.value = b; u.play.value = p; }, u: u.bend };
}
