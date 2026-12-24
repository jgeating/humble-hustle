# DFM rules: 3-axis milled aluminium parts

Design rules for parts made on a small 3-axis CNC mill, two setups (op 1, flip, op 2), mostly 6061-T6. They are good shop practice written down with numbers, so a CAD agent can design a part that is easy to machine and a reviewer can check it in minutes.

- **Each rule has** a number, why it exists, an **ideal** value, a **hard limit**, and how to check it in CAD.
- **Hard limit** means: past it, the part needs a special tool, an extra setup or a long cycle, or it can't be made on a light 3-axis machine at all.
- **Machine-specific numbers** (travel, Z daylight, spindle speed, collet size, tools on hand, vise) live in the shop's private profile, not here. Where a rule says "the shop profile", read that number there.
- **The design lead decides.** These rules advise. When packaging wins, use the cheapest way to make the part work (§13), and record the override.
- **Review against them** with [`CHECKLIST.md`](CHECKLIST.md). The script [`tools/draw_check.py`](tools/draw_check.py) checks the draw-axis rules (P1, E3, S1) on a STEP or a build123d solid.

Symbols: **D** is the tool diameter, **r** the tool radius, **L** the stick-out from the holder, **d** the nominal screw diameter, **P** the thread pitch, **H** the wall height, **t** the wall thickness.

## 1. Tool reach (T)

