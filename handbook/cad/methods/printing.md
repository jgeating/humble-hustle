---
owner: cad-architect
status: draft
last_reviewed: 2026-12-24
sources:
  - owner, 2026-12-24 (start a printing page; fits come from his own test prints)
  - text-to-cad's 3D-printing page (earthtojake, MIT), which cites Hubs, Protolabs and Xometry; reworded, not copied
---

# 3D-printed parts

**Use it when:** drawing or checking a printed part.
**Result you get:** a part that prints without surprises. Every number is a general starting value until our own test print replaces it.

## Steps

1. **Pick material and print direction first.** PETG by default for shop parts. Model the part as it will print, Z up, on its largest flat face. Layers are the weak direction, so don't let the main load pull them apart.
2. **Overhangs:** 45° or steeper prints without support. Chamfer instead of leaving a flat ceiling.
3. **Walls, holes and detail,** in mm:

   | | FDM (0.4 nozzle) | SLA | SLS | MJF |
   |---|---|---|---|---|
   | Thinnest wall, joined on two sides / free | 0.8 / 0.8 | 0.5 / 1.0 | 0.8 / 1.0 | 0.7 / 1.0 |
   | Smallest hole | 1.0 | 0.8 | 1.5 | 1.0 |
   | Smallest pin | 1.0, never under the free wall | 1.0 | 1.0 | 1.0 |
   | Longest flat bridge | 5 | support | none needed | none needed |

   Printed housings start at about 3 mm ([METHOD §8](../../../cad/METHOD.md#8-quality-bar-for-agent-cad)).
4. **Holes lying flat** print unsupported to about 10 mm; wider, use a teardrop or turn the part.
5. **Screws:** a heat-set insert where a thread is short or used often ([screw-modeling](../../../skills/screw-modeling/SKILL.md)).
6. **Fits come from a test print,** per printer and material. Print a small gauge with several gaps, measure, and write the result below. Until then use about 0.3 mm on the diameter (0.15 a side) for a loose fit in FDM PETG, and say it is a guess: it is common practice, not a measurement. It does not carry over to SLA, SLS or MJF.

   | Printer | Material | Slides | Presses | Date |
   |---|---|---|---|---|
   | (none measured yet) | | | | |

## Check it worked

- The slicer shows no unsupported ceiling and no missing wall.
- Any fit used has a row in the table, or is marked as a guess.

## Known limits

- Strength across layers is not covered here: test it.
