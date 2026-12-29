---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - inductive encoder study for an actuator housing, 2026-12-06 to 2026-12-09 (axisymmetric and 3-D FEM, blind critic)
---

# Inductive encoder design

**Use it when:** laying out a PCB inductive angle sensor (excitation coil, receive tracks, conductive target) inside a metal housing.
**Result you get:** a coil and track layout whose signal survives the housing, checked by a fast model before any trace-level solve.

## Steps

1. **Axisymmetric model first.** Coil, tracks, ferrite, target and housing walls as rings; it solves in seconds. Sweep coil radius and ferrite there, not in 3-D.
2. **Ferrite behind the coil.** Without it the coil is dead in a metal cavity (Q about 4). Its permeability hardly matters (μ 50–400 gave about the same field); thickness and coverage do.
3. **Excitation coil between the tracks.** In a thin metal cavity the field dies within about 1 mm of the turns: a coil at the outer edge left the inner track 8 % of its field; between the tracks both kept about 93 % / 121 %.
4. **Watch the metal behind the target.** Aluminium cost about 8 % field per 0.1 mm closer in one design; measure it in the model, don't guess.
5. **Route exits radially.** Radial lanes link no flux; fanned (diagonal) lanes over the drive turns gave 0.9 % offset. Check loop topology before proposing a route: some exits must cross the coil.
6. **Trace-level solve last**, then carry the in-place signal as the 3-D FEM value times the trace/ideal loss.
7. **DRC checks a net against itself.** Flag same-net copper points that touch but are more than 1 mm apart along the path (a via on its own spiral passes ordinary DRC).

## Check it worked

- The axisymmetric and 3-D field at each track agree within a few percent.
- Exit-lane offset small beside the largest term in your error stack-up ([how](encoder-error-budget.md)).
- Self-net DRC clean.

## Known limits

- Numbers above come from one housing and coil size; re-run the axisymmetric sweep for yours.
- A target track of N lobes gives electrical angle directly only when N divides the motor's pole pairs; a board meant for several motors needs an absolute track.
