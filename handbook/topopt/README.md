---
owner: cad-architect
status: draft
last_reviewed: 2026-12-29
sources:
  - owner, 2026-12-24: topology optimisation is its own area; 2026-12-25: a part that looks bad is not done
  - our own shoulder-bracket runs, 2026-12-18 to 2026-12-21
  - "loadpath case studies (MIT), topopt server docs (MIT), AgenticTO (arXiv 2611.04077), Sigmund et al. 2016; read 2026-12-22 and 2026-12-25, reworded"
---

# Topology optimisation

Letting a solver decide where the metal goes. **The result is a concept.** It is only as right as the loads and joints it was given, and it always gets redrawn and solved again.

## Order of work

1. **Is it worth it?** Look at [what the movement is made of](../process/methods/what-drives-it.md) first. A link that gives 5 to 10 % of the total movement has little to win.
2. **Sweep the loads over every pose.** Reach, sideways push at the tool, each joint stalled against an obstacle, payload on and off. Keep the few worst per part.
3. **List every interface** of the part: neighbour, where its load comes from, the cases (normal, misuse, one bolt missing), and what you left out. A guess is written as a guess.
4. **Hold it as it is really held.** Elastic neighbours, bearings and separate bolts, with faces that can open. Glued or rigid grips are for a quick first look only.
5. **Look at the set-up picture before you run** (loads, supports, kept metal, no-go space), and show it with the result. Automatic checks find a missing support. They don't find the wrong one. The CAD lead may run without asking (owner, 2026-12-19).
6. **Build the rival first:** a plain closed box in the same space, wall thickness tuned to the same mass or the same stiffness. The optimised shape must beat it, or the box wins.
7. **Run with the shop in the loop:** metal reachable from two opposite sides, walls thick enough for the voxel size (at least 3 across).
8. **Check the raw result on a second, finer mesh** before anyone redraws it, with its own pass or fail.
9. **Redraw as clean CAD**, then report mass, stiffness and peak stress against the optimiser's promise.
10. Run [the five checks](../structures/methods/checks-before-trusting.md) on the redrawn part.
11. **It has to look clean from every side.** Required, not a bonus: no stub ribs, slivers, knife edges, lumpy surfaces or steps with no purpose. Show the owner a picture of the redrawn part. If it doesn't look clean, use the plainer version, even if it is heavier.

## Why each one is there

| Rule | What happened without it |
|---|---|
| Sweep the poses (2) | A printed arm designed for loads in one plane: three of five links dropped below a safety factor of 1 once all poses were swept. The loads were only about 1.35 times bigger; their direction was new |
| Real joints (4) | Ours, on the optimiser's blocks, never redrawn: a bracket optimised on rigid grips was 42 g lighter than the plain one, and the real stack moved 13 % more. Optimised on elastic neighbours at the same mass, it moved 14 % less than that. Elsewhere, a motor bracket read 3.5 glued and 0.98 bolted |
| Owner checks the picture (5) | Set-up checks caught 145 of 148 faults they were written for, but only 21 of 226 that changed what the engineer meant |
| The box rival (6) | A 140 mm printed link: free-form 54 g, tuned box with one rib 42 g, same deflection limit |
| Second mesh (8) | One hook met its stress limit inside the optimiser and read about 2.5 times over it on another mesh |
| Compare after redrawing (9) | Ours: a link that promised 2.5 times the stiffness delivered 1.28. Part was the optimiser's coarse blocks; part was that the redrawn CAD closed less of the section |
| Looks clean (11) | Ours: a bracket lightened from optimiser results grew crossing ribs and pockets. The owner, 2026-12-25: "looks really, really bad". A smooth, solid-sided shape had already replaced it |

## Traps

- **Struts can be a mesh artefact.** The stiffest shapes are thin closed walls. Struts appear when the voxels are too coarse to form a wall. If it draws struts, try a closed wall in the same space. Thin walls buckle sooner, so check that too.
- **Big flat sheets: try plain thinner sheet with stiffeners first.** The optimiser does not see buckling. On one panel its struts buckled at 0.8 to 1.5 times the load, while 1.0 mm sheet with riveted stiffeners was 18 % lighter than the 1.6 mm it replaced and held 1.65 times (simulated, one case, 2026-12-27; the mesh had not settled).
- **Folded sheet: one density map per wall, constant through the thickness,** and nothing within about 10 mm of a bend. One bracket lost 12 % of its mass; its second load's safety factor fell from 3.6 to 3.2 (simulated, 2026-12-27).
- **Adding up raw energy lets the biggest load win.** Peak cases carried 58 times the energy of the everyday case, so the everyday one was ignored (2026-12-19). Divide each case by its own reference first, then test every result on all the cases.
- **Blocks that share corners are welded.** Unbolted faces then pull on each other, and a screw thinner than a block falls apart. Leave a gap outside each bolt's clamp cone; draw the screw at least 1.15 blocks in radius and lower its modulus to keep its real stiffness.
- **A mass target of the wrong size** gives a tidy shape that answers nothing. Run three or four masses and plot stiffness against mass.
- **Checking the redrawn part only on the optimiser's own blocks** hides its errors.
- **Cutter radius, holder and vise** are not in our optimiser. Run [`draw_check.py`](../../cad/dfm/tools/draw_check.py) on the redrawn part.

## Known limits

- Our runs minimise movement. Stress, buckling and fatigue are checked afterwards, not designed for.
- The numbers from other people's parts are printed plastic and simulated only. Use them for the direction, not the size.
