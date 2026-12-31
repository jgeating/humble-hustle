# Onshape: FeatureScript pasted through the browser

**Open it when:** writing a custom feature, or building a part from one pasted FeatureScript that reads the skeleton. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

## FeatureScript pasted through the browser, and native holes on derived skeletons (2026-12-16, EYOU RP50H and RP70H V3)

- **Paste FeatureScript with the clipboard.** Copy the file with `pbcopy`, click in the Feature Studio editor, then press cmd+a and cmd+v, then Commit. 26 kB went in whole. This is simpler than passing a huge string to the editor's `setValue`.
- **Compile and regeneration errors show only in the FeatureScript notices panel** (the `{!}` icon at the top right), not as editor annotations. Close that panel before you click the tab bar: while it is open, the tabs sit higher on the screen.
- **`box` is a reserved word** (use another map key). **`Z_AXIS` already exists in the standard library** ("Duplicate top-level symbol"), so give your own constants a prefix.
- **"Parent Id … used at two non-contiguous points in operation history":** every child of one id must be created in an unbroken run. Put each operation's ids under its own sub-id (`pid + "o3" + "t"`, `pid + "o3" + "cut"`). To find the part afterwards, query `qBodyType(qCreatedBy(pid, EntityType.BODY), BodyType.SOLID)`, and subtract the live tool with `qSubtraction`.
- **A Part Studio feature whose dialog shows an error is dropped if you leave it unconfirmed.** Fix the code, Commit, then insert the feature again.
- **Hole picks land on derived skeleton points that sit under your own sketch points.** A tapped hole ignores those picks ("Some selections did not produce holes"). Put each hole type's points in a sketch of their own, then click that sketch in the feature list: the field reads "Vertices of Sketch N".
- **The sketch point tool can create nothing** if you click straight after choosing it. Wait about 1 s after picking the plane and again after choosing the tool. An empty sketch has no blue under-defined marker in the list.
- **`h` and `v` constrain a point horizontal or vertical to the origin.** Select the point, then the origin, then press the key. Add a distance dimension and the seed is exact. A feature Circular pattern then spaces the rest.
- **Hole field positions change as the dialog fills.** Merge scope fills in, a red error clears, the Blind depth row appears. Zoom on the dialog after each change before the next triple-click. A misplaced click can clear the sketch-points field.
- **The hole countersink must be larger than the first diameter the dialog shows** (2.2 for a tapped M2, 1.7 for M1.6). Otherwise the field goes red.
- **The tip-angle dropdown in Hole has a "Flat" choice** for flat-bottom pin holes.
- **Typing into "Search tools" when it does not have focus fires shortcuts** (`f` fits the view, `s` starts a sketch). Click the Search tools button through its page reference first.
- **Escape closes the whole Insert dialog**, including Standard content. Close only the popup toolbar by clicking elsewhere in the dialog.
- **Isolate can block mate picks on the isolated part.** The transparent parts in front swallow the clicks. Hide the parts in front instead: select their rows with cmd-click, press `y`, and press shift+y to show them again.
- **A section view in an assembly with no planes:** click a cylindrical part face (the housing OD). The section then cuts through that face's axis.
- **ISO 10642 M2 from the far side of a 1.5 plate:** flip the primary axis, then set the Z offset to −2.0 against the countersink's outer edge for a flush head (as on the RP90L).

## FeatureScript reading a derived skeleton (2026-12-16, EYOU RP50H V2)

- **Derived sketch entities have no usable names:** `getProperty(NAME)` fails on them, and each circle or line comes in as its own wire or point body. Find each value by geometry instead: lines on a given plane, circles of a given diameter on a face plane, mate connectors on the axis.
- **`qEverything(BODY)` also returns the default planes as sheet bodies, with ±75 mm edges.** Subtract sheets as well as solids and composites before reading the skeleton.
- **`as` is a reserved word**, like `box`.
- **A throwaway probe feature shows what a derive brings in.** Have it `println` every body's circles, lines, isolated points and mate connectors. The output appears in the FeatureScript notices panel, which get_page_text can read.
- **Drag a Derive feature above a FeatureScript feature in the list** so the script sees the skeleton.
- **Moving a sketch pattern seed onto a new pitch circle:** the seed and its copies often carry hidden coincidents with the old construction circle, and adding a dimension then makes the sketch fail to solve. Deleting the seed and its copies is quicker: redraw one circle, add vertical-to-origin or coincident-to-a-construction-line plus a distance, then make a new sketch Circular pattern. In that tool, click the centre, then click empty space to commit; Return or Escape cancels the preview.
- **To make a dense sketch readable**, hide the other sketches (select the rows, right-click › Hide) and press `f`. The scroll wheel barely zooms.
- **A circle centre placed near a construction line may not snap to it.** Read the angle back, for example from the FeatureScript output, and add the coincident explicitly.

