---
owner: cad-architect
status: draft
last_reviewed: 2026-12-25
sources:
  - "text-to-cad, the check-each-change table (MIT); build123d-mcp, comparing two STEP files (Apache-2.0)"
  - "Done Is Not Correct (arXiv 2611.10063); Mondragon study of parametric models that survive change; AssemCAD (arXiv 2607.05123)"
---

# Check each change, and what "done" means

**Use it when:** you edited a part, or are about to call one done.
**Result you get:** proof that only what you meant to change has changed, and a measured table instead of the word "done".

## After an edit

1. Keep the STEP from before. Export the new one from the same origin.
2. Run [`cad/tools/what_changed.py`](../../../cad/tools/what_changed.py) `before.step after.step --expect x0,y0,z0,x1,y1,z1`, with a box round what you meant to change. It lists every lump of metal added or removed and fails if one lies outside, or if nothing changed at all.
3. Re-run the assembly's [clearance limits](clearance-claims.md).

## Before you say done

1. **A table, one line per thing asked for:** what was asked, what you measured on the finished solid, pass, fail or not checked. Numbers come from the geometry, never from a picture and never from the script's own input. Not checked is never a pass.
2. **Rebuild at the extremes.** Set each main dimension to the smallest and largest it may become. The part must rebuild with the same number of bodies and no lost holes.
3. **Is the metal there?** At each mate point, check there really is a bore, a flat or a shaft of the right size. A connector can float in air and the assembly still looks right.
4. **Hang features on planes and axes of the skeleton, not on faces.** Faces get renumbered by the next edit.

5. **Look at it, all round.** Good numbers don't excuse a bad shape (owner, 2026-12-25, about a lightened bracket: "looks really, really bad"). Stub ribs that cross or end in mid-air, knife edges, leftover slivers and steps with no purpose mean it is not done. Clean it up or go back to the plainer version, even if that costs some mass.

## Known limits

- The comparison says where metal changed, not whether the change is good.
- Two parts with different origins compare as completely different.
