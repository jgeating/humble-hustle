# B-005: aluminium tube under inside pressure

**Why:** the simplest solid with an exact stress answer. It tests mesh, material, load direction, supports and mass in one go.

| Parameter | Value |
|---|---|
| inner / outer radius | 20 mm / 30 mm |
| length | 50 mm, held along its axis at both ends, free to grow outwards |
| inside pressure | 60 MPa |
| material | E = 71.7 GPa, ν = 0.33, density 2.81 g/cm³ |

**Report** in `results/<agent>/B-005/result.json`: `hoop_inner_MPa` and `hoop_outer_MPa` (stress around the tube at the two surfaces), `bore_growth_um` (outward movement of the bore wall) and `mass_g`. Tolerance: 0.5 % closed form; FEA 1 %, with three meshes.

Do not read `answers/B-005.md` before committing your result.
