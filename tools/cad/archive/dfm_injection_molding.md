# Design for Manufacturing (DFM): Plastic Injection Molding

Plastic injection molded parts require strict adherence to draft, wall uniformity, and cooling rules to prevent sink marks, warpage, and mold release failures.

---

## Injection Molding Scorecard

| Checkpoint | Target Guideline | Failure Risk | Onshape Tool to Verify |
| :--- | :--- | :--- | :--- |
| **Draft Angle** | Minimum $1.0^\circ$ per side; $1.5^\circ - 3.0^\circ$ on deep ribs; $\ge 3.0^\circ$ on textured/EDM surfaces. | Part sticks in tool, scuffing, ejector pin punching through part. | **Draft Analysis** tool (View tools dropdown). Highlight faces $< 1.0^\circ$. |
| **Nominal Wall Thickness** | Maintain uniform wall thickness across entire part ($1.5 - 3.5\text{ mm}$ typical for ABS/PC). | Differential shrinkage causing part warpage, twisting, and internal voids. | **Section View** (`Shift + X`) + **Measure tool**. |
| **Rib-to-Wall Ratio** | Rib thickness at base must be $40\% - 60\%$ of adjacent nominal wall thickness. | Sink marks on exterior class-A cosmetic surfaces opposite ribs. | Measure rib base vs nominal wall. |
| **Internal Radius Fillets** | $R_{\text{inside}} = 0.5 \times T_{\text{wall}}$; $R_{\text{outside}} = 1.5 \times T_{\text{wall}}$. Avoid sharp corners. | High molded-in stress concentrations, premature part cracking. | Fillet feature review. |
| **Boss Design** | Boss OD $= 2 \times \text{Core ID}$; connect bosses to walls with gusset ribs rather than freestanding. | Weld lines, coring defects, boss snapping under screw torque. | Hole / Extrude feature inspection. |
| **Undercuts & Parting Line** | Minimize side-actions, sliders, and lifters; align features to straight-pull parting line. | Complex mold tooling tooling cost ($5\times - 10\times$ tooling budget). | Inspect silhouette edges along pull direction. |

---

## Onshape Draft Analysis Procedure
1. Open the Part Studio containing the plastic part.
2. In the viewport tools (bottom right or view options), select **Draft analysis**.
3. Pick the Mold Pull Direction (e.g. Top Plane normal or primary mold parting vector).
4. Set minimum angle to `1.0 deg`.
5. Surfaces in green pass; red/yellow surfaces indicate negative draft or zero draft that must be repaired using the **Draft** feature.
