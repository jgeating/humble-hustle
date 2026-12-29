// The viewer engine: no page furniture, only a canvas in `host` and an API. ui.js builds the controls around it;
// a site embed can use it bare. Z is up, units are the model's (mm unless the file says otherwise).
//
//   const v = createViewer(hostElement, { background: '#dfe3e8' });
//   await v.load(model);  v.view('iso');  v.section({ axis: 'x', at: 0 });  const png = await v.snapshot({ style: 'light' });
import * as THREE from './three.js';
import { meshProps } from './measure.js';
import { matching, namesOf, pathOf, label } from './match.js';

const V3 = THREE.Vector3, PI = Math.PI;
const FOV = 30 * PI / 180;

// The triangles with points at exactly the same place taken as one. Files whose meshes were not welded (a dome's seam,
// neighbouring faces) would else show every such join as a crease in the shading.
function welded(P, I) {
  const nv = P.length / 3, bits = new Int32Array(P.buffer, P.byteOffset, P.length); let size = 16; while (size < nv * 2) size *= 2;
  const table = new Int32Array(size).fill(-1), to = new Uint32Array(nv); let same = 0;
  for (let v = 0; v < nv; v++) {
    const a = bits[3 * v], b = bits[3 * v + 1], c = bits[3 * v + 2];
    let h = Math.imul(Math.imul(Math.imul(a, 73856093) ^ b, 19349663) ^ c, 83492791); h = (h ^ (h >>> 15)) & (size - 1);
    for (; table[h] >= 0; h = (h + 1) & (size - 1)) { const u = table[h]; if (bits[3 * u] === a && bits[3 * u + 1] === b && bits[3 * u + 2] === c) break; }
    if (table[h] < 0) table[h] = v; else same++; to[v] = table[h];
  }
  return same ? Uint32Array.from(I, (v) => to[v]) : I;
}

// Smooth shading that keeps real edges sharp: the triangles round a point are grouped by direction (within 35 degrees
// of the group's first), and each group gets its own copy of the point with their averaged normal. Flat faces stay
// flat, a cylinder meshed as facets reads as round, and points are copied only at creases, so the geometry stays
// indexed and small (about a quarter of the memory of three corners per triangle: big assemblies fit).
export function shaded(P, I0, faces = null, from = null) {      // from: a list that gets, for each point drawn, the file's point it is a copy of
  const I = welded(P, I0);
  const nt = I.length / 3, nv = P.length / 3, fn = new Float32Array(nt * 3), un = new Float32Array(nt * 3), COS = Math.cos(35 * PI / 180);
  for (let t = 0; t < nt; t++) {
    const a = I[3 * t] * 3, b = I[3 * t + 1] * 3, c = I[3 * t + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
    fn[3 * t] = x; fn[3 * t + 1] = y; fn[3 * t + 2] = z; un[3 * t] = x / l; un[3 * t + 1] = y / l; un[3 * t + 2] = z / l;
  }
  const start = new Uint32Array(nv + 1); for (let k = 0; k < I.length; k++) start[I[k] + 1]++;
  for (let v = 0; v < nv; v++) start[v + 1] += start[v];
  const fill = start.slice(0, nv), adj = new Uint32Array(I.length);          // corners (3t + c) round each point
  for (let k = 0; k < I.length; k++) adj[fill[I[k]]++] = k;
  // Where the file says what a face is (plane, cylinder, cone, sphere, torus), its true normal at the point is used instead
  // of the triangle's, so a cylinder next to a fillet shades evenly however coarse the mesh.
  const faceOf = faces ? new Int32Array(nt).fill(-1) : null, en = [0, 0, 0];
  if (faces) faces.forEach((f, k) => { if (f.v?.length) faceOf.fill(k, f.t0, f.t0 + f.n); });
  const exact = (t, v) => {
    const ux = un[3 * t], uy = un[3 * t + 1], uz = un[3 * t + 2], f = faceOf && faceOf[t] >= 0 ? faces[faceOf[t]] : null; let x = 0, y = 0, z = 0;
    if (f) {
      const q = f.v, px = P[3 * v] - q[0], py = P[3 * v + 1] - q[1], pz = P[3 * v + 2] - q[2];
      if (f.type === 'p') { x = q[3]; y = q[4]; z = q[5]; }
      else if (f.type === 's') { x = px; y = py; z = pz; }
      else {
        const h = px * q[3] + py * q[4] + pz * q[5]; x = px - h * q[3]; y = py - h * q[4]; z = pz - h * q[5]; const r = Math.hypot(x, y, z);      // away from the axis
        if (r < 1e-3) x = y = z = 0;
        else if (f.type === 'k') { const s = Math.sign(h) * Math.sin(Math.abs(q[6])), c = Math.cos(q[6]) / r; x = x * c - s * q[3]; y = y * c - s * q[4]; z = z * c - s * q[5]; }
        else if (f.type === 't') { const s = q[6] / r; x = px - x * s; y = py - y * s; z = pz - z * s; }
      }
      const l = Math.hypot(x, y, z), d = l && (x * ux + y * uy + z * uz) / l;
      if (Math.abs(d) > 0.5) { const s = Math.sign(d) / l; en[0] = x * s; en[1] = y * s; en[2] = z * s; return en; }        // else: a point too near an axis or apex
    }
    en[0] = ux; en[1] = uy; en[2] = uz; return en;
  };
  const corner = (k) => {                 // the triangle's angle at its corner k
    const t = k - k % 3, a = I[k] * 3, b = I[t + (k + 1) % 3] * 3, c = I[t + (k + 2) % 3] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    return Math.atan2(Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx), ux * vx + uy * vy + uz * vz);
  };
  const out = new Uint32Array(I.length), seed = [], sum = [];
  let pos = new Float32Array(Math.max(9, nv * 3 * 1.5) | 0), nor = new Float32Array(pos.length), n = 0;
  for (let v = 0; v < nv; v++) {
    seed.length = 0; sum.length = 0; const first = n;
    for (let q = start[v]; q < start[v + 1]; q++) {
      const k = adj[q], t = (k / 3) | 0; let g = 0;
      for (; g < seed.length; g++) { const s = seed[g]; if (un[3 * t] * un[3 * s] + un[3 * t + 1] * un[3 * s + 1] + un[3 * t + 2] * un[3 * s + 2] >= COS) break; }
      if (g === seed.length) { seed.push(t); sum.push(0, 0, 0); }
      // weighted by the triangle's corner angle here, not its area: a long thin sliver on a dome would else drag the normal its way
      const w = corner(k), e = exact(t, v); sum[3 * g] += w * e[0]; sum[3 * g + 1] += w * e[1]; sum[3 * g + 2] += w * e[2]; out[k] = first + g;
    }
    if ((n + seed.length) * 3 > pos.length) { const grow = (a) => { const b = new Float32Array(a.length * 2); b.set(a); return b; }; pos = grow(pos); nor = grow(nor); }
    for (let g = 0; g < seed.length; g++) {
      const x = sum[3 * g], y = sum[3 * g + 1], z = sum[3 * g + 2], l = Math.hypot(x, y, z) || 1, o = 3 * n++;
      pos[o] = P[3 * v]; pos[o + 1] = P[3 * v + 1]; pos[o + 2] = P[3 * v + 2]; nor[o] = x / l; nor[o + 1] = y / l; nor[o + 2] = z / l; from?.push(v);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.slice(0, 3 * n), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor.slice(0, 3 * n), 3));
  g.setIndex(new THREE.BufferAttribute(n > 65535 ? out : Uint16Array.from(out), 1));
  g.computeBoundingSphere();
  return g;
}

// Lines are drawn as thin quads (LineSegments2) so they keep a real width on high-density screens, where WebGL's
// own lines are one device pixel: half a pixel or less to the eye.
function lines(arr) { return new THREE.LineSegmentsGeometry().setPositions(arr); }

const EMPTY = new THREE.LineSegmentsGeometry();

// the results scale, low to high, and past the limit
export const RAMP = ['#2c4a9a', '#3b7dc4', '#4fb0c6', '#7cc79a', '#c5dc7a', '#f2e36b', '#f5b14c', '#ee8a3a'], OVER = '#b3122e';

function geometries(model) {
  if (model._g) return model._g;
  return (model._g = model.meshes.map((m) => {
    // mesh creases (when the file has no CAD edges) are found only when edges are first shown: slow on big meshes
    let edges = m.edges ? lines(m.edges) : null;
    const edgesOf = () => edges || (edges = (() => { const flat = new THREE.BufferGeometry(); flat.setAttribute('position', new THREE.BufferAttribute(m.pos, 3));
      flat.setIndex(new THREE.BufferAttribute(m.idx, 1)); m.crease = new THREE.EdgesGeometry(flat, m.res ? 50 : 30).attributes.position.array; return lines(m.crease); })());
    const from = m.res ? [] : null;
    return { geom: shaded(m.pos, m.idx, m.faces, from), from, edgesOf, soft: m.soft ? lines(m.soft) : null };
  }));
}

// The faces of a mesh for picking: the file's CAD faces, or (STL, older files) regions of the mesh bounded by
// creases sharper than 30 degrees, a flat region counting as a plane. tri: face of each triangle.
export function facesOf(m) {
  if (m._faces) return m._faces;
  const nt = m.idx.length / 3, tri = new Int32Array(nt);
  if (m.faces) { m.faces.forEach((f, k) => tri.fill(k, f.t0, f.t0 + f.n)); return (m._faces = { list: m.faces, tri, cad: true }); }
  const P = m.pos, I = m.idx, nrm = new Float32Array(nt * 3), area = new Float32Array(nt);
  for (let t = 0; t < nt; t++) {
    const a = I[3 * t] * 3, b = I[3 * t + 1] * 3, c = I[3 * t + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
    nrm[3 * t] = x / l; nrm[3 * t + 1] = y / l; nrm[3 * t + 2] = z / l; area[t] = l / 2;
  }
  const edge = new Map();               // undirected edge -> triangles
  for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const a = I[3 * t + k], b = I[3 * t + (k + 1) % 3], key = a < b ? a * 4294967296 + b : b * 4294967296 + a;
    const l = edge.get(key); if (l) l.push(t); else edge.set(key, [t]); }
  tri.fill(-1); const list = [], COS = Math.cos(30 * PI / 180), stack = [];
  for (let s0 = 0; s0 < nt; s0++) {
    if (tri[s0] >= 0) continue;
    const k = list.length, own = []; let flat = true, ar = 0; tri[s0] = k; stack.push(s0);
    while (stack.length) {
      const t = stack.pop(); own.push(t); ar += area[t];
      if (nrm[3 * t] * nrm[3 * s0] + nrm[3 * t + 1] * nrm[3 * s0 + 1] + nrm[3 * t + 2] * nrm[3 * s0 + 2] < 0.99995) flat = false;
      for (let e = 0; e < 3; e++) { const a = I[3 * t + e], b = I[3 * t + (e + 1) % 3], key = a < b ? a * 4294967296 + b : b * 4294967296 + a;
        for (const u of edge.get(key)) if (tri[u] < 0 && nrm[3 * t] * nrm[3 * u] + nrm[3 * t + 1] * nrm[3 * u + 1] + nrm[3 * t + 2] * nrm[3 * u + 2] >= COS) { tri[u] = k; stack.push(u); } }
    }
    const a = I[3 * s0] * 3;
    list.push(flat ? { tris: Uint32Array.from(own), type: 'p', size: ar, v: [P[a], P[a + 1], P[a + 2], nrm[3 * s0], nrm[3 * s0 + 1], nrm[3 * s0 + 2]] } : { tris: Uint32Array.from(own), type: 'o', size: ar, v: [] });
  }
  return (m._faces = { list, tri, cad: false });
}
function eachTri(f, fn) { if (f.tris) for (const t of f.tris) fn(t); else for (let t = f.t0; t < f.t0 + f.n; t++) fn(t); }

