---
owner: thermals
status: working
last_reviewed: 2026-12-22
sources:
  - practice ladder run with OpenFOAM v2512 on the workstation, 2026-12-16; step 4b on 2026-12-21/22
  - Menter 1994 (SST model and its omega wall value)
  - Shah and London; Dean 1978; Gnielinski 1976; Kader 1981; Moser, Kim and Mansour 1999
  - Pirozzoli, Bernardini and Orlandi 2016 (Gnielinski checked against channel simulations)
---

# CFD: the OpenFOAM practice ladder

**Use it when:** a cooling case outgrows one laminar passage (a housing, a jet, turbulence), or OpenFOAM is new to you or to the machine.
**Result you get:** a solver setup you can trust, because each step matched a known answer before the next one started.

## The ladder

Take the steps in order. Stay on a step until it passes.

| Step | Known answer | What we got, finest mesh |
|---|---|---|
| 1. Two flat plates, 2-D, laminar | exact: f·Re 96, Nu 7.541 | pressure 0.03 % off, heat 0.01 %; pressure error falls 4 times per mesh doubling |
| 2. Straight rectangular duct, 3-D, laminar | Shah and London | pressure 0.2 %, heat 1 % |
| 3. The same duct wrapped round a cylinder | a second, unrelated solver ([ngsolve](cfd-first-case.md)) | pressure 0.1 %, heat under 1 %, at three speeds |
| 4. Turbulent channel, k-omega SST, cells down to the wall | Dean and channel simulation (pressure), Gnielinski and Kader (heat) | pressure 1 to 3 %, heat 4 to 7 %; mesh error halves per doubling (see 4b) |
| 4b. Step 4 cut to one column of cells, looped end to end | step 4, and itself on 5 meshes | step 4's friction to 4 digits; SST error halves per doubling (0.3 % at 480 cells), Spalart-Allmaras settled at 60 cells |
| 5. Air jet on a flat plate | published measurements | not done yet |
| 6. Jet on ribs, then the real part | step 5, then the bench | not done yet |

## Steps

1. **Run it in a pinned container** (`opencfd/openfoam-default`, by digest). Read the first trap in [gotchas](../gotchas.md) before writing the wrapper script.
2. **Write structured cases with `blockMesh`**, curves as `arc` edges. In a structured block the cell number is `i + ni (j + nj k)`, so fields can be read back with numpy alone.
3. **Steady flow with `simpleFoam`, `consistent yes`, U relaxed 0.8 to 0.9.** For a passive temperature in laminar flow, run `scalarTransportFoam` afterwards on the frozen flow; with turbulence, use the `scalarTransport` function object so it sees the eddy diffusivity.
4. **Schemes:** `bounded Gauss linearUpwind` for U and T. Never undamped `linear`. `upwind` only to get a start.
5. **Pressure solver for long thin cells:** conjugate gradients with a multigrid preconditioner. It took 3 cycles a step where plain multigrid took 50 to 120, ran 2.6 times faster and gave the same answer to 8 digits.

   ```
   p { solver PCG; tolerance 1e-12; relTol 0.1;
       preconditioner { preconditioner GAMG; smoother DICGaussSeidel; tolerance 1e-12; relTol 0.1; nVcycles 2; } }
   ```

6. **Monitor the number you care about every step** (`surfaceFieldValue`: inlet pressure, flow-weighted outlet temperature), and reject the run if it has not settled:

   ```bash
   # v[] = the monitored value at each step; settled = finite, and moved under 0.05 % over the last 50 steps
   awk '!/^#/ {v[n++] = $2} END {
       lo = hi = v[n-1]; for (i = n - 50; i < n; i++) {if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]}
       m = v[n-1] < 0 ? -v[n-1] : v[n-1]
       if (n < 60 || m == 0 || m > 1e6 || (hi - lo) / m > 5e-4) print "NOT SETTLED"; else print "settled"}' postProcessing/dp/0/*.dat
   ```

   Set the `1e6` ceiling to something absurd for your own case.
