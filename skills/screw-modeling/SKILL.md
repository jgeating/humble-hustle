---
name: screw-modeling
description: Model every screw, bolt, pin, insert and plunger as the real part (head, drive recess, helical thread, point, relief) and every hole as it would be made (tap drill, entry countersink, tap lead and relief, 118° drill point, engagement check). Use whenever a CAD model (build123d, OCC, Onshape FeatureScript) contains a fastener or a hole for one, in any project.
---

Owner rule (2026-11-29): "Make all your screws highly detailed... Drive style, etc. Likewise, ensure holes always
have realistic relief, 118deg bottoms, and have adequate distance to tap." A plain cylinder for a screw, or a blind hole
with a flat bottom, is a modelling error.

Code: `fasteners.py` beside this file (build123d). Import it with
`sys.path.insert(0, str(REPO / ".skills/screw-modeling"))`, with `REPO` the repository root worked out from
the caller's `__file__` (e.g. `Path(__file__).resolve().parents[n]`). Never run it in the same process as
netgen/ngsolve (two Open CASCADE builds segfault).

## Which screw to pick (owner, 2026-12-23)

- **Metric**, for every joint.
- **Structural joint** (it carries the machine's load): socket head cap screw, ISO 4762.
- **Non-structural joint** (circuit boards, covers): other heads are fine. A Torx button head is the usual one; a flat
  head is allowed.
- **Anything else needs its reason written down**, beside the screw in the model or in the parts list. A good reason is
  enough. A bought part's own screws stay as its maker made them.

## A screw

1. Pick a real catalogue part and name it in the model: standard (ISO 7380-1/-2, ISO 10642, ISO 4762, DIN 7984,
   ASME B18.6.1...), size, length, material, and the maker's part number when known.
2. Dimensions come from the tables in `fasteners.py`, each row with its source. Missing size: add a sourced row (maker's
   drawing or the standard's table). Never guess a row; the builders raise on an unknown size.
3. The model carries: head shape (dome, flange, 90°/82° cone), the drive (hex socket with a 118° drill-point bottom,
   Phillips, Torx, slot), a helical ISO 68-1 thread (60°, minor d - 1.2269 P) or the wood-screw form, a 45° point to the
   minor diameter (gimlet point for wood screws), and the unthreaded relief under the head.
4. Length is a stock length. Check the stack: head seat, clamped parts, engagement, and the tip clear of the hole bottom
   (at least 1 P above the end of full thread).

## A hole

- Tapped: tap drill per ISO 2306 (`TAP_DRILL`), 90° entry countersink to 1.1 d, full thread depth = required engagement,
  then 3 P of tap lead plus 1 P relief, then the 118° drill point. Through taps where the part allows: easier to tap and
  a path to press things out.
- Engagement minimums (`ENGAGE`, × d): steel 1.0, aluminium/brass 1.5, PA11/PA12 2.0, wood 4.0. `tapped_hole(...,
  material=)` raises when short. Thin printed walls or short printed engagement: use a heat-set insert
  (`HEAT_SET`, `HEAT_SET_FLANGED`, `heat_set_insert`, `heat_set_hole`) and model the insert; screw engagement in it
  >= 1.5 d. If the screw load would pull the insert out of its hole, use a flanged insert installed from the far side,
  so the load pulls the flange into the part (owner, 2026-11-29).
  Sink the flange a few tenths below any seating face next to it, so displaced melt cannot lift what seats there
  (owner, 2026-11-30). Lock a set screw / plunger with a jam nut; where no wrench fits, a round socket nut
  (`SOCKET_NUT`, `socket_nut`) on the far end in a counterbore.
- Clearance: ISO 273 medium (`CLEARANCE`); counterbore sized to the real head plus 0.2-0.4. Countersink: size it from the *theoretical* head diameter (cone to d: d + 2k for 90°, ISO 15065), plus 2 × the depth you want the head below the face. Sizing it from the actual (rounded-rim) dk leaves the head proud by about (theoretical − actual)/2 (RP50L 2026-12-08: Ø4.0 for an M2 ISO 7046 left it 0.2 proud; Ø4.6 sits 0.1 below).
- Shoulder screws, O-rings and O-ring glands: tables in [`data/`](data/README.md).
- Edge distance: at least 1 d of wall from a tapped hole's major diameter to any face; say where it is less.

## In assemblies

- Holes are cut at tap-drill size; the screw's thread overlapping it is the engagement. List screw/part pairs as
  intended contacts in the clash check and report thread length engaged per screw.
- Every bought fastener also goes in the bill of materials with its standard and length.
- Sections: fasteners, pins, balls and plunger bodies are not hatched (drafting convention); cut them only to show the
  hole.

## Helical-thread booleans (OCC)

A swept thread fuses only when the other body overlaps clean, non-helical regions: build the core longer than the
ridge, fuse, then trim with a cylinder; join a shank on the thread's flat end face rather than overlapping the ridge.
Check `is_valid` and `len(solids()) == 1` after every fastener build. A boolean between a screw's thread and the
tapped part often comes back empty, so a clash check cannot measure engagement: compute it from the stack instead.
Every head angle is checked against the standard (ISO 10642 90°, wood screws 82°): cone to the actual head diameter,
then a cylindrical rim, never a cone stretched to the head height.