## FeatureScript part from a variable skeleton (2026-12-16, method trade round 3)

- **A new Feature Studio opens on the current std version** (3149 here). Match the header of a pasted file to it, or the editor keeps your older version.
- **Pocket corner radii in FeatureScript:** build each cut tool as a prism, fillet its convex edges that run along the cut direction (`evEdgeConvexity` plus a line-direction test), then subtract. Those edges are the pocket's inside corners. Wrap the fillet in `try silent` with smaller radii as fallbacks.
- **Per-stage `println` of `evVolume`** shows which step disagrees with an expected volume. `reportFeatureInfo` with the volume puts a quick check in the feature dialog's banner.
- **Reading long notices output:** get_page_text can miss the panel. A page script that returns the text of the element containing the printed lines reads it whole.
- **After the browser window changes size, re-screenshot before fixed-coordinate clicks.** A click meant for the notices icon opened the variable table instead.
- **Distance from a hole's axis to a point:** select the hole edge, then the bottom-right measure icon. It shows only while something is selected. That opens a Measured variable: choose Distance, pick the edge and the Origin, and tick "Use axis". The distance and its dx/dy/dz are in the dialog's (hidden) fields, which a page search reads. Cancel the feature afterwards so nothing is added. A plain edge plus Origin selection shows only the diameter, and "Minimum" without "Use axis" measures to the edge.

## FeatureScript dialog edit loop (2026-12-16, method trade round 4, featurescript)

- **`reportFeatureInfo` with the volume makes each dialog edit self-checking:** type the value, press Tab, and the banner above the dialog shows the new volume before you accept. The banner covers the dialog's green check; close the banner (its ×) first, then click the check.
- **When the connection drops, the page keeps showing the model but saves and dialogs stop.** Signs: "Poor connection" at the bottom left, the rail's Create version icon does nothing, the Versions panel spins, "Document tabs failed to load. Error code -1". Wait until the network is back, then reload; features accepted before the drop were kept.
- **The Versions and history panel has its own Create version icon** (first icon in the panel header). With the panel open the dialog layout is fixed (name box, Create button), so a version can be made in one batch of clicks.

## Surfacing an imported part through the browser (2026-12-25, one bracket)

- **Mix pasted features and ordinary ones.** Two short pasted features (exact shapes; trim and fill) with an ordinary Boolean and Fillet between them kept the look editable by hand: double-click the fillet, change its width, everything follows.
- **Custom features sit in the toolbar's last menu** (a new icon left of Search tools once the document has one). Typing in Search tools before it opens starts other tools by their shortcut letters.
- **`BOOLEAN_NON_MANIFOLD_RESULT`** means pieces touch along a line or at a point. Make them overlap.
- **`reportFeatureInfo` with the volume trimmed and filled** tells at once whether an edit did what you meant.
- **Fillet keeps a radius per setting:** switching Control to Curvature or Measurement to Width brings back that setting's own old value. Set the number last.
- **Picking an edge inside a preview:** hide the other part with the eye in the parts list; the dialog stays open.
- **Before and after from one camera:** right-click the import, Roll to here, take the picture, then right-click the last feature, Roll to end.
- **Zebra stripes, curvature and draft** are under the analysis icon at the bottom right of the view.

## Show, hide and keyboard shortcuts are out of FeatureScript's reach (2026-12-31)

- **A custom feature cannot show or hide anything, nor react to a key.** Visibility belongs to the viewer, not the model. Use a browser add-on: [`view-sets/`](view-sets/README.md) does this.
- **Do not drive the feature tree.** It draws only the rows near its scroll position, so opening groups and clicking eyes takes seconds. Onshape's page holds the whole model: every feature, body, sketch and mate with a permanent id and its visibility, nested ones included, and it sends one message to show or hide a list (about 0.2 s for 182 mates). [`view-sets/engine.js`](view-sets/engine.js) shows how: read `partStudioElementModel.nodes` or `definition.assemblyTree`, then `togglePartStudioNodeVisibility`, `sendHideShowMsg` or a batch message. These are Onshape's internals and can change: `tutorial_shots.py` doubles as the test.
- **Shift+P is Onshape's own "hide all construction".** It hides a Derived feature as a whole and leaves surfaces alone.
