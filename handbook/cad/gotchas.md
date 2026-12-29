---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources: [skills/screw-modeling/SKILL.md, owner feedback 2026-12-15]
---

# CAD: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Two Open CASCADE builds in one process

**Symptom:** segfault when a script imports build123d/OCP and netgen/ngsolve together.
**Cause:** each ships its own Open CASCADE.
**Workaround:** run geometry and meshing/solving in separate processes; hand over STEP or BREP files. ([screw-modeling](../../skills/screw-modeling/SKILL.md))

## Helical thread booleans come back empty

**Symptom:** fusing a swept thread to a core, or clashing screw against tapped part, returns nothing or an invalid solid.
**Cause:** the boolean meets the helical ridge surface.
**Workaround:** build the core longer than the ridge, fuse, trim with a cylinder; check `is_valid` and one solid; compute thread engagement from the stack, not from the clash. ([screw-modeling](../../skills/screw-modeling/SKILL.md))

## Countersink sized from the catalogue head diameter

**Symptom:** a flat-head screw sits proud by about 0.2 mm.
**Cause:** the real head has a rounded rim, smaller than the theoretical cone diameter.
**Workaround:** size the countersink from the theoretical head diameter (ISO 15065) plus 2 × the wanted recess.

## Creation order leaks into the tree

**Symptom:** the owner opens the document and finds L2 above L0, MC 2 above MC 1, folders scattered.
**Cause:** CAD tools list in creation order by default.
**Workaround:** reorder right after creating; zero-padded or numbered names (L0, L1; J1…Jn) so sorting matches. ([handover hygiene](methods/handover-hygiene.md))

## build123d fillet on several edges fails as a set

**Symptom:** `fillet(edges, r)` raises "try a smaller value" though each edge takes that radius alone.
**Cause:** OCC builds all the blends together; one awkward edge (tangent or near-degenerate) fails the whole set.
**Workaround:** fillet edges one at a time, picked by their centre, and report any that refuse; if one is degenerate, change the geometry (widen the rib) rather than shrink the radius.

## `.intersect()` volume reads None; overlap checks pass silently

**Symptom:** a clash check reports no overlap between parts that plainly collide.
**Cause:** `a.intersect(b)` can return a ShapeList whose `.volume` is None, read as zero.
**Workaround:** use `a & b` and treat None as 0; assert that a part clashes with itself as a check on the check.

## Threaded screws make clash volumes meaningless

**Symptom:** a screw shows hundreds of thousands of mm³ of overlap with a housing it clearly misses.
**Cause:** booleans against helical threads go wrong (see "Helical thread booleans" above).
**Workaround:** clash-check plain stand-ins (head cylinder + shank at major diameter); expected overlap with the tapped part is π (d² - tap drill²)/4 × engagement.

## A list of the worst overlaps is not a clash check

**Symptom:** the check says clean, and a real clash turns up later.
**Cause:** the verdict was read from the 60 deepest overlaps. Known, allowed ones filled the list (one case, 2026-12-29).
**Workaround:** judge every pair on its own. A pair the solid kernel can't answer in time is unknown: measure it on meshes, and list it.

## A thickness variable that moves the wrong face opens a gap

**Symptom:** thinner sheet looks much weaker than it should, or a load path vanishes.
**Cause:** the sheet is drawn from its outside face, so a thinner one stops short of its neighbours (0.2 mm of air in one case, 2026-12-27). The picture looks right and the strength run finishes.
**Workaround:** fix the face that touches the neighbours and let the other one move. After any thickness change, check that joined parts still touch.

## Parallel runs that export to one file name read each other's geometry

**Workaround:** put a tag for the run in every file it writes, STEP included.

## The redrawn part is not in the assembly

**Symptom:** a strength number does not move after a redesign.
**Cause:** the project carried several copies, and all still held the old file (one case, 2026-12-29: 14 copies, byte for byte the old part).
**Workaround:** compare checksums, or volume and box, of the part inside the exported assembly with the file that was solved.

## A camera looking straight down an axis renders nothing

**Symptom:** an orthographic view along exactly (0, 0, -1) fails with NaN in the camera's right vector.
**Cause:** the up vector is parallel to the view direction.
**Workaround:** tilt the view by a few hundredths, e.g. (0.02, -0.03, -1).
