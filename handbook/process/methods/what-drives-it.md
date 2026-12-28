---
owner: domains
status: draft
last_reviewed: 2026-12-28
sources:
  - owner, 2026-12-28 (requirements come out of the design; contributions first; per part, not per type; drivers seen at once)
---

# What drives it: watch capability, then make calls

**Use it when:** designing anything whose performance matters: stiffness, temperature, torque, noise, mass, run time.
**Result you get:** the owner sees what the design can do today, what that is made of, and what a change would buy, and makes a call from it.

"Requirements evolve with the design. They are not a step beforehand" (owner, 2026-12-28).

## The loop

1. **Draw it.** A rough first version beats a blank requirements table.
2. **Measure what it can do.** Say if the number is measured, simulated, estimated or a guess.
3. **Show what it is made of.** Biggest contributor first, **one line per part, not per type of part**. A motor or other bought unit is one line, because it is bought and swapped whole. Mark two separate facts on each line: ours or bought, and measured, simulated or estimated. The lines add up to the total; what is left over or not known gets its own line. Each line also says what it assumes (is the bearing preloaded?) and where it comes from.
4. **Name the driver.** One line, seen without digging through load cases: what drives it, the margin on the physical limit, and the riskiest area. Once for stress, once for stiffness.
5. **Show what one change buys.** One or two changes, each with its gain and its cost. Include the floor: what stays even if our parts were perfect.
6. **The owner makes a call, or doesn't.** "Keep watching" is an answer. A call is written down with its date, and can change.
7. **Go round again** at the next version, and say what moved since the last one. Compare two versions only when both numbers were worked out the same way; otherwise a better calculation looks like a better design.

## Rules

- **Never ask the owner for a performance limit up front,** and never ask them to fill a blank. "No limit set" is a normal state, not an open question.
- **Don't offer a number for a yes either.** "Is 6 mm OK?" is the same question. Show the breakdown and what a change would buy.
- **Performance gets no pass or fail** until the owner has made a call on it. Physical limits always do ([which is which](../../structures/methods/limits-before-solving.md)).
- **Every number traces down to something the owner can check** (owner, 2026-12-28): a hand calculation, a maker's figure with its link, a measurement, or a guess that says it is one. A line nobody has walked down says "not traced".
- **What the owner has already said is held:** payload, reach, a bought part. Those are inputs.

## One breakdown per domain

| Domain | The number | What it is made of | Always says |
|---|---|---|---|
| Structures | Movement at the hand, in each direction | Every link, joint, clamp and motor | Ours or bought, and the arm pose and load |
| Thermal | Temperature rise above the room, at the part closest to its limit | Winding to housing, housing across the joint to our part, our part to the air, the air's own warming | Watts, room temperature, fan on or off, steady or after how many minutes; which step the fan changes |
| Electrical | Volts lost from supply to the last motor | Each wire run (out and back), plug, motor lead and the path through each motor | The operating point, and each run's own current, which falls joint by joint |
| Motors | Watts lost at one steady operating point, or averaged over a full cycle if the load repeats | Copper (including the torque that speeds up the motor's own rotor, and field-weakening current), iron, magnets, extra loss in thin strands; gears, bearings, windage and drive listed apart | Torque (rms over the cycle if it repeats), speed, winding temperature; resistance line to line unless marked per phase; gear loss when driving and when driven back; anything not worked out is named, never shown as zero |
| Gears | Lost motion and wind-up at the output | Per stage: tooth play, tooth bending, pins and bearings, carrier, shafts, housing | As an angle at the output; play (there at no load) apart from wind-up (at a stated torque) |
| Aero | Power to fly at one condition | Lift, body and wing drag, flapping, drive losses | Speed and weight |
| CAD | Mass | Every part, screws included | Ours or bought |

These are first picks (2026-12-28); each domain's lead may change its row.

## What went wrong without it

An agent asked the owner five times for a limit on hand movement, because a page had a blank for one. It first proposed 3 mm. The motors alone account for about 4 mm, so no change to our parts could have met it. A breakdown would have shown that before anyone asked.

## Known limits

- Movement adds up only along the direction the hand really moves, because parts push in different directions. Subtracting a part's share is close, not exact; to know what removing it buys, solve again.
- Contributions to a peak don't always add up: stress and temperature at a spot can come from several causes at once. Then show what the number becomes with each cause taken away, and say that's what you did.
- Temperature steps add up only once steady; during a timed hold much of the heat is still warming the metal. Where heat splits, some to the air and some along the structure, show the split in watts, not as extra steps.
- A breakdown is only as good as its least certain line. Mark that line.
