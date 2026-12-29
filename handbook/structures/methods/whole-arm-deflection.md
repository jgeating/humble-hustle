---
owner: cad-architect
status: draft
last_reviewed: 2026-12-25
sources:
  - owner, 2026-12-24: an FEA view that animates load cases on the whole arm, with a chart of which structures make the tool move
  - whole-arm stiffness studies, 2026-12-23 and 2026-12-25 (seven joints, about a metre of reach; three idle tie rods found by watching the animation)
---

# What makes the tool move: splitting a whole arm's deflection

**Use it when:** someone asks how far an arm (or leg, or crane) gives at its end, or what to stiffen first.
**Result you get:** one number per load, a ranked list of what it comes from that adds up exactly, and a file the 3-D viewer animates.

## The idea

An arm is a chain, so statics alone gives the load at every joint: no stiffness is needed to find it. That has two uses.

- **Solve body by body.** Hold each body at the joint before it, load it at the joint after it: three unit forces, three unit moments, its own weight along x, y, z. Nine solves a body, small ones. Any pose and any load is then a sum.
- **Keep the motors out of the FEA.** A motor's gears and bearing are a small turn: moment / stiffness, times the lever to the tool. You can swap an estimate for a measurement later without solving anything again.

**Share of one part:** `f·u = Σ uᵀK_p u`. Twice the strain energy in part *p* under a unit load is exactly that part's share of the movement along the load. For a picture, solve once more with `K_p u` as the load: it gives the movement that strain in *p* alone causes, and those fields add up to the full one.

## Steps

1. List what carries load. Everything else (covers, fans, cables) is weight only. Weigh the model's list against the drawing's total.
2. Hold joints through the *average* movement of the bearing seat, not by gluing the seat rigid: gluing stiffens the housing.
3. Solve the nine loads per body with quadratic elements. Take the seat's rigid movement out afterwards; the spring that held it can be anything sensible.
4. Write each joint's stiffness as stiff, likely and soft, with where each came from.
5. Check (below), then write the study with `tools/viewer/cadview/structures.py`.

## Check it worked

- **The sum against the whole.** Solve the complete arm once on the same mesh with the joints as springs in it, two poses. The sum must agree within 1 %; done right it agrees to about 6 digits, so a miss of even 0.1 % is a mistake in axes, a sign or a load point.
- Bars add up to the total. Reactions equal the loads, moments included.
- **By hand:** a gear's share under an end load is force × reach² / stiffness; a tube's is the beam formula, within a few per cent.
- **Every screw, nut and rod holds the parts it should.** List it and let the run stop if one is missing. A coarse nut that no longer touches its rod gives no error: the arm only reads a little softer. Playing the arm's own weight, large, shows a loose rod at once.
- Three meshes. Tubes settle at once; clamps and housings are the last to.

## What to trust

| | |
|---|---|
| Tubes, plates | Good: within a few per cent |
| Clamps, bolted faces | Optimistic: glued faces hide 4 to 8 % of the total (tried with softer faces) |
| Motor gears, bearings | An estimate until measured, and often more than half the total. Never quote the total without its range |
| Free play | A maker's figure. A range beside the answer, never added to it: gravity usually holds the gears against one side |

## Common mistakes

- Adding free play to the bending, or drawing both as one number.
- Using the solid lump a maker's CAD file shows as the motor: it is far stiffer than the hollow housing.
- Reading "the output encoder sees it" as "it is corrected". It sees only the gears' twist, and only a loop closed on it helps. Bearing tilt and metal stay unseen.
- Drawing the movement large without the factor on the picture, or changing the factor when something is switched off: the reader then compares two scales.
- Ranking parts whose ranges overlap.
- Leaving out the plates between motor and link. They are thin, but every newton passes through them.

## What to measure first

1. One motor, housing clamped, a known torque on the output, both encoders read: gear stiffness, and free play from the jump around zero.
2. The same motor, a side load on a bar at the output, a dial gauge at two distances: bearing tilt.
3. The arm straight out, a known weight at the tool, a dial gauge under it. It checks the total, so do it last.

## Known limits

- Small movements only, and no face that opens or slips. Those need [contact](assembly-contact-fea.md).
- A closed loop (two arms on one part, a parallel linkage) is not a chain: joint loads then depend on stiffness, and the whole must be solved together.
- Still, not shaking: no vibration here.
