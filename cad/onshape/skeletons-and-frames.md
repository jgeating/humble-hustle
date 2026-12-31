# Onshape: skeletons, frames and derived documents

**Open it when:** building or changing a skeleton, its frames and mate connectors, or deriving one document from another. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

See also "Part Studios from a skeleton" in [sketches and parts](sketches-and-parts.md): it holds the trap in the Derived picker.

## Skeleton → link → assembly (robot scale, 2026-12-15)

The pattern that worked, all in one document (an in-document Derived follows the live workspace; a Derived from another document needs a version, so it stops being live):

1. **Top skeleton Part Studio:** a fully constrained layout sketch (the joint chain) and one mate connector per joint frame, placed on the sketch's vertices.
2. **One Part Studio per link:** a Derived of the skeleton's layout sketch with **Placement: Base mate connector**, picking the link's proximal joint connector. The derived sketch and every joint connector then arrive in the link's own frame, with the proximal joint at the origin. This is the global-to-local transform.
3. **Link body** from the derived geometry (Use/project the derived layout line, slot, extrude), then **part-owned connectors** made "On entity" of each derived connector, owner = the link part. Name them `<J> proximal` / `<J> distal`.
4. **Assembly:** insert each link Part Studio (no canvas click, so it lands at the origin), fix the base, then one Revolute per joint between `<J> proximal` and the parent's `<J> distal`, picked from the instance tree.

