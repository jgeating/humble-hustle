---
owner: cad-viewer
status: working
last_reviewed: 2026-12-29
sources: [tools/viewer/AGENTS.md, tools/viewer/MODULES.md, tools/viewer/tests/ui.check.mjs, tools/viewer/tests/size.test.mjs]
---

# The 3D viewer: changing it without breaking it

**Use it when:** you change `tools/viewer`, put a model on a page, or build a project's 3D tab.
**Result you get:** one viewer that keeps working in every place it is used, and a page that explains a machine instead of only showing it.

How to use it: [README](../../../tools/viewer/README.md). Where each feature lives, and every trap in full: [AGENTS.md](../../../tools/viewer/AGENTS.md). Modes, areas and study files: [MODULES.md](../../../tools/viewer/MODULES.md). This page holds only the order of work and what cost the most.

## Order of work for a change

1. Read the table of uses at the top of AGENTS.md and name the ones your change can touch. A change that is right for one use has broken another more than once.
2. Reproduce the fault where the reader met it: same address, same screen size, same model. Then write the check that fails.
3. Fix it, and see that check pass. A check that never failed on the old build proves nothing.
4. Run the build, the node tests, the Python tests and the whole UI check ([commands](../../../tools/viewer/AGENTS.md#checking-a-change)). `--only` is for while you work, not for the release.
5. Look at it yourself on a real machine's model, not only the small example, in light and dark.
6. Copy `dist/cadview.js` to `site/public/cadview/cadview.js` in the same commit; release one commit with a fresh reviewer ([rules](../../../site/qa/RULES.md)).
7. Open the live page and check that it serves the file you built. Pages with their own copy of the viewer do not follow by themselves: tell their owners.

## What passes

- The UI check in real Chrome: 1280 and 2560 px, inside two frames from another address, and with the sketches server out of reach.
- Under 320 kB gzipped. Measured 2026-12-28: 318.9 kB, so the next feature must move something out, load on demand, or raise the limit with its reason in `size.test.mjs`.
- Nothing of a mode is fetched before it is opened, and nothing of it is left when it closes.
- Every button of the full viewer is there. A page with a hand-made toolbar fails, however good the model looks.

## Choices the owner has made

| Date | Choice |
|---|---|
| 2026-12-16 | Shaded with sharp edges; tangent edges off. Turning, zooming and panning act about the point under the pointer. |
| 2026-12-17 | Onshape's keys and habits come first, so using the viewer is also Onshape practice. Our own keys use only what Onshape leaves free. |
| 2026-12-17 | An actuator's output moves with the next link but is listed and hidden with its housing, so showing one link never exposes a motor's insides. Each rigid body is one group at the top level, not nested. |
| 2026-12-18 | Anything drawn on is kept for good; a picture never drawn on may be dropped. |
| 2026-12-19 | Another version loads in the background and appears in the same view, so two versions can be compared by flipping. |
| 2026-12-23 | Few controls in sight: the model fills the page, one strip of icons, the parts list closed until asked for. |
| 2026-12-25 | The viewer is a tab of its own beside a project's story, never squeezed into another page. Subassemblies are one click away, and a mode about a small part shows only that part. |
| 2026-12-25 | Show, then say: a picture or plot for each point, one line under it, tables folded away. Asked for after a first round that was mostly text. |

## What went wrong, and what it taught

Each happened on a real page. "One case" means it was seen once and fixed; the rule is our reading of it.

| Failure | Lesson | Sure |
|---|---|---|
| Sketching passed every check and was broken for its one user (2026-12-18). Checks ran at 1200 px on this computer's own address; the owner worked at 2560 px, two frames deep, over https. | Test where the reader is. Each fault a reader finds becomes a case in the UI check. | one case, four separate faults in it |
| Pages built on the bare viewer shipped without the parts list, show / hide and sections, twice (2026-12-23 and 24). | Make a page with `python -m cadview page`; it prints what the file has lost. | twice |
| Hidden parts showed through 1 mm covers (2026-12-22). Edges were pulled toward the eye by up to 0.4 % of the model's radius: 2 mm on a machine a metre long. | Never tie a depth nudge to the model's size. Now capped at 0.06 mm for edges and 0.3 mm for faces. | worked out from the code, then seen fixed; `thinWalls` holds it |
| Covers were cut open after one part was isolated and everything shown again (2026-12-16). | Clip planes come from the whole model, never from the last fit or the point being orbited. | one case |
| A drag beside the model swung it out of view (2026-12-26). The last point orbited had become the pivot. | Off the model, turn about the middle of what is shown. | reproduced, then checked |
| A mirrored part was drawn as its original (2026-12-26): same box, volume and area. | Compare corners, edges and faces before two parts share a mesh. *Changes* still misses a part swapped for its mirror image. | one case; the gap is open |
| Back changed the caption and left the camera behind (2026-12-28). A fresh page and an edited address took different paths through the code. | One path for every way of arriving. Anything new kept in the address is read there too. | reproduced; 46 moves checked |
| The release that fixed Back first lost the chosen area. Our own tests passed; the fresh reviewer found it. | The reviewer is not a formality: give them the page, not your conclusion. | one case |
| A framed viewer opened zoomed in (2026-12-17). The browser gives a frame its last address back on refresh. | Only a page of its own keeps the view in its address. | one case |
| A refreshed page ran an old viewer and misbehaved in odd ways (2026-12-17). | Load the bundle by its hash (`scripts/stamp.mjs`). Rule this out before debugging anything a reader reports. | one case |

## Building a project's 3D tab

1. Start from `python -m cadview page` and the project's own index file. What only one project needs stays with that project as a mode of its own; it moves into the viewer when a second project wants it.
2. No project, part or joint name goes in the viewer's code. This repository is public, and so are its comments, examples, commit messages and branch names.
3. Numbers come from a script that writes a study file, never typed by hand. What was not worked out is left out, never written as zero.
4. Say which version a result was solved on. A stress picture on a newer shape than the one solved must say so.
5. A mode's first screen is the answer in a picture. Check it at the first click, not after you have arranged the view.

## Known limits

- The view after closing an Explain view that opened on one area stays at whole-model distance; opening one from the menu while another area is chosen can miss its subject. Both open on 2026-12-29.
- The phone works but is not where the viewer is judged.
