---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources: [owner feedback 2026-11-14 to 2026-12-15, pcba/PROCESS.md, pcba/starter/, tools/pcba/, knowledge/pcba/]
---

# Circuit boards

KiCad design as code, DRC, blind review, BOM/CPL lint, JLCPCB ordering.

## Best current method

The whole process, phase by phase with its gates (intent → concept → detailed design → release and order), is [`pcba/PROCESS.md`](../../pcba/PROCESS.md). The rules that matter most:

1. **Design intent is code.** Every pin's net with its datasheet page in `design_spec.py`; schematic and board are generated from it; fixes go into the intent, never into KiCad. Pinouts and part numbers come from datasheets and the fab's parts API, never from memory.
2. **The owner steers from one hub page per board,** regenerated from the design files on every change, from day one.
3. **Every checker is proven by planted faults it must catch** ([starter `seed_faults.py`](../../pcba/starter/README.md)).
4. **The fab decides the board.** Thickness, layer count and copper weight come from what JLCPCB builds as a standard stackup (quote tool, "Specify Stackup: Yes"); equal options, the thinner wins ([stackup choice](methods/stackup-choice.md)).
5. **Clean DRC means zero warnings.** Every warning is a finding: fix it or put it to the owner. Clean ERC/DRC still isn't "correct": it never looks at current, 3-D models or the fab's part numbering, so run the [current check](methods/current-path-check.md), a model-on-pads check and a placement-file check beside it.
6. **Human-readable drawings.** Schematics with real wires per function, labels only for rails and links between blocks ([schematic redraw](methods/schematic-redraw.md)); silkscreen complete and legible from the top; layer pictures toggle through every layer with vias labelled ([layer views](methods/layer-views.md)).
7. **Blind, calibrated review.** Package A is real, package B carries 5-7 planted faults; reviewers see only the connection table, value-free notes and datasheets; below 80 % on B a clean bill doesn't count. Review the layout as well as the circuit, and treat the reviewer's "not checked" list as open findings. Every finding ends FIXED, REJECTED (with datasheet page) or OWNER ([methodology](../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md) §2).
8. **The owner looks first.** Schematic, Gerber and 3-D views go to the owner before any outside review.
9. **Order day:** the export refuses unless every check passes; `bom_lint.py` on BOM and CPL; pin-1 pictures and every diode against the fab's own footprint; release hashed and tagged; the quote tool is the truth on cost; "Do not confirm automatically"; then record what the fab said ([JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).

## Methods

- [Stackup choice](methods/stackup-choice.md): picking thickness, layers and copper from what the fab builds.
- [Schematic redraw](methods/schematic-redraw.md): readable schematics with a review gate that catches drawing faults.
- [Layer views](methods/layer-views.md): one picture holding every layer, vias labelled.
- [Current check](methods/current-path-check.md): every power path solved on the real copper.
- [Changing a routed board](methods/changing-a-routed-board.md): new connections in, good copper untouched.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`pcba/README.md`](../../pcba/README.md): front page of the PCBA folder (process, visual guide `index.html`, starter kit, per-board review hubs).
- [`pcba/PROCESS.md`](../../pcba/PROCESS.md): the process in two loops and four phases, gates, cost per phase, boards built so far and their review findings. Read before starting any board.
- [`pcba/starter/`](../../pcba/starter/README.md): a working kit of the process on a small example board (`design_spec.py`, `check.py`, `seed_faults.py`, `make_review.py`, `build_hub.py`, plus [`AGENT.md`](../../pcba/starter/AGENT.md) for the agent and [`CHECKLIST.md`](../../pcba/starter/CHECKLIST.md) for the owner). Copy it to start a new board.
- [`pcba/starter/REVIEWER_PROMPT.md`](../../pcba/starter/REVIEWER_PROMPT.md): the blind reviewer's prompt. Use it for package A/B reviews.
- [`tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md`](../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md): the adversarial review system in depth, physical traps (connector polarity vs footprint, pulse energy, hysteresis, backfeed, MPN verification), copper IR-drop FEM, release checklist. Read before a detailed-design review round or any power board.
- [`tools/pcba/JLCPCB_MANUFACTURABILITY.md`](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md): living record of what the fab builds, by evidence tier (order, quote, public page, our rule). Read before choosing a stackup, copper or drill; add to it after every quote and order.
- [`knowledge/pcba/`](../../knowledge/pcba/): `bom_lint.py`, `lint_placement.py`, `lint_identity.py`, `jlc_parts.py`, `kicad_fp.py` with tests. Run on order day.
- [`knowledge/LESSONS.md`](../../knowledge/LESSONS.md): lessons each tied to the test that enforces it (several PCBA ones). Read when adding a check.
- [`tools/pcba/README.md`](../../tools/pcba/README.md): planned layout for shared KiCad libraries, stackup templates and DRC runners. Stale: those folders do not exist yet.
