# DFM checklist: one part in a minute

Run it on any milled part before you call it done. Each line names the rule in [`RULES.md`](RULES.md). A "no" is a finding, not a veto: the design lead decides, and §13 of the rules lists the cheap ways round.

## Before you start: four numbers

1. **Draw axis:** the direction the cutter comes along (op 1 from one side, op 2 from the other).
2. **Stock:** the plate or bar it comes from, and the part's size along the draw axis.
3. **Deepest feature** from each side.
4. **Smallest internal radius** along the draw axis.

Fast way: `python cad/dfm/tools/draw_check.py part.step --draw z --min-r 1.6` prints the size, the face mix (floor, wall, drill, side, 3d), the sharp internal corners and the radii under the tool.

## The checklist

| ✓ | Question | Rule |
|---|---|---|
| ☐ | Every face is a floor, a wall or a drilled feature from +draw or −draw? (no "side" faces, or the reason for the extra setup written; "3d" faces listed and wanted) | S1, E3 |
| ☐ | Size along the draw axis ≤ a standard plate minus facing? Under the project's billet limit? | B1, B2 |
| ☐ | Part height + tooling fits the machine's Z daylight? | S8 |
| ☐ | Material removal ≤ 80 %? | B3 |
| ☐ | Every internal corner along the draw axis has a radius of at least the tool's radius + 0.3 mm, for the tool that reaches it? No sharp internal corners? | P1, L2 |
| ☐ | The deepest feature reachable at ≤ 4 D stick-out with the largest tool that fits? | T1, T3 |
| ☐ | Floor radii 0 or a stocked bull-nose radius, and ≤ the plan radius? | P2 |
| ☐ | Walls ≥ 1.5 structural (a small local thin spot down to 0.8 is fine), H / t ≤ 8 (≤ 15 with stepped finishing)? Floors ≥ 2? | W1–W4 |
| ☐ | ≤ 5 tools, radii from the standard set? | L1–L3 |
| ☐ | Holes: standard drill, tap and clearance sizes; depth ≤ 4 D; through where possible; 118° points; tap depth = engagement + lead + point? | H1–H7 |
| ☐ | Hole edge distance ≥ 1.5 Ø, tapped wall ≥ 1 d? | H8 |
| ☐ | Top edges chamfered, vertical edges radiused; no fillets that need a ball on hidden faces? | E1, E2, E6 |
| ☐ | Op 1 makes the face and holes op 2 locates on? Op 2 holds without clamping a thin wall? | S2, S4, S6 |
| ☐ | Tight tolerances only where they work: bearing seats, pilots, dowels? Split clamps doweled? | F1–F6 |
| ☐ | No undercuts, or only catalogue-cutter ones? | U1, U2 |
| ☐ | Each part located once per direction, nothing located twice? | H10; owner, 2026-12-24 |
| ☐ | Every part goes on and comes off in simple moves with a clear path, in a stated order? A push-and-twist lock is fine. | owner, 2026-12-24 |
| ☐ | A straight driver reaches every screw, with room to turn, after the parts before it are on? A ball-end or L key only where it unlocks a big design win, with the reason written | owner, 2026-12-24 |
| ☐ | Tube parts: machined lying down, ends per R4, clocking feature at each end? | R1–R7 |

## Report format

One table per review, most costly first. Every finding has a fix that keeps the packaging, and the cost of leaving it as it is.

**Severity** (cost to the part, on the project's own machine):

| Severity | Meaning |
|---|---|
| **blocker** | Can't be made on the machine as drawn: a sharp internal corner, a feature past the Z stack or travel, a fourth-axis feature, a stock size over the hard limit |
| **costly** | Makeable, but needs an extra setup, a special or reduced-neck tool, 3-D ball finishing, a fixture, or a long cycle |
| **polish** | Good practice: a standard size, an edge break, a through hole instead of blind, a tool fewer |

```markdown
| ID | Sev | Conf | Part | Feature (where) | Rule | Measured → limit | Fix that keeps the packaging | Cost if it stays |
|----|-----|------|------|-----------------|------|------------------|------------------------------|------------------|
| F01 | blocker | high | L1A | 4 internal corners on the cavity floor (x ±17, z 88) | P1 | R 0 → R ≥ 4.3 | R5 plan fillet, Ø8 tool | Can't be cut |
```

- **Conf:** high = measured on the exact solid; medium = sampled or inferred from the code; low = a guess about process or intent.
- **Close the loop:** after each design round, re-measure each open finding and mark it closed, open or overridden.
- **Overrides:** when the design lead keeps a feature, log the ID, the reason and the accepted cost, then stop raising it.