7. **Three meshes, each started from the coarser answer** (`mapFields <coarse> -consistent -sourceTime latestTime`). From a cold start the finest turbulent mesh was still 2 % off after 1,500 steps; started from the coarser answer it was within 0.5 % by step 800.
8. **Shrink the case to the question.** To separate the wall from the inlet, one column of cells (under 500) answered in about a minute a case, where the full channel mixed the two up.
9. **Leave the big logs where they ran.** 200,000 steps write about 200 MB of log a case, and copying them back jammed the link for half an hour. Bring back the step count and the log's last few hundred lines.
10. **Ask the queue for what the case needs.** These ran in under 1 GB. A small memory request with an honest time limit slots in beside big jobs; an 8 GB request waited.

## Walls in turbulent flow

| Wall treatment | Re 10,000 | Fast air |
|---|---|---|
| Cells down to the wall (first cell y+ under 1) | pressure 2 %, heat 7 % | Re 27,700: pressure 1 to 3 %, heat 4 % |
| Wall functions (first cell y+ about 20 to 80) | **pressure 19 % low**, heat 6 % low | Re 200,000: pressure 5 to 8 % low, heat about 1 % |

Small fans make slow air, so wall functions are out for most of our cooling: the duct is too thin, in wall units, for the first cell to sit where the formula holds.

### Mesh studies with k-omega SST converge slowly, and that is the model

With cells down to the wall, SST's error only halves per mesh doubling. Step 4b found why. The turbulent channel was cut to one column of cells across the gap, joined end to end (`cyclic`) and pushed by `meanVelocityForce`, with `pRefCell` set and the pressure residual ignored, since one column carries no pressure field. It gave the full channel's friction to 4 digits, so the inlet and the development length added nothing. Two omega wall settings both converged at that slope: OpenFOAM's `omegaWallFunction` (omega fixed in the wall cell) and Menter's 1994 value fixed on the wall face, 60 ν / (β1 Δy²) with Δy the first cell's height. Menter's had 2.5 times less error, and the two meet at the same answer. Spalart-Allmaras, whose variable is smooth and zero at the wall, settled by 60 cells. SST's omega grows as 1/y² towards the wall, faster than the cells can follow.

| Cells across the half gap (first cell, wall units) | SST, `omegaWallFunction` | SST, Menter's wall value | Spalart-Allmaras |
|---|---|---|---|
| 30 (0.6) | 4.7 % low | 2.0 % low | 0.3 % high |
| 60 (0.3) | 2.4 % | 1.0 % | settled |
| 120 (0.16) | 1.1 % | 0.5 % | |
| 240 (0.08) | 0.6 % | 0.2 % | |
| 480 (0.04) | 0.3 % | 0.1 % | |

Friction error against each model's finest answer, Re 10,000. What to do with it:
- Extrapolate SST mesh studies with error proportional to cell size (Richardson, order 1), not order 2.
- Expect about 1 % at a first cell of 0.16 wall units, with OpenFOAM's wall setting. Menter's halves that, but it needs its own value on every wall face, which uneven cells on a real part make awkward.
- The model matters more than the mesh: Spalart-Allmaras came out 5.4 % under Dean's fit, SST 2.9 % over. Run both and show the spread.
- Heat was not checked in the column; step 4's heat moved at the same slope, so assume the same cause.

## Check it worked

- The monitored value has settled, and is a sane number.
- Heat measured at the wall agrees with heat carried off by the air.
- The last mesh step changes the answer by under 3 %, **and** the steps are shrinking as fast as they should: four times per doubling for laminar flow and for Spalart-Allmaras, two times for SST with cells down to the wall.
- The reference fits the geometry, and both sides average over the same length.

## Known limits

- Between Re 2,000 and 10,000, air is neither properly laminar nor properly turbulent. Run both models and show the spread.
- The direct-simulation friction value and the Dean and Kader formulas were taken from secondary sources; open the originals before leaning on a 1 % match.
- Nothing here has been compared with a bench measurement.
