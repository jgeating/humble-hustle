# Class-A Surfacing & Geometric Continuity (G0, G1, G2)

For consumer electronics, ergonomic grips, automotive parts, and organic forms, surface quality and continuity dictate aesthetics and manufacturing mold release.

---

## 1. Continuity Hierarchy

| Level | Continuity Name | Physical Meaning | Visual Artifact | Verification Tool |
| :--- | :--- | :--- | :--- | :--- |
| **G0** | **Positional** | Surfaces touch along edge, but tangents differ. | Sharp crease / line. | Inspect edge |
| **G1** | **Tangency** | Surfaces share tangent plane along boundary. | Smooth transition, but abrupt reflection highlight change. | Zebra Stripes (stripes kink) |
| **G2** | **Curvature Continuous** | Surfaces share radius of curvature along boundary. | Seamless, liquid reflection transition. | Zebra Stripes (stripes blend smoothly), Curvature Combs |
| **G3** | **Torsion / Acceleration** | Rate of change of curvature is continuous. | Ultra-refined Class-A automotive/aerospace reflection. | Curvature Combs (smooth slope) |

---

## 2. Onshape Surfacing Toolkit

### 1. Boundary Surface vs Loft vs Fill
- **Boundary Surface**: The most controllable surfacing tool in Onshape. Accepts boundary curves in direction 1 and direction 2, with explicit G0, G1, or G2 constraints on each edge boundary.
- **Loft**: Guides sections along rails; use when transitioning between cross-sectional stations.
- **Fill**: Patches n-sided holes; supports matching curvature to surrounding faces.

### 2. Guide Curve Discipline
- Keep sketch splines minimal! A 4-point or 5-point spline produces much cleaner surface math and avoids unwanted inflections compared to a 20-point interpolated spline.
- Use **Curvature Comb** in sketch mode to inspect spline acceleration before building surface patches.

---

## 3. Surface Analysis Tools in Onshape
- **Zebra Stripes** (`Shift + Z` or View cube menu): Shows light reflection bands. Discontinuous zebra lines mean G0; kinked lines mean G1; smooth flowing stripes mean G2.
- **Curvature Color Map**: Heat map displaying Gaussian or mean surface curvature to spot flat spots and sharp kinks.
- **Draft Analysis**: Validates that all surface angles exceed required injection mold release angles (e.g. $\ge 1.0^\circ$).
