// Model files the viewer reads, all turned into one plain model object (see FORMAT.md):
//   .cvz   the viewer's own format: gzip of "CVZ1", a JSON header and one binary block (positions quantized to
//          16 bits inside each mesh's box, 16- or 32-bit indices, CAD edges as quantized segments)
//   .json  an index of models and versions ({models: [...]}) or the older base64 mesh document
//   .stl   binary or ASCII, for a quick look at any mesh
// gzip is undone by the browser's own DecompressionStream: no decoder is shipped.

const td = new TextDecoder();

export async function gunzip(buf) {
  const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(s).arrayBuffer();
}

// onProgress(bytes so far, total or 0) while a URL downloads: big models take a while.
export async function bytesOf(src, onProgress) {
  if (src instanceof ArrayBuffer) return src;
  if (ArrayBuffer.isView(src)) return src.buffer.slice(src.byteOffset, src.byteOffset + src.byteLength);
  if (typeof Blob !== 'undefined' && src instanceof Blob) return src.arrayBuffer();
  const res = await fetch(src, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${src}: ${res.status} ${res.statusText}`);
  if (!onProgress || !res.body) return res.arrayBuffer();
  const total = +res.headers.get('content-length') || 0, parts = [], rd = res.body.getReader(); let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onProgress(got, total); }
  const out = new Uint8Array(got); let k = 0; for (const c of parts) { out.set(c, k); k += c.length; }
  return out.buffer;
}

// Returns {kind: 'model', model} or {kind: 'index', index}.
export async function parse(buf, name = '') {
  let u8 = new Uint8Array(buf);
  if (u8[0] === 0x1f && u8[1] === 0x8b) { buf = await gunzip(buf); u8 = new Uint8Array(buf); }
  const head = td.decode(u8.subarray(0, 5));
  if (head.startsWith('CVZ1')) return { kind: 'model', model: cvz(buf) };
  if (isBinarySTL(buf) || (/^solid/i.test(head) && /\.stl$/i.test(name))) return { kind: 'model', model: stl(buf, name) };
  const first = td.decode(u8.subarray(0, 64)).trimStart()[0];
  if (first === '{' || first === '[') {
    const j = JSON.parse(td.decode(u8));
    if (Array.isArray(j) || j.models) return { kind: 'index', index: Array.isArray(j) ? { models: j } : j };
    return { kind: 'model', model: legacy(j) };
  }
  if (/^solid/i.test(head)) return { kind: 'model', model: stl(buf, name) };
  throw new Error(`${name || 'file'}: not a model the viewer reads (.cvz, .json, .stl)`);
}

function cvz(buf) {
  const dv = new DataView(buf), jl = dv.getUint32(4, true);
  const h = JSON.parse(td.decode(new Uint8Array(buf, 8, jl)));
  const base = 8 + jl + ((4 - (jl % 4)) % 4);
  const view = (r, T) => (r ? new T(buf, base + r[0], r[1] / T.BYTES_PER_ELEMENT) : null);
  const deq = (q, bb) => {
    const out = new Float32Array(q.length), s = [0, 1, 2].map((k) => (bb[k + 3] - bb[k]) / 65535);
    for (let i = 0; i < q.length; i += 3) for (let k = 0; k < 3; k++) out[i + k] = bb[k] + q[i + k] * s[k];
    return out;
  };
  const meshes = h.meshes.map((m) => {
    const raw = view(m.i, m.w === 2 ? Uint16Array : Uint32Array);
    return {
      pos: deq(view(m.p, Uint16Array), m.bb),
      idx: raw instanceof Uint32Array ? raw.slice() : Uint32Array.from(raw),
      edges: m.e ? deq(view(m.e, Uint16Array), m.bb) : null,
      soft: m.s ? deq(view(m.s, Uint16Array), m.bb) : null,
      faces: m.f ? runs(m.f) : null,           // CAD faces: {t0, n, type, size (area), v}, triangles t0 .. t0+n-1
      edgeInfo: m.g ? runs(m.g) : null,        // CAD edges: {t0, n, type, size (length), v}, segments t0 .. (sharp edges, then soft)
    };
  });
  // results: a load case each, its values per point of the meshes it covers (Float32, on the mesh as `res[case number]`)
  (h.results || []).forEach((c, i) => {
    for (const [m, [o, n, a, b]] of Object.entries(c.f || {})) (meshes[m].res ||= [])[i] = Float32Array.from(view([o, n], Uint16Array), (q) => a + q / 65535 * (b - a));
    for (const [m, [o, n, k]] of Object.entries(c.d || {})) (meshes[m].mov ||= [])[i] = Float32Array.from(view([o, n], Int16Array), (q) => q / 32767 * k);
  });
  return model(h, meshes);
}

// [[count, type, size, ...values]] to runs {t0, n, type, size, v} with their starts.
function runs(list) {
  let t0 = 0;
  return list.map(([n, type, size, ...v]) => { const r = { t0, n, type, size, v }; t0 += n; return r; });
}

// The older document: meshes as base64 float32 points and uint16/uint32 indices.
function legacy(j) {
  const bytes = (b64) => { const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer; };
  const meshes = j.meshes.map((m) => ({
    pos: new Float32Array(bytes(m.p)),
    idx: m.w === 2 ? Uint32Array.from(new Uint16Array(bytes(m.i))) : new Uint32Array(bytes(m.i)),
    edges: null, soft: null,
  }));
  // older matrices are row-major 4x4; the e field was an explode level along z
  const parts = j.parts.map((p) => ({ ...p, e: typeof p.e === 'number' && p.e ? [0, 0, 8 * p.e] : p.e }));   // levels were 0 to 8 mm each
  return model({ ...j, parts }, meshes);
}

function model(h, meshes) {
  return {
    title: h.title || '', units: h.units || 'mm', note: h.note || '', time: h.time || '', v: h.v,
    views: h.views || [], meta: h.meta || {}, out: h.out, bodies: h.bodies || [], motions: h.motions || [], presets: h.presets || null, studies: h.studies || null, wiring: h.wiring || null, results: (h.results || []).map(({ f, d, ...c }) => ({ ...c, bends: !!d })),
    meshes,
    parts: h.parts.map((p, k) => ({ kg: p.kg,
      n: p.n || `part ${k + 1}`, g: p.g || '', c: p.c || '#a8adb3', a: p.a ?? 1, m: p.m ?? k,
      x: p.x || null, e: p.e || null, h: p.h || '', mat: p.mat || '', o: p.o, t: p.t, k: p.k || '',
    })),
  };
}

function isBinarySTL(buf) {
  if (buf.byteLength < 84) return false;
  const n = new DataView(buf).getUint32(80, true);
  return 84 + n * 50 === buf.byteLength;
}

// STL: triangles welded on exact coordinates so the shading can find neighbouring faces.
function stl(buf, name) {
  let tri;
  if (isBinarySTL(buf)) {
    const dv = new DataView(buf), n = dv.getUint32(80, true); tri = new Float32Array(n * 9);
    for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) tri[t * 9 + k] = dv.getFloat32(84 + t * 50 + 12 + k * 4, true);
  } else {
    const v = [...td.decode(buf).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap((m) => [+m[1], +m[2], +m[3]]);
    tri = Float32Array.from(v);
  }
  const map = new Map(), pos = [], idx = new Uint32Array(tri.length / 3);
  for (let i = 0; i < tri.length; i += 3) {
    const key = tri[i] + ',' + tri[i + 1] + ',' + tri[i + 2];
    let k = map.get(key);
    if (k === undefined) { k = pos.length / 3; map.set(key, k); pos.push(tri[i], tri[i + 1], tri[i + 2]); }
    idx[i / 3] = k;
  }
  const title = name.replace(/\.[^.]+$/, '').split('/').pop() || 'mesh';
  return model({ title, parts: [{ n: title, c: '#a8adb3' }] }, [{ pos: Float32Array.from(pos), idx, edges: null, soft: null }]);
}
