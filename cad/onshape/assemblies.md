# Onshape: assemblies

**Open it when:** placing parts, bearings and fasteners in an assembly, or setting materials and appearances. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

## Placeholder link parts on derived actuator patterns (2026-12-15)

- **Holes from a derived pattern:** select the derived pattern sketch in the feature list, then use Extrude › Remove. Selecting the whole sketch takes all its regions. Derived sketch normals do not always point where you expect, so check the arrow and flip if needed. If "Selected tools and targets do not intersect" appears, the cut is going the wrong way.
- **A Derived placed at several Locations lists each instance's sketches and connectors as separate rows** (in Locations order). Pick the instance you want from those rows. Clicking a connector glyph in the view did not set a sketch plane.
- **When one Derived carries several instances,** cut with Blind depth, not Through all, so each pattern only reaches the part it belongs to.
- **Tie a part outline to another part's face:** in the sketch, Use (`u`) the far circular edge. Seen edge-on, it projects as a line that the outline can be coincident with.
- **A dimension's placing click can fail** with "A dimension cannot be created between these items" when it lands on derived geometry. Also check the circle edge you pick is not on top of a derived circle of nearly the same size.
- **Don't name features with `shift+n` plus typing:** if the name box does not open, the letters run as shortcuts (planes, high-quality view, visibility). Use right-click › Rename. In this list the Rename item sits about 19 px below the click point.
- **Assembly mates on part-owned connectors:** expand each instance in the list and click the connector rows. Insert puts each Part Studio at its own origin. A revolute between two copies of the same skeleton frame can still solve with the axis reversed. Measure a known distance (face to face) and use the flip button in the mate if it is wrong.

## Assembly finishing: materials, bearings, fasteners (2026-12-15, EYOU RP90L)

- **Assign material and appearance from the parts list.** Right-click the part row › Assign material…, open the library list, type a filter ("6061", "4340") and pick the first row. Then right-click › Edit appearance…, type the hex colour and press Tab before accepting. The library has no 52100 bearing steel; Carbon Steel is the nearest stock choice.
- **"Multiple parts fixed" warnings:** fix only the one ground part (the housing). Join the parts that never move relative to each other in a Group, and put a Revolute (or other joint) between the groups. A Derived skeleton connector is owned by a sketch, so it does not show on part instances. Give each mating part its own connector, owned by the part, on the joint axis.
- **Section view as a saved toggle:** view menu › Section view…, pick the plane, accept. Then use view menu › Named views…, type a name and press +. Choosing that named view later brings the section back. View menu › Turn off section view clears it.
- **`k` toggles every mate connector triad** in an assembly. Use it before screenshots.
- **Pasting a Feature Studio without the API:** create the Feature Studio tab, then set the Ace editor's text from the page, with `document.querySelector('.ace_editor').env.editor.setValue(src, -1)`. Press Commit. The custom feature then appears in tool search in the same document.
- **A Part Studio whose only result is a composite part is missing from Insert's Part Studios list.** Switch the list filter to the composite-parts icon (the second icon under the search box) to find it.
- **Place a generated part in the assembly with a Fastened mate plus Offset.** Give it a connector on its origin, owned by the part. Then use a Fastened mate to the housing's axis connector with a Z offset. The housing connector's Z may point into the part, so check the sign in a section.
- **The X on the Insert dialog cancels everything inserted in that session.** Close it with the green check. If it was cancelled, the toast offers Restore.
- **Standard content snaps to the hole edge under the cursor.**
  - Hovering the middle of a countersunk or stepped hole picks the deepest edge, which can be the far end of the tapped hole in the next part.
  - Hover the outer rim of the countersink instead.
  - Even on the rim, an ISO 10642 head landed about 2.35 mm proud. Each Fastened mate's Z can point either way, so set the offset per mate.
  - Check each head in an orthographic front or bottom view (shift+1, shift+6). Any countersunk head visible past the face is proud.
- **Replicate finds matching holes only when the seed mate's edge lies on a face.**
  - Choose "Match edges on face" and pick that face (for example the rear ring's bottom face, from shift+6).
  - With the seed on an edge inside the countersink, it finds nothing and shows no preview.
  - "Match faces in parts" with the part picked worked for plain counterbore-free holes (front ring).
- **Selecting faces for Measure in a busy assembly picks whole parts or connector glyphs.** A silhouette check in an orthographic view was faster and more reliable.

## Editing a part in the context of an assembly (added 2026-12-23 from a general guide, not yet seen by us)

- **The context is a snapshot.** It does not follow later changes to the other parts: right-click it › Update context, once those changes are settled.
- **One direction only.** If B is edited to fit A, never edit A to fit B: that is a circular reference.

## Nesting, hiding and swapping in a large assembly (2026-12-26 and 27, Penny V4)

- **Right-click a selection › Move to new subassembly** keeps positions and costs no calls. The old Group then turns red: delete it, group the new children, and group inside each new subassembly too.
- **Imported parts carry no mates.** Until they are grouped, every one can float.
- **Visibility belongs to each assembly tab.** Hiding a sketch in a subassembly does nothing for the assembly above it. Hide it at every level that shows it. Type part of the name in the filter box to get all nested copies at once.
- **Hiding a sketch hides the connectors it owns.**
- **`:errors` in the filter box lists every faulty part** in the whole tree.
- **An import fault is cured by a clean copy, not by healing settings.** Rebuild the small part, then Replace instance: position and Group survive. Zero-thickness spots (two grooves that just touch) caused one of ours.
- **Saved section views survive** the loss of the connector they were cut with.
- **Clicking a second row adds to the selection.** Clear it by clicking empty space.
