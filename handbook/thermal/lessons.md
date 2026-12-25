---
owner: thermals
status: working
last_reviewed: 2026-12-22
sources:
  - owner feedback 2026-11-30 and 2026-12-16
  - quiet-cooling skill and OpenFOAM ladder, 2026-12-16
---

# Thermal and airflow: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-24 **A heat run counted twice the real contact between clamp and motor**: the mesher joined every face closer than about 0.4 mm, and a relieved waist stood 0.3 mm off. The motor read 3 to 6 °C too cool in every run → compare the contact area in the solver with the area that touches in CAD before reading a temperature. ([method](methods/joint-heat-to-capability.md#the-contact-area-mistake))
- 2026-12-24 **More air barely moved a hold time** (12 instead of 10 m³/h: about half a minute on 11) → above rated torque the winding fills with heat faster than it can leave; the load and the path inside the motor decide. Run the two-lump model before asking for a bigger fan.
- 2026-12-24 **Frozen moments of a swirling flow looked like a design improvement** → compare averages over the last few hundred steps, and give the swing.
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
- 2026-12-16 **Longer links raised holding heat 2.7×** (heat goes as torque squared) → ask how fixed the geometry is before sizing air; offer a gravity-compensating spring.
- 2026-12-16 **12 mm fins instead of 8 were worth 16 dB** at the same temperature → sweep fins before choosing a fan.
- 2026-12-16 **A soft-mounted fan with a 3 mm gap round it recirculated nearly half its air** → seal with a thin soft lip.
- 2026-12-16 **A second fan in series bought only 9-15 % more air at equal loudness** → series fans for headroom or redundancy, never in place of fins.
- 2026-11-30 **Margin debates on a part at its peak rating stalled first-order sizing** → state the number, queue a thermal check, keep going.
