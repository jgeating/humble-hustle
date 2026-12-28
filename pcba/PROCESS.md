# How we make PCBAs

One owner, three AI agents (Claude, Gemini, ChatGPT), KiCad 9, JLCPCB. Three boards so far. Page: [`index.html`](index.html).

## Two loops, four phases

| | 1. Intent | 2. Concept | 3. Detailed design | 4. Release + order |
|---|---|---|---|---|
| **The hub** (owner's loop) | Brief, envelope, decisions, open questions | Schematic, layers, 3D every check-in; owner comments | Findings, sim plots, open items for the owner | Release record, quote, pin-1 check, user guide |
| **The process** (agents' loop) | Datasheets archived, pin-map check, early quote | Author + checker + planted faults + one critic | 4–8 blind reviewers, Gemini + ChatGPT, SPICE, copper FEM | BOM/CPL lint, hashes, quote tool, fab review |
| **Gate** | Owner agrees the brief | Owner happy with the architecture | No open blocker or major | Owner's go in writing; placement confirmed by hand |
| **Cost** | Minutes | Minutes per change | Hours per round | Real money |

- **The hub** is one owner-facing page per board, kept from day one and regenerated from the design files on
  every change. The owner steers by reading it, not files or chat.
- **The process** gets more rigorous and more expensive as the design settles, because a missed fault costs
  more the closer the board is to the fab.

## Rules that hold in every phase

- Design intent is code (`design_spec.py`): every pin's net with its datasheet page. Schematic and board are
  generated from it; fixes go into the intent, never into KiCad.
- Pinouts and part numbers come from datasheets and JLC's API, never from memory.
- Every checker is proven by planted faults it must catch.
- Every review finding ends FIXED (commit), REJECTED (datasheet page) or OWNER (to the hub).

## Use it yourself

[`starter/`](starter/) is a small, working copy of this process with an example board: `design_spec.py`, `check.py`,
`seed_faults.py`, `make_review.py`, `build_hub.py`, plus `AGENT.md` (the phases and rules for an AI agent) and
`CHECKLIST.md` (the gates for you). Two ways in:

1. **Hand it to an AI agent.** In an empty folder, start Claude Code (or similar) and paste the prompt from the
   page's *Get started* tab. It fetches the kit, follows `AGENT.md`, interviews you for the brief and keeps
   `hub/index.html` up to date for you.
2. **Run it yourself.** `cd pcba/starter`, then `python3 check.py`, `seed_faults.py`, `make_review.py`,
   `build_hub.py`; replace the example parts with yours.

## Phase 3 in one paragraph: calibrated blind review

Package A is the real design; package B hides 5–7 planted faults no automated check can see. Reviewers get
only the connection table, design notes (no values) and datasheets, derive every threshold before reading the
notes, and aren't told B exists. Below 80 % on B, a reviewer's clean bill doesn't count. Found so far: knob
5/5; an earlier robot-controller design 19/20 (missed LAN8742A TXP/TXN swapped). Traps and maths:
[`tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md`](../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md).

## Phase 4 in one paragraph: order day at JLCPCB

The export refuses unless every check passes. [`bom_lint.py`](../knowledge/pcba/bom_lint.py) checks BOM and CPL
against the schematic and JLC's data; every placed part gets a pin-1 picture against JLC's footprint; the
release is hashed and tagged. At the order form: read the quote tool (it, not our cost model, is the truth),
"Specify Stackup: Yes", "Do not confirm automatically", walk the placement preview, watch the inbox for a day.
Facts by evidence tier: [`tools/pcba/JLCPCB_MANUFACTURABILITY.md`](../tools/pcba/JLCPCB_MANUFACTURABILITY.md).

## Boards

| Board | Status | What review found | Hub |
|---|---|---|---|
| Lamp knob rev E: STM32G431 + AS5047P, 4 layers, 49 parts | Built, has worked flawlessly (Josh, 28 Dec). Ordered 10 Oct, shipped 17 Oct, no JLC questions | Debug TX/RX crossed; polyfuse at its limit | [Review viewer](hubs/knob-review.html) |
| Penny RCB3-CR: STM32H723 + ESP32-C6, 6 layers, 283 parts | Working: runs Penny, everything on it worked flawlessly (Josh, 28 Dec). Ordered 15 Nov ($518 for 5), shipped 27 Nov | TVS breaking down at 56 V regen; 32 V fuse on 50 V; 13+ wrong LCSC numbers | [Overview](hubs/rcb3-overview.html), [open items](hubs/rcb3-open-items.html), [owner review](hubs/rcb3-owner-review.html), [full review](hubs/rcb3-full-review.html) |
| Mocap node: STM32G474 + LSM6DSV16X, 4 layers, 66 parts | Ordered 22 Dec, not yet built | Motion sensor turned 180° in the assembly file; vias under its pads | – |
| Penny PMB1: 12S, 150 A power board with STM32G474, 4 layers, 360 parts | In review, not ordered | Main-switch solder pads 1.6 mm out of place; a transistor that shorted the battery at every power-off; overload timer 70× too slow | – |
| Penny PMB, the first version: 12S–14S, 80 A | Stopped by blind review, Oct | 7 blockers: E-stop defeated by backfeed, outputs reversed, resistors 9–12× over rating | [Review hub](hubs/pmb.html) |

Bring-up: both boards built so far, RCB3 and the lamp knob, have worked flawlessly (Josh, 28 Dec).

## Lessons

1. Clean ERC/DRC ≠ correct. 2. Self-verified isn't verified (PMB). 3. Parse connector polarity from the
footprint. 4. No part numbers from memory. 5. Critics plant faults the author didn't imagine. 6. Scope waivers
by severity. 7. The fab's quote tool decides cost. 8. Mark polarity for the assembler. Each, with the test that
guards it: [`knowledge/LESSONS.md`](../knowledge/LESSONS.md).
