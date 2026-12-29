# Design for Assembly (DFA) & Assembly Integrity Audit

An assembly audit ensures that mechanical systems are fully constrained where intended, kinematics are verified, and hardware is standardized before production.

---

## 1. Degrees of Freedom & Mate Health

In Onshape, mates operate on **Mate Connectors** rather than face-to-face constraints. This eliminates redundant math and makes mate diagnosis clean.

### Audit Checklist:
1. **Fix Exactly One Root Part**:
   - Right-click the base chassis or primary housing and select **Fix**.
   - Having zero fixed parts leaves the assembly floating in 3D space; fixing multiple parts artificially masks mate errors.
2. **Eliminate Redundant / Over-Constrained Mates**:
   - Use **Fastened Mate** for rigid joints instead of combining 3 planar mates.
   - For rotational shafts, use a single **Revolute Mate** rather than separate concentric and coincident mates.
3. **Check Degrees of Freedom (DOF)**:
   - Click and drag components in the viewport to verify motion envelope.
   - Use **Mate limits** to bound slider and revolute travel to physical stops.
4. **Collision & Interference Detection**:
   - In the assembly, select **Interference detection** (under the measure tool).
   - Verify that interference volume is $0.0\text{ mm}^3$ across all moving positions (except intentional press fits or thread engagements).

---

## 2. Fastener & Hardware Standardization

Standardizing fasteners reduces assembly tool swaps and BOM procurement complexity:

| Check | Standard Practice | Red Flag / Risk |
| :--- | :--- | :--- |
| **Thread Metric/Imperial Mix** | Standardize 100% on either Metric (ISO) or Imperial (UNC/UNF). | Mixed fasteners causing cross-threading during field service. |
| **Drive Type** | Standardize on Torx (Star) or Hex Socket Head. | Mixing Phillips, Slotted, and Hex drives requiring multiple assembly drivers. |
| **Diameter Variety** | Minimize thread sizes (e.g. limit to M3 and M5 across an entire device). | 8 different screw diameters requiring separate bins and operator confusion. |
| **Thread Engagement** | Steel into Aluminum $\ge 1.5 \times D$; Steel into Plastic $\ge 2.0 \times D$. | Stripped threads during torque assembly. |
