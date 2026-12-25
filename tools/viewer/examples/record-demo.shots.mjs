// Shots of the example for scripts/clips.mjs: a clip of a run, a still with a label and a measured length, and one part by itself.
export const SHOTS = [
  { name: 'drive', mode: 'playback', record: 'circle', t: [0, 4], n: 24, fps: 12, w: 480, h: 320 },
  { name: 'sizes', look: [0.4, -1.5, 0.3], w: 640, h: 440, pins: [{ at: [250, 0, 120], t: 'crane', on: 'Crane' }], bar: { a: [-200, -120, -40], b: [200, -120, -40], t: '0.4 m' } },
  { name: 'crane', look: [1, -1, 0.5], at: [170, 0, 90], span: 260, js: "only('Crane/*')", w: 480, h: 320 },
];
