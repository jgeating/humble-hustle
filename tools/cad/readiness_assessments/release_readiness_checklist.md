# Production Gate Review & Release Readiness Checklist

Before approving an Onshape Release Candidate or issuing purchase orders to manufacturers, complete this sign-off audit.

---

## Sign-Off Gate Categories

### Category 1: Feature Tree & CAD Hygiene
- [ ] **No Regeneration Errors**: All feature icons in the feature tree are normal (no red errors, orange warnings, or suppressed broken sketches).
- [ ] **Meaningful Feature Names**: Key features renamed from defaults (e.g. `Main Body Revolve`, `O-Ring Groove Cut`, `PCB Mounting Bosses` instead of `Extrude 17`).
- [ ] **Sketches Fully Defined**: All sketch entities are black (fully constrained with dimensions and geometric relations); zero under-constrained blue curves.
- [ ] **Symmetric Features Centered**: Symmetry utilized around origin / default planes wherever possible.

### Category 2: Part Studios & Materials
- [ ] **Material Assigned**: Every solid part has a designated material from the material library (calculating realistic mass properties).
- [ ] **Appearance / Color Coordinated**: Aesthetic finishes and sub-assembly groupings color-coded.
- [ ] **Part Names & Numbers Assigned**: Parts renamed in the Part list; ERP part numbers populated in metadata properties.

### Category 3: Assembly & BOM
- [ ] **Interference Check**: Cleared zero unexpected interferences across full kinematic range.
- [ ] **BOM Table Populated**: Bill of Materials tab inspected; all items have Part Number, Quantity, and Description. No empty rows.
- [ ] **Real Fasteners Modelled**: Screws, inserts and their holes modelled as the real parts, not taken from Onshape Standard Content ([`screw-modeling`](../../../skills/screw-modeling/SKILL.md)).

### Category 4: 2D Drawings & Production Documentation
- [ ] **Drawing Template Compliant**: Uses authorized company `.dwt` template with up-to-date border and title block.
- [ ] **Title Block Auto-Mapped**: Part number, revision, author, title, scale, and projection angle (1st vs 3rd angle) auto-populated.
- [ ] **Critical Dimensions & Tolerances (GD&T)**: Mating fits have explicit limits (e.g. $H7/g6$ or $\pm 0.05\text{ mm}$); default block tolerances noted.
- [ ] **Finish & Surface Treatment Called Out**: Specified in drawing notes (e.g. "Anodize Type II Black, Matte Bead Blast").
- [ ] **PDF & STEP Released**: Release Candidate version created in Onshape Release Management.