**A link made of several parts:** one Part Studio per part ([`METHOD.md` §4](../METHOD.md#4-document-structure)), each deriving the link's skeleton; the link body in step 3 is then one of them.

Traps on the way:
- **Unowned connectors do not derive.** A Part Studio connector with "Owner entity" off is skipped by Derived even with "Include mate connectors" ticked. Make the skeleton's connectors owned by the layout sketch (tick Owner entity; it fills in "Curve of Layout").
- **Sketch-owned connectors do not travel with a part into an assembly.** Only connectors owned by the part appear under the instance, so each link needs its own part-owned copies (step 3).
- **Base mate connector has no field in the dialog.** After choosing it, the included source connectors show as pickable points in the view; click one. Picking the source item in the picker list is separate (the sketch).
- **Mate connector Move:** X/Y/Z offsets plus one rotation about the connector's own X, Y or Z, right-handed (rotate about X by −90° turns z from +Z to +Y). A second rotation needs the 90° clocking button, which turns the base frame *before* Move, so the X/Y/Z offsets then act in the turned frame.
- **A Revolute can align the two z axes anti-parallel** even when both connectors are copies of the same skeleton frame. Check every joint by selecting its connectors in the instance tree and reading the world point in the status bar (bottom right); flip the mate's primary axis where it disagrees, then right-click › Reset to return to the mate's zero.
- **Zoom to fit:** the `f` key does nothing inside a sketch; use the view cube menu › Zoom to fit. Mouse-wheel zoom through a browser driver moves only a few percent per tick.
- **Canvas drags do not register** through the browser driver (window selection, dragging parts). Use the instance tree and dialogs; to show motion use a mate's right-click › Animate.
- **The assembly's Search tools box sits further left** than a Part Studio's; typing into the canvas fires shortcuts.
- **Slot (sketch):** select the line first, then the toolbar's Offset/Slot dropdown › Slot, move the pointer to get the preview, click. The search result for Slot does not start the tool.

## Per-link skeletons, link assemblies, folders (2026-12-15)

- **Link skeleton Part Studio:** a Part Studio holding only a Derived is not offered in another Derived's picker. Give it its own small sketch and connectors owned by that sketch; then parts and link assemblies can derive it. Chain: top skeleton → link skeleton (Derived by Base mate connector) → link part → link assembly → top assembly.
- **Swapping a Derived source breaks the dependent sketch:** delete the red projection constraints, re-coincide the line ends to the derived connector (shift-click it in the feature list, press `i`), and re-pick any connector origin that shows "Missing".
- **Replace instances (part → sub-assembly) breaks the mates that used the old part's connectors.** Edit each mate and re-pick the connector inside the sub-assembly. The mate dialog reorders its rows after an edit, so zoom on the dialog before removing one.
- **Sub-assemblies have no Fix.** Their menu offers Lock/follow position instead. To ground one: a mate connector on the top assembly Origin, a mate connector at the sub-assembly's origin, then a Fastened mate between the two.
- **Folders:** open the tab manager (bottom-left), cmd-click the tabs, right-click › Add selection to folder, type the name, Return. Dragging tabs into folders does not work through a browser driver.

## Frames, folders and visibility (2026-12-15, 7-DOF skeleton)

- **Built-in visibility toggles** (Help › Keyboard shortcuts, customizable): `p` planes, `shift+h` sketches, `k` mate connectors, `shift+p` hide all construction. A FeatureScript feature cannot change what the view shows, so these are the toggle.
- **`shift+n` renames the selection;** `z` / `shift+z` zoom out / in, which works where mouse-wheel zoom barely moves.
- **Feature-list folders:** click the first feature, shift-click the last, right-click › Add selection to folder, type the name, Return. Folders do not carry through a Derived (its items arrive flat).
- **Mate connector on a sketch vertex** comes in world-aligned (z = +Z). From there one Move rotation sets the axis: about X −90° gives +Y, about Y +90° gives +X.
- **Picking a sketch vertex that already has a connector on it picks the connector.** Hide that connector (eye icon) while the dialog is open.
- **A connector placed on another connector** (On entity, origin = a connector from the feature list) has Owner entity unticked by default. Tick it and pick a sketch curve, or the connector will not derive.
- **Base mate connector between coincident connectors:** the view pick always takes the same one, and Select other (backtick) lists only the vertex, not the connectors. Reliable route: in the source Part Studio, suppress the connectors you do not want (right-click › Suppress), build the Derived features that need the others, then swap the suppression and build the rest; unsuppress at the end and the Derived features follow. Check each one by reading the next joint's local position.
- **Zoom while a feature dialog is open:** use the view cube menu › Zoom to fit. Keys go into the dialog's fields (`z` typed into the Placement box).
- **Context-menu Rename sits about 21 px below the right-click point,** so a run of renames can be clicked by coordinate.

## Actuator skeleton traps (2026-12-15, RP90L interfaces and bolt patterns)

- **A constraint key starts the tool when the selection is gone.** `h`, `v`, `i` and `q` apply to a live selection; when the last click picked nothing, the key opens that constraint tool instead. With the tool open, click the entities one by one (two points for horizontal or vertical between points). The coincident tool with a sketch point and Origin from the feature list is the dependable way to pin a point to the origin.
- **Dimension extension lines lie on top of the edges they measure from** and take the click. Add horizontal or vertical to such an edge by picking its two end points with the tool, not the edge.
- **A line can show black while its end points still slide along it:** the colour follows the line's own position and direction. Judge "fully defined" by the points and by the feature-list tooltip, not by line colour.
- **A face line that is not tied to the origin lets the whole sketch float in one direction** while every dimension measured from it looks fine. Tie the reference line to the origin before measuring from it.
- **Reliable value entry for an existing dimension:** double-click its text, `cmd+a`, type the value with units, Return. After placing a new one, the value box usually opens about 28 px left of the placing click; it can also open elsewhere (top-left), and a hover tooltip on the tolerance button can cover it. Typed keys that miss the box fire shortcuts.
- **Clicking the dimension tool icon while the tool is active turns it off.** Press Escape first, then click the icon.
- **Place a circle's diameter dimension outside the sketch-plane square** (below it); a placing click on the plane picks the plane as a second entity.
- **Fast click sequences can turn into drags** that move geometry (a ray swung to horizontal). Give each pick about one second.
- **A mate connector glyph at the origin takes clicks meant for the origin.** Hide the connectors before sketching on them; lines started there stopped at the glyph's edge.
- **A line end clicked on a seed circle's centre, where the centre sits on a construction circle, may snap only to the construction circle.** Add point-on-circle for the seed centre explicitly; a temporary angle change shows whether the centre follows the line.
- **Sketch on a mate connector:** pick the connector in the feature list as the sketch plane (works while it is hidden); `n` views normal to it. The sketch x axis is the connector's x axis.
- **Sketch circular pattern:** select the seed, pattern dropdown › Circular pattern, double-click the `3x` label, `cmd+a`, count, Return, then click truly empty canvas to accept. A click on a dimension label selects it instead and leaves the pattern open. Each pattern brings its own free centre point: pin it with the coincident tool (point at the origin, then Origin in the list) after every pattern.
- **Tab rename:** double-clicking a tab does not open the name for editing, and the typed letters fire shortcuts (`s` started a sketch). Right-click the tab › Rename.
- **Mouse-wheel zoom moves about 1 % per tick and pans toward the pointer;** `ctrl+arrow` rotates the view rather than panning. Use view cube menu › Zoom to fit, then zoom out about a point to move the picture.
- **Archive:** Onshape (free plan) has no archive state. Move the document to an archive folder (right-click › Move to…).
- **Tab manager (bottom-left):** dragging rows does work there (unlike the canvas). A new tab lands right after the active one, so reorder before foldering. A folder made from selected tabs takes the first tab's place. In the bottom bar a folder opens into its own contents, with a home button back.

## Re-owning many coincident connectors (2026-12-15)

- **Several owner points on one vertex:** Select other lists only visible entities, and the pick prefers whichever owner point is shown. Type the connector's name in the feature-list filter box: the filtered list shows its connector row and its owner sketch row together. Right-click the owner row › Show, then right-click again › Hide other sketches, so that owner's point is the only pickable one. Then edit the connector, clear the owner field, and click the vertex. Check that the field reads "Point of <name> owner" before accepting.
- **The filter list shifts by one row** when the match is the first or last row of a folder (no "..." row above or below it). Check row positions before clicking a fixed spot.
- **A point placed while the layout sketch is hidden is not constrained,** and later owner points snap to it instead of the layout vertex. Keep the layout visible while placing owner points, and check each owner sketch's dependencies.
- **Re-picking a Derived's source sketches keeps its Base mate connector,** including the choice between coincident connectors. In the picker the sketches are sorted by name: a plain click replaces the selection, cmd-click adds. Scroll the list to reach later names.
- **Checking a frame in a link Part Studio:** select one derived connector in the feature list; the bottom-right readout shows its point (X, Y, Z). With two selected it shows the distance between them.

## Pulling an actuator skeleton from another document (2026-12-15)

- **Cross-document Derived needs a version.** In the Derived picker › Other documents › search the name. A document with no version shows "Create a version in …", which makes one without opening that document.
- **One Derived per source per Part Studio.** A second Derived of the same Part Studio and configuration fails: "Creating multiple Derived features from the same source and configuration is not allowed." To place one actuator at two frames, use one Derived and add both connectors to Locations. That also brings every selected sketch to both places.
- **A Part Studio holding only a Derived is not listed in other pickers,** so it cannot act as a relay for a subset of another document's sketches.
- **Placement Base mate connector + Locations:** after choosing Base mate connector, the Locations field is already active, so a click on a connector in the view adds a location, not the base. The base defaults to a source connector. Check the result by selecting derived connectors in the list and reading the bottom-right Point readout.
- **The picker list jumps after the first click** (the other Part Studios collapse). Take a screenshot before cmd-clicking more rows.
- **Telling apart connectors 0.2 mm apart:** draw a throwaway circle about 1 mm across at the spot (its centre snaps to the connector), accept, then right-click the sketch › Zoom to selection; delete the sketch afterwards. Mouse-wheel zoom is far too slow for this.

## Follower variants by copying a pioneer document (2026-12-15, EYOU RP70H/RP50H from RP90L)

- **Document menu › Copy workspace** makes a new public document in the same folder with every Part Studio and Derived reference re-pointed to the copy. Then change dimensions in place, largest geometry changes in an order that keeps lines from crossing (radii inner to outer when shrinking; deepest z first when lengthening).
- **A line tool click on an existing point does not always make it coincident.** Check the sketch's tooltip ("is not fully defined") after drawing, then fix: click one point, shift-click the other, press `i`. For two points closer than a few pixels, use right-click › Select other… for each.
- **Coincident with Origin from a face-connector sketch did nothing silently;** pin to the projected centre point instead.
- **Dimension tool clicks need a pause between them** when the picked line is under-constrained: fast clicks drag it and the dimension lands on the wrong entities.
- **To turn a pattern seed from 0° to another angle:** add a construction line from the centre to the PCD, delete the seed ray's horizontal, dimension seed ray then construction line (pause between), type the angle, then make the construction line vertical (`v`). The angle applies to whichever line is free, so constrain the reference last.
- **Dragging in the canvas makes a box selection** in this setup; it never moves geometry. Move geometry by dimensions only.
- **Mouse-wheel zoom is very slow** (about 5 % per 10 ticks); use Zoom to fit or Zoom to selection.

## Native sketches and connectors through the API (2026-12-26 and 27, Penny V4; 72 calls in all)

What a skeleton should hold is in [skeletons](../../handbook/cad/methods/skeletons.md). This is how it was made.

- **One call per feature, and it can be right the first time.** 45 calls made two Part Studios, 12 sketches, 7 planes and 18 connectors (6 of those calls were remakes after a wrong sketch plane). No call failed. A trimmed version took 20 more.
- **Check the sketch at home first.** A small script holds the points, lines and constraints, checks that the drawing satisfies them, and takes the rank of the Jacobian: fully defined and nothing redundant. Every sketch that passed came back OK. Code: the robot's `sk.py`.
- **Pin a sketch point to the origin** with COINCIDENT, `externalFirst` = `qCreatedBy(makeId("Origin"), EntityType.VERTEX)`. Hang everything else off that point.
- **Mirrored line ends also make the line level.** Adding HORIZONTAL as well is one constraint too many.
- **Connector on a sketch point:** `originType` ON_ENTITY, `entityInferenceType` POINT, origin = `sketchEntityQuery(makeId(sketch), EntityType.VERTEX, id)`, owner = the same query with EntityType.BODY and a line of that sketch. It comes in with z up; turn it with `transform` and `rotationType`.
- **The origin and the owner may be in different sketches.** That puts both sides of a joint on one point with two owners.
- **Editing a feature keeps what hangs on it** as long as the entity ids stay. Reuse the ids when you redraw.
- **Sketch-owned connectors do reach the assembly if the sketch itself is inserted** (Insert, the sketch filter). Their names come along. This corrects the older note above, which only tried parts.
- **Derived with Placement "Base origin" and several Locations** puts one skeleton at four mounts in one feature. Onshape warns that instances belong in an assembly; for sketches it is what you want.

## Sketches through the API: read them back (2026-12-27)

- **"OK" does not mean the points are where you drew them.** The reply repeats what was sent; the solver may have picked another solution. Evaluate the solved curves with one `featurescript` call per Part Studio and compare.
- Angle dimensions need `aligned: true` and the right `clockwise`; without `aligned` Onshape takes the supplement.
- Points can be held on derived geometry with `externalFirst` and `deterministicIds` from one `evalFeatureScript` call. **Those ids change when an earlier sketch is edited:** look them up again and resend, or the sketch turns red (status WARNING).
- In an assembly the origin cannot be picked from the list for a mate. Put a named mate connector on it and mate to that.
- A Part Studio with a Derived can show the old picture after the source changes. Check the source or read the geometry back before believing it.
- **Stretch test on a branch: 7 calls** (version, branch, one edit per dimension, read the assembly, measure, delete). Right after an edit the assembly readout had re-solved the subassembly's mates but not the top level's; judge those on screen or after opening the tab.
