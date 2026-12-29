---
owner: cad-architect
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-25: report how close each bolt is to slipping and to opening, at the lowest and highest preload
  - "NASA-STD-5020B sections 4.3, 4.4 and appendices A.2, A.10, A.11 (public)"
  - "NASA Goddard small-screw torque tests, ntrs.nasa.gov 20150004064; Siemens bolt modelling comparison, NAFEMS 2020"
  - "bolted-joint-calculator by ehcrea (MIT, v0.5, commit dddf2e1), run offline 2026-12-25"
---

# How close each bolt is to slipping and opening

**Use it when:** a bolted joint carries load, in a hand calculation or an FEA.
**Result you get:** one line per bolt: margin to opening, to slipping and to yield. Zero is exactly at the limit; below zero fails.

## Steps

1. **Take each bolt's own pull and shear** from the hand calculation or the FEA, at the worst load case. In an FEA with preload, take the *outside* load, not the bolt's total force.
2. **Nut factor: 0.18 greased, 0.37 dry and clean** for small screws in thread inserts (NASA Goddard, hundreds of greased tests, 2.8 to 6.3 mm screws). The usual 0.20 for dry screws gives you about half the clamp you think. Grease them.
3. **Preload is a range, not a number.** By torque wrench it scatters ±25 % greased and ±35 % dry, plus the wrench's own tolerance, less 5 % settling. Clamped parts thinner than about 3 bolt diameters settle more: put in the embedding loss (`settling_N`).
4. **Run** [`knowledge/structures/bolt_margins.py`](../../../knowledge/structures/bolt_margins.py): `preload_range`, then `margins`.

   | Margin | Judged at | Why |
   |---|---|---|
   | Opening | Lowest preload | The parts part first where the clamp is weakest |
   | Slip | Lowest preload | Same, and the pull takes clamp away from the friction |
   | Bolt yield | Highest preload | The bolt is fullest there. The margin says how much more outside pull it takes |

   **The parts have a limit too.** Greased threads pull harder at the same torque, so check the highest preload against the pressure under the head and the thread in the softer part, not only the bolt.
5. **Friction: assume whatever is worse for you** (owner, 2026-12-25).

   | Friction is | Assume |
   |---|---|
   | Holding a load, must not slip | 0.10 to 0.15. Judge at 0.10; show 0.15 beside it when the two give different answers |
   | Working against you (a sliding or turning part, usually greased) | 0.10 to 0.20 to size for; 0.05 is the hopeful case |

   NASA's standard stops at 0.10 without a test (0.20 on bare metal cleaned and still clean at assembly). The tool refuses more than 0.15 for a holding joint until you say there is a test.
   Low friction and low preload are taken together, on purpose: a joint that holds with either one alone may not hold with both.
6. **If slip is negative, friction does not carry the shear.** Dowels, a shoulder or the bolt's shank must, and the report says which.
7. In a contact FEA of the joint, solve at both the lowest and the highest preload.
8. **A good deflection says nothing about bolt force.** Swapping one simple bolt model for another moves the deflection by under 8 % and the bolt force about tenfold. Quote bolt loads only from solid, preloaded bolts with faces that can open.

## A second opinion

[The free bolt calculator](https://github.com/ehcrea/bolted-joint-calculator) covers what ours does not: thread stripping, bolt fatigue, pressure under the head, inserts, uneven patterns. Use it for those, and to check a preload.

- **It agrees:** M10 8.8 at friction 0.12 gives 29.6 kN, the same as our hand calculation of the German method (VDI 2230).
- **It is more generous on slip and opening when the bolt is also pulled.** It takes only part of the pull off the clamp; the standard takes all of it. An M10 with 8 kN pull and 1 kN shear passes there by 5 % and fails by 1 % here. Use ours for those two.
- It is new and has one author: never the only source for a joint someone's safety rests on.

## Check it worked

[B-007](../../../benchmarks/briefs/B-007_bolt_margins.md) has the known answer. The tests reproduce the standard's own torque example.

## Known limits

- One bolt, loaded straight. A flange that bends pries its bolts: add the prying force, or use contact FEA.
- `slip_whole_joint` is only for equal bolts with the load through the middle of the pattern.
- The yield margin leaves out the twist left in the bolt from tightening, so it reads a little high.
- No thread stripping or pressure under the head. Fatigue has [its own page](fatigue-first-check.md): always check bolts for it.
