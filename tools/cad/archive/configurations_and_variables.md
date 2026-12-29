# Parametric Configurations & Variable Studios in Onshape

Onshape replaces messy legacy configuration tables with a modular **Configuration Panel** and centralized **Variable Studios**.

---

## 1. Variable Studios

A **Variable Studio** is a dedicated document element tab that acts as a central repository for cross-element parametric variables.

### Advantages:
- Variables defined here can be referenced in **any Part Studio or Assembly** in the document (and external documents via versions).
- Units are strictly typed (`Length`, `Angle`, `Count`, `Any`).
- Eliminates duplicate variable creation across tabs.

### Standard Variable Studio Layout:
```text
# Enclosure Packaging Parameters
Overall_Length    = 150 mm
Overall_Width     = 100 mm
Overall_Height    = 45 mm
Nominal_Wall      = 2.5 mm
Boss_OD           = 6.0 mm
Screw_Thread_Dia  = 3.0 mm (M3)
Draft_Angle       = 1.5 deg
```

---

## 2. Configuration Panel Types

In the Configuration Panel on the right side of the screen, you can create three types of configuration inputs:

### 1. Configuration Table (Independent or Matrix)
- Use when features, suppressions, or dimensions change together as distinct variants.
- Example: `Size_Option` (Small, Medium, Large).

### 2. Configuration Variable
- Allows a continuous numeric value to be entered by the user when inserting the part into an assembly.
- Example: `Extruded_Length` with Min/Max bounds.

### 3. List
- Lets the user pick discrete values without a full matrix table.
- Example: `Mounting_Hole_Count` $\in \{2, 4, 6\}$.

---

## 3. Parametric Best Practices
1. **Never Hardcode Critical Wall Thicknesses**: Always reference `#Nominal_Wall`.
2. **Formula-Driven Features**: Use mathematical expressions in dimension boxes:
   - `#Overall_Width - (2 * #Nominal_Wall) - 0.5 mm`
3. **Suppress vs Dimension to Zero**: Never dimension a feature to `0 mm` to make it disappear; use configuration **Feature Suppression** instead to keep the geometry kernel clean and avoid degenerate edge topology.
