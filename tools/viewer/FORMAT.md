# The .cvz model file

gzip of:

| Bytes | What |
|---|---|
| 0–3 | `CVZ1` |
| 4–7 | header length *n*, uint32 little-endian |
| 8 … 8+*n* | the header, UTF-8 JSON, then zero bytes to a multiple of 4 |
| then | the binary block; header offsets count from its start, every array starts on a multiple of 4 |

Header:

```json
{
  "format": "cvz", "version": 1, "title": "Joint", "units": "mm", "note": "wall 3 mm", "time": "2026-12-15 23:27", "v": 3,
  "meshes": [{ "bb": [x0, y0, z0, x1, y1, z1], "nv": 340, "nt": 680,
               "p": [offset, bytes], "i": [offset, bytes], "w": 2, "e": [offset, bytes], "s": [offset, bytes],
               "f": [[96, "c", 94.25, 0, 0, -2.5, 0, 0, 1, 3, 1], [107, "p", 170.87, 0, 0, 2.5, 0, 0, 1]],
               "g": [[28, "c", 18.85, 0, 0, 2.5, 0, 0, 1, 3], [1, "l", 8, -10, -4, 2.5, -10, 4, 2.5]] }],
  "parts":  [{ "n": "Screw M3 #1", "g": "Joint/Screws", "c": "#6f747a", "a": 1, "m": 4,
               "x": [16 numbers, row-major], "e": [dx, dy, dz], "mat": "steel", "h": "3f2a9c01de", "o": 0, "t": 1 }],
  "views":  [{ "n": "Through the axis", "normal": [0, 1, 0], "at": 0, "flip": false }],
  "bodies": [{ "n": "base" },
             { "n": "shoulder", "parent": "base", "joint": { "n": "J1 yaw", "o": [0, 0, 80], "d": [0, 0, 1], "lo": -170, "hi": 170, "home": 0 } }],
  "meta":   {}
}
```

Meshes (shared by any number of parts):

- `p`: points, uint16 ×3. A point is `bb.min + q / 65535 × (bb.max − bb.min)`.
- `i`: triangles, uint16 ×3 when `w` is 2, else uint32 ×3. Counter-clockwise seen from outside.
- `e`: optional CAD edges as segments, two quantized points each (uint16 ×6), same box. Without them the viewer
  draws creases sharper than 30°.
- `s`: optional tangent edges (where two faces meet smoothly), hidden by default, drawn faintly when shown.
- `f`: optional CAD faces, for picking and measuring. The triangles are stored face by face; each entry is
  `[triangles, type, area, ...]`, so face *k* is the run of triangles after those of faces 0 … *k*−1. In the mesh's
  own coordinates (before `x`); normals point out of the material:

  | type | values after the area |
  |---|---|
  | `p` plane | a point on it, the normal |
  | `c` cylinder | a point on the axis, the axis direction, radius, inner (1: a hole) |
  | `k` cone | apex, axis direction, half-angle (radians), inner |
  | `s` sphere | centre, radius, inner |
  | `t` torus | centre, axis direction, major radius, minor radius |
  | `o` other | none |

- `g`: optional CAD edges, `[segments, type, length, ...]`, counted over the segments of `e` and then `s`:
  `l` line (two end points), `c` circle or arc (centre, axis direction, radius), `o` other.

No normals: the viewer uses the true normals of the faces `f` describes, and else averages the triangles round each point (weighted by corner angle) that lie within 35° of each other, so flat faces stay
flat and faceted cylinders read as round. Points shared by neighbouring faces must be welded (one index) for that.

Parts: `n` name, `g` path in the parts tree (`/` between levels), `c` colour, `a` opacity (below 1: see-through,
not inked in snapshots), `m` mesh index, `x` placement of the mesh (none: as stored), `e` explode offset at full
explode (none: away from the middle of the model), `mat` material for photo mode, `h` a fingerprint of the
geometry (equal fingerprints compare as unchanged between versions), `o: 0` hidden at first, `t: 1` cut face drawn
over the others' (a tapped part's thread over a plain screw).

