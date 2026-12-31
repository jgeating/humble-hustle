---
owner: cad-architect
status: draft
last_reviewed: 2026-12-31
sources: [owner feedback 2026-12-26, 2026-12-27 and 2026-12-31, a four-wheel swerve robot in Fusion and Onshape, cad/METHOD.md]
---

# Skeletons: what goes in, and how a robot is laid out

Worked example: a swerve robot with four identical wheel modules, ported from Fusion to Onshape. The rules behind it are in [METHOD §1-5](../../../cad/METHOD.md); the Onshape clicks and traps are in [skeletons and frames](../../../cad/onshape/skeletons-and-frames.md).

## First: find the skeletons that exist

Before drawing anything, open the project's [CAD document page](handover-hygiene.md#one-page-per-project-says-what-is-in-the-cad-document) and look for the robot's and the actuators' skeletons. If one is out of date, update it; never build a part beside it. On 2026-12-31 an arm bracket was modelled with its own copy of every interface, although the arm and actuator skeletons had been in Onshape for two weeks. It had to be redone.

## What belongs in a skeleton

**Only interfaces: geometry two or more parts share.** Bolt patterns, mating faces, bearing seats, joint axes, plate spacing, turning clearance.

The first version copied the Fusion layout: plate outlines, envelopes, motor and tyre sections, handle, covers. The owner's answer: "I think you made the sketches too much. Can you remove everything that's not essential for interfaces?" It went from 12 sketches to 9, and every remaining circle is a real hole.

Test each line: **if I change it, do two parts have to change?** If only one does, it belongs in that part.

- Check each hole against the real plates before drawing it (a script that lists the cylinder axes does this in seconds). It also finds what the old sketch forgot.
- Draw a symmetric product once, on one side. Parts mirror what they take.
- Draw a hole as a circle at its real size. A bolt circle alone does not say where the holes are.

## The skeleton drives everything

Owner, 2026-12-31, on a bracket that carried its own copy of the motor height: "The skeleton should be driving everything. There should be a top level skeleton feeding all kinematics, and the actuator skeleton feeding all interfaces."

| Skeleton | Feeds | Who takes it in |
|---|---|---|
| Top level (one per robot) | Kinematics: joint axes, joint frames, link lengths | Every link |
| Actuator (one per actuator type) | Interfaces: mounting faces, bolt patterns, pilot, bore, outline | The part on the mount side and the part on the output side, each at its joint frame |

- **An interface number exists in one skeleton and nowhere else.** A part never holds an editable copy, as a variable or as a dimension.
- **The part's first features are its Deriveds.** What stays editable in the part is its own shape (walls, floor, ribs, fillets), measured from derived geometry.
- **This holds for a single part too.** A bracket built before its robot's skeleton is current is not ready to hand over: bring the skeleton up to date first.
- **Test before handing over:** change a joint position in the top skeleton and a bolt circle in the actuator skeleton. The part must follow both. Then change them back.

## Two levels

| Skeleton | Origin | Holds |
|---|---|---|
| Robot | Ground, robot centre | Heights, module positions, mounts on each plate, battery bolts |
| Module (used four times) | Wheel centre | One bolt pattern per rigid body, one section with the mating faces |

**The higher level takes the lower one in; it never redraws it.** The robot skeleton holds a Derived of the module skeleton's plate pattern at its four module mounts. Move a hole in the module and all four corners follow. The reverse direction would be a loop.

## Order of features

1. Heights first, as one front-view sketch with the chain of dimensions (ground, axle, plate, gap, plate, load plate).
2. A plane through each height that matters.
3. Each plan sketch on the plane of the plate it belongs to. Sketches drawn on the ground put their frames at the wrong height.
4. Frames (mate connectors), then the Derived lower skeleton.

## Frames

- **Each rigid body owns its own side of a joint.** Both sides sit on the same sketch point, so the joint starts at zero.
- **Name every frame** for what mounts there: "Module FR mount", "Wheel axis (steering side)". The owner's first complaint about the old one was that none were named.
- One sketch per rigid body carries that body's frames into the assembly.

## Assembly tree

- Nest it the way a person hides things: wheel, steering, fixed part, then fan, lids, bracket inside each. A flat list of 75 parts is no use.
- Lock each group of parts that never moves. After moving parts into a new subassembly, make the lock again.
- **Finish with sketches and frames hidden** in every assembly. Leave them on only in the skeletons (owner, 2026-12-27).

## Prove it

Change one main dimension (wheelbase 450 to 480 mm), look at the assembly, change it back. Then turn every joint. Say plainly what does not follow: imported solids stay put until they are rebuilt from the skeleton.

## Rebuilding an imported part on the skeleton

Worked example: the chassis top plate, 190 holes and 41 cutouts, rebuilt as one quarter plus two mirrors. It matches the original's volume to 0.03 mm³ in 183,108 and every hole.

- **Holes come from the skeleton's own circles.** Cut them straight from the derived sketches; do not redraw them.
- **Dimension an edge from the nearest hole on the same cutout,** not from whichever axis is handy. Edges tied to the wheel beside holes tied to the robot centre tore the cutouts apart in the first stretch test.
- **Tie each package to what it sits between.** The control board sits between the rear wheels, so its mount hangs off the rear axle. Tied to the robot centre, a longer wheelbase pushed one pocket into another.
- **Fully defined is not the same as flexible.** Stretch the sketch and look at the thinnest web. Here it holds 8 mm at 466 mm wheelbase; about 9 mm per wheel is the limit before two hole pads meet.
- **The imported part is the master.** Compare volume, box and every hole before swapping, and every part position after. Run a stretch test on a branch, never on the live model: the owner opened it mid-test and saw wheels out of line.
- **Before rebuilding the second part, compare it with the first.** The bottom plate matched the top one at all 1,580 corner points, so it became a second copy of the same part, not a second drawing. Its height comes from a seat in the skeleton.
- **A part whose place comes from a skeleton mate stays out of the rigid group.** Group the skeleton sketch instead, or a height change fights the group.
