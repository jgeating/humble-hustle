---
owner: cad-architect
status: working
last_reviewed: 2026-12-19
sources:
  - whole-actuator & multi-body contact FEA and voxel top-opt campaigns, 2026-12-02 to 2026-12-19
---

# Structural analysis: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Dual OpenCascade crash (`OCP` + `netgen.occ` exit `134`)

**Symptom:** Python aborts at process exit (or mid-mesh) with `malloc` error / exit code `134`.
**Cause:** Importing `build123d` / `OCP` and `netgen.occ` (`ngsolve`) in the same process loads two incompatible OpenCascade heaps.
**Workaround:** Pre-export STEPs or `.npz` voxel caches in a pure `build123d` subprocess (`--voxelize-only`), then run `netgen.occ` + `ngsolve` in a clean process with zero `OCP` imports.

## Curved-facet sagitta & hole-rim contact tethers

**Symptom:** Artificial press-fit stress spikes at `0` external load, or `> 30 kN·m/rad` phantom rotational stiffness across an unbonded flange.
**Cause:** Independent curved surface triangulations interpenetrate by chordal sagitta, and quadrature points near bolt-hole rims project diagonally onto opposing hole walls.
**Workaround:** Apply `*ADJUST` zero-initial-overclosure (`g0_eff = max(g0_raw, gap_nom)`), filter contact rays with `on_ray` lateral offset `< 0.28 mm`, and add `Gradboundary` spin compensation on penalty-bonded patches.

## Merged-voxel flange welding & sub-voxel bolt severing

**Symptom:** Coupled voxel top-opt refuses to spread ribs to the bolt circle (or fails with singular stiffness on `M2–M4` screws at `h = 1.5–2.0 mm`).
**Cause:** Shared hex nodes weld unbolted flange centers in 3D tension, while `r < h` bolt cylinders disconnect diagonally across grid cells. Also, overwriting `part_id` inside `frozen` bolt holes creates spurious undercut flags, and VTK `select_interior_points` can drop 1-voxel rays on exact boolean `design`/`frozen` seams.
**Workaround:** Carve a `1.15 h` tension-release gap outside VDI-2230 bolt clamp cones on the mating side; set $r_{\text{vox}} = \max(r_s, 1.15 h)$ with area-scaled modulus $E_{\text{vox}} = E_{\text{steel}} A_s / (\pi r_{\text{vox}}^2)$; keep `part_id` intact inside `frozen` while scaling `E_ratio`; and heal 1-voxel `design`/`frozen` seam cracks outside `keepout`.

## Trapped internal drill-cone void shells in STEP exports

**Symptom:** Unexpected multi-shell body count or meshing failure on drilled plates.
**Cause:** Boolean subtraction of blind tap drills and cone tips leaves tiny microscopic void shells trapped inside the solid.
**Workaround:** Extract the outer solid via `max(raw.shells, key=lambda s: s.mass)` on import and check volume against CAD.

## Micron slivers drop bodies silently

**Symptom:** A part is missing from the result, no error.
**Cause:** A ~1 µm countersink sliver makes the mesher drop the whole body.
**Workaround:** Check the mesh status (body count and volumes) after every mesh; clean the sliver in the geometry truth.

## OCC defeature hangs

**Symptom:** Meshing never returns on one part.
**Cause:** OpenCascade defeaturing stalls on some shafts and fillet chains.
**Workaround:** A per-part flag to skip defeaturing; mesh that part as is.

## Field files uploaded with every submit

**Symptom:** `sim submit` is slow and the run folder is huge.
**Cause:** VTUs written inside the case directory are part of the case sync.
**Workaround:** Write VTUs to a sibling folder outside the case.
