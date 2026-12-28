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
3. **Show what it is made of.** Biggest contributor first, **one line per part, not per type of part**. Mark which are ours to change and which are bought. The parts add up to the total; what is left over gets its own line.
4. **Name the driver.** One line, seen without digging through load cases: what drives it, the margin on the physical limit, and the riskiest area. Once for stress, once for stiffness.
5. **Show what one change buys.** One or two changes, each with its gain and its cost. Include the floor: what stays even if our parts were perfect.
6. **The owner makes a call, or doesn't.** "Keep watching" is an answer. A call is written down with its date, and can change.
7. **Go round again** at the next version, and say what moved since the last one.

## Rules

- **Never ask the owner for a performance limit up front,** and never ask him to fill a blank. "No limit set" is a normal state, not an open question.
- **Don't offer a number for a yes either.** "Is 6 mm OK?" is the same question. Show the breakdown and what a change would buy.
- **Performance gets no pass or fail** until the owner has made a call on it. Physical limits always do ([which is which](../../structures/methods/limits-before-solving.md)).
- **What the owner has already said is held:** payload, reach, a bought part. Those are inputs.

## One breakdown per domain

| Domain | The number | What it is made of | Always says |
|---|---|---|---|
| Structures | Movement at the hand, in each direction | Every link, joint, clamp and motor | Ours or bought, and the arm pose and load |
| Thermal | Temperature rise at the hottest spot | Each step from the winding to the room | Watts, and which step the fan changes |
| Electrical | Volts lost from supply to the last motor | Each wire run, plug and board | The current it was worked out at |
| Motors | Watts lost at one operating point | Copper, iron, magnets, bearings, drive | Torque and speed |
| Gears | Lost motion and wind-up at the output | Teeth, bearings, shafts, housing | The load, and play kept apart from flex |
| Aero | Power to fly at one condition | Lift, body and wing drag, flapping, drive losses | Speed and weight |
| CAD | Mass | Every part, screws included | Ours or bought |

These are first picks (2026-12-28); each domain's lead may change its row.

## What went wrong without it

An agent asked the owner five times for a limit on hand movement, because a page had a blank for one. It first proposed 3 mm. The motors alone account for about 4 mm, so no change to our parts could have met it. A breakdown would have shown that before anyone asked.

## Known limits

- Contributions to a peak don't always add up: stress and temperature at a spot can come from several causes at once. Then show what the number becomes with each cause taken away, and say that's what you did.
- A breakdown is only as good as its least certain line. Mark that line.
