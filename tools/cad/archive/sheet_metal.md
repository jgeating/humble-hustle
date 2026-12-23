# Sheet Metal Design Workflows & Best Practices

Onshape features a simultaneous, synchronized sheet metal environment showing the **folded model**, the **flat pattern**, and the **bend/cut table** side-by-side in real time.

---

## 1. Sheet Metal Creation Approaches

There are three primary ways to initiate sheet metal in Onshape:

1. **Convert Existing Solid**:
   - Model an enclosure or bracket as a simple solid block.
   - Run **Sheet Metal Model** $\rightarrow$ Convert.
   - Pick faces to exclude and select edges to turn into Bends vs Rips.
   - *Best for*: Complex shapes where visual outer envelope is known first.

2. **Extrude Thin Wall**:
   - Draw an open sketch wireframe (e.g. U-bracket or Z-flange).
   - Extrude as Sheet Metal.
   - *Best for*: Standard brackets, rails, and structural channels.

3. **Thicken Surface**:
   - Create complex surface lofts or boundaries and thicken as sheet metal.

---

## 2. Key Sheet Metal Rules & DFM Guidelines

### 1. Minimum Bend Radius ($R_{\min}$)
- Standard rule: $R_{\min} \ge 1 \times T$ (where $T$ is sheet thickness) for aluminum/mild steel; $R_{\min} \ge 1.5 \times T$ for stainless steel.
- Never use a zero inside bend radius.

### 2. Bend Relief Notches
- Wherever a flange bends adjacent to an unbent wall, a relief notch is mandatory to prevent material tearing.
- **Tear relief**: Low aesthetic finish.
- **Rectangular or Obround relief**: Standard industrial choice. Minimum relief depth = $T + R$; width = $T$.

### 3. Hole-to-Bend Minimum Clearance
- Holes too close to a bend will stretch and deform into an egg shape during press brake forming.
- **Rule of thumb**: Distance from hole edge to bend tangent line $\ge 2 \times T + R$.

---

## 3. Flat Pattern Export
- Never trace or manually recreate a flat pattern.
- In the right-hand **Sheet metal table and flat view** panel, right-click the flat pattern $\rightarrow$ **Export DXF/DWG of flat pattern**.
- Ensure export options include: Bend lines (Center line), Form features, and Outer contours on distinct CAD layers for CNC laser/waterjet cutting.
