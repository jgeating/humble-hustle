// Structures: STUB, to show the interface working on the example study (examples/arm-demo.structures.cvs). Its author replaces it.
const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let ctx, on = true;

export default {
  id: 'structures', name: 'Structures', icon, tip: 'Where the tip gives way under load, and why',
  open(c, study, state) {
    ctx = c; on = state.on !== false; const { v, el, panel } = c, h = study.header, T = v.THREE; let t = 0;
    const turn = study.array(h.turn);                                   // per body: axis x, y, z, a point on it, degrees at full load
    panel.append(el('p', { class: 'cvm-say', text: h.say }), el('label', { class: 'cvm-check' }, el('input', { type: 'checkbox', checked: on, onchange: (e) => { on = e.target.checked; c.changed(); } }), `Move (${h.amp} times larger than life)`));
    c.onFrame((dt) => {
      if (!on) return false; t += dt; const k = h.amp * (0.5 - 0.5 * Math.cos(t * 2)), map = {};
      h.bodies.forEach((b, i) => { const [x, y, z, px, py, pz, deg] = turn.subarray(7 * i, 7 * i + 7); map[b] = new T.Matrix4().makeTranslation(px, py, pz).multiply(new T.Matrix4().makeRotationAxis(new T.Vector3(x, y, z), deg * k * Math.PI / 180)).multiply(new T.Matrix4().makeTranslation(-px, -py, -pz)); });
      v.setBodyNudge(map); return true;
    });
  },
  close() { ctx = null; },
  state() { return { on }; },
};
