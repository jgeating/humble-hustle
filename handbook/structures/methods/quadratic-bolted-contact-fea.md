---
owner: cad-architect
status: working
last_reviewed: 2026-12-19
sources:
  - multi-body bolted contact assembly FEA campaigns (2026-12-16 to 2026-12-18)
  - docs/EXTENDED_ENGINEERING_WORKFLOWS.md
  - protocol/PROTOCOL.md §5
---

# Quadratic bolted-contact assembly FEA

**Use it when:** a multi-part structural assembly with preloaded fasteners, dowels, split clamps, and unilateral frictional interfaces must be checked for whole-system stiffness, per-part deflection attribution, bolt preload retention, local bearing stress, and natural frequencies.

**Result you get:** converged quadratic (`order = 2`) displacements, base reaction residuals (`< 0.001 %`), fastener tension history across preload and external loads, unilateral gap/slip maps, exact virtual-work per-part tip deflection (`mm`), and joint-coupled modal frequencies.

## Solver stack & process isolation

1. **Pure `netgen.occ` + `NGSolve` inside one process.** Never import `OCP` (`build123d` / `cadquery`) in the same Python process as `netgen.occ`: loading two OpenCascade runtimes triggers an exit `malloc` crash (`code 134`). Run CAD export/metadata in a separate pre-step, then import STEP solids exclusively via `netgen.occ.OCCGeometry`.
2. **Strip trapped internal void shells on import.** Boolean drill-point cuts can leave tiny disconnected void shells inside a STEP solid. Before meshing, select `max(raw.shells, key=lambda s: s.mass)` and verify volume against CAD truth.
3. **Quadratic `VectorH1(order=2)` tets always.** First-order (`order = 1`) tets suffer severe shear locking in thin-walled links and tubes, over-predicting stiffness by `+40 %` to `+130 %`. Quadratic tets at `maxh ≈ 3 mm` typically converge stiffness within `~2 %`.
4. **Surface-triangle OCC distance for grips.** Pick loaded/clamped facets per surface triangle by exact OCC distance (`<= 0.3 mm`) to the mating interface tool (for an actuator output mount, use the turning output-flange disc, not the entire motor envelope). Nodal indicator functions grow grip area `+12–18 %` under mesh refinement and bias convergence.

## Low-rank Woodbury fastener coupling

Meshing 3D helical threads across `50–150` fasteners wastes millions of DOFs. Instead:

1. For each bolt $b$, integrate normalized rigid-averaging functionals over the head/nut bearing annulus $\Gamma_{\text{head}, b}$ and thread-engagement cylinder $\Gamma_{\text{thread}, b}$ along unit bolt axis $\mathbf{n}_b$.
2. Model the axial bolt spring with VDI-2230 effective stiffness $k_b = \frac{E_{\text{bolt}} A_s}{L_{\text{eff}}}$ (plus shear dowel stiffness where fitted) and initial preload $F_{0, b}$ (typically `70 %` of ISO 898-1 proof load; run a `25 % → 50 % → 70 % → 90 %` preload sweep whenever local counterbore bearing stress trades against flange lift-off).
3. Assemble the base sparse stiffness matrix $\mathbf{K}_0$ once per active-set step and apply the $N_b \times N_b$ bolt coupling via the **Sherman-Morrison-Woodbury** identity (or augmented saddle block), keeping multithreaded `sparsecholesky` (`TaskManager()`) fast up to `~2.5–3.0M` DOFs (`~60 GB` RAM on 24 threads).

## Unilateral contact stabilization

Three geometric traps corrupt curved bolted contacts unless corrected explicitly:

1. **`*ADJUST` zero-initial-overclosure (`g0_eff >= gap_nom`).** Chordal sagitta mismatch between independently meshed curved cylinders creates fake initial penetration spikes. Initialize effective gap at every quadrature point as `g0_eff = max(g0_measured, gap_nominal)` (`0.0` for touching seats, design split-gap width for open clamp splits).
2. **`on_ray` hole-rim filtering (`< 0.28 mm` lateral ray offset).** Quadrature points near bolt-hole rims can project diagonally onto the opposing hole wall, creating spurious `> 30 kN·m/rad` rotational tethers. Reject any master-to-slave ray whose lateral tangential offset exceeds `0.28 mm`.
3. **`Gradboundary` spin compensation on bonded patches.** Penalty springs tying non-coincident facets must subtract rigid patch spin via surface `Gradboundary` (or tie strictly along the facet normal on non-round flats/keyways) so rigid-body rotation produces zero artificial bending resistance.
4. **SPD secant Coulomb return-mapping.** Scale tangential stick penalty with normal foundation stiffness ($k_t = k_n / [2(1 + \nu)]$). Inside the active-set / return-mapping loop, use symmetric positive-definite secant tangential stiffness $(|\tau_{\text{stick}}| \le \mu p_n \Rightarrow k_t; \text{ slip} \Rightarrow \mu p_n / \|\Delta \mathbf{u}_t\|)$ so Cholesky factorization remains SPD.

## Post-processing & verification checks

- **Equilibrium first:** base reaction force and moment sums must match applied wrenches within `< 0.01 %` (`< 0.001 %` typical) before inspecting stress or stiffness.
- **3-grid Roache GCI:** run coarse / medium / fine quadratic grids (~`1M → 1.7M → 2.7M` DOFs) and report `GCI_fine` on both tip displacement (`< 2 %`) and `99.5th`-percentile (`vm_p99.5`) structural stress (`< 5 %`; ignore isolated single-node countersink/edge singularities).
- **Exact virtual-work deflection split:** solve one unit dummy load $\mathbf{f}_{\text{unit}}$ at the point/direction of interest alongside the physical load $\mathbf{u}$. Each body's exact `mm` contribution to tip deflection is $\delta_i = \int_{\Omega_i} \boldsymbol{\sigma}(\mathbf{u}) : \boldsymbol{\varepsilon}(\mathbf{u}_{\text{unit}}) \, d\Omega$, and each contact/bolt joint's `mm` contribution is its interface traction work — summing to `100.0 %` of total FEA deflection. Report unsensed structural/contact compliance separately from output-encoder-sensed gearbox windup and RSS backlash free-play.
- **Joint-coupled Ritz modal analysis:** combine locked-joint 3D FEA flexibility modes with joint torsional/bearing spring compliances in a reduced Ritz generalized eigenvalue solve to predict coupled first bending frequencies (`Hz`).