**Kinematics** (optional). `bodies` lists the rigid bodies, each a parent before its children: `n` its name, `parent`
the body it hangs from (none: the ground), `joint` how it moves against the parent: `n` a label, `o` a point on the
axis and `d` its direction in model coordinates at the pose the file was written in, `lo` / `hi` limits in degrees,
`home` the angle of that pose (default 0); `type: "slide"` for a prismatic joint (then `lo` / `hi` / `home` in
model units). A part's `k` names the body it rides on; parts without `k` stay with the ground. An actuator is two
parts, its housing on one body and its output on the next, sharing its `g` group, so posing turns the output with
the link it drives. The parts tree shows `g` paths in its Type view and one group per body in its Kinematics view.
There a part is listed with its body's parent when its `g` group also has a part on that parent: an actuator's
output moves with the next link but is shown and hidden with its housing, so showing one link alone never shows
an actuator cut open. Give an actuator's two halves the same `g` and nothing else needs marking.

**Motions** (optional): joints that move together through one repeating cycle, such as wings beating. A model that has
one gets a play bar (play / pause, where in the cycle, speed, back to rest).

```json
"motions": [{ "n": "Beat the wings", "hz": 0.56, "note": "Drawn, not simulated",
              "joints": { "Right wing arm":  { "c": 0, "a": 70 },
                          "Right wing sail": { "c": 0, "a": 60, "ph": 90, "k": 2 } } }]
```

`joints` is keyed by the body's name `n`. A joint is a wave, `c + a · sin(2π · x · t + ph)`: `c` its middle (default the
joint's `home`), `a` how far to each side, `ph` its phase in degrees (90 is a quarter cycle ahead), `x` how many times it
goes round per cycle (whole, default 1), `k` squares the wave off (2 is a wing that holds its angle and flips; none is a
sine). Opposite sides move opposite ways with `a` negative. For any other shape give `q`, evenly spaced values over the
cycle, joined by straight lines and closed on the first. `hz` is cycles per second as drawn (default 0.5), `note` shows
as the play button's tip: say there whether the motion is drawn or simulated. Units are the joint's, degrees or model
units. In an index the same list may sit on an entry (`"motions"` beside `"versions"`) or on the index itself, and then
replaces the file's. Models whose motions share a name carry on in step when you switch between them.

**Results** (optional): simulation load cases, one number per point. `results` is a list of cases; `cadview/results.py`
writes them from a solver's nodes and tetrahedra, or from a `.vtu`:

```json
{ "id": "hit", "n": "Plus 90 N·m", "q": "von Mises stress", "u": "MPa", "lo": 0, "hi": 503, "limit": 503, "limitName": "7075-T6 yield",
  "status": "marginal", "verdict": "Hole edges go just past yield.", "load": "...", "reads": "...", "shape": "...", "mesh": "...", "date": "...",
  "amp": 30, "look": [0.6, 1, 1.5], "pins": [{ "at": [8.5, 29, 3.2], "t": "thin strip: 196 MPa" }], "src": "run name",
  "f": { "0": [offset, bytes, a, b] }, "d": { "0": [offset, bytes, k] }, "limits": { "2": 276 } }
```

- `f`: per mesh number, a uint16 per point of that mesh; the value is `a + q / 65535 × (b − a)`. Meshes not listed are context.
- `d`: optional displacement, int16 ×3 per point, `q / 32767 × k` in model units; `amp` is how many times larger it is drawn.
- `limit` and `limits`: past it the colour is red; `limits` gives a mesh its own (another metal). `lo`, `hi`: ends of the scale.
- `status` is `holds`, `marginal`, `fails` or `not judged`, and `verdict` one line: the words of whoever ran the simulation,
  never worked out from the numbers. `reads` stands by the scale: peaks or averages, corner artefacts. `tested: true` when
  measured on a real part, else the viewer says "Simulated, not tested".
- Only the skin is kept, so a section shows the shape inside, not the stress inside.

**Explaining** (optional, [MODULES.md](MODULES.md)): `presets`, a list of ready-made views (or the name of a file that holds it);
`studies`, `{ module: file }`, what a module draws; `wiring`, which parts are wires, plugs and clamps. In an index they sit on the
version, or on the model above its versions, and win over the file's. A study is a file of its own, `.cvs`: gzip of `CVS1`, header
length, JSON header, zero bytes to a multiple of 4, binary block; arrays are `[offset, bytes, dtype, shape]`, little-endian,
offsets on multiples of 8 (`cadview/cvs.py`, `src/study.js`).

Views are section presets. `normal` and `at` place the plane; the part on the side the normal points to stays and
is seen from the other side; `flip` keeps the other side.

The viewer also reads an index of models and versions (`{"models": [...]}`), the older base64 JSON document
(`meshes[].p/i` as base64 float32 and uint16/uint32, `w: 2` for 16-bit; `parts[].e` an explode level along z),
and STL.
