---
owner: cad-architect
status: working
last_reviewed: 2026-12-19
sources:
  - 2-op machinable & coupled-mating topology optimization studies (2026-12-16 to 2026-12-19)
  - cad/dfm/RULES.md
  - docs/EXTENDED_ENGINEERING_WORKFLOWS.md
---

# Two-op machinable and coupled-mating topology optimization

**Use it when:** carving lightening pockets and load-carrying ribs inside a 2-operation 3-axis CNC structural bracket or link that bolts to real actuators, bearings, and adjacent links.

**Result you get:** zero-undercut world-frame `ρ = 0.5` smooth STL iso-surfaces, Op 1 (`+z`) / Op 2 (`-z`) CNC floor maps, per-part strain-energy attribution, and a multi-load-case cross-evaluation matrix showing which ribs each load case requires.

## Two-tier boundary-condition workflow (`rigid` vs `hifi`)

1. **Fast screening (`--bc-mode rigid`, `~20k–50k` hexes):** Pin the proximal mounting bosses to rigid ground and drive the distal interface as a 6-DOF rigid body. Use only for early envelope sizing (`< 2 min` per run).
2. **Coupled-mating pass (`--bc-mode hifi`, `~100k–250k` hexes):** Required whenever mating geometry exists before cutting CAD pockets.
   - **Why rigid grips mislead rib reach:** Assuming mating planet carriers, bearings, housings, and bolts are infinitely rigid gives ribs zero incentive to spread load. Concentrated rib feet overload `2–3` bolts, dishing real steel planet carriers (`> 2.5×` strain energy) and ovalizing thin hollow aluminum actuator housings (`+40 %`), which can make a "stiffer" rigid-BC design **softer than the un-lightened baseline** on real hardware.
   - **What `hifi` includes:** Multi-material element moduli `E_base(e)` across steel planet carriers (`210 GPa`), aluminum output plates (`69 GPa`), homogenized crossed-roller bearings (`~35–40 GPa`, placed at their true front axial station rather than across the hollow rear stator shell), hollow actuator housings (with true waist/keyway wall thickness and internal web), discrete steel bolts/dowels/keys, and adjacent mating links grounded at their far interfaces.

## Area-compensated voxel bolts & VDI-2230 flange tension release

On a single Cartesian hex-8 grid (`h = 1.25–2.0 mm`), adjacent parts sharing nodes weld together in 3D tension across unbolted contact faces, while sub-voxel screw shanks (`r < h`) disconnect diagonally. Fix both explicitly:

1. **Exact axial-stiffness voxel shanks:** Set voxel shank radius $r_{\text{vox}} = \max(r_s, 1.15 h)$ (where $A_s = \pi r_s^2$ is the ISO 898-1 tensile stress area), guaranteeing at least a face-connected `2×2` column at any grid alignment, and scale shank modulus to preserve exact axial stiffness $EA_s$:
   $$E_{\text{vox}} = E_{\text{steel}} \frac{A_s}{\pi r_{\text{vox}}^2}$$
   Keep `part_id` untouched inside `design` and `frozen` (updating `E_ratio` only inside `frozen` bolt holes) so bolt masks never poke undercut holes into the optimized part.
2. **`1.15 h` unbolted tension-release skin:** On the mating part's side of every bolted flange (and across open clamp split planes and cleared radial grooves), carve a `1.15 h` void skin **outside** the VDI-2230 preloaded clamp cones ($r_{\text{clamp}} \approx 1.3\text{–}1.5 \, r_{\text{head}}$) and dowel shear pads. The mating carrier/housing retains its true flexural thickness while exchanging load strictly through discrete bolts, clamp cones, and keys.
3. **5-point automatic DRC before solving:** Assert (a) one single 6-connected 3D voxel component across all parts (`0` floating islands), (b) `>= 30` cells on near support and far load patches, (c) `0` touching cells across unbolted flange centers, (d) `0` touching cells across open clamp splits away from clamp bolts, and (e) `0` undercut columns along the tool axis.

## Exact 2-op 3-axis milling projection (`column_fill`)

Unstructured tet meshes cannot enforce two-sided milling draw without ray-projection artifacts, and flat flip-plane casting traps dead mass under overhanging side rails or curved seats. On a Cartesian grid aligned with the 2-op tool axis (`k`):

1. **Contiguous-column projection:** Let `z0 = where(void_fixed, 0, max(x, solid_fixed))`, where `solid_fixed` contains `frozen` bosses/seats (excluding separate bolted caps!) and `void_fixed` is `~(design | frozen)`. Define:
   $$f = \min\Big(\text{cummax}_{+k}(z_0), \; \text{cummax}_{-k}(z_0)\Big)$$
   Every `(i, j)` column is one unbroken solid segment machinable from `+k` (Op 1) and `-k` (Op 2) with **`0` undercut columns** and **`0` hidden voids**.
2. **Ray-cast seam & volume-floor guards:** Fill any 1-voxel VTK ray-grazing parity cracks between `design.step` and `frozen.step` outside `keepout.step`, and compute `vf_floor = physical(0)[design].mean()` before Optimality Criteria bisection so target mass below a naive floor never collapses `x → 0`.
3. **Smooth CAD handoff:** Threshold at exact binary target mass, assert `count_undercut_columns == 0`, extract Marching-Cubes iso-surface in world coordinates, and apply volume-preserving Taubin smoothing (`30–40` iterations, `pass_band = 0.07–0.08`).

## Multi-case normalization, solver scaling & cross-evaluation

- **Reference-normalized multi-wrench envelope ($C_i / C_{\text{ref}, i}$):** When sustained (`1×`) and peak/stop (`3×`) load cases span `> 50×` in raw compliance (Joules), normalize each case in the master objective by its baseline reference compliance $C_{\text{ref}, i}$ computed on the exact same voxel grid (or by initial design+interface strain energy so series link flex never drowns a load case). Because fixed positive weights $\tilde{w}_i = w_i / C_{\text{ref}, i}$ are constant, self-adjoint SIMP sensitivities $\partial C_i / \partial \rho_e = -p \rho_e^{p-1}(1 - E_{\min}) \mathbf{u}_{i,e}^T \mathbf{K}_e^{(0)} \mathbf{u}_{i,e}$ remain exact (`< 0.01 %` vs finite differences).
- **Linear solver switch:** Use `TaskManager()` + direct `sparsecholesky` up to `95k` active hexes, switching automatically to `BDDC` preconditioned `CG` (`tol = 1e-6`) above `95k` hexes (`250k` hexes / `~890k` DOFs solves in `~8–25 GB` RAM). Warm-start fine `h = 1.25–1.5 mm` runs from `h = 2.0 mm` (`--init-npz`).
- **Mandatory cross-evaluation:** Score every single-load specialist, combined envelope, and candidate CAD STEP across all load cases on the same coupled-mating grid, reporting `h`-refinement drift and 100 %-additive per-part strain-energy breakdown (`np.bincount(part_id, weights=Ef * dens)`).
