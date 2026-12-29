// The sums behind the Stress page, no drawing: checked in tests/chain.test.mjs.
const CREASE = Math.cos(35 * Math.PI / 180);
export const mises = (a, b, c, d, e, f) => Math.sqrt(Math.max(0, 0.5 * ((a - b) ** 2 + (b - c) ** 2 + (c - a) ** 2) + 3 * (d * d + e * e + f * f)));

// A closed surface with sharp edges kept: corners split where faces meet at more than 35 degrees. src: which point each corner was.
export function creased(P, I) {
  const nt = I.length / 3, F = new Float32Array(I.length), U = new Float32Array(I.length), at = new Int32Array(P.length / 3 + 1);
  for (let t = 0; t < nt; t++) {
    const [a, b, c] = [3 * I[3 * t], 3 * I[3 * t + 1], 3 * I[3 * t + 2]], x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], p = P[c] - P[a], q = P[c + 1] - P[a + 1], r = P[c + 2] - P[a + 2];
    const n = [y * r - z * q, z * p - x * r, x * q - y * p], l = Math.hypot(...n) || 1; for (let k = 0; k < 3; k++) { F[3 * t + k] = n[k]; U[3 * t + k] = n[k] / l; at[I[3 * t + k] + 1]++; }
  }
  for (let i = 1; i < at.length; i++) at[i] += at[i - 1]; const fill = at.slice(), near = new Uint32Array(I.length); for (let i = 0; i < I.length; i++) near[fill[I[i]]++] = (i / 3) | 0;
  const oP = [], oN = [], src = [], oI = new Uint32Array(I.length), made = new Map(), dot = (s, t) => U[3 * s] * U[3 * t] + U[3 * s + 1] * U[3 * t + 1] + U[3 * s + 2] * U[3 * t + 2];
  for (let i = 0; i < I.length; i++) {
    const t = (i / 3) | 0, p = I[i], n = [0, 0, 0]; for (let j = at[p]; j < at[p + 1]; j++) if (dot(near[j], t) > CREASE) for (let k = 0; k < 3; k++) n[k] += F[3 * near[j] + k];
    const l = Math.hypot(...n) || 1, m = n.map((x) => x / l), key = `${p}|${m.map((x) => Math.round(x * 100))}`; let o = made.get(key); if (o === undefined) { o = src.length; made.set(key, o); src.push(p); oP.push(P[3 * p], P[3 * p + 1], P[3 * p + 2]); oN.push(...m); } oI[i] = o;
  }
  const half = new Map(), ev = []; for (let i = 0; i < I.length; i++) { const t = (i / 3) | 0, a = I[i], b = I[3 * t + (i + 1) % 3], key = a < b ? a * 4194304 + b : b * 4194304 + a, was = half.get(key); if (was === undefined) half.set(key, t); else if (dot(was, t) < CREASE) ev.push(a, b); }
  const edges = new Float32Array(3 * ev.length); ev.forEach((p, i) => { for (let k = 0; k < 3; k++) edges[3 * i + k] = P[3 * p + k]; });
  return { P: Float32Array.from(oP), N: Float32Array.from(oN), I: oI, src: Uint32Array.from(src), edges, ev };
}

// stress at every point of a skin for a load of nine numbers: six components each, MPa
export function sum(S, k, L) {
  const n = S.length / 54, w = Array.from({ length: 54 }, (_, i) => k[i] * L[(i / 6) | 0] / 32767), out = new Float32Array(6 * n);
  for (let p = 0; p < n; p++) for (let i = 0; i < 54; i++) out[6 * p + i % 6] += S[54 * p + i] * w[i]; return out;
}
