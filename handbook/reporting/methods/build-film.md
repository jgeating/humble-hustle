---
owner: communications
status: working
last_reviewed: 2026-12-29
sources:
  - two build films of one robot (175.9 s and 102 s, one unbroken camera move each), live on its project pages since 2026-12
  - owner's two rounds of storyboard corrections, 2026-12-27
---

# Build film: a machine assembling itself

**Use it when:** a video has to explain how a machine goes together or works inside, from its CAD.
**Result you get:** one take, on the real parts, that can be corrected without starting over.

Evidence: one robot, two films. The order of work below is what the corrections taught; the second film has not yet been rendered with its section scenes.

## Steps

1. **Storyboard in stills until the owner says render** (owner, 2026-12-27). About eight frames, one per claim, at final quality. The full film took about 3.5 hours of rendering on one RTX 3090.
2. **Keep all timing in one small file** (hold seconds, speed between stops). Camera, parts and callouts read it. A new scene takes its seconds from other holds: the film stays the same length unless the owner asks for longer.
3. **Draw callouts after rendering,** from points the renderer saved per frame. Wording then changes without a render.
4. **Bring in the real part before the first storyboard.** Look up what each bought part is (bearing type, connector sides, track shape) in its drawing or in teardown photos. Stand-in blocks get noticed first.
5. **Cut the machine open where the mechanism is hidden.** A quarter cut shows a turning part and still leaves the body around it in view.
6. **Show flow along its true path:** air from outside, through the inlet, across the part and out; current through each contact in series, with only the wires that exist.
7. **Write on the frame what is solved, drawn or slowed.** Example: air paths from a solved run, the stretch inside the fan drawn by hand, motion slowed 18 times.
8. **Before the full render,** render every tenth frame small and watch it. Stills do not show a part passing through another or a camera that jerks.
9. **Render in halves that skip finished frames,** so a stopped job resumes. Changing one hold shifts every later frame number.

## Check it worked

- Each storyboard frame against the CAD and the part's drawing: right part, right side up, nothing crossing.
- With the callouts covered, a newcomer can say what each scene shows.
- The film's page says what is real and what is not on the machine yet.

## Mistakes the storyboards caught before a full render

| Drawn | Real | Found by |
|---|---|---|
| Ball bearing | Crossed roller bearing | Owner |
| Grooved slip ring tracks | Plain cylinders | Owner |
| Phase wires above and below the board | One set of three | Owner |
| Connectors under the motor controller | None there | Owner |
| Board connector turned the wrong way | The board file's 3D model was wrong, its copper right | Owner |
| Slip ring output wires through the encoder's bearing | Leave lower down | Owner |

All six were facts, not taste, and most were about bought parts. Step 4 would have caught those.

## Known limits

- Path tracers can step through a thin wall. Stop each path where the grid cell is not air, and look at a section before using it.
- A board's 3D model can be wrong while the board is right: check it against a photo.
