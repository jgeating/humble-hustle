// Thermals: STUB, to show the interface working on the example study (examples/arm-demo.thermals.cvs). Its author replaces it.
const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>';

export default {
  id: 'thermals', name: 'Thermals', icon, tip: 'How warm each joint runs, and the air that cools it',
  open(c, study) {
    const { v, el, panel } = c, h = study.header, T = v.THREE, temp = study.array(h.temp);
    panel.append(el('p', { class: 'cvm-say', text: h.say }), ...h.parts.map((p, i) => el('div', { class: 'cvm-row' }, el('span', { text: p.n }), el('b', { text: `${Math.round(temp[i])} °C` }))));
    v.ghost(['*'], 0.08, h.parts.map((p) => p.part));
    v.setPartColor(Object.fromEntries(h.parts.map((p, i) => [p.part, '#' + new T.Color().setHSL(0.6 - 0.6 * (temp[i] - 25) / 50, 0.75, 0.5).getHexString()])));
    const air = study.array(h.air), line = new T.Line(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(air, 3)), new T.LineBasicMaterial({ color: '#2f7de1' })); c.addLayer(line);
    c.pins(h.parts.map((p, i) => ({ k: v.match(p.part)[0], t: `${Math.round(temp[i])} °C` })));
  },
  close() {},
  state() { return {}; },
};
