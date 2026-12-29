---
owner: structures
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback 2026-11-08 (dissipation, reference motor), 2026-11-11 (shear stress), 2026-11-27 and 2026-11-28 (comparison fields)
---

# Operating-point report

**Use it when:** showing any motor result: a torque table, a sweep, a torque-speed curve.
**Result you get:** one table or plot where every point carries torque, watts and shear stress, next to the reference motor.

## Steps

1. For each operating point (e.g. 1 N·m, peak current, fixed-watts points) show torque **and** watts dissipated: copper loss always; iron, gear and bearing drag when known, and named when not. Any temperature or time states cooling, air and start temperature beside it. Torque-speed curves carry a dissipation trace. Why: torque alone hides how many watts it costs.
2. Add average air-gap shear stress in kPa over the active region (the annulus swept by the stator teeth, r_i to r_o):
   σ = T / (n_gaps · (2π/3)(r_o³ − r_i³)). State r_i, r_o and n_gaps (2 for a double air gap). Why: it is size-independent, so designs with different radii and currents compare on one number.
3. Put the nearest commercial frameless motor beside it, **every stack length** in that frame, with: OD, length, mass, rotor inertia, Kt, R, Km, peak torque, and figures of merit
   FoM1 = Km / (R_out·√m), FoM2 = Km / J, FoM3 = FoM1 × FoM2.
   State conventions (Kt per amplitude amp, R line-to-line unless the maker says otherwise, kit mass without housing); mark estimated values.
4. State OD and length on the face of every page, tab and picture, not in a tooltip. Compare against the current design only; superseded designs leave the menu.

## Check it worked

Every number in the table has watts and kPa beside it; the reference motor's values cite their datasheet.

## Known limits

- Shear stress uses the tooth annulus; for slotless machines state which radii you used.