Deflection of an end mill grows with L³/D⁴. Going from 3×D to 4×D stick-out more than doubles the deflection (×2.4); 6×D is eight times worse than 3×D. Deflection shows up as taper on walls, chatter, poor finish and broken tools.

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| T1 | Stick-out over diameter for the tool that reaches a feature | L ≤ 3 D | 4–5 D with lighter cuts; 6–8 D only with a reduced-neck tool and finish passes | Deepest point of each feature below the op's top face, plus 2 mm clearance, divided by the largest tool that fits the feature |
| T2 | Depth of a cut on a wall | Within the standard flute length (about 2–3 D) | Deeper walls need a long-flute or reduced-neck tool (neck about 0.9–0.95 D) | Wall height against the tool's flute length |
| T3 | Feature depth against its narrowest width | Depth ≤ 3 × width | 6 × width | Section across the feature at its narrowest |
| T4 | Smallest tool on a structural feature | D ≥ 3 mm (1/8") | D ≥ 1.5 mm, depth ≤ 3 D | Smallest internal radius on the part (P1) gives the smallest tool |
| T5 | Small tools on a low-rpm spindle | Keep the smallest tool large enough to run near its proper surface speed (shop profile: max rpm) | Below that, the cycle slows and tool life drops; flag it | Tool D × π × max rpm against about 300 m/min for carbide in aluminium |

## 2. Pockets and internal corners (P)

A rotating tool leaves its own radius in every internal corner that runs along the tool axis. A tool whose radius equals the corner radius wraps 90° or more of its edge into the corner, which chatters and leaves marks. A slightly larger corner lets the toolpath arc through it.

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| P1 | Internal corner radius along the tool axis | The standard radius in L2, or larger where the part allows, for the tool the depth calls for (T1: tool r about depth / 6) | **R ≥ r + 0.3 mm** (owner, 2026-12-23, for now), for a tool that can reach the depth at ≤ 6 D. Only for corners running along the tool axis; a blend lying across it is E3. A sharp internal corner along the tool axis can't be milled at all (blocker; EDM or broaching only) | `draw_check.py` lists sharp concave edges and radii under a given tool; or measure each concave arc in plan view |
| P2 | Floor-to-wall radius | 0 (flat end mill), or equal to a stocked bull-nose corner radius (0.5, 1.0) | Any floor radius must be ≤ the plan corner radius in P1, or the corners need 3-D ball work | Measure the concave fillet between floor and wall; compare with the plan radius |
| P3 | Slot and pocket width | ≥ 1.25 D of the tool used, so the tool isn't full-slotting at depth | = D (full-width slot, one pass, worse finish and tolerance) | Narrowest width in plan |
| P4 | Pocket depth against narrowest width | ≤ 3 × width | ≤ 6 × width (T3) | Section |
| P5 | Floors on one level per pocket where possible | One or two floor heights per op | Each extra floor height is a few more passes, not a blocker | Count distinct floor heights (planes normal to the tool) |
| P6 | Windows and lightening holes | Through (no floor) where stiffness allows; corners per P1 | — | — |

## 3. A small shared tool library (L)

Every extra tool is a tool change, a holder or collet, a length offset to set, and one more thing to break. A part designed around a few tools is faster to program, cheaper to make, and easier to repeat.

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| L1 | Tools per part | ≤ 5 (roughing end mill, finishing end mill, spot or chamfer mill, one drill, one tap) | ≤ 8; more is costly | List each feature's tool; count unique tools |
| L2 | Internal radii from a fixed set | Corner radius = tool r + 0.5: Ø3 → R2, Ø4 → R2.5, Ø6 → R3.5, Ø8 → R4.5, Ø10 → R5.5, Ø12 → R6.5 (inch shops: 1/8 → R2, 1/4 → R3.5, 3/8 → R5.5, 1/2 → R7) | Odd radii (R2.7) force a smaller tool than needed | List all concave plan radii; each should come from the set |
| L3 | Use the largest radius the part allows | One large radius everywhere | — | Same list: many small radii where a large one fits is a polish finding |
| L4 | Holes from standard drills and taps | §6 tables | A non-standard diameter needs interpolation (an end mill) or a special drill | Hole diameter against the tables |
| L5 | Same tools across parts | A product shares one tool list | — | Union of all parts' tool lists |

## 4. Edges: chamfers, corner rounds, fillets (E)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| E1 | Outside edges on faces the tool looks down on (top edges) | 45° chamfer 0.3–1.0 with a chamfer mill (2.5-D) | A round on a top edge needs a corner-rounding tool of exactly that radius (R0.5, 1, 1.5, 3: stocked sizes only) or a 3-D ball pass | Outside edges between a floor-type face and a wall |
| E2 | Outside edges along the tool axis (vertical edges in plan) | Any radius, the bigger the better: it's just the contour | — | — |
| E3 | Surfaces that are not floors or walls (slopes, blends, cylinders lying across the tool axis, spheres) | None, or only where they earn it (cosmetic class-A, a weight or part-count saving) | Allowed but flagged: 3-D ball or bull-nose finishing, slow, scallops. An inside blend needs R ≥ the ball's radius | `draw_check.py` counts "3d" faces and their area |
| E4 | When ball milling is worth it | Visible cosmetic surfaces; a blend that removes a part or a setup | Cycle time ∝ area / (stepover × feed). Scallop height h = r − √(r² − (s/2)²): an Ø6 ball needs s ≈ 0.35 for h = 0.005 | Area of "3d" faces × the stepover the finish needs |
| E5 | Edge breaks everywhere | 0.2–0.5 on every sharp edge: a drawing note, model only what matters | Edges no tool can reach (inside cross holes, under undercuts) are deburred by hand: list them | — |
| E6 | Hidden surfaces (under covers, inside the product) | Plain 2.5-D shapes: flats, steps and plan radii instead of blends | — | Compare 3-D face area with what is visible in the finished product |

## 5. Walls and floors in 6061 (W)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| W1 | Minimum wall | ≥ 1.5 mm structural, ≥ 1.0 elsewhere | 0.8 mm, only as a small local thin spot (owner, 2026-12-24) | Section slices, distance between opposite faces |
| W2 | Unsupported wall height over thickness | H / t ≤ 8 | H / t ≤ 15 with stepped finishing (finish in depth steps, leave stock on the other side until last); above 15–20 not on a light machine | Wall height and thickness in section |
| W3 | Floors | ≥ 2 mm; span / thickness ≤ 30 | 1.0 mm over a small span; thin floors drum and lift when the last stock is removed | Floor thickness and the largest unsupported span |
| W4 | Ribs | Thickness ≥ 2 × the finishing tool's radial step; H / t per W2; ribs meet walls with a P1 radius | — | Same as W2 |
| W5 | Thin walls and workholding | Never clamped across in op 2; held through the part's own holes or in soft jaws that support them | — | See S6 |

## 6. Holes and threads (H)

**Metric reference** (ISO 2306 tap drills, ISO 273 medium clearance, counterbore for an ISO 4762 socket head):

| Thread | Tap drill | Clearance | Counterbore Ø × depth | Engagement in Al (1.5 d) |
|---|---|---|---|---|
| M2.5 × 0.45 | 2.05 | 2.9 | 5.0 × 2.8 | 3.8 |
| M3 × 0.5 | 2.5 | 3.4 | 6.5 × 3.4 | 4.5 |
| M4 × 0.7 | 3.3 | 4.5 | 8.0 × 4.4 | 6.0 |
| M5 × 0.8 | 4.2 | 5.5 | 10.0 × 5.4 | 7.5 |
| M6 × 1.0 | 5.0 | 6.6 | 11.0 × 6.5 | 9.0 |
| M8 × 1.25 | 6.8 | 9.0 | 15.0 × 8.6 | 12.0 |

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| H1 | Drill depth over diameter | ≤ 4 D (one pass, jobber drill) | ≤ 8 D with peck drilling; > 10 D needs a long or parabolic drill (costly) | Hole depth / hole diameter |
| H2 | Standard diameters | Tap drills and clearances from the table; other holes in 0.5 mm steps (0.1 below 3 mm) | Anything else is interpolated with an end mill (≥ the tool D) or reamed | Every hole Ø against the table |
| H3 | Thread engagement in aluminium | 1.5–2 d (more adds nothing) | < 1.5 d needs an insert (wire thread insert or key-locking) | Thread depth from the model |
| H4 | Tapped depth | Engagement + 3 P (tap lead) + 1 P relief + the drill point (0.3 × drill Ø at 118°) | With a bottoming tap or a thread mill the lead shrinks to 1–1.5 P | `screw-modeling` skill's tapped-hole builder |
| H5 | Through or blind | Through wherever the part allows: cheaper to tap, chips leave, gives a press-out path | — | — |
| H6 | Blind hole bottoms | 118° drill point | Flat bottom only where it matters (an end mill pass, or a flat-bottom drill) | Cone at the bottom of each blind hole |
| H7 | Counterbores and countersinks | Sizes from the table; 90° countersinks for ISO 10642 | Off-table sizes are fine only when the counterbore is interpolated anyway (Ø ≥ tool D) | Counterbore Ø and depth |
| H8 | Edge distance | Hole centre ≥ 1.5 × hole Ø from an edge; tapped: ≥ 1 d of wall outside the major Ø | 1 × hole Ø; a breakout is a blocker | Distance from hole axis to the nearest outside face |
| H9 | Holes in sloped or curved faces | Spot-face a flat first, or drill normal to the surface | Drilling into a slope walks the drill (costly) | Face at the hole entry is a floor-type plane |
| H10 | Dowel holes | Reamed H7, through where possible; blind depth = pin + 1 D for the reamer | Two-pin location: one round, one slotted or diamond, so the pair isn't over-constrained | — |
| H11 | Thread making | Rigid tapping M2.5–M6 if the machine supports it. Without it: through holes hand-tapped with the tap held square by the spindle (a tap guide or spring centre in the collet, spindle off), form or spiral-point taps | Thread milling needs a machine that cuts round circles: cut a test circle and compare the X and Y diameters first. Blind hand-tapped holes need the full 3 P lead | Through or blind; the thread size against the shop's thread method |
| H12 | Small threads that are assembled often | Use inserts below M4 when the joint opens more than about 10 times | — | — |

## 7. Setups and workholding (S)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| S1 | Every feature is reached from +Z or −Z of one part orientation (two ops) | All faces classify as floor, wall or drill along one axis | Features from a third direction (side holes, side bores) need a third setup (costly) or a fixture; fourth-axis features are out. Two setups is the default, held lightly (owner, 2026-12-24): an exception is fine with its reason | `draw_check.py`: "side" and "3d" faces |
| S2 | Op 1 makes what op 2 locates on | Op 1 finishes the datum face and the holes or bore op 2 locates on | — | Name the op 2 locating features on the drawing |
| S3 | Holding op 1 | Oversize stock, 3–5 mm of grip in the jaws, part top ≥ deepest feature + 2 mm above the jaws | — | Stock size against part size |
| S4 | Vise or fixture plate | Vise for blocks within the jaw opening; fixture plate (dowels + screws through the part's own holes) for plates, shells and repeat batches | — | Part's own holes that could hold it in op 2 |
| S5 | Profile parts from plate | Tabs 2–3 mm thick, 4–6 wide, on edges that don't matter, or a sacrificial skin, or bolt-down through own holes | — | — |
| S6 | Thin shells in op 2 | Bolt the open side down to a fixture plate through holes made in op 1 (split-face bolt holes work well) | Clamping a shell across its walls distorts it (costly or scrap) | — |
| S7 | Datums match function | The mating face is datum A, a bore or pin B, a second pin or flat C; machining datums are the same features | — | — |
| S8 | Z stack | Part height along the tool + holder + tool length + vise ≤ Z daylight (shop profile) | Over it: re-orient the part, split it, or shorten the feature | Part size along the tool axis |
| S9 | Repeatable for a batch | Same op 1 / op 2 fixtures for every unit; no hand-fitting | — | — |

## 8. Stock (B)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| B1 | Plate thickness | Finished thickness ≤ standard plate − 0.5 mm facing (1.0 if both faces are cut). Inch plate: 1/4, 3/8, 1/2, 5/8, 3/4, 1, 1-1/4, 1-1/2, 2, 2-1/2, 3. Metric: 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50 | A part 0.2 mm over a size needs the next size up | Part size along the tool axis against the list |
| B2 | Smallest dimension along Z | Orient so the thinnest direction is the plate thickness | — | — |
| B3 | Material removal | ≤ 80 % of the stock volume | Above about 90 %, look at plate + bolted parts, a tube or extrusion, or a smaller billet | 1 − part volume / stock volume |
| B4 | Round and tube stock | Standard OD and wall (§12) | — | — |
| B5 | Plate width and length | Leave 3–5 mm around the part for holding or tabs | — | — |

## 9. Tolerances and finish (F)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| F1 | General tolerance | ISO 2768-m (±0.1 to ±0.3 at these sizes) unless noted | Each tighter tolerance needs a reason on the drawing | Count tolerances tighter than ±0.05 |
| F2 | Bearing seats | Housing H7 (stationary outer ring) or M7/N7 when the outer ring carries the rotating load; shaft k5/j6 for a rotating inner ring; shoulders within the maker's d_a / D_a | A light 3-axis mill may not hold H7 on an interpolated bore: cut a test bore, or use a slip fit plus retaining compound | Bore Ø and the fit class in the model notes |
| F3 | Pilots and spigots that locate a bought part | Light clearance, 0.02–0.05 on diameter; lead-in chamfer | — | — |
| F4 | Threads | 6H; a thread mill gives the best control | — | — |
| F5 | Surface finish | As-milled Ra 3.2; Ra 1.6 on seal and bearing faces | Finer needs a dedicated finishing pass or another process | — |
| F6 | Split clamps | Halves aligned by two dowels or fitted bolts across the split; clamp faces cut in the same op as the bore datum | Clearance bolts alone let the halves shift by the clearance: hand fitting, and no two units alike | Dowels across the split face |
| F7 | Anodise allowance | About +0.01 per surface on type II; mask or allow for it on fits and threads | — | — |

## 10. Undercuts (U)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| U1 | Avoid undercuts | None | Only where a standard tool makes them: T-slot cutter, dovetail cutter (45° or 60°), keyseat (woodruff) cutter, lollipop cutter for back chamfers | A face whose normal points away from both op directions and that the tool can't see |
| U2 | Size undercuts to catalogue cutters | Width = a stocked cutter width; depth ≤ (cutter Ø − neck Ø) / 2 | — | — |
| U3 | Undercut for clearance only | Replace with a through feature or a split part | — | — |

## 11. Text and engraving (X)

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| X1 | Engrave, don't emboss | Recessed 0.2–0.3 with a V-engraver (60° or 90°), single-line font | Raised text means pocketing around every letter (costly) | — |
| X2 | Text height | ≥ 3 mm with a V-engraver, single-line font (the default). Outlined font with a flat end mill of diameter D: cap height ≥ 12 D regular, ≥ 9 D bold (Arial; for another font, narrowest stroke ≥ D) | Stroke narrower than the tool can't be cut | — |
| X3 | Where | On a floor-type face of an op that already exists | On a slope or curve it needs 3-D engraving | — |
| X4 | Batch marking | Laser-mark after anodising when available | — | — |

## 12. Round tube for beams (R)

Tube makes a stiff, light beam for little machining, but it is awkward to hold and a long tube can't stand up under a short-Z spindle.

| # | Rule | Ideal | Hard limit | Check in CAD |
|---|---|---|---|---|
| R1 | Standard sizes | Stock OD and wall (6061-T6 drawn or extruded tube), cut to length | — | Tube OD and wall against a supplier list |
| R2 | Holding | V-blocks, or soft jaws or a split block bored to the tube OD; a plug inside when wall / OD < 0.1 | Flat jaws on a thin tube ovalise it | — |
| R3 | Features on the tube | Machined lying down: radial holes, flats, slots, all from ±Z; spot or plunge a flat before drilling into the curve | Features at an angle around the tube need a re-clock each (one extra setup per angle) | Every tube feature's axis is radial and in one or two clock angles |
| R4 | Tube ends | Saw cut to length plus a facing pass, or leave as cut and put the precision in the end fittings | Standing the tube up to face or bore an end needs length + tooling ≤ Z daylight (shop profile) | Tube length against the profile |
| R5 | Concentric end features (bores, spigots) on the tube itself | Avoid; they need a lathe | Interpolating a bore in a standing tube end only when R4 allows | — |
| R6 | Joining fittings to the tube | Bonded (glue gap 0.1–0.2, bond length ≥ 1 × OD), pinned, split-collar clamp, or a taper; fittings machined from bar or plate carry the precision | A press fit into a tube needs lathe-grade fits on both | — |
| R7 | Clocking both ends | A flat, slot or cross-hole at each end made in one setup lying down, so the two end fittings clock together | — | — |

## 13. When packaging wins

The design lead may decide that space, stiffness or looks matter more than a rule. Then pick the cheapest way to make the part work, roughly in this order:

1. **Relax a tolerance or a radius** where it does no harm: a larger internal radius, a looser fit, a general tolerance.
2. **A longer or reduced-neck tool** for one deep feature (T1, T2), run with light finishing passes.
3. **An extra setup** for one or two side features, ideally on a simple fixture that a batch can reuse.
4. **3-D finishing** with a ball or bull-nose tool on the few surfaces that need it (E3, E4), plain 2.5-D everywhere else.
5. **Split the part** into two simpler parts, doweled and bolted, so each is a 2-op part.
6. **Print the part** (or the hidden piece of it) when it carries little load.

Record each override with its reason and the cost it accepts, in the project's design log.

## Sources

General machining practice and the standards named in the tables: ISO 2306 (tap drills), ISO 273 (clearance holes), ISO 4762 and DIN 974-1 (socket heads and counterbores), ISO 2768 (general tolerances), ISO 286 (fits). Real screws and real holes in the model: the [`screw-modeling`](../../skills/screw-modeling/SKILL.md) skill.
