// What the Thermals module draws in the scene: moving air, a flat slice of it, and the metal it cools. Values come from the
// study as they were solved; here they only get a colour. No panel, no names.
const hexes = (list) => list.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
// Air temperature runs from the room's blue to hot orange-red; speed is one blue, faint to strong. Heat (motors, metal) is
// one warm hue, pale to deep, so it is never mistaken for air. Light and dark backgrounds have their own steps.
export const RAMPS = {
  temp: { light: ['#2a78d6', '#7a5fc4', '#c94f8c', '#e8552d', '#b3200f'], dark: ['#4a96f0', '#a07fe6', '#e8649f', '#ff8a4a', '#ffd27a'] },
  speed: { light: ['#8fb7dd', '#4a8fd4', '#1a5fae', '#0c366b'], dark: ['#2f5f93', '#4a8fd4', '#8cc0f2', '#e3f1ff'] },
  heat: { light: ['#e9d8bd', '#f2b25c', '#e5692a', '#b8161f'], dark: ['#6e6250', '#c98a3a', '#f0702f', '#ff4338'] },
};
export function ramp(name, dark, t) {
  const c = hexes(RAMPS[name][dark ? 'dark' : 'light']), x = Math.min(0.9999, Math.max(0, t || 0)) * (c.length - 1), i = Math.floor(x), f = x - i;
  return [0, 1, 2].map((k) => c[i][k] + (c[i + 1][k] - c[i][k]) * f);
}
export const css = (c) => '#' + c.map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
export const gradient = (name, dark) => `linear-gradient(90deg, ${RAMPS[name][dark ? 'dark' : 'light'].join(', ')})`;
const norm = (x, [a, b]) => (x - a) / (b - a);

// Streams: every segment is a thin quad facing the screen. Bright dashes run along them at the air's own speed (slowed by
// `slow`), so fast air visibly runs and slow air creeps. show: { fan: id or null, back: also what a fan breathes in }.
export function streams(v, study, { colour, fan, back, dark }) {
  const T = v.THREE, A = study.header.air, g = (r) => study.array(r), [X, Y, Z] = A.xyz.map(g), t = g(A.t), off = g(A.off), who = g(A.fan), rev = g(A.back), val = g(colour === 'speed' ? A.speed : A.temp), lim = colour === 'speed' ? A.speeds : A.scale;
  const want = []; for (let s = 0; s < off.length - 1; s++) if (rev[s] ? back && (fan === null || who[s] === fan) : (!back || back === 'both') && (fan === null || who[s] === fan)) want.push(s);
  let n = 0; for (const s of want) n += off[s + 1] - off[s] - 1; if (!n) return null;
  const a = new Float32Array(n * 12), b = new Float32Array(n * 12), c = new Float32Array(n * 12), e = new Float32Array(n * 16), idx = new Uint32Array(n * 6); let q = 0;
  for (const s of want) {
    const phase = (s * 0.61803) % 1;
    for (let i = off[s]; i < off[s + 1] - 1; i++, q++) {
      const ca = ramp(colour, dark, norm(val[i], lim)), cb = ramp(colour, dark, norm(val[i + 1], lim));
      for (let k = 0; k < 4; k++) { const o = (q * 4 + k) * 3, far = k > 1; a.set([X[i], Y[i], Z[i]], o); b.set([X[i + 1], Y[i + 1], Z[i + 1]], o); c.set(far ? cb : ca, o); e.set([far ? 1 : 0, k % 2 ? 1 : -1, far ? t[i + 1] : t[i], phase], (q * 4 + k) * 4); }
      const w = q * 4; idx.set([w, w + 1, w + 2, w + 2, w + 1, w + 3], q * 6);
    }
  }
  const geo = new T.BufferGeometry(); for (const [name, arr, k] of [['position', a, 3], ['pb', b, 3], ['col', c, 3], ['e', e, 4]]) geo.setAttribute(name, new T.BufferAttribute(arr, k)); geo.setIndex(new T.BufferAttribute(idx, 1));
  const u = { clock: { value: 0 }, size: { value: new T.Vector2(1, 1) }, wide: { value: 3 }, cut: { value: new T.Vector4(0, 0, 0, 1) }, rest: { value: dark ? 0.24 : 0.3 } };
  const mat = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide,
    vertexShader: `attribute vec3 pb, col; attribute vec4 e; uniform vec2 size; uniform float wide; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ), q = projectionMatrix * modelViewMatrix * vec4( pb, 1.0 );
        vec2 d = ( q.xy / q.w - p.xy / p.w ) * size; float l = length( d ); d = l > 1e-5 ? d / l : vec2( 1.0, 0.0 );
        vec4 o = mix( p, q, e.x ); o.xy += vec2( - d.y, d.x ) * e.y * wide / size * o.w; gl_Position = o; vC = col; vS = e.y; vT = e.z; vP = e.w; vW = mix( position, pb, e.x ); }`,
    fragmentShader: `uniform float clock, rest; uniform vec4 cut; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { if ( dot( cut.xyz, vW ) + cut.w < 0.0 ) discard; float g = fract( ( clock - vT ) / 0.45 + vP ), head = exp( - 7.0 * g );
        float w = 0.34 + 0.66 * head, edge = 1.0 - smoothstep( w - 0.3, w, abs( vS ) ), al = edge * ( rest + ( 1.0 - rest ) * head ); if ( al < 0.01 ) discard; gl_FragColor = vec4( vC, al ); }` });
  const m = new T.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 6;
  m.onBeforeRender = (r) => { r.getDrawingBufferSize(u.size.value); u.wide.value = 2.8 * r.getPixelRatio(); u.cut.value.set(v.clip.normal.x, v.clip.normal.y, v.clip.normal.z, v.clip.constant); };
  return { object: m, tick(dt) { u.clock.value += dt / (A.slow || 8); }, set clock(x) { u.clock.value = x; } };
}

