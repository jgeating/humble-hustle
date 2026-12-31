# CAD method: skeletons, ownership, review

How a CAD agent and a human owner build parts and robots together in Autodesk Fusion. One method covers two scales:

- **Part skeletons**: a skeleton document for one product (an actuator, a gearbox). Every part of it is modelled at one common origin.
- **Robot skeletons**: one YAML file for a whole robot. It drives a skeleton per link, each in that link's own frame ([`fusion-skeleton/`](fusion-skeleton/)).

Status: **exploration**. The rules below were agreed with the owner and tested on two actuator trials and one robot-arm demo. Where the two scales or the tests disagreed, the owner's answers are in [section 10](#10-owner-decisions-and-open-questions), together with the details still open.

Read with [`AGENT.md`](AGENT.md) (the agent's role and setup), [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) (API traps) and [`WORKFLOWS.md`](WORKFLOWS.md) (the same method as pictures).

## 1. The idea in five lines

1. **The skeleton is the shared surface.** It holds sketches, planes and frames only, never final solids. Both the human and the agent build from it.
2. **One origin per rigid assembly.** Every custom part sits in its assembly's coordinates.
3. **One document per part.** Each part derives what it needs from the skeleton and nothing else.
4. **Every part has one owner.** The owner is the agent or the human, and it is recorded on the part. Nobody builds on a part they don't own.
5. **Agents make every part, production included, and finish it.** The human overrides a part when they want it made by hand. The agent proves its work with real screenshots and independent reviewers.

## 2. Origin and frames

| Scale | Origin | Frames |
|---|---|---|
| Part (actuator, gearbox) | One common origin for every custom component. For an actuator it sits on the output face, with z along the output axis. | Station planes and mounting-face planes hang off the layout sketch. |
| Robot link | The link's proximal joint. Its distal joints are written in the link's own coordinates. | One frame per joint. The joint axis is the frame's z. |
| Robot top level | World, at the zero pose. The agent computes it and nobody edits it by hand. | Every joint frame, global. |

Exceptions to the common origin:
- A bought or reused part keeps the origin its maker gave it.
- A trivial part keeps its own origin too: a washer, a plain pin, a plain shaft.

An actuator in a robot sits at `joint frame · offset`. The offset is a slide along the joint axis, a clocking about it, and an optional flip. The parent link and the child link read the same value, so changing one number moves both sides together.

## 3. Sketch first, parameters last

- **Values live in sketch dimensions**, not in a parameter table. A bearing OD is a dimension in the layout sketch.
  - Name a dimension (`crb_D`) when a script must read it.
  - Reuse a value by projection, by an equal or collinear constraint, or with an expression that names the other dimension.
- **User parameters only for values several documents share** and that cannot live in geometry. For a robot that means the actuator offsets and actuator interface frames. Ask the owner before adding a parameter list.
- **Fully constrained, and dimensioned the way a person would.** Dimension things off their neighbours: gaps, spans, overhangs and step lengths along a profile. Dimension from the origin only for the datum anchors.
- **Dimensions are hidden** unless the sketch is open (`areDimensionsShown = false`).
- **Less is more.** The skeleton holds only what two or more parts share.

## 4. Document structure

```text
<product> Skeleton          sketches + planes only, zero bodies
  layout: components        locates every sub-component (comes first)
  layout: interfaces        mounting faces, parting lines, screw axes (when there are any)
  <face> pattern            one bolt-pattern sketch per mounting-face plane
<product> Assembly          inserts the skeleton (hidden) + every part at the common origin
  Housing/  Output/  Gears/  Motor/  Electronics/  Fasteners/   one folder per subassembly
    <part>                  its own document; one Derive of the skeleton; builds from derived geometry
Library/                    reusable parametric parts (a bearing family, a screw family)
archived/                   superseded documents, never deleted
```

- **A composite part stays one document**: anything bonded, overmolded or pressed together for good.
- **One Derive per part.** Every extra Derive brings the parameters in again.
- **In Onshape: one Part Studio per part** (owner, 2026-12-23, a standing rule for production CAD). Each one derives the skeleton and holds that part only. An early concept may keep several parts in one Part Studio; split them before the design goes on to production CAD.
- **Bolt circles get their own sketches**, on the plane of the face they mount to. Their diameters name the layout's dimension, and a circular-pattern constraint places the holes.
- **A published solid may serve as a cutting tool** when many parts share the same cut (a bolt pattern). That solid is never a final part.
- **Screws are real parts**: their own documents in `Fasteners/`, modelled with the [`screw-modeling`](../skills/screw-modeling/SKILL.md) skill.

**Robot scale** ([`fusion-skeleton/SPEC.md`](fusion-skeleton/SPEC.md) §3):
- A top assembly holds a top skeleton and one assembly per link.
- Each link assembly holds its own skeleton, plus holders named `<J>_act` that insert each actuator's assembly at its frame.
- The child link also holds the actuator on its proximal joint, hidden. That copy is a mate check only and counts for no mass.

## 5. Update workflow

```text
owner, in the Fusion UI:  edit skeleton → save → open top assembly → Get Latest → save top assembly
                                                  (the one save cascades to every part whose Derive changed)
agent, through the API:   edit skeleton → save → regenerate each agent part → regenerate each assembly,
                          bottom up, saving each → check extents, interference, picture
```

- **Derive reads the saved version.** Save the source first, then update the consumers, then save the consumers.
- **Edit in place.** Once anything derives from a sketch, never delete and redraw it, or every Derive downstream loses its source. Move a frame by unfixing its points, moving them and fixing them again.
- **Agent-owned parts and assemblies regenerate** (owner decision, 2026-12-15). After a skeleton edit the agent does not use Get Latest on its own documents. It works down the chain, one document per step, and saves each before the next one reads it:
  1. **Part:** delete the part's own timeline, make a *fresh* Derive of the saved skeleton, rerun the part's recipe, save. Same file, so every assembly keeps its reference.
  2. **Link or product assembly:** clear it (timeline, then any occurrence left) and insert everything again from the latest saved files. Joints inside the assembly are made again too.
  3. **Top assembly:** the same. A child placed at a frame inside another inserted assembly is *inserted at* that frame's transform, read after a `computeAll()`.
  4. **Check:** body extents against what the edit should give, `analyzeInterference` on the visible bodies, and a real picture.
  Why: through the API, Get Latest moves derived geometry but not the part's own sketches built on it, so an updated part keeps its old plate (§10, item 11). A fresh Derive always reads the latest saved version.
- **Owner-owned parts update in the Fusion UI** with Get Latest. The agent never regenerates a `human` part.
- **Place by insert, not by moving.** In a parametric design, setting an occurrence's transform after it is inserted does not last: the next compute puts it back unless a position is captured. Give the transform when inserting.
- **Derived parameter values do not update** (tested 2026-12-15). Geometry follows the master, but a parameter keeps the value it had when the Derive was made. For now the agent writes shared values into each design itself; that is an interim crutch, and the goal is Derive carrying everything (§10, item 1).
- **Robot scale:** the agent plans every push three ways: the YAML, what it last pushed, and what Fusion holds now. It writes only values nobody has changed by hand. A hand edit is flagged as a conflict and never overwritten.

## 6. Ownership

Every part document carries an **owner attribute** on its root component (attribute group `cad`, name `owner`):

| Value | Meaning | Who may change the geometry |
|---|---|---|
| `agent-python` | A black-box solid imported from a script model. Replaced from the script, never edited in Fusion. | The agent, through the script |
| `agent-fusion` | Built natively in Fusion by the agent. | The agent |
| `human` | Built or taken over by the owner. | The owner only. The agent may export it (STEP, frames, mass) but never writes to it. |

- **Agent-made is the default** (owner, 2026-12-23), for production parts too, from a script or built in the CAD program. Don't ask part by part. Each part has one home: a script or the CAD program, never both.
- **The owner does not build on agent bodies.** If the owner wants a part by hand, they redraw it from the skeleton, or ask the agent for a starting version made of ordinary sketches and features ([hand-over](../handbook/cad/methods/handover-hygiene.md#a-part-the-owner-will-edit)). Agent bodies stay agent-owned.
- **Taking a part over is explicit.** The owner either redraws it in a new document set to `human`, or asks the agent to Derive the skeleton into an empty part for the owner to model from scratch. The old agent part moves to `archived/`.
- **The agent works only in the folders the owner gave it.** Each Fusion entry point activates its own document, works, and then gives the owner's active document back.
- **One editor per model.** The CAD agent is the only one that edits its models. Reviewers report and never edit.

## 7. Bought parts and vendor interfaces

- **Model bought parts from real data.** Use the maker's STEP if one exists; otherwise model it from the maker's drawing. Keep the drawing next to the model, mark every value scaled off it, and say which route was used. Never use a plain envelope cylinder.
- **A vendor interface is never changed.** When modelling a vendor product, its outside must match the drawing exactly: overall size, bolt circles, holes, pins, bore, flange, keyways and connector exits. Internal changes push inward only. Free space inside is not a design opportunity, because detailing fills it.

## 8. Quality bar for agent CAD

- **Built like a real CAD sketch:** lines and tangent arcs driven by named clearances, no sharp corners a real process would round, and one hole family at named sites. Nothing is placed by a search.
- **Walls:** ≥ 0.80 mm minimum (1.00 preferred) and ≥ 1.50 mm structural. Printed housings start at about 3 mm. Mating parts meet flush at one separation plane, with no tall free-standing bosses. Every plan corner is filleted.
- **Holes as they would be made:** tap drill, countersink, tap lead and relief, a 118° drill point, and an engagement check. Model male and female threads when the model needs them.
- **Odd counts for repeated features** (pins, dowels, screws) where the mechanics allow. Then one section shows the feature on one side of the axis and the plain seat on the other. When the count is fixed, use an aligned section and say which half shows what.
- **Hand-feel parts have no clearance in the torque path.** Use flexures, bonded joints or press fits, never keys in loose slots.
- **Read a sketch back before modelling it** (owner, 2026-12-24). Write what you read as a short list: features, dimensions in mm, what mates with what, and anything unclear. The owner corrects it, then you model.
- **Build only on the owner's word.** Show a taste of a skeleton before building it out. Ask the few questions that change what gets drawn before a large build from an owner sketch.

## 9. Review

**Pictures**
- **Real CAD screenshots, never redraws.** Take Fusion screenshots of the real model at section and real view angles.
- **Say plainly when a reviewable state is saved**, so the owner can open it in Fusion. Keep the browser and timeline tidy.
- **Standard view:** rotation axis horizontal, motor or controller on the left, output on the right, a section through the axis, parallel projection.
- **Section figures look like drafting sections:** hatched cut faces (each neighbour at another angle or spacing), heavier section edges, standard parts unhatched.

**Reviewers** ([`agents/`](agents/))
- `cad-clearance-critic` checks interference and clearances through motion. `cad-dfm-review` checks walls, makeability, tool access and detail.
- Each finding reports facts only: the measured value, the rule it breaks, the parts and location, a severity in the reviewer's own domain, and a confidence.
- Each finding comes with a check that reruns after every CAD round.
- **Outside packages** (owner, 2026-12-24): their good rules are rewritten into our pages with credit; their programs stay separate at a fixed version. No paid tools.
- **An outside checker only measures; our limits give the verdict** (owner, 2026-12-23: our rules always override it). Its own OK never replaces ours, and "not checked" is never a pass. Log each kind of disagreement for the owner to settle.
- **Reviewers never rank or fix.** The CAD agent triages each finding by impact (blocks the next build, blocks a later build, blocks nothing) and effort. It closes a finding only when the reviewer's rerun agrees.

**CAM** ([`AGENT.md`](AGENT.md) §5)
- The CAM document derives from the approved assembly. Nothing is posted until the owner approves the CAD.
- Every post is checked in a scratch post before the owner runs it.

## 10. Owner decisions and open questions

Answered by the owner on 2026-12-15. "Approved" means the default became the rule. "Direction" means the owner set the goal and the details are still open.

| # | Question | Answer |
|---|---|---|
| 1 | **Shared values across documents.** Through the API, derived parameter values freeze when the Derive is made. | **Direction:** Derive should eventually carry everything. The agent writing parameters into each design is an interim crutch only. *Open:* how Derive will carry changed values (UI Get Latest, re-creating Derives, or a Fusion fix). |
| 2 | **Where a part's truth lives.** | **Direction:** both the skeleton in Fusion and the YAML can be the truth. Edits flow both ways: edits made in Fusion get pulled into the YAML, and the agent's YAML edits get pushed to Fusion. A skeleton is edited in its sketches, never through a parameter table. *Open:* the pull tool (Fusion sketch → YAML) and the rule when both sides changed. |
| 3 | **One layout sketch or two.** | **Approved:** components first; add interfaces once there are mounting faces, parting lines or screw axes. |
| 4 | **What a frame looks like in Fusion.** | **Approved:** triads, and dimensioned planes where a frame lies along a link axis. |
| 5 | **Placing skeleton elements at any frame.** | **Approved:** Derive into a holder component placed at the frame. |
| 6 | **Owner attribute values.** | **Approved:** `agent-python`, `agent-fusion`, `human`. |
| 7 | **Actuator offset scope.** | **Direction:** actuator skeletons stop being a special case. An actuator brings two more standard component skeletons: one on the housing (mount) side and one on the output side. They are coincident with each other and differ only by clocking about the axis. *Open:* where the z slide and the flip of today's offset go (into the link's own sketch, or dropped). |
| 8 | **Add-in bridge or MCP only.** | **Approved:** the MCP only; the add-in waits for one live test. |
| 9 | **Live web viewer as well as Fusion screenshots?** | **Approved:** Fusion screenshots; a viewer page only on request. |
| 10 | **Smaller robot-spec items:** armature (9a), flag-and-never-overwrite (11), actuator housed in its child link. | **Approved:** as built; still marked proposed in the spec. |
| 11 | **How agent parts follow a skeleton edit.** API Get Latest does not re-solve a part's own sketches. | **Approved:** agent-owned parts and assemblies regenerate (fresh Derive plus recipe, §5); owner-owned parts update through the UI Get Latest. Tested on the demo arm 300 → 350 → 300 mm: every body landed where the edit puts it and back on the first build to 0.0 mm, with no interference. |
| 12 | **In Onshape, may parts that mate share a Part Studio?** | **Decided** (owner, 2026-12-23): no, one Part Studio per part, for good. Sharing is fine only for early concepts. |
| 13 | **Who makes production parts, agents or the owner?** | **Decided** (owner, 2026-12-23): agents, by default. The owner overrides a part when they want it by hand. Outside tools and scripts are allowed. |
