// A mode that lives with its project instead of in the viewer (MODULES.md, "A mode of your own"): fetched when it is first opened.
let off = null;
export default {
  async open(ctx) {
    const T = ctx.v.THREE, ball = new T.Mesh(new T.SphereGeometry(30), new T.MeshStandardMaterial({ color: '#d98e3f' })); ball.position.set(0, 0, 180);
    off = ctx.addLayer(ball); ctx.panel.append(ctx.el('p', { class: 'cvm-say', text: 'This text comes from the project.' }));
  },
  close() { off?.(); off = null; },
};