// One flat slice of the air, as a picture lying in the model. Metal and plastic are left clear.
export function slice(v, study, { colour, dark }) {
  const T = v.THREE, C = study.header.cut, A = study.header.air || {}, val = study.array(colour === 'speed' ? C.speed : C.temp), air = study.array(C.air), [ny, nx] = val.shape, lim = (colour === 'speed' ? A.speeds : A.scale) || [25, 45], px = new Uint8Array(nx * ny * 4);
  for (let i = 0; i < nx * ny; i++) { const c = ramp(colour, dark, norm(val[i], lim)); px.set([c[0] * 255, c[1] * 255, c[2] * 255, air[i] ? 235 : 0], i * 4); }
  const tex = new T.DataTexture(px, nx, ny); tex.magFilter = tex.minFilter = 1006; tex.needsUpdate = true;       // 1006: linear
  const w = nx * C.step, h = ny * C.step, m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, transparent: true, side: T.DoubleSide, depthWrite: false }));
  m.position.set(C.x0 + w / 2 - C.step / 2, C.y0 + h / 2 - C.step / 2, C.z - 0.4); m.renderOrder = 5; return m;
}

// Motors and heatsinks as solved, coloured by how hot they are or how much heat leaves each spot
export function skin(v, study, { by, dark, joint }) {
  const T = v.THREE, S = study.header.skin, G = new T.Group(), lim = by === 'flux' ? S.fluxes : S.temps;
  for (const p of S.pieces) {
    const [x, y, z] = p.v.map((r) => study.array(r)), n = x.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), val = study.array(p[by === 'flux' ? 'flux' : 'temp']), dim = !!joint && p.joint !== joint;
    for (let i = 0; i < n; i++) { pos.set([x[i], y[i], z[i]], i * 3); let t = norm(val[i], lim); if (by === 'flux') t = Math.sqrt(Math.max(0, t)); col.set(ramp('heat', dark, t), i * 3); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(new T.BufferAttribute(study.array(p.f), 1)); g.computeVertexNormals();
    const m = new T.Mesh(g, v.standard({ color: '#ffffff', vertexColors: true, metalness: 0, roughness: 0.85, flatShading: false, transparent: dim, opacity: dim ? 0.25 : 1 })); m.renderOrder = 3; G.add(m);
  }
  return G;
}

// Turn and move the camera to where `aim` puts it, in half a second, instead of jumping
export function fly(v, aim, still) {
  const c = v.cam, a = { q: c.q.clone(), t: c.target.clone(), d: c.dist }; aim(); if (still) return () => {};
  const b = { q: c.q.clone(), t: c.target.clone(), d: c.dist }; let s = 0, last = null; const put = (f) => { c.q.slerpQuaternions(a.q, b.q, f); c.target.lerpVectors(a.t, b.t, f); c.dist = a.d * Math.pow(b.d / a.d, f); v.place(); last = c.target.x + c.dist + c.q.x; };
  put(0); const off = v.onFrame((dt) => { if (last !== c.target.x + c.dist + c.q.x) { off(); return true; }        // someone else moved it: theirs wins
    s = Math.min(1, s + dt / 0.55); put(s * s * (3 - 2 * s)); if (s === 1) off(); return true; }); return off;
}
