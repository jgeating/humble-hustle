---
owner: thermals
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-30 and 2026-12-16
  - quiet-cooling skill and OpenFOAM ladder, 2026-12-16
---

# Thermal and airflow: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-29 **A formula "matched" lab data because its scale had been fitted to that same data;** on new data with nothing fitted it missed by 37 to 70 % (measured, 10 runs) → freeze the prediction before opening the measurement, and read the lab's own error before choosing the case.
- 2026-12-29 **A check compared a solver with itself and read exactly 0.0** → plant a known error on purpose, and trust a check only once it has caught it.
- 2026-12-29 **A half-day run died at the mesh because one motor was "missing":** filling its hollow housing left two faces lying exactly on each other, which tore the closed surface, and two marker points sat 0.5 mm under a face → make overlapping fills differ slightly in size and angle, put markers several mm deep measured to the surface itself, and stop the job right after meshing if two parts share a region. One case. ([method](methods/cfd-air-and-metal.md))
- 2026-12-28 **A rough rehearsal of the whole chain (about half the cells, a few steps a stage, under 2 hours) exposed a restart fault** that would have spoiled the long run: stages restart from the last moment written, not the last one solved → rehearse end to end first, and make every step count a multiple of the write interval. One case.
- 2026-12-24 **A heat run counted twice the real contact between clamp and motor**: the mesher joined every face closer than about 0.4 mm, and a relieved waist stood 0.3 mm off. The motor read 3 to 6 °C too cool in every run → compare the contact area in the solver with the area that touches in CAD before reading a temperature. ([method](methods/joint-heat-to-capability.md#the-contact-area-mistake))
- 2026-12-24 **More air barely moved a hold time** (12 instead of 10 m³/h: about half a minute on 11) → above rated torque the winding fills with heat faster than it can leave; the load and the path inside the motor decide. Run the two-lump model before asking for a bigger fan.
- 2026-12-24 **Frozen moments of a swirling flow looked like a design improvement** → compare averages over the last few hundred steps, and give the swing.
- 2026-12-23 **Joints simulated one at a time read too cool:** on the whole machine one fan breathed air about 7 °C warmer than the room, and the parts after it ran about 7 °C hotter (simulated, one mesh) → a single-joint run is for comparing shapes; quote temperatures from the whole machine.
- 2026-12-23 **Steady temperatures hid a false 8 % of heat:** the heat scheme `limitedLinear 1` flipped between two states for ever, and the motor read 3 °C too cool → finish with a heat-only solve on the frozen flow using `linearUpwind`, and accept a run only when heat out equals heat in within 1 %. ([method](methods/cfd-air-and-metal.md))
- 2026-12-23 **Screws left out of the model became 12 air holes** and carried real flow away from the fins → fill every fastener, flange and dowel before meshing, then look through the part for daylight.
- 2026-12-23 **A fan modelled as a sealed plug could not show that its holder had open windows** from outlet back to intake; a geometry check found them → put the real seal in the case, and say in the report what was assumed sealed.
- 2026-12-23 **Two meshes agreed on temperature while pressure differed by a third** and the flow split changed → check pressure and flow split too, and refine the narrow exits first.
- 2026-12-23 **A jet meeting the edge of the box blew up one run after 450 good steps** → keep the open edge well clear of any outlet, and look at the fastest cells.
- 2026-12-23 **One fan for three motors in a row fed mostly the first seam:** a quarter of the air got past it → follow the air to the last part before trusting a series path.
- 2026-12-23 **Narrowing an exit to push air over the fins cooled better at equal flow and worse at equal fan speed** → compare shapes at the same fan speed or noise, not the same flow.
- 2026-12-22 **A turbulent mesh study only halved its error per doubling, with either omega wall setting** → one looped column of cells showed it is k-omega SST's 1/y² omega at the wall, not the setup: Spalart-Allmaras on the same cells settled by 60 cells. Extrapolate SST with order 1, and run a second model, whose 8 % spread outweighs the 1 % mesh error. ([method](methods/cfd-openfoam-ladder.md#mesh-studies-with-k-omega-sst-converge-slowly-and-that-is-the-model))
- 2026-12-22 **Copying 200 MB solver logs back stalled the compute link for half an hour** → bring back a short summary; the full log stays on the machine that ran it.
- 2026-12-16 **Two diverged runs reported a normal finish** (pressure of 10^114, exit code 0) and the next step ran on the garbage → every unattended solve checks that its monitored answer is finite and has settled. ([method](methods/cfd-openfoam-ladder.md))
- 2026-12-16 **The residual misled the other way too:** two runs never met the residual target while their pressure was steady to 12 digits → judge by the answer, not the residual.
- 2026-12-16 **Wall functions read 19 % low on pressure at Re 10,000** (5 to 8 % at Re 200,000) → small-fan air is too slow for them; put cells down to the wall.
- 2026-12-16 **CFD heat looked up to 18 % high until the reference was fixed:** Gnielinski's formula had been fed round-pipe friction for a flat channel → use the channel's own friction, and check the reference before blaming the solver.
- 2026-12-16 **A 15 % disagreement was one side averaging over an exit tail the other left out** → compare over the same length first.
- 2026-12-16 **A hold time was first given 40 % too long because only the housing was watched** → above rated torque the winding reaches its limit first; give winding and housing separate temperatures and stop at whichever comes first.
- 2026-12-16 **Air wrapping round a motor in narrow curved passages cooled 1.35-1.7× better than the straight-duct formula** (Re 340-900) → the hand model is on the safe side there; use CFD only where it would change a choice. ([method](methods/cfd-first-case.md))
- 2026-12-16 **Thermal results kept coming back to the owner as decisions** after he had already accepted the limits → track the agreed numbers, say how much they moved, no pass/fail questions unless he asks.
- 2026-12-16 **Longer links raised holding heat 2.7×** (heat goes as torque squared) → show what each length costs in heat beside the design, and leave the length to the owner.
- 2026-12-16 **12 mm fins instead of 8 were worth 16 dB** at the same temperature → sweep fins before choosing a fan.
- 2026-12-16 **A soft-mounted fan with a 3 mm gap round it recirculated nearly half its air** → seal with a thin soft lip.
- 2026-12-16 **A second fan in series bought only 9-15 % more air at equal loudness** → series fans for headroom or redundancy, never in place of fins.
- 2026-11-30 **Margin debates on a part at its peak rating stalled first-order sizing** → state the number, queue a thermal check, keep going.
