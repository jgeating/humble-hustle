// A recorded movement of the whole machine: where it was, how it was turned, every joint, and any number measured or
// worked out along the way (forces, torques, power, heat). Data only: MODULES.md, "Record". Written by cadview/record.py.
import * as THREE from './three.js';

const lerp = (a, b, f) => a + (b - a) * f;

export class Record {
  constructor(study, f) {
    this.f = f; this.id = f.id; this.name = f.n; this.t = study.array(f.t); this.n = this.t.length; this.t0 = this.t[0]; this.t1 = this.t[this.n - 1];
    const get = (r) => (r ? study.array(r) : null);
    this.pos = get(f.pos); this.quat = get(f.quat); this.joints = Object.fromEntries(Object.entries(f.joints || {}).map(([b, r]) => [b, get(r)]));
    this.ch = Object.fromEntries(Object.entries(f.ch || {}).map(([k, r]) => [k, get(r)])); this.vec = Object.fromEntries(Object.entries(f.vec || {}).map(([k, r]) => [k, get(r)]));
    this.at_ = Object.fromEntries(Object.entries(f.at || {}).map(([k, r]) => [k, Array.isArray(r[2]) || typeof r[2] === 'string' ? get(r) : r]));      // where each arrow starts: one point, or one per sample and arrow
    this.marks = f.marks || []; this.phases = f.phases || []; this.range = {};
  }
  // the sample before t, and how far to the next
  at(t) {
    const T = this.t, n = this.n; if (t <= T[0]) return [0, 0]; if (t >= T[n - 1]) return [Math.max(0, n - 2), 1];
    let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T[m] <= t) a = m; else b = m; } return [a, (t - T[a]) / (T[b] - T[a] || 1)];
  }
  num(a, t) { if (!a) return null; const [i, f] = this.at(t); return lerp(a[i], a[Math.min(i + 1, this.n - 1)], f); }
  three(a, t, out = [0, 0, 0]) { const [i, f] = this.at(t), j = Math.min(i + 1, this.n - 1); for (let k = 0; k < 3; k++) out[k] = lerp(a[3 * i + k], a[3 * j + k], f); return out; }
  // how many arrows vector `id` has, and arrow j of it at time t: [x, y, z]; from: where it starts
  many(id) { const a = this.vec[id]; return a ? a.shape[1] : 0; }
  arrow(id, j, t, out = [0, 0, 0]) { return this.row(this.vec[id], j, t, out); }
  from(id, j, t, out = [0, 0, 0]) { const a = this.at_[id]; if (!a) return [0, 0, 0]; if (a.length === 3 && !a.shape) return a; return this.row(a, j, t, out); }
  row(a, j, t, out) { const [i, f] = this.at(t), n = a.shape[1], p = 3 * (n * i + j), q = 3 * (n * Math.min(i + 1, this.n - 1) + j); for (let k = 0; k < 3; k++) out[k] = lerp(a[p + k], a[q + k], f); return out; }
  value(id, t) { return this.num(this.ch[id], t); }
  place(t) { return this.pos ? this.three(this.pos, t) : [0, 0, 0]; }                              // in metres
  turn(t, out = new THREE.Quaternion()) {
    if (!this.quat) return out.identity(); const [i, f] = this.at(t), j = Math.min(i + 1, this.n - 1), q = this.quat;
    out.set(q[4 * i + 1], q[4 * i + 2], q[4 * i + 3], q[4 * i]); return out.slerp(new THREE.Quaternion(q[4 * j + 1], q[4 * j + 2], q[4 * j + 3], q[4 * j]), f).normalize();      // stored w, x, y, z
  }
  pose(t) { const o = {}; for (const b in this.joints) o[b] = this.num(this.joints[b], t); return o; }
  bounds(id) {
    if (this.range[id]) return this.range[id]; const a = this.ch[id]; if (!a) return [0, 1]; let lo = Infinity, hi = -Infinity; for (const x of a) { if (x < lo) lo = x; if (x > hi) hi = x; } return (this.range[id] = [lo, hi]);
  }
  // the largest size of several channels and when, for one scale across parts that are compared
  peak(ids) { let v = 0, at = this.t0, id = null; for (const k of ids) { const a = this.ch[k]; if (a) for (let i = 0; i < a.length; i++) if (Math.abs(a[i]) > v) { v = Math.abs(a[i]); at = this.t[i]; id = k; } } return { v, at, id }; }
}

export class Records {
  constructor(study) { this.study = study; this.h = study.header; this.list = (this.h.records || []); this.open = new Map(); }
  get(id) { const f = this.list.find((x) => x.id === id) || this.list[0]; if (!f) return null; if (!this.open.has(f.id)) this.open.set(f.id, new Record(this.study, f)); return this.open.get(f.id); }
  channel(id) { return { id, n: id, u: '', ...(this.h.channels?.[id] || {}) }; }
  vector(id) { return { id, n: id, u: '', ...(this.h.vectors?.[id] || {}) }; }
}