// Physical look for photo mode: the part's own `mat`, else the first word rule that matches its name.
const MATS = {
  steel: ['#a9aeb3', 1, 0.3], stainless: ['#c2c6ca', 1, 0.25], aluminium: ['#c4c8cd', 0.95, 0.42], aluminum: ['#c4c8cd', 0.95, 0.42],
  anodized: [null, 0.6, 0.45], brass: ['#c9a85a', 1, 0.3], copper: ['#c47a48', 1, 0.3], chrome: ['#d9dde0', 1, 0.12],
  iron: ['#6d7176', 1, 0.5], plastic: [null, 0, 0.55], rubber: [null, 0, 0.9], pcb: [null, 0, 0.42], glass: ['#e8f0f4', 0, 0.05],
};
const WORDS = [
  [/bearing|\bballs?\b|\broller/i, 'chrome'], [/magnet/i, 'steel'], [/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i, 'steel'],
  [/pcb|board|chip|connector|capacitor/i, 'pcb'], [/copper|coil|wire/i, 'copper'], [/brass/i, 'brass'], [/rubber|o-?ring|tyre|tire|belt/i, 'rubber'],
  [/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i, 'plastic'], [/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i, 'aluminium'],
];
const matOf = (p) => MATS[p.mat] || MATS[(WORDS.find((w) => w[0].test(p.n.split(/[:,(]/)[0])) || [])[1]] || [null, 0.15, 0.5];

export function createViewer(host, opts = {}) {
  THREE.ColorManagement.enabled = false;          // colours go to the screen as given, as CAD packages draw them
  const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.maxPixelRatio || 2));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement; canvas.tabIndex = 0; canvas.style.display = 'block'; canvas.style.width = canvas.style.height = '100%';
  canvas.style.outline = 'none'; canvas.style.touchAction = 'none';
  host.insertBefore(canvas, host.firstChild);

  const scene = new THREE.Scene();
  const pcam = new THREE.PerspectiveCamera(30, 1, 0.1, 5000), ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);
  let camera = pcam;
  // CAD lighting: a key light above-left of the eye and a soft fill from the other side, both moving with the camera,
  // over a dimmer sky/ground fill, so curved faces shade from light to dark and read as round (the old even fill
  // made housings look flat). Photo mode has its own (setPhoto).
  const LIGHT = { hemi: 0.52 * PI, sun: 0.72 * PI, fill: 0.2 * PI };   // together just under white for a white part square to the light: brighter burnt the pale covers out
  const hemi = new THREE.HemisphereLight(0xffffff, 0x6b6660, LIGHT.hemi), sun = new THREE.DirectionalLight(0xfffaf3, LIGHT.sun), fill = new THREE.DirectionalLight(0xdfe8ff, LIGHT.fill);
  scene.add(hemi, sun, sun.target, fill, fill.target);
  renderer.shadowMap.type = THREE.PCFSoftShadowMap; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  const clip = new THREE.Plane(new V3(0, 0, -1), 1e9);
  const root = new THREE.Group(), capRoot = new THREE.Group(), ghostRoot = new THREE.Group(); scene.add(root, capRoot, ghostRoot);
  // Faces are set back a little so the outlines on them win: by one pixel's worth of their slope, at most faceHi (0.3 mm).
  // The graphics card's own slope offset has no such limit, and from far away it pushed 1 mm covers behind what they cover.
  const faceK = { value: 0 }, faceC = { value: 0 }, faceHi = { value: 0 };
  const std = (o) => {
    const m = new THREE.MeshStandardMaterial(Object.assign({ metalness: 0.15, roughness: 0.42, side: THREE.DoubleSide, clippingPlanes: [clip],
      polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 1 }, o));
    m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { faceK, faceC, faceHi }); sh.vertexShader = 'uniform float faceK, faceC, faceHi;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`);
      // the brightest light eases off below white and keeps its hue: a pale flat part square to the light (sailcloth, a
      // printed cover) turned into a blank white patch
      sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`); };
    return m;
  };
  // Simulation results (FORMAT.md): the part's colour is its value on the scale lo to hi, dark blue to orange, and red
  // past the limit. Light only shades it a little, so a colour can be read against the scale beside the view.
  // One material per limit: parts of two metals go red at their own.
  const resU = { lo: { value: 0 }, hi: { value: 1 }, amp: { value: 0 } }, resMats = new Map();
  function resMat(limit) {
    if (resMats.has(limit)) return resMats.get(limit);
    const mat = std({ color: '#ffffff', metalness: 0, roughness: 0.8 }), resBase = mat.onBeforeCompile; resMats.set(limit, mat);
    mat.customProgramCacheKey = () => 'cv-result';
    mat.onBeforeCompile = (sh) => {
    resBase(sh); Object.assign(sh.uniforms, { rLo: resU.lo, rHi: resU.hi, rLim: { value: limit }, rAmp: resU.amp });
    sh.vertexShader = 'attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRv = rv; transformed += rAmp * rd;');
    const n = RAMP.length - 1, hex = (c) => { const k = new THREE.Color(c); return `vec3(${[k.r, k.g, k.b].map((x) => x.toFixed(5)).join()})`; };
    sh.fragmentShader = `uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${hex(RAMP[0])}; ${RAMP.slice(1).map((c, i) => `c = mix( c, ${hex(c)}, clamp( t * ${n}.0 - ${i}.0, 0.0, 1.0 ) );`).join(' ')} return c; }
      ` + sh.fragmentShader.replace('#include <opaque_fragment>', `{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${hex(OVER)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`);
    };
    return mat;
  }
  const dpr = () => renderer.getPixelRatio();
  // Lines lie on their faces, and the edge polylines and the faceted faces are sampled at different points, so a line
  // would dip in and out of its face (dashed). Each line is drawn a little towards the eye: about three pixels' worth at
  // its own depth (lineK per unit of depth in perspective, lineC in parallel), at most lineHi. The most is lineMax, 0.06 mm
  // whatever the model's size: enough for the chord error of the meshes, far less than the thinnest printed wall. (It was
  // 0.4 % of the model's radius, 2 mm on a whole arm, and the frames and screws under 1 to 2 mm covers showed through.)
  let lineMax = 0.06;
  const lineBias = { value: 0 }, lineK = { value: 0 }, lineHi = { value: 0 };
  const lineMat = (o) => {
    // both sides: a mirrored part (a placement that flips handedness) turns its line quads round, and they were culled: no edges
    const m = new THREE.LineMaterial(Object.assign({ side: THREE.DoubleSide, color: 0x000000, linewidth: 1, transparent: true, depthWrite: false, clippingPlanes: [clip] }, o));
    m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { lineBias, lineK, lineHi }); sh.vertexShader = 'uniform float lineBias, lineK, lineHi;\n' + sh.vertexShader.replace(
      'vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );', 'vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);'); };
    return m;
  };
  // opaque: each segment is its own quad, and half-transparent ones would darken where neighbours overlap (dotted lines)
  const edgeMat = lineMat({ transparent: false }), softMat = lineMat({ transparent: false });
  const WIDTH = new Map(), lineMats = [edgeMat, softMat];      // their width is in device pixels: set on resize
  // Ghosts (v.ghost: presets, modules): everything round what matters as one faint sheet of glass. All ghosts first write
  // depth only, then the nearest surface is drawn once, clearer face-on and denser where it turns away (so shapes read),
  // then their edges, hidden lines hidden. A stencil bit lets every pixel take one coat of each, so a hundred nested parts
  // are no darker than one, and the solid parts behind show through at full strength.
  const once = (bit, o) => Object.assign(o, { stencilWrite: true, stencilRef: bit, stencilFuncMask: bit, stencilWriteMask: bit, stencilFunc: THREE.NotEqualStencilFunc,
    stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.ReplaceStencilOp });
  const ghostCol = new THREE.Color('#4c5c62'), ghostMats = new Map();
  function glass(op) {
    const key = op.toFixed(3); let m = ghostMats.get(key); if (m) return m;
    const make = (o) => { const g = std({ color: '#ffffff', transparent: true, ...o }), base = g.onBeforeCompile; g.customProgramCacheKey = () => 'cv-glass';
      g.onBeforeCompile = (sh) => { base(sh); Object.assign(sh.uniforms, { gOp: { value: op }, gCol: { value: ghostCol } });
        sh.fragmentShader = 'uniform float gOp; uniform vec3 gCol;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`); }; return g; };
    m = { pre: make({ colorWrite: false, depthWrite: true }), face: once(0x40, make({ depthWrite: false })), line: once(0x80, lineMat({ color: ghostCol, opacity: Math.min(0.75, 0.1 + 3.6 * op) })) };
    lineMats.push(m.line); WIDTH.set(m.line, 0.9); m.line.resolution.copy(edgeMat.resolution); m.line.linewidth = 0.9 * dpr(); ghostMats.set(key, m); return m;
  }
  const addMat = std({ color: 0x2fb35a }), delMat = std({ color: 0xe0403a, transparent: true, opacity: 0.3, depthWrite: false });
  // Section: stencil passes mark where the cut goes through a solid, a plane fills it in the part's colour, and the
  // true outline of the cut is drawn black.
  const stencil = (side, op) => new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true,
    stencilFunc: THREE.AlwaysStencilFunc, side, clippingPlanes: [clip], stencilFail: op, stencilZFail: op, stencilZPass: op });
  const stBack = stencil(THREE.BackSide, THREE.IncrementWrapStencilOp), stFront = stencil(THREE.FrontSide, THREE.DecrementWrapStencilOp);
  let capGeom = new THREE.PlaneGeometry(1, 1);
  const cutMat = lineMat({ transparent: false, depthWrite: true, clippingPlanes: [] }); lineMats.push(cutMat);
  const cutLines = new THREE.LineSegments2(new THREE.LineSegmentsGeometry(), cutMat), cutFaint = new THREE.LineSegments2(new THREE.LineSegmentsGeometry(), softMat);      // cutFaint: where the cut goes through ghosts
  for (const c of [cutLines, cutFaint]) { c.renderOrder = 1e7; c.frustumCulled = false; c.visible = false; scene.add(c); }
  // what the pointer is over and what is selected, drawn over the part (Onshape's pre-highlight and selection colours)
  const markRoot = new THREE.Group(); scene.add(markRoot);
  const markMat = (c, o) => std({ color: c, emissive: c, emissiveIntensity: 0.35, transparent: true, opacity: o, depthWrite: false, polygonOffsetUnits: -4 });
  const selFace = markMat(0xf08c00, 0.85), hovFace = markMat(0xf5b041, 0.45), selPart = markMat(0xffc46b, 0.32);   // selPart: the rest of a part whose face, edge or corner is picked
  const selEdge = lineMat({ color: 0xe8590c, transparent: false }), hovEdge = lineMat({ color: 0xf59f00, transparent: false }); lineMats.push(selEdge, hovEdge);

  const S = { under: false,           // everything a view link or a reset needs
    edges: opts.edges !== false, tangent: opts.tangent === true, photo: false, ortho: false, explode: 0,
    bend: false,           // its bending drawn, enlarged
    result: -1,            // the simulation load case shown on the parts, by number; -1: none, the parts' own colours
    axis: 'off', normal: new V3(1, 0, 0), at: 0, flip: false, preset: -1,
  };
  const cam = { target: new V3(), dist: 100, q: new THREE.Quaternion(), R: 50, C: new V3() };     // C, R: the model's middle and radius
  const box = new THREE.Box3(), asmCenter = new V3();
  let bodies = [];
  let model = null, items = [], picked = null, dirty = true, cutRange = [-1, 1], disposed = false;
  const listeners = {};
  const emit = (ev, d) => (listeners[ev] || []).forEach((f) => f(d));
  const changed = () => { dirty = true; emit('change'); };

  // ---- colours of the page (CSS custom properties on the host, so light and dark follow the page)
  function theme() {
    const css = getComputedStyle(host), get = (n, d) => css.getPropertyValue(n).trim() || d;
    scene.background = new THREE.Color(opts.background || get('--cv-view', '#dfe3e8'));
    edgeMat.color.set(get('--cv-edge', '#2b3033')); softMat.color.set(get('--cv-soft-edge', '#9aa3a8')); cutMat.color.set(get('--cv-cut', '#000000')); ghostCol.set(lum(scene.background) < 0.25 ? '#b4c6cc' : '#43535a'); for (const m of ghostMats.values()) m.line.color.copy(ghostCol); tint(); emit('theme');
  }
  // Near-black parts on a dark background: drawn as a mid grey of the same hue, darker parts still darker, so their
  // shape and outlines can be read. Colours from LIFT up are as in the file, and so is everything on a light background,
  // in photo mode and in pictures on white (snapshot.js calls this again after changing the background).
  const LIFT = 0.42, FLOOR = 0.27, lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  function shade(hex, dark) {
    const c = new THREE.Color(hex), L = lum(c); if (!dark || L >= LIFT) return c;
    const up = FLOOR + L * (LIFT - FLOOR) / LIFT - L; return c.setRGB(Math.min(1, c.r + up), Math.min(1, c.g + up), Math.min(1, c.b + up));
  }
  function tint() {
    const dark = lum(scene.background) < 0.25;
    for (const it of items) { it.sm.color.copy(shade(it.p.c, dark)); if (it.vc) { it.vcM.color.copy(shade(it.vc, dark && !S.photo)); if (S.photo) it.vcM.color.convertSRGBToLinear(); } it.capMat.color.copy(shade(it.vc || it.p.c, dark && !S.photo)).multiplyScalar(0.92); if (S.photo) it.capMat.color.convertSRGBToLinear(); }
    dirty = true;
  }

  // ---- photorealistic mode
  let envTex = null;
  function studio() {             // a grey dome lit from above and four soft boxes: what the metals reflect
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(100, 32, 16), P = g.attributes.position, col = [];
    for (let i = 0; i < P.count; i++) { const t = 0.5 + 0.5 * P.getZ(i) / 100; col.push(0.16 + 0.5 * t, 0.17 + 0.5 * t, 0.19 + 0.52 * t); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const panel = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    panel(60, 40, 0, 40, 70, 6); panel(40, 30, -70, -30, 20, 3); panel(40, 30, 75, -20, 10, 2.5); panel(80, 20, 0, 60, -60, 1.2);
    const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.035).texture; pm.dispose(); return t;
  }
  function photoMat(p) {
    const [c, metal, rough] = matOf(p);
    return new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c || p.c).convertSRGBToLinear(), metalness: metal, roughness: rough,
      clearcoat: metal ? 0 : 0.25, clearcoatRoughness: 0.4, transparent: p.a < 1, opacity: p.a, depthWrite: p.a >= 1,
      side: THREE.DoubleSide, clippingPlanes: [clip], clipShadows: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  }
  function setPhoto(on) {
    S.photo = !!on;
    if (on && !envTex) envTex = studio();
    renderer.toneMapping = on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping; renderer.toneMappingExposure = 0.85;
    renderer.outputColorSpace = on ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = on;
    scene.environment = on ? envTex : null; sun.castShadow = on; sun.intensity = on ? 1.5 : LIGHT.sun; hemi.intensity = on ? 0.25 : LIGHT.hemi; fill.intensity = on ? 0 : LIGHT.fill;     // photo: the studio environment does most of the lighting
    for (const it of items) {
      if (on && !it.pm) it.pm = photoMat(it.p);
      it.base = on ? it.pm : it.sm; if (it.mat !== addMat) it.mat = it.base; it.mesh.material = it.mat;
      it.mesh.castShadow = it.mesh.receiveShadow = on && it.p.a >= 1;
    }
    tint();
    scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    apply(); place();
  }

  // ---- camera: free orbit about the target as in a CAD package. Its orientation is a quaternion with no fixed up:
  // a drag turns it about the screen's own axes; a drag in the rim band (or Alt-drag) spins it about the page axis.
  // What covers the view's edges (a module's panel, px): the model is centred and fitted in what is left.
  const inset = { l: 0, r: 0, t: 0, b: 0 };
  let reach = 0;                              // how far a scene goes beyond the model (a record's ground and path), model units
  function setReach(r = 0) { reach = Math.max(0, +r || 0); place(); }
  function setInset(o = {}) { Object.assign(inset, { l: 0, r: 0, t: 0, b: 0 }, o); place(); }
  function place() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1, asp = w / h;
    const dir = new V3(0, 0, 1).applyQuaternion(cam.q), half = cam.dist * Math.tan(FOV / 2), R = cam.R * (1 + 1.3 * S.explode) * (posed() || nudged() ? 2 : 1);     // exploded, posed or nudged parts reach further
    camera = S.ortho ? ocam : pcam;
    // The target need not be the model's middle (turning and zooming about a point move it), so the clip planes are
    // set from the model's middle and radius at its own depth: zc.
    const off = cam.target.distanceTo(cam.C), D = S.ortho ? Math.max(cam.dist, 4 * R + off) : cam.dist;
    camera.position.copy(cam.target).addScaledVector(dir, D); camera.quaternion.copy(cam.q);
    const zc = D + dir.dot(new V3().subVectors(cam.target, cam.C));
    if (S.ortho) Object.assign(ocam, { left: -half * asp, right: half * asp, top: half, bottom: -half, near: Math.max(0.01, zc - 3 * R), far: zc + 4 * R });
    else Object.assign(pcam, { aspect: asp, near: zc > 3.2 * R ? zc - 3 * R : Math.max(0.05, Math.min(D, Math.max(zc, 0)) / 300), far: zc + 4 * R });
    if (reach) { camera.far += reach; if (S.ortho) camera.near -= reach; else camera.near = Math.min(camera.near, Math.max(0.05, 0.08 * D)); }
    if (inset.r || inset.l || inset.t || inset.b) camera.setViewOffset(w, h, (inset.r - inset.l) / 2, (inset.b - inset.t) / 2, w, h); else if (camera.view) camera.clearViewOffset();
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const px = 3 * 2 * Math.tan(FOV / 2) / h;                 // three pixels, per unit of depth
    lineBias.value = S.ortho ? px * cam.dist : 0; lineK.value = S.ortho ? 0 : px; lineHi.value = Math.min(0.004 * R, lineMax);
    faceC.value = lineBias.value / 3; faceK.value = lineK.value / 3; faceHi.value = 5 * lineHi.value;
    sun.position.copy(camera.position).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 0), -0.4 * D).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 1), 0.6 * D);
    sun.target.position.copy(cam.target); sun.target.updateMatrixWorld();
    fill.position.copy(camera.position).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 0), 0.7 * D).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 1), -0.3 * D);
    fill.target.position.copy(cam.target); fill.target.updateMatrixWorld();
    if (S.photo) { const s = sun.shadow.camera; s.left = s.bottom = -1.3 * R; s.right = s.top = 1.3 * R; s.near = 0.1; s.far = 2 * D + 6 * R; s.updateProjectionMatrix(); }
    changed();
  }
  const perPixel = () => 2 * cam.dist * Math.tan(FOV / 2) / (host.clientHeight || 1);
  const col = (k) => new V3().setFromMatrixColumn(camera.matrixWorld, k);
  // Pan; with a point (at), at that point's depth, so it stays under the pointer.
  function pan(dx, dy, at) {
    let s = perPixel();
    if (at && !S.ortho) { const z = new V3().subVectors(at, camera.position).dot(col(2)) * -1; if (z > 0) s *= z / cam.dist; }
    cam.target.addScaledVector(col(0), -dx * s).addScaledVector(col(1), dy * s); place(); }
  // Zoom by f toward the point under the cursor. With a point on the model there (at), the view scales about it, as
  // in Onshape: that point stays under the cursor and the camera closes on it however far it is from the target.
  function zoom(f, px, py, at) {
    if (at) {
      const nd = Math.min(Math.max(cam.dist * f, cam.R * 0.002), Math.max(cam.R * 30, reach * 4)), k = nd / cam.dist;
      cam.target.sub(at).multiplyScalar(k).add(at); cam.dist = nd; place(); return;
    }
    const r = canvas.getBoundingClientRect(), mx = r.left + (r.width + inset.l - inset.r) / 2, my = r.top + (r.height + inset.t - inset.b) / 2, cx = (px ?? mx) - mx, cy = (py ?? my) - my;
    const nd = Math.min(Math.max(cam.dist * f, cam.R * 0.01), Math.max(cam.R * 30, reach * 4)), k = 1 - nd / cam.dist, s = perPixel();
    cam.target.addScaledVector(col(0), cx * s * k).addScaledVector(col(1), -cy * s * k); cam.dist = nd; place();
  }
  const AX = [new V3(1, 0, 0), new V3(0, 1, 0), new V3(0, 0, 1)], tq = new THREE.Quaternion();
  // Turn about the screen's axes. With a pivot, the camera turns about that point (the one under the cursor when the
  // drag began, as Onshape, 3DEXPERIENCE and Fusion do) instead of about the target.
  const tq0 = new THREE.Quaternion();
  function turn(yaw, pitch, pivot) {
    tq0.copy(cam.q).invert();
    cam.q.multiply(tq.setFromAxisAngle(AX[1], yaw)).multiply(tq.setFromAxisAngle(AX[0], pitch)).normalize();
    if (pivot) cam.target.sub(pivot).applyQuaternion(tq0.premultiply(cam.q)).add(pivot);
    place();
  }
  // Turning about a point moves the target, and after a few turns it can lie far in front of the model or behind it.
  // So it is never itself the pivot: with nothing under the pointer (and for the cube and the arrow keys) a turn is
  // about the middle of what is shown; zoomed in on a part of it, about what is in the middle of the view.
  let rest = null;
  function restPivot() {
    if (rest && performance.now() - rest.t < 400) { rest.t = performance.now(); return rest.p; }       // one point for one gesture
    root.updateMatrixWorld(true); const b = new THREE.Box3(), one = new THREE.Box3(), c = new V3(), near = new V3(), dir = new V3(0, 0, 1).applyQuaternion(cam.q);
    const r = canvas.getBoundingClientRect(), [w, h] = freeSize(), mx = r.left + inset.l + w / 2, my = r.top + inset.t + h / 2, depth = (p) => tq3.subVectors(camera.position, p).dot(dir);
    const off = (p) => { if (depth(p) <= 0) return Infinity; tq3.copy(p).project(camera); return Math.max(Math.abs(r.left + (tq3.x + 1) / 2 * r.width - mx) / (w / 2), Math.abs(r.top + (1 - tq3.y) / 2 * r.height - my) / (h / 2)); };      // 0 in the middle, 1 at the edge
    let best = 1; for (const it of items) if (shown(it)) { one.setFromObject(it.mesh); if (one.isEmpty()) continue; b.union(one); one.getCenter(c); const o = off(c); if (o < best) { best = o; near.copy(c); } }
    let p = null;
    if (!b.isEmpty()) {
      b.getCenter(c); const half = (S.ortho ? cam.dist : depth(c)) * Math.tan(FOV / 2) * h / (host.clientHeight || 1);
      if (off(c) < 1 && half > 0.35 * b.getSize(tq3).length() / 2) p = c.clone();                       // most of it is in view
      else p = sceneAt(mx, my) || (best < 1 ? near.clone() : cam.target.clone().addScaledVector(dir, depth(cam.target) - Math.max(depth(c), 0.02 * cam.R)));
    }
    rest = { p: p || cam.target.clone(), t: performance.now() }; anchor(rest.p); return rest.p;
  }
  // Slide the target along the line of sight to the depth of p. The picture stays the same; panning, zooming off the
  // model and the switch to parallel then go by the distance to what is looked at.
  function anchor(p) {
    const dir = new V3(0, 0, 1).applyQuaternion(cam.q);
    if (S.ortho) { cam.target.addScaledVector(dir, tq3.subVectors(p, cam.target).dot(dir)); return; }
    const z = tq3.subVectors(camera.position, p).dot(dir); if (!(z > cam.R * 0.002)) return;
    cam.target.copy(camera.position).addScaledVector(dir, -z); cam.dist = z;
  }
  const tq3 = new V3();
  function roll(a) { cam.q.multiply(tq.setFromAxisAngle(AX[2], a)).normalize(); place(); }
  function basis(right, up, back) { cam.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, back)); }
  // Named views, z up. Front looks along +y (from -y), as in most CAD packages.
  const VIEWS = { front: [0, -1, 0], back: [0, 1, 0], left: [-1, 0, 0], right: [1, 0, 0], top: [0, 0, 1], bottom: [0, 0, -1],
    iso: [1, -1, 1], 'iso-back': [-1, 1, 1], 'iso-left': [-1, -1, 1], 'iso-right': [1, 1, 1] };
  function lookFrom(d, upHint) {
    const back = new V3(...d).normalize(), up = new V3(...(upHint || (Math.abs(back.z) > 0.99 ? [0, back.z > 0 ? 1 : -1, 0] : [0, 0, 1])));
    if (Math.abs(back.z) > 0.99 && !upHint) up.set(0, 1, 0);
    const right = new V3().crossVectors(up, back).normalize(); up.crossVectors(back, right);
    basis(right, up, back);
  }
  function view(name, keepZoom) {
    if (Array.isArray(name)) lookFrom(name); else if (VIEWS[name]) lookFrom(VIEWS[name]); else return false;
    if (!keepZoom) fitBox(); else place();
    return true;
  }
  function snap() {               // nearest view with the screen's axes along model axes
    const m = new THREE.Matrix4().makeRotationFromQuaternion(cam.q);
    const near = (v, skip) => { let k = -1; for (let i = 0; i < 3; i++) if (i !== skip && (k < 0 || Math.abs(v.getComponent(i)) > Math.abs(v.getComponent(k)))) k = i;
      return [new V3().setComponent(k, v.getComponent(k) < 0 ? -1 : 1), k]; };
    const [back, kb] = near(new V3().setFromMatrixColumn(m, 2), -1), [up] = near(new V3().setFromMatrixColumn(m, 1), kb);
    basis(new V3().crossVectors(up, back), up, back); place();
  }
  // fit everything shown, or only some parts (numbers or patterns)
  // and: a box in model coordinates that has to be in the picture too (where something will be a moment later)
  const boxOf = (only) => { const some = new Set(match(only)), b = new THREE.Box3(); root.updateMatrixWorld(true); for (const it of items) if (some.has(it.k)) b.expandByObject(it.mesh); return b; };
  function fitBox(only, and) {
    const some = only ? new Set(match(only)) : null; root.updateMatrixWorld(true);
    box.makeEmpty(); for (const it of items) if (it.holder.visible && (some ? some.has(it.k) : !it.out)) box.expandByObject(it.mesh);
    if (and && !and.isEmpty()) box.union(and); if (box.isEmpty()) box.setFromObject(root);
    if (box.isEmpty()) box.set(new V3(-50, -50, -50), new V3(50, 50, 50));
    cam.target.copy(box.getCenter(new V3()));     // cam.C and cam.R stay the whole model's: they set the clip planes
    // the box's corners as seen from this direction: fit their spread across and up the screen, with a margin
    const H = host.clientHeight || 1, fw = Math.max(80, (host.clientWidth || 1) - inset.l - inset.r), fh = Math.max(80, H - inset.t - inset.b), asp = fw / fh, m = new THREE.Matrix4().makeRotationFromQuaternion(cam.q);
    const rx = new V3().setFromMatrixColumn(m, 0), ry = new V3().setFromMatrixColumn(m, 1), rz = new V3().setFromMatrixColumn(m, 2);
    // parallel: the widest corner sets the half-height; perspective: each corner must be inside the cone from where
    // the eye is, nearer corners needing more room (|y| <= (D - z) tan(fov / 2))
    const tan = Math.tan(FOV / 2) * fh / H, M = 1.08, c = new V3(); let D = 0;
    for (let i = 0; i < 8; i++) {
      c.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(cam.target);
      const spread = Math.max(Math.abs(c.dot(ry)), Math.abs(c.dot(rx)) / asp) * M;
      D = Math.max(D, S.ortho ? spread / tan : spread / tan + c.dot(rz));
    }
    cam.dist = Math.max(D, 1e-3); place();
  }
  // the size of the view that no panel covers, px; how much of the model fits across its shorter side, and the camera set so
  const freeSize = () => [Math.max(80, (host.clientWidth || 1) - inset.l - inset.r), Math.max(80, (host.clientHeight || 1) - inset.t - inset.b)];
  const spanNow = () => Math.min(...freeSize()) * perPixel();
  function frameAt(p, span) { cam.target.set(...p); cam.dist *= span / spanNow(); place(); }
  // Look square at the cut from the side that was cut away, in parallel projection.
  let beforeCut = null, cutQ = null;       // the camera before the section, and how faceCut turned it
  function faceCut(refit = false) {
    const back = clip.normal.clone().negate(), right = new V3(), up = new V3();
    if (Math.abs(back.z) < 0.7) { up.set(0, 0, 1); right.crossVectors(up, back).normalize(); up.crossVectors(back, right); }
    else { up.set(0, 1, 0); right.crossVectors(up, back).normalize(); up.crossVectors(back, right); }
    basis(right, up, back); cutQ = cam.q.clone(); S.ortho = true; if (refit) fitBox(); else place();
  }

  // ---- model
  function explodeOffset(it, f, out) {
    if (!f) return out.set(0, 0, 0);
    const e = it.p.e;
    if (Array.isArray(e)) return out.set(e[0], e[1], e[2]).multiplyScalar(f);
    return out.copy(it.center).sub(asmCenter).multiplyScalar(1.2 * f);     // no direction given: away from the middle
  }
  function build(m, keepView) {
    for (const g of [root, capRoot, ghostRoot]) while (g.children.length) g.remove(g.children[0]);
    const was = new Map(items.map((it) => [it.p.n, it.on])); items = []; vgs = []; picked = null; sel = []; hov = null; drawMarks();
    const G = geometries(m), mats = {};
    // kinematic bodies (FORMAT.md, Kinematics): parents before children; each turns about its joint from its pose in the file
    bodies = []; const byName = new Map();
    for (const b of m.bodies || []) {
      const j = b.joint || null, B = { n: b.n, N: null, parent: byName.get(b.parent) || null, joint: j, q: j ? j.home ?? 0 : 0, M: new THREE.Matrix4(), kids: [] };
      if (j) { B.o = new V3(...j.o); B.d = new V3(...j.d).normalize(); }
      bodies.push(B); byName.set(b.n, B); B.parent?.kids.push(B);
    }
    clearModuleLook(false);
    m.parts.forEach((p, k) => {
      const key = p.c + '|' + p.a, sm = mats[key] || (mats[key] = std({ color: p.c, transparent: p.a < 1, opacity: p.a, depthWrite: p.a >= 1 }));
      const holder = new THREE.Group(), inner = new THREE.Group(), g = G[p.m];
      let world = m.meshes[p.m].pos;
      if (p.x) {
        inner.matrixAutoUpdate = false; inner.matrix.set(...p.x);
        const s = world, x = p.x; world = new Float32Array(s.length);
        for (let j = 0; j < s.length; j += 3) { const a = s[j], b = s[j + 1], c = s[j + 2];
          world[j] = x[0] * a + x[1] * b + x[2] * c + x[3]; world[j + 1] = x[4] * a + x[5] * b + x[6] * c + x[7]; world[j + 2] = x[8] * a + x[9] * b + x[10] * c + x[11]; }
      }
      const pm = S.photo ? photoMat(p) : null, use = pm || sm;
      const mesh = new THREE.Mesh(g.geom, use); mesh.renderOrder = p.a < 1 ? 2 : 0; mesh.castShadow = mesh.receiveShadow = S.photo && p.a >= 1;
      const line = new THREE.LineSegments2(EMPTY, edgeMat), soft = g.soft ? new THREE.LineSegments2(g.soft, softMat) : null;
      line.frustumCulled = false; line.renderOrder = 1; if (soft) { soft.frustumCulled = false; soft.renderOrder = 1; }      // after the solid faces they lie on
      const sb = new THREE.Mesh(g.geom, stBack), sf = new THREE.Mesh(g.geom, stFront), ko = (p.t ? k + m.parts.length : k) * 3;   // t: filled after the rest (a tapped part's teeth over a plain screw)
      sb.renderOrder = ko + 1; sf.renderOrder = ko + 2;
      const capMat = new THREE.MeshBasicMaterial({ color: p.c, transparent: p.a < 1, opacity: p.a < 1 ? 0.3 : 1, depthWrite: p.a >= 1,
        stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp,
        stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, side: THREE.DoubleSide, toneMapped: false });
      const cap = new THREE.Mesh(capGeom, capMat); cap.renderOrder = ko + 3; cap.onAfterRender = (r) => r.clearStencil(); cap.frustumCulled = false;
      inner.add(mesh, line, sb, sf); if (soft) inner.add(soft); holder.add(inner); root.add(holder); capRoot.add(cap);
      let lo = new V3(Infinity, Infinity, Infinity), hi = new V3(-Infinity, -Infinity, -Infinity);
      for (let j = 0; j < world.length; j += 3) { lo.min(new V3(world[j], world[j + 1], world[j + 2])); hi.max(new V3(world[j], world[j + 1], world[j + 2])); }
      items.push({ k, p, g, holder, inner, mesh, line, soft, sb, sf, cap, capMat, mat: use, base: use, sm, pm, world, idx: m.meshes[p.m].idx, src: m.meshes[p.m],
        center: lo.clone().add(hi).multiplyScalar(0.5), lo, hi, off: new V3(),
        // out: outside the area looked at (focus): 1 not drawn, 2 drawn as faint glass. gh: how faint, a module's ghost first
        out: 0, gh0: 0, get gh() { return this.gh0 || (this.out === 2 ? 0.05 : 0); }, set gh(x) { this.gh0 = x; },
        on: keepView && was.has(p.n) ? was.get(p.n) : p.o !== 0 });       // o: 0 = a part that starts hidden
    });
    for (const it of items) { it.body = byName.get(it.p.k) || null; it.holder.matrixAutoUpdate = false; }
    // listedWith: the body a part is listed and shown with. An actuator's output rides on the next body but sits in
    // the tree with its housing, so showing one link never opens an actuator: a part is listed with its body's parent
    // when its g group also has a part on that parent (FORMAT.md, Kinematics).
    const onBody = new Set(items.map((it) => it.p.g + '\n' + (it.body?.n ?? '')));
    for (const it of items) { const up = it.body?.parent; it.listedWith = up && it.p.g && onBody.has(it.p.g + '\n' + up.n) ? up : it.body; }
    label(items); tint(); poseBodies();
    root.updateMatrixWorld(true);
    const all = new THREE.Box3(); for (const it of items) { all.expandByPoint(it.lo); all.expandByPoint(it.hi); }
    if (all.isEmpty()) all.set(new V3(-1, -1, -1), new V3(1, 1, 1));
    all.getCenter(asmCenter);
    const size = all.getSize(new V3()).length() || 100;
    cam.C.copy(asmCenter); cam.R = size / 2;          // the whole model, hidden parts too: the clip planes never cut a part you show
    capGeom.dispose(); capGeom = new THREE.PlaneGeometry(size * 3, size * 3); for (const it of items) it.cap.geometry = capGeom;
    lineMax = 0.06 * ({ m: 0.001, cm: 0.1, in: 1 / 25.4, inch: 1 / 25.4 }[m.units] || 1);
    model = m; S.result = m.results?.length ? Math.min(keepView && S.result >= 0 ? S.result : 0, m.results.length - 1) : -1; if (S.result >= 0) setResult(S.result);
    m._tris = m.parts.reduce((a, p) => a + (m.meshes[p.m]?.idx.length || 0) / 3, 0);
    if (!keepView) { beforeCut = null; S.axis = 'off'; S.preset = -1; S.explode = 0; apply(); view('iso'); }
    else apply();
    emit('load', m);
  }

  // Pose: each body's placement is its parent's times a turn (or slide) about its joint, from the pose in the file.
  const tM = new THREE.Matrix4(), rM = new THREE.Matrix4();
  function poseBodies() {
    for (const b of bodies) {
      b.M.copy(b.parent ? b.parent.M : tM.identity());
      if (!b.joint) { if (b.N) b.M.multiply(b.N); continue; }
      const dq = b.q - (b.joint.home ?? 0);
      if (b.joint.type === 'slide') b.M.multiply(rM.makeTranslation(b.d.x * dq, b.d.y * dq, b.d.z * dq));
      else b.M.multiply(rM.makeTranslation(b.o.x, b.o.y, b.o.z)).multiply(tM.makeRotationAxis(b.d, dq * Math.PI / 180)).multiply(rM.makeTranslation(-b.o.x, -b.o.y, -b.o.z));
      if (b.N) b.M.multiply(b.N);
    }
  }
  const posed = () => bodies.some((b) => b.joint && b.q !== (b.joint.home ?? 0));
  const nudged = () => bodies.some((b) => b.N) || items.some((it) => it.N);
  function setJoint(name, q) {
    const b = typeof name === 'number' ? bodies.filter((x) => x.joint)[name] : bodies.find((x) => x.n === name || x.joint?.n === name);
    if (!b?.joint) return false;
    const j = b.joint; b.q = Math.min(j.hi ?? Infinity, Math.max(j.lo ?? -Infinity, +q || 0));
    poseBodies(); apply(); place(); emit('pose', b); return true;
  }

  // Several joints at once, {body: value}: one redraw. `moving` is set during it, so the page skips what only a
  // settled view needs (the address, the undo list) on every frame of a motion.
  let moving = false;
  function setPose(set) {
    const was = posed();
    for (const b of bodies) if (b.joint && set[b.n] !== undefined) b.q = Math.min(b.joint.hi ?? Infinity, Math.max(b.joint.lo ?? -Infinity, +set[b.n] || 0));
    moving = true; try { poseBodies(); apply(); if (was !== posed()) place(); } finally { moving = false; } emit('pose', null);
  }

  // One moment of a recorded run: every joint, and where the whole machine is (extra: { body: Matrix4 }, as setBodyNudge), drawn
  // once. Labels and notes hear of it (`change`, with `moving` set) and follow; the play bar, the address and the undo list are left alone.
  function setMoment(set, extra) {
    const was = posed() || nudged(), wasMoving = moving; moving = true;
    for (const b of bodies) { if (b.joint && set[b.n] !== undefined) b.q = +set[b.n] || 0; b.N = extra?.[b.n] || null; }
    try { poseBodies(); apply(); if (was !== (posed() || nudged())) place(); else emit('change'); } finally { moving = wasMoving; }
  }

  // ---- what presets and modules use (MODULES.md): parts by pattern, ghosts, colours by value, small extra movements, layers
  function match(pats) {
    if (pats === undefined || pats === null) return [];
    const list = [].concat(pats), nums = list.filter((x) => typeof x === 'number'), pat = list.filter((x) => typeof x === 'string'), hit = pat.length ? matching(pat) : null, set = new Set(nums);
    return items.filter((it) => set.has(it.k) || (hit && hit(...namesOf(it)))).map((it) => it.k);
  }
  // everything `pats` names goes see-through except `except`; it replaces the ghosts there were
  function ghost(pats, op = 0.08, except) {
    const g = new Set(match(pats)); for (const k of match(except)) g.delete(k);
    for (const it of items) it.gh = g.has(it.k) ? Math.max(0.005, +op || 0.08) : 0; apply(); drawMarks(); return [...g];
  }
  function unghost() { if (items.some((it) => it.gh0)) { for (const it of items) it.gh = 0; apply(); drawMarks(); } }
  // Look at some parts by themselves; null: all of it. What is shown, hidden and ghosted inside stays as it is (areas.js).
  function focus(ks, faint = false) { const s = ks && new Set(ks); for (const it of items) it.out = !s || s.has(it.k) ? 0 : faint ? 2 : 1; apply(); drawMarks(); }
  // What a part is drawn in, the first that applies: a ghost of the pointer (Alt + wheel), a ghost (v.ghost), see-through (the
  // reader's), a module's or preset's colour, a simulation result, the green of Changes, photo mode's material, its own.
  // tint() gives every one of them its colour for this background and mode, so a theme switch or photo mode keeps them.
  // {part number or pattern: css colour}; null puts the parts' own colours back. bare: parts (numbers, patterns) drawn without
  // their dark edges, which on a thin wire are most of what you see
  function setPartColor(map, { bare: plain = [] } = {}) {
    const bare = new Set(match(plain));
    const now = new Map(); for (const [key, c] of Object.entries(map || {})) for (const k of match(/^\d+$/.test(key) ? +key : key)) now.set(k, c);
    for (const it of items) { it.vc = now.get(it.k) || ''; it.noLine = !!(it.vc && bare.has(it.k)); if (it.vc && !it.vcM) it.vcM = std({ color: it.vc, metalness: 0.05, roughness: 0.6 }); }
    tint(); apply();
  }
  // {part number: Matrix4}: single parts moved a little, in model coordinates at the pose of the file, along with their body.
  // Replaces what was set; null: none. For showing how a few parts go together (modules/works.js)
  function setPartNudge(map) {
    const far = nudged(), was = moving; for (const it of items) it.N = map?.[it.k] || null;
    moving = true; try { apply(); if (far !== nudged()) place(); else emit('change'); } finally { moving = was; }
  }
  // {body name: Matrix4 or 16 numbers row by row}: moved a little more, in model coordinates at the pose of the file, after the
  // joint and before the bodies that hang from it (they come along). Replaces what was set; null: none.
  function setBodyNudge(map) {
    const far = nudged();
    for (const b of bodies) { const m = map?.[b.n]; b.N = m ? (m.isMatrix4 ? m.clone() : new THREE.Matrix4().set(...m)) : null; }
    const was = moving; moving = true; try { poseBodies(); apply(); if (far !== nudged()) place(); } finally { moving = was; }
  }
  // extra things in the scene. on: a part number or a body name it moves with (then in the part's mesh coordinates, or in
  // model coordinates at the file's pose). remove() takes it out and frees its shapes and materials (keep: true: not).
  const layers = new Map(), layerRoot = new THREE.Group(); scene.add(layerRoot);
  function addLayer(o, { on, keep = false } = {}) {
    const body = typeof on === 'string' ? bodies.find((b) => b.n === on) : null; let holder = layerRoot;
    if (typeof on === 'string' && !body) console.warn(`cadview: addLayer: no body "${on}"`);
    if (typeof on === 'number' && items[on]) holder = items[on].inner; else if (body) { holder = new THREE.Group(); holder.matrixAutoUpdate = false; holder.matrix.copy(body.M); layerRoot.add(holder); }
    holder.add(o); layers.set(o, { body, holder }); dirty = true;
    return () => { if (!layers.delete(o)) return; holder.remove(o); if (body) layerRoot.remove(holder); dirty = true;
      if (!keep) o.traverse((x) => { if (x.geometry && !items.some((it) => it.g.geom === x.geometry)) x.geometry.dispose(); [].concat(x.material || []).forEach((m) => m.dispose()); }); };
  }
  function clearLayers() { for (const o of [...layers.keys()]) { const { body, holder } = layers.get(o); holder.remove(o); if (body) layerRoot.remove(holder); layers.delete(o); } dirty = true; }
  // back to the model's own look: no colours, movements or layers of a module
  function clearModuleLook(draw = true) { clearLayers(); reach = 0; if (!draw) return; for (const b of bodies) b.N = null; for (const it of items) { it.vc = ''; it.N = null; } tint(); poseBodies(); apply(); place(); }
  // draw something without a module's colours, movements and layers, then put them back (the pictures in menus)
  function plainly(fn) {
    const c = items.map((it) => it.vc), n = bodies.map((b) => b.N), own = items.map((it) => it.N), vis = [...layers.keys()].map((o) => [o, o.visible]);
    for (const it of items) { it.vc = ''; it.N = null; } for (const b of bodies) b.N = null; for (const [o] of vis) o.visible = false; tint(); poseBodies();
    try { return fn(); } finally { items.forEach((it, i) => { it.vc = c[i]; it.N = own[i]; }); bodies.forEach((b, i) => { b.N = n[i]; }); for (const [o, x] of vis) o.visible = x; tint(); poseBodies(); apply(); }
  }
  // fn(seconds since the last one) on every frame of the screen; the view is drawn again when it returns true
  const ticks = new Set(); let tickAt = 0, tickRaf = 0;
  function onFrame(fn) {
    ticks.add(fn);
    const go = (t) => { tickRaf = 0; if (disposed || !ticks.size) return; const dt = Math.min(0.1, Math.max(0, (t - tickAt) / 1000)), was = moving; tickAt = t; moving = true;      // as in setPose: the page leaves out what only a settled view needs
      try { for (const f of [...ticks]) if (f(dt) === true) dirty = true; } finally { moving = was; } tickRaf = requestAnimationFrame(go); };
    if (!tickRaf) { tickAt = performance.now(); tickRaf = requestAnimationFrame(go); }
    return () => ticks.delete(fn);
  }

  // See-through (Onshape's Shift+T, and the parts round an isolated one): the part's own material, faint, no edges,
  // and clicks go through it to what is behind, as in Onshape.
  // Two sides of the scene, as in 3DEXPERIENCE: the shown parts, or (S.under, "upside down") the hidden ones. it.on is
  // always the part's real state; shown(it) is whether it is drawn on the side being looked at.
  const shown = (it) => !!it && it.out !== 1 && !!it.on !== S.under;
  // Volatile ghosting (3DEXPERIENCE): Alt + wheel up makes the part under the pointer a faint ghost that picking goes
  // through, the next step the part behind it; wheel down brings the last one back. Letting go of Alt or moving onto
  // empty background ends it. It is only a look: it.vg is in no state, tree or undo list.
  let vgs = [], vgMat = new Map();
  const solid = (it) => shown(it) && !it.see && !it.vg && !it.gh;
  function ghostMat(it) {
    let m = vgMat.get(it.mat); if (!m) { m = it.mat.clone(); Object.assign(m, { transparent: true, opacity: 0.07, depthWrite: false }); vgMat.set(it.mat, m); } return m;
  }
  function ghostStep(x, y, back = false) {
    if (back) { const it = vgs.pop(); if (!it) return false; it.vg = false; }
    else { const h = hitAt(x, y); if (!h) return false; h.it.vg = true; vgs.push(h.it); }
    apply(); drawMarks(); hover(pickAt(x, y)); return true;
  }
  function clearGhosts() { if (!vgs.length) return; for (const it of vgs) it.vg = false; vgs = []; for (const m of vgMat.values()) m.dispose(); vgMat.clear(); apply(); drawMarks(); }
  function seeMat(it) {
    if (it.seeM && it.seeFor === it.mat) return it.seeM;
    it.seeM?.dispose(); it.seeFor = it.mat;
    it.seeM = it.mat.clone(); Object.assign(it.seeM, { transparent: true, opacity: 0.15, depthWrite: false }); return it.seeM;
  }
  // ---- simulation results
  const limitOf = (it) => { const c = model.results[S.result]; return c.limits?.[it.p.m] ?? c.limit ?? 1e30; };
  const resultOn = (it) => S.result >= 0 && !!it.src.res?.[S.result];
  function setResult(i) {
    const c = model?.results?.[i]; S.result = c ? i : -1;
    if (c) {
      resU.lo.value = c.lo; resU.hi.value = c.hi;
      const done = new Set();
      for (const it of items) {
        const val = it.src.res?.[i], g = it.g; if (!val || done.has(g)) continue; done.add(g);
        const a = g.geom.getAttribute('rv') || g.geom.setAttribute('rv', new THREE.BufferAttribute(new Float32Array(g.from.length), 1)).getAttribute('rv');
        for (let k = 0; k < g.from.length; k++) a.array[k] = val[g.from[k]]; a.needsUpdate = true;
        const d = g.geom.getAttribute('rd') || g.geom.setAttribute('rd', new THREE.BufferAttribute(new Float32Array(3 * g.from.length), 3)).getAttribute('rd'), mv = it.src.mov?.[i];
        for (let k = 0; k < g.from.length; k++) for (let j = 0; j < 3; j++) d.array[3 * k + j] = mv ? mv[3 * g.from[k] + j] : 0; d.needsUpdate = true;
      }
    }
    if (!c?.bends) S.bend = false; resU.amp.value = S.bend ? c.amp || 1 : 0; apply(); return S.result;
  }
  // the bending, drawn amp times larger than it is; the outlines are the unbent shape, so they are hidden
  function setBend(on) { S.bend = !!on; setResult(S.result); return S.bend; }
  // the value at a place on the screen, between the corners of the triangle there; null off the coloured parts
  function valueAt(x, y) {
    if (S.result < 0) return null; const h = hitAt(x, y); if (!h || !resultOn(h.it) || !h.h.face) return null;
    if (S.axis !== 'off' && h.h.face.normal.clone().transformDirection(h.it.mesh.matrixWorld).dot(ray.ray.direction) > 0) return null;      // a cut face: only the skin was kept
    const g = h.it.g.geom, P = g.getAttribute('position'), R = g.getAttribute('rv'), f = h.h.face, w = h.it.mesh.worldToLocal(h.h.point.clone()), b = new V3();
    const A = [f.a, f.b, f.c].map((k) => new V3().fromBufferAttribute(P, k)); if (!THREE.Triangle.getBarycoord(w, ...A, b)) return null;
    return b.x * R.getX(f.a) + b.y * R.getX(f.b) + b.z * R.getX(f.c);
  }
  function apply() {
    const cutting = S.axis !== 'off';
    if (S.under && items.every((it) => it.on)) { S.under = false; emit('side', 'empty'); }      // nothing hidden is left to look at
    for (const it of items) {
      explodeOffset(it, S.explode, it.off); it.holder.matrix.makeTranslation(it.off.x, it.off.y, it.off.z); if (it.N) it.holder.matrix.premultiply(it.N); if (it.body) it.holder.matrix.premultiply(it.body.M);
      it.holder.matrixWorldNeedsUpdate = true; it.holder.visible = shown(it);
      const G = it.gh && !it.vg ? glass(it.gh) : null;
      it.mesh.material = it.vg ? ghostMat(it) : G ? G.face : it.see ? seeMat(it) : it.vc ? it.vcM : resultOn(it) ? resMat(limitOf(it)) : it.mat;
      if (G && !it.gp) { it.gp = new THREE.Mesh(it.g.geom, G.pre); it.gp.renderOrder = 20; it.inner.add(it.gp); }
      if (it.gp) { it.gp.visible = !!G; if (G) it.gp.material = G.pre; }
      it.mesh.renderOrder = G ? 21 : it.p.a < 1 ? 2 : 0; it.line.material = G ? G.line : edgeMat; it.line.renderOrder = G ? 22 : 1;
      it.line.visible = G ? !S.photo : S.edges && !S.photo && it.p.a >= 1 && !it.see && !it.vg && !(it.vc && it.noLine) && !(S.bend && resultOn(it)); if (it.line.visible && it.line.geometry === EMPTY) it.line.geometry = it.g.edgesOf(); if (it.soft) it.soft.visible = it.line.visible && S.tangent && !G;
      it.sb.visible = it.sf.visible = cutting && solid(it); it.cap.visible = cutting && solid(it);
    }
    for (const { body, holder } of layers.values()) if (body) { holder.matrix.copy(body.M); holder.matrixWorldNeedsUpdate = true; }
    if (sel.some((r) => !shown(items[r.k])) || (hov && !shown(items[hov.k]))) { sel = sel.filter((r) => shown(items[r.k])); if (hov && !shown(items[hov.k])) hov = null; drawMarks(); emit('selection', sel); }
    const drawn = new Map(items.map((it) => [it.p.n, shown(it)]));
    for (const g of ghostRoot.children) { g.visible = drawn.has(g.userData.n) ? drawn.get(g.userData.n) : !S.under; }
    if (!cutting) { clip.normal.set(0, 0, -1); clip.constant = 1e9; cutLines.visible = cutFaint.visible = false; }
    else {
      root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(root), n = S.normal; let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < 8; i++) { const q = n.x * (i & 1 ? b.max.x : b.min.x) + n.y * (i & 2 ? b.max.y : b.min.y) + n.z * (i & 4 ? b.max.z : b.min.z); lo = Math.min(lo, q); hi = Math.max(hi, q); }
      cutRange = [lo - 0.5, hi + 0.5];
      const v = Math.min(Math.max(S.at, cutRange[0]), cutRange[1]), s = S.flip ? -1 : 1;     // keep the side the normal points to
      clip.normal.copy(n).multiplyScalar(s); clip.constant = -s * v;
      const pos = n.clone().multiplyScalar(v), look = pos.clone().add(clip.normal);
      for (const it of items) { it.cap.position.copy(pos); it.cap.lookAt(look); }
      cancelAnimationFrame(cutTimer); cutTimer = requestAnimationFrame(() => outline(v));
    }
    changed();
  }
  let cutTimer = 0, cutSegs = new Float32Array(0);
  const IDENT = new THREE.Matrix4(), q5 = new V3();

  // The true outline of the cut: every triangle the plane crosses gives one segment.
  function outline(v) {
    const put = (o, segs) => { o.geometry.dispose(); o.geometry = lines(segs.slice()); o.visible = S.axis !== 'off' && segs.length > 0; };
    cutSegs = outlineOf(v, (it) => shown(it) && !it.gh); put(cutLines, cutSegs); put(cutFaint, items.some((it) => it.gh) ? outlineOf(v, (it) => shown(it) && it.gh) : new Float32Array(0)); dirty = true;
  }
  function outlineOf(v, which) {
    const n = S.normal; let out = new Float32Array(1 << 16), k = 0;
    const put = (P, i, j, di, dj, o) => { const t = di / (di - dj);
      out[k++] = P[i] + (P[j] - P[i]) * t + o.x; out[k++] = P[i + 1] + (P[j + 1] - P[i + 1]) * t + o.y; out[k++] = P[i + 2] + (P[j + 2] - P[i + 2]) * t + o.z; };
    const Mi = new THREE.Matrix4(), nl = new V3();
    for (const it of items) {
      if (!which(it)) continue;
      // the plane in the part's own frame (pose and explode undone), the points found carried back by the same matrix
      const H = it.holder.matrix; Mi.copy(H).invert(); nl.copy(n).transformDirection(Mi);
      const nx = nl.x, ny = nl.y, nz = nl.z, t = new V3().setFromMatrixPosition(H), from = k;
      const P = it.world, I = it.idx, o = { x: 0, y: 0, z: 0 }, c = v - n.dot(t) ;
      for (let t = 0; t < I.length; t += 3) {
        const i = I[t] * 3, j = I[t + 1] * 3, q = I[t + 2] * 3;
        const d0 = P[i] * nx + P[i + 1] * ny + P[i + 2] * nz - c, d1 = P[j] * nx + P[j + 1] * ny + P[j + 2] * nz - c, d2 = P[q] * nx + P[q + 1] * ny + P[q + 2] * nz - c;
        const s0 = d0 > 0, s1 = d1 > 0, s2 = d2 > 0; if (s0 === s1 && s1 === s2) continue;
        if (k + 9 > out.length) { const g = new Float32Array(out.length * 2); g.set(out); out = g; }
        if (s0 !== s1) put(P, i, j, d0, d1, o); if (s1 !== s2) put(P, j, q, d1, d2, o); if (s2 !== s0) put(P, q, i, d2, d0, o);
      }
      if (!H.equals(IDENT)) for (let i = from; i < k; i += 3) { q5.set(out[i], out[i + 1], out[i + 2]).applyMatrix4(H); out[i] = q5.x; out[i + 1] = q5.y; out[i + 2] = q5.z; }
    }
    return out.subarray(0, k);
  }

  // Turning a section off goes back to the camera from before it, unless you have turned the model since: then the view is yours.
  // Sections. {axis: 'x'|'y'|'z'} or {normal: [x, y, z]}; at: position along the normal; flip: keep the other side.
  function section(o) {
    if (!o || o.axis === 'off') {
      const b = beforeCut, back = S.axis !== 'off' && b && cutQ && cam.q.angleTo(cutQ) < 1e-3; beforeCut = null; S.axis = 'off'; S.preset = -1;
      if (back) { cam.q.copy(b.q); cam.target.copy(b.t); cam.dist = b.d; S.ortho = b.o; }
      apply(); if (back) place(); return;
    }
    if (S.axis === 'off') { beforeCut = { q: cam.q.clone(), t: cam.target.clone(), d: cam.dist, o: S.ortho }; cutQ = null; }
    if (o.normal) { S.normal.set(...o.normal).normalize(); S.axis = 'n'; }
    else { S.axis = o.axis; S.normal.copy(AX['xyz'.indexOf(o.axis)]); }
    S.at = o.at ?? 0; S.preset = o.preset ?? -1;
    S.flip = o.flip ?? (S.normal.z > 0.9);       // a cut across z keeps what is below and is seen from above
    apply(); if (o.face !== false) faceCut(true);
  }
  // Presets from the file: {n, normal, at} or the older {k: 'a', deg} (a plane through the z axis) and {k: 'c', z}.
  function preset(i) {
    const p = model?.views?.[i]; if (!p) return false;
    const out = model.out === -1 ? -1 : 1;
    if (p.normal) section({ normal: p.normal, at: p.at || 0, flip: p.flip, preset: i });
    else if (p.k === 'c') section({ normal: [0, 0, 1], at: p.z, flip: out >= 0, preset: i });
    else { const a = (p.deg ?? 90) * PI / 180; section({ normal: [Math.sin(a), -Math.cos(a), 0], at: 0, flip: out <= 0, preset: i }); }
    return true;
  }

  // ---- picking and measuring
  const ray = new THREE.Raycaster();
  const aim = (x, y) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera({ x: (x - r.left) / r.width * 2 - 1, y: -(y - r.top) / r.height * 2 + 1 }, camera); };
  function hitAt(x, y, ghosts = false, clear = 1) {        // ghosts: also the parts Alt + wheel made faint; clear: the least opacity that counts as in front
    aim(x, y);
    const vis = items.filter((it) => solid(it) || (ghosts && it.vg)), hits = ray.intersectObjects(vis.map((it) => it.mesh), false).filter((h) => clip.distanceToPoint(h.point) >= -1e-6);
    const of = (h) => vis.find((it) => it.mesh === h.object), h = hits.find((q) => of(q).p.a >= clear) || hits[0];
    return h ? { h, it: of(h) } : null;
  }
  // A whole part, as the parts tree selects it. The same as selecting {kind: 'part'}.
  function select(it) {
    if (typeof it === 'string') it = items.find((x) => x.p.n === it) || null;
    if (typeof it === 'number') it = items[it] || null;
    setSelection(it ? [{ k: it.k, kind: 'part' }] : []);
  }

  // ---- faces, edges and points: Onshape's selection. A reference is {k: part, kind: 'face'|'edge'|'point'|'part',
  // i: face or edge number, p: [x, y, z] for a point}; entity(ref) gives its geometry in model space for measuring.
  let sel = [], hov = null;
  const marks = [];
  const sameRef = (a, b) => a && b && a.k === b.k && a.kind === b.kind && a.i === b.i && (a.kind !== 'point' || a.p.every((x, j) => Math.abs(x - b.p[j]) < 1e-6));
  const segsOf = (m) => {                // the part's edge segments: sharp then soft, as the file's edge list counts them
    if (m._segs) return m._segs;
    const a = m.edges || m.crease || new Float32Array(0), b = m.soft || new Float32Array(0), out = new Float32Array(a.length + b.length); out.set(a); out.set(b, a.length);
    return (m._segs = out);
  };
  const edgeAt = (m, seg) => { const L = m.edgeInfo; if (!L) return -1; let lo = 0, hi = L.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (L[mid].t0 <= seg) lo = mid; else hi = mid - 1; } return lo; };
  const M4 = new THREE.Matrix4(), q3 = new V3(), q4 = new V3();
  // What is under the pointer: a point (edge end) within 7 px, else an edge within 5 px, else the face; on a cut face
  // the part. Hidden and cut-away geometry is never picked.
  function pickAt(x, y) {
    const hit = hitAt(x, y); if (!hit) return null;
    const it = hit.it, m = it.src, r = canvas.getBoundingClientRect(), sx = x - r.left, sy = y - r.top;
    const back = hit.h.face && hit.h.face.normal.clone().transformDirection(it.mesh.matrixWorld).dot(ray.ray.direction) > 0;
    if (S.axis !== 'off' && back) return { k: it.k, kind: 'part', cut: true };       // the ray went through a cut face
    const seg = segsOf(m), W = it.mesh.matrixWorld, far = hit.h.distance + 0.01 * cam.R;
    M4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(W);
    const scr = (i, out) => { q3.set(seg[i], seg[i + 1], seg[i + 2]).applyMatrix4(M4); out[0] = (q3.x + 1) / 2 * r.width; out[1] = (1 - q3.y) / 2 * r.height; return q3.z <= 1; };
    const seen = (i) => { q4.set(seg[i], seg[i + 1], seg[i + 2]).applyMatrix4(W); return q4.distanceTo(ray.ray.origin) <= far && clip.distanceToPoint(q4) >= -1e-6; };
    let best = { d: 5, s: -1, end: null }; const A = [0, 0], B = [0, 0];
    const lim = S.tangent ? seg.length : (m.edges || m.crease || seg).length;      // hidden tangent edges are not picked, as in Onshape
    if (m.edgeInfo) {
      // ends of edges first: corners
      for (const e of m.edgeInfo) for (const i of [e.t0 * 6, (e.t0 + e.n) * 6 - 3]) {
        if (i >= lim || !scr(i, A)) continue; const d = Math.hypot(A[0] - sx, A[1] - sy);
        if (d < 7 && (!best.end || d < best.dEnd) && seen(i)) { q4.set(seg[i], seg[i + 1], seg[i + 2]).applyMatrix4(W); best.end = q4.toArray().map((v) => +v.toFixed(5)); best.dEnd = d; }
      }
      if (best.end) return { k: it.k, kind: 'point', p: best.end };
      for (let i = 0; i < lim; i += 6) {
        if (!scr(i, A) || !scr(i + 3, B)) continue;
        const ux = B[0] - A[0], uy = B[1] - A[1], l2 = ux * ux + uy * uy, t = l2 ? Math.max(0, Math.min(1, ((sx - A[0]) * ux + (sy - A[1]) * uy) / l2)) : 0;
        const d = Math.hypot(A[0] + t * ux - sx, A[1] + t * uy - sy);
        if (d < best.d && (seen(i) || seen(i + 3))) best = { d, s: i / 6 };
      }
      if (best.s >= 0) return { k: it.k, kind: 'edge', i: edgeAt(m, best.s) };
    }
    const F = facesOf(m);
    return { k: it.k, kind: 'face', i: F.tri[hit.h.faceIndex] };
  }

  // A reference's geometry in model space (explode offsets included), for measure.js.
  function entity(ref) {
    const it = items[ref.k]; if (!it) return null;
    const m = it.src, W = it.mesh.matrixWorld, name = it.p.n;
    const pt = (v, j = 0) => new V3(v[j], v[j + 1], v[j + 2]).applyMatrix4(W), dir = (v, j) => new V3(v[j], v[j + 1], v[j + 2]).transformDirection(W);
    const cloud = (P, idx) => { const out = new Float32Array(idx.length * 3); idx.forEach((i, k) => { q3.set(P[3 * i], P[3 * i + 1], P[3 * i + 2]).applyMatrix4(W); out[3 * k] = q3.x; out[3 * k + 1] = q3.y; out[3 * k + 2] = q3.z; }); return out; };
    if (ref.kind === 'point') return { kind: 'point', name, p: new V3(...ref.p) };
    if (ref.kind === 'part') {
      const P = m.pos, all = new Float32Array(P.length);
      for (let i = 0; i < P.length; i += 3) { q3.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(W); all[i] = q3.x; all[i + 1] = q3.y; all[i + 2] = q3.z; }
      return { kind: 'part', name, ...meshProps(all, m.idx), pts: all };
    }
    if (ref.kind === 'face') {
      const f = facesOf(m).list[ref.i]; if (!f) return null;
      const used = new Set(); eachTri(f, (t) => { used.add(m.idx[3 * t]); used.add(m.idx[3 * t + 1]); used.add(m.idx[3 * t + 2]); });
      const v = f.v, e = { kind: 'face', name, type: f.type, area: f.size, pts: cloud(m.pos, [...used]) };
      if (f.type === 'p') Object.assign(e, { o: pt(v), n: dir(v, 3) });
      else if (f.type === 'c') Object.assign(e, { o: pt(v), d: dir(v, 3), r: v[6], inner: !!v[7] });
      else if (f.type === 'k') Object.assign(e, { o: pt(v), d: dir(v, 3), half: v[6], inner: !!v[7] });
      else if (f.type === 's') Object.assign(e, { o: pt(v), r: v[3], inner: !!v[4] });
      else if (f.type === 't') Object.assign(e, { o: pt(v), d: dir(v, 3), R: v[6], r: v[7] });
      return e;
    }
    const L = m.edgeInfo?.[ref.i]; if (!L) return null;
    const seg = segsOf(m), idx = []; for (let s = L.t0; s < L.t0 + L.n; s++) idx.push(2 * s, 2 * s + 1);
    const v = L.v, e = { kind: 'edge', name, type: L.type, length: L.size, pts: cloud(seg, idx) };
    if (L.type === 'l') Object.assign(e, { a: pt(v), b: pt(v, 3) });
    else if (L.type === 'c') Object.assign(e, { o: pt(v), d: dir(v, 3), r: v[6] });
    return e;
  }

  // Highlights: a copy of the face's triangles or the edge's segments, drawn over the part and moving with it.
  function markOf(ref, hover) {
    const it = items[ref.k]; if (!shown(it) || it.vg || it.gh) return null;
    if (ref.kind === 'part') { const o = new THREE.Mesh(it.g.geom, hover ? hovFace : selFace); o.renderOrder = 5; return [it, o]; }
    if (ref.kind === 'face') {
      const f = facesOf(it.src).list[ref.i]; if (!f) return null;
      // the part's own points and normals, with an index of just this face's triangles
      const G = it.g.geom, src = G.index.array, n = f.tris ? f.tris.length : f.n, idx = new Uint32Array(n * 3); let k = 0;
      eachTri(f, (t) => { idx[k++] = src[3 * t]; idx[k++] = src[3 * t + 1]; idx[k++] = src[3 * t + 2]; });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', G.attributes.position); g.setAttribute('normal', G.attributes.normal); g.setIndex(new THREE.BufferAttribute(idx, 1));
      const o = new THREE.Mesh(g, hover ? hovFace : selFace); o.renderOrder = 5; o.userData.own = true; return [it, o];
    }
    if (ref.kind === 'edge') {
      const L = it.src.edgeInfo?.[ref.i]; if (!L) return null;
      const o = new THREE.LineSegments2(lines(segsOf(it.src).slice(L.t0 * 6, (L.t0 + L.n) * 6)), hover ? hovEdge : selEdge); o.renderOrder = 6; o.frustumCulled = false; o.userData.own = true;
      return [it, o];
    }
    return null;                          // points are drawn by the page (a dot over the canvas)
  }
  function drawMarks() {
    for (const o of marks) { o.parent?.remove(o); if (o.userData.own) { const g = o.geometry; if (g.index) { g.deleteAttribute('position'); g.deleteAttribute('normal'); } g.dispose(); } }   // shared points stay
    marks.length = 0;
    // a picked face, edge or corner lights its whole part faintly, and the face itself strongly: the part is what is
    // selected, the face is what measuring uses
    const whole = new Set(sel.filter((r) => r.kind !== 'part').map((r) => r.k)); for (const r of sel) if (r.kind === 'part') whole.delete(r.k);
    for (const k of whole) { const it = items[k]; if (shown(it) && !it.vg && !it.gh && !resultOn(it)) { const o = new THREE.Mesh(it.g.geom, selPart); o.renderOrder = 4; it.inner.add(o); marks.push(o); } }
    // on a part coloured by a simulation nothing washes over the colours while the pointer only passes
    for (const [r, h] of [...sel.map((r) => [r, false]), ...(hov && !(hov.kind === 'face' && resultOn(items[hov.k])) && !sel.some((s) => sameRef(s, hov)) ? [[hov, true]] : [])]) {
      const m = markOf(r, h); if (m) { m[0].inner.add(m[1]); marks.push(m[1]); }
    }
    picked = sel.length === 1 && sel[0].kind === 'part' ? items[sel[0].k] : null; dirty = true;
  }
  function setSelection(list) {
    sel = list.filter((r) => items[r.k]); drawMarks(); emit('selection', sel);
    const it = sel.length ? items[sel[sel.length - 1].k] : null;
    emit('select', it ? { name: it.p.n, group: it.p.g, index: it.k } : null);
  }
  function toggle(ref) { if (!ref) return; const i = sel.findIndex((s) => sameRef(s, ref)); setSelection(i >= 0 ? sel.filter((_, j) => j !== i) : [...sel, ref]); }
  function hover(ref) { if (sameRef(ref, hov) || (!ref && !hov)) return; hov = ref; drawMarks(); emit('hover', ref); }
  const toScreen = (v) => { const r = canvas.getBoundingClientRect(), q = v.clone().project(camera); return [(q.x + 1) / 2 * r.width, (1 - q.y) / 2 * r.height]; };
  // A point for measuring: snapped to the nearest mesh corner or section-outline point within 10 px unless free.
  function pointAt(x, y, free) {
    const r = canvas.getBoundingClientRect(), sx = x - r.left, sy = y - r.top, hit = hitAt(x, y);
    let p = null, onCut = false, snapped = false;
    if (S.axis !== 'off' && hit) {
      const q = ray.ray.intersectPlane(clip, new V3());          // inside a solid at the cut: the first face behind the plane looks away
      if (q && q.distanceTo(ray.ray.origin) < hit.h.distance - 1e-6 && hit.h.face.normal.clone().transformDirection(hit.h.object.matrixWorld).dot(ray.ray.direction) > 0) { p = q; onCut = true; }
    }
    if (!p && hit) p = hit.h.point.clone();
    if (!p) return null;
    if (!free) {
      let best = 10, sn = null; const near = 12 * perPixel();
      const test = (v) => { const [u, w] = toScreen(v), d = Math.hypot(u - sx, w - sy); if (d < best) { best = d; sn = v; } };
      if (hit && !onCut) { const P = hit.h.object.geometry.attributes.position, f = hit.h.face; for (const i of [f.a, f.b, f.c]) test(new V3().fromBufferAttribute(P, i).applyMatrix4(hit.h.object.matrixWorld)); }
      const C = cutLines.visible && cutSegs.length ? cutSegs : null, at = (v, i) => v.set(C[3 * i], C[3 * i + 1], C[3 * i + 2]);
      if (C) for (let i = 0; i < C.length / 3; i++) { const v = at(new V3(), i); if (v.distanceTo(p) < near) test(v); }
      if (!sn && C) {          // no corner near: the nearest point on the outline's lines (long straight cut edges have corners only at their ends)
        let bestD = near; const a = new V3(), b = new V3(), q = new V3(), ab = new V3();
        for (let i = 0; i + 1 < C.length / 3; i += 2) {
          at(a, i); at(b, i + 1); ab.subVectors(b, a);
          const t = Math.max(0, Math.min(1, ab.lengthSq() ? q.subVectors(p, a).dot(ab) / ab.lengthSq() : 0));
          q.copy(a).addScaledVector(ab, t); const d = q.distanceTo(p); if (d < bestD) { bestD = d; sn = q.clone(); }
        }
      }
      if (sn) { p = sn.clone(); snapped = true; }
    }
    return { p, part: hit ? hit.it.p.n : '', onCut, snapped };
  }

  // ---- what changed against another version: new or altered parts green, what they replaced red and see-through
  function compare(prev) {
    while (ghostRoot.children.length) ghostRoot.remove(ghostRoot.children[0]);
    for (const it of items) { it.mat = it.base; it.mesh.material = it.base; }
    if (!prev) { apply(); return null; }
    const sig = (p) => p.h || JSON.stringify([p.m, p.x, p.c]);
    // parts are matched by their path in the tree; repeats of one path by their order
    const keyed = (parts) => { const seen = {}; return parts.map((p) => { const b = p.g + '/' + p.n; seen[b] = (seen[b] || 0) + 1; return [b + '#' + seen[b], p]; }); };
    const nowK = keyed(model.parts), oldK = keyed(prev.parts), keyOf = new Map(nowK.map(([k, p]) => [p, k]));
    const old = new Map(oldK), now = new Map(nowK); let add = 0, del = 0;
    for (const it of items) { const o = old.get(keyOf.get(it.p)); if (!o || sig(o) !== sig(it.p) || (!it.p.h && prev.meshes[o.m]?.pos.length !== model.meshes[it.p.m].pos.length)) { it.mat = addMat; it.mesh.material = addMat; add++; } }
    const G = geometries(prev);
    for (const [k, p] of oldK) {
      const n = now.get(k); if (n && sig(n) === sig(p) && (p.h || prev.meshes[p.m].pos.length === model.meshes[n.m].pos.length)) continue; del++;
      const holder = new THREE.Group(), inner = new THREE.Group(); if (p.x) { inner.matrixAutoUpdate = false; inner.matrix.set(...p.x); }
      const m = new THREE.Mesh(G[p.m].geom, delMat); m.renderOrder = 3; inner.add(m); holder.add(inner); holder.userData.n = p.n; ghostRoot.add(holder);
    }
    apply(); return { added: add, removed: del };
  }

  // ---- pointer and wheel
  const rimAt = (x, y) => { const r = canvas.getBoundingClientRect(), b = Math.max(28, 0.08 * Math.min(r.width, r.height));
    return x - r.left < b || r.right - x < b || y - r.top < b || r.bottom - y < b; };
  const angAt = (x, y) => { const r = canvas.getBoundingClientRect(); return Math.atan2(y - r.top - r.height / 2, x - r.left - r.width / 2); };
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  // The model point under the cursor, if any.
  const pointOn = (x, y) => { const h = big() ? null : hitAt(x, y); return h ? h.h.point.clone() : null; };
  // What is seen at a place on the screen, whatever draws it: a part, a mode's own surface (coloured metal), or, behind neither, a part a mode turned to glass
  function sceneAt(x, y) {
    if (big()) return null; const h = hitAt(x, y, false, 0.2), own = []; layerRoot.traverseVisible((o) => { if (o.isMesh && !o.isLineSegments2 && !o.isInstancedMesh && o.geometry?.index !== undefined && o.material?.depthTest !== false) own.push(o); });
    for (const it of items) if (it.inner) for (const o of it.inner.children) if (layers.has(o) && o.isMesh && !o.isLineSegments2 && o.visible) own.push(o);
    const first = (list) => ray.intersectObjects(list, false).find((q) => clip.distanceToPoint(q.point) >= -1e-6); if (!h) aim(x, y);
    const l = own.length ? first(own) : null; if (l && (!h || l.distance < h.h.distance)) return l.point.clone(); if (h) return h.h.point.clone();
    return first(items.filter((it) => shown(it)).map((it) => it.mesh))?.point.clone() || null;
  }
  // The point a drag turns about: the surface under the cursor, a clear one too (a sail, not the frame behind it).
  const turnPoint = (x, y) => { const p = sceneAt(x, y); if (!p) return restPivot(); anchor(p); return p; };
  let pivot = null, wheelAt = null;
  // Zoom box (Onshape's W): the next left-drag draws a box, and the view zooms so the box fills it.
  let boxArmed = false, box0 = null, boxEl = null;
  function boxZoom(a, b) {
    const r = canvas.getBoundingClientRect(), w = Math.abs(b.x - a.x), h = Math.abs(b.y - a.y); if (w < 6 || h < 6) return;
    const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, at = pointOn(cx, cy);
    pan(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy, at);
    zoom(Math.max(w / r.width, h / r.height), r.left + r.width / 2, r.top + r.height / 2, at && at.clone());
  }
  const ptrs = new Map(); let mode = null, moved = 0, pinch = 0, twist = 0, button = 0, hoverAt = null, hoverRaf = 0;
  const big = () => (model?._tris || 0) > (opts.hoverLimit ?? 1e7);       // hover is a raycast per move: skipped on huge models
  function hoverSoon(x, y) {
    hoverAt = [x, y]; if (hoverRaf || opts.hover === false) return;
    hoverRaf = requestAnimationFrame(() => { hoverRaf = 0; if (!hoverAt || ptrs.size || big()) return; hover(pickAt(...hoverAt)); });
  }
  const rimOK = opts.rim !== false;
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault(); canvas.focus({ preventScroll: true });
    try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
    // Onshape's mouse: right-drag turns, middle-drag or Ctrl + right-drag pans. Left-drag also turns (trackpads,
    // touch, and what most web viewers do); Shift-drag pans.
    button = e.button;
    if (ptrs.size === 1 && boxArmed && e.button === 0) { mode = 'box'; box0 = { x: e.clientX, y: e.clientY }; boxEl = Object.assign(document.createElement('div'), { className: 'cv-zbox' }); host.append(boxEl); return; }
    if (ptrs.size === 1) mode = (e.button === 1 || e.shiftKey || (e.button === 2 && (e.ctrlKey || e.metaKey))) ? 'pan' : (e.altKey || (rimOK && rimAt(e.clientX, e.clientY))) ? 'roll' : 'orbit';
    if (ptrs.size === 1) { if (mode === 'orbit') { rest = null; pivot = turnPoint(e.clientX, e.clientY); } else if (mode === 'pan') pivot = pointOn(e.clientX, e.clientY); }
    else { mode = 'pinch'; const p = [...ptrs.values()]; pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); twist = Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x); }
    host.classList.toggle('cv-rolling', mode === 'roll');
  });
  canvas.addEventListener('mousedown', (e) => { if (e.button === 1) e.preventDefault(); });      // no browser autoscroll on a middle click
  const over = (x, y) => { at = { x, y }; };
  let at = null, midAt = null, vgWheel = null, vgRaf = 0;      // at: the pointer over the view; midAt: the last middle click
  window.addEventListener('keydown', onAlt); window.addEventListener('keyup', onAlt); window.addEventListener('blur', clearGhosts);
  function onAlt(e) { if (e.key !== 'Alt') return; if (at) e.preventDefault(); if (e.type === 'keyup') clearGhosts(); }      // over the view, Alt does not open Windows' browser menu
  canvas.addEventListener('pointermove', (e) => {
    over(e.clientX, e.clientY);
    if (vgs.length && !ptrs.size) {
      if (!e.altKey) clearGhosts();              // Alt was let go while another frame had the keys
      else vgRaf ||= requestAnimationFrame(() => { vgRaf = 0; if (at && vgs.length && !hitAt(at.x, at.y, true)) clearGhosts(); });
    }
    const p = ptrs.get(e.pointerId);
    if (!p) { if (!ptrs.size) { if (rimOK) host.classList.toggle('cv-rim', rimAt(e.clientX, e.clientY)); if (e.pointerType === 'mouse') hoverSoon(e.clientX, e.clientY); } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y, a0 = angAt(p.x, p.y); p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'box') { const r = host.getBoundingClientRect(); Object.assign(boxEl.style, { left: Math.min(box0.x, p.x) - r.left + 'px', top: Math.min(box0.y, p.y) - r.top + 'px', width: Math.abs(p.x - box0.x) + 'px', height: Math.abs(p.y - box0.y) + 'px' }); }
    else if (mode === 'orbit') turn(-dx * 0.0075, -dy * 0.0075, pivot);
    else if (mode === 'roll') roll(wrap(angAt(p.x, p.y) - a0));
    else if (mode === 'pan') pan(dx, dy, pivot);
    else if (mode === 'pinch' && ptrs.size >= 2) {
      const q = [...ptrs.values()], d = Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y), t = Math.atan2(q[1].y - q[0].y, q[1].x - q[0].x);
      roll(wrap(t - twist)); twist = t; pan(dx / 2, dy / 2); if (pinch > 0 && d > 0) zoom(pinch / d, (q[0].x + q[1].x) / 2, (q[0].y + q[1].y) / 2); pinch = d;
    }
  });
  canvas.addEventListener('pointerleave', () => { if (!ptrs.size) host.classList.remove('cv-rim'); hoverAt = null; at = null; clearGhosts(); hover(null); });
  const lift = (e) => {
    if (!ptrs.has(e.pointerId)) return;
    if (mode === 'box') {
      const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId); try { canvas.releasePointerCapture(e.pointerId); } catch (x) { /* already released */ }
      boxEl?.remove(); boxEl = null; mode = null; api.zoomBox(false); if (e.type === 'pointerup') boxZoom(box0, p); return;
    }
    const tap = ptrs.size === 1 && moved < 6 && e.type === 'pointerup';
    ptrs.delete(e.pointerId); try { canvas.releasePointerCapture(e.pointerId); } catch (x) { /* already released */ }
    mode = ptrs.size === 1 ? 'orbit' : null; pivot = mode ? restPivot() : null; host.classList.remove('cv-rolling');
    if (tap && button === 1) {                   // two quick middle clicks: zoom to fit
      if (midAt && e.timeStamp - midAt.t < 450 && Math.hypot(e.clientX - midAt.x, e.clientY - midAt.y) < 8) { midAt = null; fitBox(); }
      else midAt = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    } else midAt = null;
    if (tap && button === 2) emit('menu', { x: e.clientX, y: e.clientY });
    else if (tap && button === 0) emit('tap', { x: e.clientX, y: e.clientY, shift: e.shiftKey, ctrl: e.ctrlKey || e.metaKey });
  };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift); canvas.addEventListener('lostpointercapture', lift);
  canvas.addEventListener('wheel', (e) => {
    if (e.altKey && !e.ctrlKey && !e.metaKey) {  // ghosting, one part a notch: a notch is one event or a burst of small ones
      e.preventDefault(); const d = e.deltaY || e.deltaX; if (!d) return;
      const w = vgWheel, fresh = !w || e.timeStamp - w.t > 150 || Math.sign(d) !== w.s;
      if (fresh) vgWheel = { t: e.timeStamp, s: Math.sign(d), sum: 0, last: e.timeStamp };
      else { w.t = e.timeStamp; w.sum += Math.abs(d) * (e.deltaMode === 1 ? 16 : 1); if (w.sum < 60 || e.timeStamp - w.last < 90) return; w.sum = 0; w.last = e.timeStamp; }
      ghostStep(e.clientX, e.clientY, d > 0); return;
    }
    if (opts.wheel === 'ctrl' && !e.ctrlKey && !e.metaKey && !document.fullscreenElement?.contains(host)) return;      // embedded in a scrolling page: plain wheel scrolls the page
    e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 120 : 1);
    // one raycast per gesture: the point is kept while the cursor stays put and the wheel keeps turning
    if (!wheelAt || Math.hypot(e.clientX - wheelAt.x, e.clientY - wheelAt.y) > 3 || e.timeStamp - wheelAt.t > 400) wheelAt = { x: e.clientX, y: e.clientY, p: pointOn(e.clientX, e.clientY) };
    wheelAt.t = e.timeStamp;
    zoom(Math.exp(Math.max(-150, Math.min(150, d)) * (e.ctrlKey ? 0.012 : 0.0016)), e.clientX, e.clientY, wheelAt.p);
  }, { passive: false });
  canvas.addEventListener('dblclick', () => { if (S.axis !== 'off') { S.flip = !S.flip; apply(); faceCut(); } });

  for (const [m, w] of [[edgeMat, 1.1], [softMat, 1], [cutMat, 1.8], [selEdge, 3], [hovEdge, 2.5]]) WIDTH.set(m, w);
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false);
    const r = renderer.getDrawingBufferSize(new THREE.Vector2()); for (const m of lineMats) { m.resolution.copy(r); m.linewidth = (WIDTH.get(m) || 1) * dpr(); } place(); };
  const ro = new ResizeObserver(resize); ro.observe(host);
  (function loop() { if (disposed) return; requestAnimationFrame(loop); if (dirty) { dirty = false; renderer.render(scene, camera); emit('frame'); } })();
  resize();

  // ---- view state, for links and resets
  const r4 = (x) => +x.toFixed(4);
  const ghostState = () => { const by = new Map(); for (const it of items) if (it.gh0) by.set(it.gh0, [...(by.get(it.gh0) || []), it.k]); return by.size ? [...by] : undefined; };      // [[opacity, [parts]]]
  function getState() {
    return { q: cam.q.toArray().map(r4), t: cam.target.toArray().map(r4), d: r4(cam.dist), o: S.ortho ? 1 : 0, e: S.edges ? 1 : 0, te: S.tangent ? 1 : 0, ph: S.photo ? 1 : 0,
      r: model?.results?.length ? S.result : undefined, x: r4(S.explode), s: S.axis === 'off' ? null : { n: S.normal.toArray().map(r4), at: r4(S.at), f: S.flip ? 1 : 0, p: S.preset },
      hide: items.filter((it) => !it.on).map((it) => it.k), see: items.filter((it) => it.see).map((it) => it.k), gh: ghostState(),
      pose: posed() ? Object.fromEntries(bodies.filter((b) => b.joint).map((b) => [b.n, r4(b.q)])) : undefined };
  }
  function setState(s) {
    if (!s) return;
    if (s.s !== undefined) beforeCut = null;       // a saved view or a link: no camera from before its section
    if (s.q) cam.q.fromArray(s.q).normalize(); if (s.t) cam.target.fromArray(s.t); if (s.d) cam.dist = s.d;
    if (s.o !== undefined) S.ortho = !!s.o; if (s.e !== undefined) S.edges = !!s.e; if (s.te !== undefined) S.tangent = !!s.te; if (s.x !== undefined) S.explode = s.x;
    if (s.hide) { const h = new Set(s.hide); for (const it of items) it.on = !h.has(it.k); }
    if (s.see) { const h = new Set(s.see); for (const it of items) it.see = h.has(it.k); }
    for (const it of items) it.gh = 0; for (const [op, ks] of s.gh || []) for (const k of ks) if (items[k]) items[k].gh = op;
    for (const b of bodies) if (b.joint) b.q = s.pose?.[b.n] ?? b.joint.home ?? 0; poseBodies();
    if (s.r !== undefined && s.r !== S.result) setResult(s.r);
    if (s.s) { S.normal.fromArray(s.s.n); S.axis = 'n'; S.at = s.s.at; S.flip = !!s.s.f; S.preset = s.s.p ?? -1; } else if (s.s === null) S.axis = 'off';
    if (s.ph !== undefined && !!s.ph !== S.photo) setPhoto(!!s.ph);
    apply(); place();
  }

  const api = {
    THREE, renderer, scene, canvas, host, get camera() { return camera; }, get model() { return model; }, get items() { return items; },
    state: S, cam, clip, cutLines, cutFaint, get cutRange() { return cutRange; }, edgeMat,
    load(m, o = {}) { build(m, !!o.keepView); },
    view, fit: fitBox, boxOf, snap, turn, restPivot, roll, pan, zoom, faceCut, section, preset, place, tint,
    get beforeCut() { return beforeCut; }, set beforeCut(b) { beforeCut = b; },
    setExplode(f) { S.explode = +f || 0; apply(); place(); },
    setEdges(on) { S.edges = !!on; apply(); },
    setTangent(on) { S.tangent = !!on; apply(); },
    setPhoto,
    setOrtho(on) { S.ortho = !!on; place(); },
    setCut(at) { S.at = at; S.preset = -1; apply(); },
    flipCut() { S.flip = !S.flip; apply(); },
    show(names, on = true) { const set = new Set([].concat(names)); for (const it of items) if (set.has(it.p.n) || set.has(it.k)) it.on = on; apply(); },
    showAll() { for (const it of items) it.on = true; apply(); },
    setSeeThrough(keys, on) { for (const k of [].concat(keys)) if (items[k]) items[k].see = !!on; apply(); },
    clearSeeThrough() { for (const it of items) it.see = false; apply(); },
    get zoomBoxArmed() { return boxArmed; }, emit,
    get hovered() { return hov; },
    get bodies() { return bodies; },
    get joints() { return bodies.filter((b) => b.joint).map((b) => ({ n: b.joint.n || b.n, body: b.n, q: b.q, lo: b.joint.lo ?? -180, hi: b.joint.hi ?? 180, home: b.joint.home ?? 0, type: b.joint.type || 'turn' })); },
    match, pathOf, focus, ghost, unghost, setPartColor, setBodyNudge, setPartNudge, addLayer, clearModuleLook, plainly, onFrame, setInset, setReach, get inset() { return { ...inset }; }, get layers() { return [...layers.keys()]; }, standard: std, lookFrom, freeSize, spanNow, frameAt,
    setPose, setMoment, get moving() { return moving; },
    setJoint, resetPose() { for (const b of bodies) if (b.joint) b.q = b.joint.home ?? 0; poseBodies(); apply(); place(); emit('pose', null); },
    zoomBox(on = true) { boxArmed = !!on; host.classList.toggle('cv-boxing', boxArmed); },
    only(names) { const set = new Set([].concat(names)); for (const it of items) it.on = set.has(it.p.n) || set.has(it.k); apply(); },
    refresh: apply,
    shown, get under() { return S.under; },
    // upside down: look at the hidden parts instead of the shown ones. False when nothing is hidden.
    setUnder(on) { if (on && items.every((it) => it.on)) return false; if (!!on !== S.under) { clearGhosts(); S.under = !!on; apply(); emit('side', S.under ? 'under' : 'up'); } return true; },
    ghostStep(back) { return at ? ghostStep(at.x, at.y, back) : false; }, clearGhosts, get ghosts() { return vgs.map((it) => it.k); },
    setResult, setBend, valueAt, limitOf, resultOn, select, hitAt, pointAt, pickAt, toScreen, perPixel, compare, getState, setState, theme,
    get picked() { return picked; }, get selection() { return sel; }, setSelection, toggle, hover, entity, marks, facesOf,
    clearSelection() { setSelection([]); },
    on(ev, f) { (listeners[ev] ||= []).push(f); return () => { listeners[ev] = listeners[ev].filter((g) => g !== f); }; },
    redraw() { dirty = true; },
    renderNow() { renderer.render(scene, camera); },
    dispose() { disposed = true; window.removeEventListener('keydown', onAlt); window.removeEventListener('keyup', onAlt); window.removeEventListener('blur', clearGhosts); ro.disconnect(); renderer.dispose(); canvas.remove(); },
  };
  return api;
}
