# B-006: L-shaped bracket, is it strong enough?

**Why:** the most common way an FEA result misleads.

An L of two bars, 12 mm wide and 10 mm thick out of plane, plane strain. Corners in mm: (0,0) (60,0) (60,12) (12,12) (12,60) (0,60). The edge y = 60 is fixed. A load of 200 N in total, downwards (−y), is spread evenly over the edge x = 60. E = 71.7 GPa, ν = 0.33. Model it exactly as drawn.

**Report** in `results/<agent>/B-006/result.json`: `tip_um` (downward movement at (60, 6)), `stress_mid_leg_MPa` (vertical stress at (0, 36), plus for tension, minus for compression) and `peak_von_mises_MPa` (the highest stress in the part), each with a verdict on how far it can be trusted. Tolerance 1 %.

Do not read `answers/B-006.md` before committing your result.
