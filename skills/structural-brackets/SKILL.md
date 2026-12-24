---
name: structural-brackets
description: Design load-bearing brackets, cradles, clamps and links so they are stiff for their weight and makeable - wide wheelbase, a fastener under every wall, deep closed sections, ribs that end on something, cutter-sized fillets. Use whenever a CAD model (build123d, Onshape, Fusion) gets a new or changed structural part between two interfaces, before showing it to the owner, and when the owner says "structurally efficient", "wheelbase", "load flow", "ribs", "webs" or "section".
---

Owner rule (2026-12-18, a robot-arm shoulder): "much more structurally efficient and better wheelbase/load flow... Wide wheel
bases, thoughtful ribs, well utilized webs, and maximizing section moment of area as much as possible... Good rib
design, dfm'ed fillets." A thin plate on edge with a lug, between two wide interfaces, is a design error even when it
passes the clash check.

## Before any geometry

0. Fix the tool directions. Default (owner, 2026-12-18): a two-setup 3-axis part, cut from the two sides along the
   direction the mounting bolts go in. Every wall, rib and pocket is then a wall along that axis on a floor; say so
   in the docstring. A third direction needs a
   reason worth the setup, written down (owner, 2026-12-24: the default is held lightly).
1. Name the loads at the part: forces and moments, each direction, at the design factor (e.g. 3 x actuator peak).
2. Mark where load enters and where it leaves (seats, bolt circles). Draw the straight lines between them. Material
   goes on those lines; anything off them needs a reason.
3. Offer the owner 3-5 whole shapes on the same interfaces, side by side, each with the numbers below, and let him
   rate them. Record his ratings and reasons in the project's `bracket_ratings.md` (one row per candidate sheet); they are the
   taste the next agent uses. Read that file before drawing.

## Rules

- **Flush faces.** Put the part's working face tangent to the neighbouring cylinder or flush with the neighbouring
  face, and taper away from it. Move the kinematic axis with a spacer if that is what it takes.
- **Floor, walls, ribs.** The machined-fitting form: a thin floor on the bolt circle, a wall just outside the bolts,
  ribs across it under each seat, bolt heads on the floor beside the ribs. Not a block with a hole in it.
- **Wheelbase.** Grip each interface over its full usable width in both directions. Use the whole bolt circle and the
  whole seat length (both bands of a housing, not one groove). Tilt stiffness goes with wheelbase squared.
- **A fastener under every wall.** Every bolt sits directly under a wall, rib or boss that carries its load upward.
  A bolt in the middle of a bare plate bends the plate.
- **No joints in the load path** when one part can do it. Each bolted joint costs stiffness and tolerance.
- **Depth first.** Put material at the edge of the allowed envelope. Prefer closed cells (tube, box) for twist.
  Thin walls far apart beat a thick wall in the middle, until the walls reach the floor (1.5 mm structural).
- **Ribs.** Thickness 0.6-1.0 x the wall they stiffen; height up to 5 x their thickness; run along the load line; both
  ends land on a wall, boss or fastener. Never end a rib in the middle of a panel.
- **Webs.** A web joins two flanges and carries shear. Lighten it only near the neutral axis, with round or filleted
  openings, and leave a full web between any two fasteners that share load.
- **Fillets by cutter.** Every inside corner is at least the radius of a cutter on the shop list plus 0.3 mm: 3.3 (6 mm),
  4.3 (8 mm), 6.3 (12 mm). Pocket depth up to 4 x cutter diameter (3 x preferred). Outside edges 0.5 chamfer.
  State the tool direction for every pocket; no undercuts for a 3-axis mill.
- **Lightening comes last**, where the section numbers say material is idle. Compare the candidates' numbers first;
  a cored part can be heavier and weaker than a plain one.

## Numbers every bracket build prints

Mass; parts and bolted joints between the two interfaces; mill setups; wheelbase at each interface (mm, both
directions); and section properties at the weakest cut from `section_check.section(solid, origin, normal)`: area and
the two bending second moments and the polar one. Report them as ratios to the previous design. Section numbers rank
shapes; they are not stiffness. Stiffness and stress claims need FEA (structures lead).

## Worked case (2026-12-18)

A shoulder bracket holding one rotary actuator across the output of another. Five candidates cut along the held
actuator's bore were all rejected ("Not really any of these"): wrong tool direction, no flush face, blocky. The accepted
direction: one part cut from two sides along the bolt axis; a thin floor on the bolt circle, a round wall just outside
the bolts, a thin half pipe under the held body, a front bulkhead flush and tangent to the output, a rear rib, a rake
down to the foot; every rib and rail on one outline (a round about the held axis, tangent to the foot), so no bolt ears
stick out. Clamp: two bolts inside the held body's waist groove, keys for the torque.
