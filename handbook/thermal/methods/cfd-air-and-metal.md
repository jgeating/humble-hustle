---
owner: thermals
status: working
last_reviewed: 2026-12-29
sources:
  - air, clamp and motor solved together on four cooled joints with OpenFOAM v2512, 2026-12-22 and 23
  - whole machine with seven motors, set up and meshed 2026-12-28 and 29 (no result yet)
---

# CFD: air and metal together, from a CAD assembly

For a motor in a clamp inside a cover, with a fan. `chtMultiRegionSimpleFoam`, one region for the air and one per solid. Do the [practice ladder](cfd-openfoam-ladder.md) first.

## Steps

1. **Close the shape.** Fuse screws, dowels and keys into the metal. Fill the clearance round clamp screws, or the clamp's halves come out as separate parts. Add the output flanges. Then view it end-on: any daylight is a false hole. A motor drawn as an empty housing must be filled, or its heat has almost no metal to spread through; keep the output plate as its own part. List the open edges of every closed surface: none may be wider than the smallest cell.
2. **Put the real fan holder and seal in.** Make the fan a solid block with its own outline; air enters at the blade ring on its front face. Say what you assumed sealed.
3. **Mesh** with `snappyHexMesh`: a marker point well inside each solid (ours are 5 mm or more from the nearest face, measured to the face, not to its corners), finer boxes at every narrow exit (three cells or more across). Keep the open edge of the box well away from outlets. Before solving, read the mesher's log: every part must sit in its own region. Then cut the mesh open and look at it.
4. **Solve the flow** with heat, 500 to 700 steps: 150 with `upwind`, then second order for velocity.
5. **Finish with heat only:** `frozenFlow yes`, no relaxation on `h`, `div(phi,h) bounded Gauss linearUpwind`, 250 to 400 steps. Avoid `limitedLinear` for `h`. Each stage restarts from the last moment written, so make every step count a multiple of the write interval.
6. **Get the fan's working point afterwards:** joint pressure plus intake cloth, against the fan's curve. Compare design variants at equal fan speed.

## Check it worked

- Heat carried off by the air equals heat put in, within 1 % (3 % when only a few watts go in: our 9 W case closed at 97 to 99 %). Sum `phi*cp*(T - T_in)` over the open edge.
- No absurd speeds; almost no air colder than the inlet or hotter than the motor.
- The contact area in the solver matches the area that touches in CAD ([why](joint-heat-to-capability.md#the-contact-area-mistake)).
- Two meshes agree on pressure and flow split, not only on temperature.
- Streamlines traced back from every place air should not be.

| Fault we hit | What showed it |
|---|---|
| False heat from the scheme | heat out 65 W for 60 W in, while temperatures were steady |
| Blow-up at the box edge | heat out 56 W for 26 W in; 123 m/s in a few cells |
| Missing screws | a see-through picture of the part |
| Two parts sharing a region (a torn surface, or a marker too near a face) | the solver said a part was missing; the mesher's log already showed it |
| Open fan holder | a separate geometry check, not the CFD |

## What it costs (measured on one workstation, 4 cores)

| Cells | Time a step | Memory |
|---|---|---|
| 4.2 million | about 13 s | 10 GB at the peak |
| 7.7 million | about 22 s | 24 GB was enough to mesh it and solve the first stages |

Meshing 7.7 million cells took about 40 minutes. A coarse run of 2,050 steps is half a day, so run the rough rehearsal first.

## Known limits

- With no buoyancy, radiation or heat through the covers, parts in still air read far too hot. Trust the flow split there, not the temperature.
- The contact between motor and clamp is a guess (2,500 W/m²K); here it moved the hold time by about a minute.
- Nothing here has been compared with a bench measurement.
