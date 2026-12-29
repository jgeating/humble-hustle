---
owner: structures
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-08 to 2026-11-28
  - 3-D nonlinear solve timings, 2026-11-22
  - nonlinear 2-D magnetostatic review, 2026-11-01
  - PCB-stator Km sensitivity study, 2026-11-27
  - signal extraction and data-page fixes, 2026-11-28
---

# Electromagnetics: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-27 **Loads were scored while another job rewrote the load file** → score from a frozen, dated copy and rerun everything when it changes.
- 2026-12-26 **A maker's bench test showed about 180 W just to turn one geared joint at 129 rpm; the model had about 30** → time to the heat limit fell from 38 to 27 s. Look for a no-load test before trusting Km alone; where none exists, drag is a guess and is marked. (Measured by the maker, one motor.)
- 2026-12-26 **That test also settled which wires the resistance was measured between:** loss rose about 16 W with torque, where line to line predicts 15 and one phase 38 → a loaded test separates the two readings; several ways to Km that share the same resistance cannot.
- 2026-12-26 **The motor with the higher Km was ranked second** (3.0 against 2.1 N·m/sqrt W) because its unpublished drag had been guessed at 26 W, more than its 19 W of copper loss, and it had been given less cooling → same cooling for every candidate, guessed watts shown separately from calculated ones.
- 2026-12-26 **A fan barely moved a short overload:** 29 s with none, 30 s with the fan assumed, about 36 s with liquid, because the copper heats faster than heat reaches the case. The same cooling nearly set the torque held for good (123 N·m, about 225 with liquid). On a lighter load it did matter: about 90 s without, about 120 with → say which question is asked, short burst or forever. (Estimated.)
- 2026-12-26 **Strain-wave joints made two to four times the heat of planetary ones** on a fast reversing load, and those strong enough were too slow → check reflected inertia and gear loss before liking the torque per kilogram. (Estimated, whole library, one load.)
- 2026-12-26 **"Ten different hard cases" were one case tried ten times** → check that starts differ before quoting a pass rate.
- 2026-11-28 **A comparison put a commercial reference motor beside a superseded design** → compare against the current design only; OD and length on every picture. ([method](methods/operating-point-report.md))
- 2026-11-28 **The FEM vector potential A was gauge-noisy as a signal** → take flux linkage and positions from the flux of curl A (B), never from raw A values. ([gotcha](gotchas.md#vector-potential-is-gauge-noisy))
- 2026-11-27 **One reference stack length hid that the longer kit matched our length** → compare every stack length in the frame, with FoMs and inertia.
- 2026-11-27 **Fab's 2 oz inner copper was 0.061 mm, not the nominal 0.070** → Km came out ~3.5 % lower; use the fab's stated finished thickness per layer, inner and outer.
- 2026-11-27 **PCB-stator sensitivity: Km is set by copper per mm of stack and by the gap / magnet strength** (gap > magnet thickness > grade); tooth and trace layout details move it 1-3 % each, so blind vias / HDI buy almost nothing → spend on copper fill and gap, standard boards.
- 2026-11-22 **Splitting a 3-D ngsolve sweep into more parallel jobs bought nothing** (~6-7 min per rotor position on a 12-core laptop whatever the job × thread split) → don't restart a sweep to change the split; memory (~17-18 GB per fine or order-3 mesh) limits how many run together. Budget positions × 6.5 min, then run it on the workstation.
- 2026-11-17 **Interactive ParaView was clunky for the owner** → render stills and slider frame sequences headless with `pvpython`; GUI last.
- 2026-11-13 **Home-made WebGL field viewers underwhelmed** (no sections, thresholds, transparency) → export the full VTU with B vector, |B|, region ids, shear stress, plus a ready state file; no synthetic field math in any viewer.
- 2026-11-11 **Designs of different radii could not be compared on torque** → track average air-gap shear stress over the active annulus.
- 2026-11-08 **Peak torque alone hid kilowatts of copper loss** → every operating point shows watts dissipated.
- 2026-11-01 **Nonlinear 2-D magnetostatics: Picard/Kačanov and NGSolve's stock Newton failed to converge** → energy line-search Newton with a Brauer ν(B²) fit and a μ_r floor. ([method](methods/nonlinear-magnetostatics.md))
