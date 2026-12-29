// Arrows in the scene, many at once, changed every frame without making anything new: forces, moments, speeds.
import * as THREE from './three.js';
const UP = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), D = new THREE.Vector3(), P = new THREE.Vector3(), S = new THREE.Vector3();
export class Arrows {
  // r: the shaft's radius in model units
  constructor(n, { r = 1, color = '#d1495b', over = false, order = 30 } = {}) {
    this.n = n; this.r = r; this.group = new THREE.Group(); const mat = () => new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: !over, transparent: over, opacity: 1 });
    this.shaft = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 12).translate(0, 0.5, 0), mat(), n); this.head = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 16).translate(0, 0.5, 0), mat(), n);
    for (const m of [this.shaft, this.head]) { m.frustumCulled = false; m.renderOrder = order; this.group.add(m); } const c = new THREE.Color(color); for (let i = 0; i < n; i++) { this.color(i, c); this.set(i, [0, 0, 0], [0, 0, 0]); }
  }
  color(i, c) { const k = c.isColor ? c : new THREE.Color(c); this.shaft.setColorAt(i, k); this.head.setColorAt(i, k); this.shaft.instanceColor.needsUpdate = this.head.instanceColor.needsUpdate = true; }
  // from a point, along a vector whose length is the arrow's
  set(i, from, vec, r = this.r) {
    D.set(vec[0], vec[1], vec[2]); const L = D.length(), hide = L < r * 0.5; if (hide) { M.makeScale(0, 0, 0); this.shaft.setMatrixAt(i, M); this.head.setMatrixAt(i, M); }
    else { D.divideScalar(L); Q.setFromUnitVectors(UP, D); const h = Math.min(L * 0.45, r * 6), s = L - h; P.fromArray(from); this.shaft.setMatrixAt(i, M.compose(P, Q, S.set(r, s, r))); P.addScaledVector(D, s); this.head.setMatrixAt(i, M.compose(P, Q, S.set(r * 2.6, h, r * 2.6))); }
    this.shaft.instanceMatrix.needsUpdate = this.head.instanceMatrix.needsUpdate = true;
  }
}
// An arrow bent round an axis: a torque. Its reach round the circle is the share `f` (-1 to 1) of three quarters of a turn.
export class Turn {
  constructor({ o, d, R, r, color = '#d1495b', over = true }) {
    this.o = new THREE.Vector3(...o); this.d = new THREE.Vector3(...d).normalize(); this.R = R; this.r = r; this.mat = new THREE.MeshBasicMaterial({ color, depthTest: !over, transparent: over }); this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat); this.head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 16), this.mat);
    this.group = new THREE.Group(); this.group.add(this.mesh, this.head); this.mesh.renderOrder = this.head.renderOrder = 31; this.u = new THREE.Vector3(Math.abs(this.d.z) > 0.9 ? 0 : 0, Math.abs(this.d.z) > 0.9 ? -1 : 0, Math.abs(this.d.z) > 0.9 ? 0 : 1); this.u.addScaledVector(this.d, -this.u.dot(this.d)).normalize(); this.w = new THREE.Vector3().crossVectors(this.d, this.u); this.f = null;
  }
  at(a, out = new THREE.Vector3()) { return out.copy(this.o).addScaledVector(this.u, this.R * Math.cos(a)).addScaledVector(this.w, this.R * Math.sin(a)); }
  set(f, color) {
    if (color) this.mat.color.set(color); f = Math.max(-1, Math.min(1, f || 0)); if (this.f !== null && Math.abs(f - this.f) < 0.004) return; this.f = f; const A = f * 1.5 * Math.PI, hide = Math.abs(A) < 0.05; this.group.visible = !hide; if (hide) return;
    const n = Math.max(3, Math.ceil(Math.abs(A) / 0.12)), pts = []; for (let i = 0; i <= n; i++) pts.push(this.at(A * i / n)); this.mesh.geometry.dispose(); this.mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, this.r, 8);
    this.at(A, this.head.position); const t = this.at(A + Math.sign(A) * 0.01).sub(this.at(A)).normalize(); this.head.quaternion.setFromUnitVectors(UP, t); this.head.position.addScaledVector(t, this.r * 2.5);
  }
}
// low to high, for shares of a limit; past 1 it says so
export const HEAT = ['#3b6ea8', '#4aa3b5', '#7cc08a', '#e3cf57', '#ee9a3a', '#d8432f'];
export function heat(f) { const x = Math.max(0, Math.min(1, f)) * (HEAT.length - 1), i = Math.min(HEAT.length - 2, Math.floor(x)); return f > 1.0001 ? '#8c1027' : '#' + new THREE.Color(HEAT[i]).lerp(new THREE.Color(HEAT[i + 1]), x - i).getHexString(); }
