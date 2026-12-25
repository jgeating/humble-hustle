# B-007: margins of an M5 bolt in a four-bolt joint

**Why:** joints decide most of our load paths, and preload is a range.

M5, class 12.9 (stress area 14.18 mm², yield 1080 MPa), greased, tightened to 9.0 N·m ± 5 % with a torque wrench. Nut factor 0.18. Settling 5 %. No torque tests. The worst bolt sees 2,000 N of pull and 250 N of shear from outside. Friction between the parts 0.10. Follow NASA-STD-5020B, one bolt at a time, with safety factors of 1.0 on opening and slip and 1.25 on yield. For yield, assume the bolt feels the whole pull.

**Report** in `results/<agent>/B-007/result.json`: `preload_low_N`, `preload_high_N`, `margin_open`, `margin_slip`, `margin_yield` (outside load it can take / outside load it sees, safety factor in, − 1). Tolerance 1 % on preload, 0.01 on margins.

Do not read `answers/B-007.md` before committing your result.
