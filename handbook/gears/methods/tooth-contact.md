---
owner: gears
status: draft
last_reviewed: 2026-12-29
sources:
  - our own solver, its tests and its comparison record, 2026-12-23 and 2026-12-24
  - Munro, Palmer, Morrish 2001; Steward 1989; Lisle, Shaw, Frazer 2017; Houser 2009
---

# Tooth contact under load

**Use it when:** you need contact pressure, the contact patch, root stress, or the effect of crown and misalignment on metal gears.
**Result you get:** pressure over the tooth face through a whole mesh cycle, the load split between teeth, and the root stress.

## Steps

1. **Split the problem in two.** The contact band is about 50 µm wide on small teeth, too fine to mesh in 3-D at a useful cost. Finite elements carry the bending of the tooth and body; the closed-form solution for a flat, very deep block carries the contact spot. Subtract the block's own answer from the finite-element one, or the local give is counted twice.
2. **Sweep the mesh from the 2-D section,** fine across the tooth and coarse along it, instead of filling it with tetrahedra. Turning each layer gives helical teeth.
3. **Solve each gear once** for unit loads on its flank, keep the root stress from the same solves, then run every crown and misalignment case from those (6 to 12 s each here).
4. **Start in 2-D** for straight teeth: seconds. Go to 3-D when load along the face matters.
5. **Correct for the tooth's free ends.** The deep block has none. Without the correction, a perfectly aligned pair showed a false edge load of 1.40 times the average; with it, 1.03.

<a id="twist"></a>
## The small gear's twist

A tooth model held along its bore cannot twist, so it hides this. For a gear driven at one end, the load per mm at that end over the average is

`L / tanh(L)`, with `L² = n k r² b² / (G J)`

n: how many gears it meshes with. k: mesh stiffness per mm of face. r: base radius. b: face width. G J: the gear's torsional stiffness. Our solver matches this within 1 %.

- Shorten the face, stiffen the gear, or crown it. Doubling the face width doubles L.
- Carrier tilt can load the opposite end and cancel part of it. Solve both together: with the twist in, the planets settle at a different lean.

## Check it worked

| Compared with | Module | Agreement |
|---|---|---|
| Measured tooth-pair stiffness (Munro 2001) | 3.7 | within 1.5 % at mid-mesh and the pitch point, 9 % at the ends. At higher loads the real teeth were 11 % stiffer than ours; not explained |
| Measured root strain along a wide tooth (Steward 1989) | 18 | 96 % of the gauges on average, all 47 compared readings within 10 % |
| Root stress: strain gauges and published finite elements (Lisle 2017) | 50 | 42.3 to 42.8 MPa, against 38.5 to 40 measured and 41.5 published |
| Another program, helical with crown and misalignment (Houser 2009) | 3 | contact stress within 3.5 %; root stress 5 to 19 % higher than theirs |
| Separate 2-D contact solve, made blind | 0.5 | deflection within 0.5 %, 1.3 % where a tip corner touches |

Before using a new result: the push of one tooth on its neighbour equals the reverse (we get 0.14 % or better), and root stress is stable over three fillet meshes.

## Traps

- **Sharp tooth tips give false peaks** of 3 to 14 GPa that change with the mesh. Read them as "needs tip relief", not as a stress. Report the flank and the tooth ends as two separate numbers; one of our charts mixed them (5,515 at the corner, 2,871 on the flank).
- **Edge load is worse than the usual formula says.** For 10 µm of misalignment, independent springs in the ISO style gave 2.3 to 2.8 times the average load; the full model gave 2.9 to 4.1. A tooth resists uneven load more stiffly than even load.
- **The involute ends near the base circle.** A solver that runs past it finds contact where there is no tooth: we read 1,873 MPa instead of 1,525.
- **Too few layers along the face:** a 14-layer run read 90 % of measured root strain, with peaks 17 % low.
- **Where the thin web sits matters.** The gear rolls until its load is over the web. Centred, that evens out misalignment. Off-centre, it is as bad as a crooked shaft.
- **Memory:** 0.5 million unknowns took 9.5 GB, 1 million 27 GB, and 1.8 million did not fit in 64 GB. Run these in the workstation queue, one at a time, never on a laptop somebody is using.

## Known limits

- Uncrowned teeth loaded on one edge have not settled with mesh (peak 4.33, 4.10, 4.00 times the average on finer grids). Crowned cases move less than 0.5 %.
- Elastic metal only: no plastics, yielding, friction or wear.
