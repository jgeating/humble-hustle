# Design for Manufacturing (DFM): CNC Machining Readiness

Use this scorecard and checklist to audit parts before requesting CNC milling/turning quotes or releasing to machine shops.

---

## CNC Readiness Scorecard

| Checkpoint | Requirement | Pass / Warn / Fail Rule | Action / Fix |
| :--- | :--- | :--- | :--- |
| **Internal Pocket Corners** | Avoid sharp internal vertical corners; rotating endmills cannot cut sharp corners. | Pass: $R \ge 1.2 \times \text{tool radius}$<br/>Warn: $R = \text{tool radius}$<br/>Fail: Sharp $90^\circ$ inside corner | Add corner fillet $\ge 1.5\text{ mm}$ ($1/16\text{ in}$) or dogbone / relief notch. |
| **Pocket Depth-to-Width Ratio** | Deep narrow pockets cause tool chatter and cutter deflection. | Pass: $\text{Depth} \le 3 \times \text{Width}$<br/>Warn: $3 < \text{Depth} \le 5 \times \text{Width}$<br/>Fail: $\text{Depth} > 6 \times \text{Width}$ | Shallow the pocket or split into two assembled plates. |
| **Minimum Wall Thickness** | Thin walls vibrate and warp under cutting pressure. | Pass: Aluminum $\ge 0.8\text{ mm}$; Plastic $\ge 1.5\text{ mm}$<br/>Warn: $0.5 - 0.8\text{ mm}$<br/>Fail: $< 0.5\text{ mm}$ | Increase wall thickness or add reinforcement ribs. |
| **Hole Aspect Ratio** | Drills wander if aspect ratio is too large. | Pass: $\text{Depth} \le 5 \times \text{Diameter}$<br/>Warn: $5 - 10 \times \text{Diameter}$<br/>Fail: $> 10 \times \text{Diameter}$ | Reduce depth or specify gundrilling. |
| **Standard Thread Depths** | Thread strength reaches maximum holding power at $1.5 - 2 \times D$. | Pass: $\text{Thread Depth} = 1.5 - 2 \times D$<br/>Warn: $\text{Thread Depth} > 3 \times D$<br/>Fail: Thread cut to bottom of blind hole | Provide tap drill relief clearance at bottom of blind hole. |
| **Setup & Fixturing Count** | Parts requiring machining on 6 faces require 6 setups, drastically increasing cost. | Pass: 1 to 2 setups (features accessible from top & bottom)<br/>Warn: 3 setups<br/>Fail: 5+ distinct setup orientations | Reorient features or design datum clamping flats. |

---

## Onshape Audit Workflow
1. Run **Section View** (`Shift + X`) to inspect pocket depths and bottom corner radii.
2. Check internal vertical edges with the **Measure tool** to confirm corner radii match standard endmill sizes (3mm, 4mm, 6mm / 1/8", 3/16", 1/4").
3. Inspect tapped holes created via Onshape **Hole feature** to verify thread standards (UNC/UNF or Metric ISO).
