---
owner: cad-architect
status: working
last_reviewed: 2026-12-29
sources:
  - whole-actuator contact FEA campaign, 2026-12-02 to 2026-12-07
  - known-answer tube, 2026-12-25 (ngsolve 6.2.2608)
---

# Structural analysis: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Micron slivers drop bodies silently

**Symptom:** a part is missing from the result, no error.
**Cause:** a ~1 µm countersink sliver makes the mesher drop the whole body.
**Workaround:** check the mesh status (body count and volumes) after every mesh; clean the sliver in the geometry truth.

## OCC defeature hangs

**Symptom:** meshing never returns on one part.
**Cause:** OpenCascade defeaturing stalls on some shafts and fillet chains.
**Workaround:** a per-part flag to skip defeaturing; mesh that part as is.

## Field files uploaded with every submit

**Symptom:** `sim submit` is slow and the run folder is huge.
**Cause:** VTUs written inside the case directory are part of the case sync.
**Workaround:** write VTUs to a sibling folder outside the case.

## Curved faces press on each other with no load

**Symptom:** contact stress at zero load, or a joint that resists turning though nothing holds it.
**Cause:** two curved faces meshed separately cut into each other by the flatness of their facets. Points near a hole's rim also find the opposite wall of the hole.
**Workaround:** start each contact point from the designed gap, never less, and drop contact pairs that lie off to the side. Check that the preload-only step shows no load where the drawing has a gap.

## Drilled holes leave an empty shell inside the solid

**Symptom:** more bodies than parts, or a drilled plate that will not mesh.
**Cause:** subtracting a blind hole and its cone tip can leave a tiny closed void.
**Workaround:** keep the outer shell only, then compare the volume with the CAD.

## Pressure in a 2-D hole pushes the wrong way

**Symptom:** every stress has the right size and the wrong sign, and the forces still balance.
**Cause:** on the edge of a 2-D hole cut in OCC, ngsolve's `specialcf.normal` points into the metal instead of out of it. Outer edges and 3-D holes are right.
**Workaround:** write the direction yourself (`(x, y)/r` on a bore), or integrate normal · radius once and check its sign. `balance(intended=...)` in [`fea_checks.py`](../../knowledge/structures/fea_checks.py) catches it on a part where the load does not cancel itself.
