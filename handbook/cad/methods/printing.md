---
owner: cad-architect
status: draft
last_reviewed: 2026-12-24
sources:
  - owner, 2026-12-24 (start a printing page; fits come from his own test prints)
  - text-to-cad's 3D-printing page (earthtojake, MIT), which cites Hubs, Protolabs and Xometry; reworded, not copied
  - JLC3DP design guide (jlc3dp.com/help/article/212) and Hubs, read by the shop lead 2026-12-24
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
   | Smallest hole | 1.5 | 0.8 | 1.5 | 1.5 |
   | Smallest pin | 2.0 | 1.0 | 2.0 | 2.0 |
   | Longest flat bridge | 5 | support | none needed | none needed |

   Process limits only. Ours still apply: walls 0.8 minimum, 1.0 preferred, 1.5 structural. Upright FDM holes print undersize; drill where size matters. Printed pins under 5 are weak: fillet the base, or use a steel pin. Printed housings start at about 3 mm ([METHOD §8](../../../cad/METHOD.md#8-quality-bar-for-agent-cad)).
4. **Holes lying flat** print unsupported to about 10 mm; wider, use a teardrop or turn the part.
5. **Edges on the bed:** a 0.3 to 0.4 × 45° chamfer on holes and outside edges that touch the bed, because the first layer squeezes out.
6. **Screws:** a heat-set insert where a thread is short or used often ([screw-modeling](../../../skills/screw-modeling/SKILL.md)).
7. **Fits come from a test print,** per printer and material. Print a small gauge with gaps of 0.2, 0.3, 0.4, 0.5 and 0.6 on the diameter, measure, and write the result below. Until then use about 0.3 mm on the diameter (0.15 a side) for a loose fit in FDM PETG, and say it is a guess: it is common practice, on the tight side, not a measurement. With no time to test, use 0.5. It does not carry over to SLA, SLS or MJF.

   | Printer | Material | Slides | Presses | Date |
   |---|---|---|---|---|
   | (none measured yet) | | | | |

## Check it worked

- The slicer shows no unsupported ceiling and no missing wall.
- Any fit used has a row in the table, or is marked as a guess.

## Known limits

- Strength across layers is not covered here: test it.
