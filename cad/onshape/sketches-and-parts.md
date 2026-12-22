# Onshape: sketches, features and parts

**Open it when:** drawing a sketch, adding holes, patterns or small features, or modelling a part natively in a Part Studio. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

## Sketch traps found on a revolve profile (2026-12-15)

- **Inference gives coincidents only.** A polyline drawn by clicks got no horizontal or vertical constraints, and the closing click did not join the last point to the first. Add `h`/`v` to every line and check the profile is closed before dimensioning.
- **Default planes steal clicks.** In a Front-plane sketch, the Top and Right planes' edges lie on the sketch axes, and the Front plane fills the background: a click on a line along an axis picks the plane, and a length dimension's placing click lands on the plane ("cannot be created between these items"). Hide the planes (eye icon in the feature list) before sketching on the axes, or dimension point-to-point instead of a single line.
- **Point-to-point dimensions go aligned easily.** For a near-vertical pair, the placing click usually gives an aligned distance. Useful for chamfers: an aligned length of `1.5 mm * sqrt(2)` makes a 45° 1.5 mm chamfer once the two ends' radii are dimensioned. Expressions are accepted in the value box.
- **Tiny features (0.2 mm steps):** set the dimension to a large value (5 mm), add the missing constraints while the feature is clickable, then set it back.
- **Escape on a fresh dimension's value box keeps the dimension** (with its drawn value); delete or undo it. Delete with the dimension's text selected, never a nearby constraint icon, or a constraint goes instead.
- **A revolve needs no axis line in the sketch:** pick a mate connector (from the feature list) as the Revolve axis; its z axis is used.
- **The browser window can change size mid-session;** re-take a screenshot before trusting stored coordinates.

## Splitting a patterned sketch (2026-12-15)

- **A patterned seed will not delete** (Delete key and the context menu both do nothing). Select the pattern's `Nx` label and delete it first: the copies stay as free circles, then select seed, copies and ray and delete them together.
- **Clicking a small circle near its edge often picks the centre point;** Delete on a centre point does nothing. Zoom in (`shift+z`, about the view centre) until the circle is about 30 px across, then click just inside the edge, away from construction lines through the centre.
- **One source for a shared PCD:** in the second sketch, Use (`u`) the PCD circle and the 0° line from the first sketch, make them construction, and dimension from them. Click the circle where it really is; a miss projects whatever is under the pointer (a line's midpoint point).
- **Feature-list folders:** a click in the list keeps an earlier folder selected; click empty canvas first, then click the first row and shift-click the last before Add selection to folder.
- **External before internal:** keep every feature mating parts use ahead of every internal-only feature in the list; a sketch can only reference earlier features, so internal may use external but never the reverse.
- **Removing a vertex from a polyline:** delete one of its two segments (and any dimension on the freed end), then coincide the freed end with the far vertex; the remaining segment's vertical/horizontal constraint carries over.
- **Use on a line picks its midpoint point when clicked at the middle;** click away from the middle to project the line itself.
- **Adding to an existing folder:** Add selection to folder always makes a new folder. Right-click the old folder › Unpack folder, select old and new items, and add them to a fresh folder of the same name.
- **Zoom keys (`shift+z` / `z`) zoom about the view centre, not the pointer.** To pick a vertex of a sub-millimetre feature, temporarily enlarge it in its own sketch (e.g. a 0.3 chamfer to 1.5), make the reference, then restore the value.
- **Choosing which connectors a Derived brings:** the owner of a mate connector must be a body: a part, or sketch geometry ("Curve of …", "Point of …"). The Origin, planes, other connectors and a sketch's row in the feature list are refused. A sketch holding a single point (coincident to a layout vertex, so fully defined) works as an owner. In the Derived picker, select the owner sketches instead of the whole Part Studio (cmd-click to pick several); with Include mate connectors ticked, only the connectors those sketches own come through.
- **An owner sketch must come before its connector in the feature list** (editing a feature rolls back to it). Feature-list rows can be dragged to reorder them.

## Part Studios from a skeleton (2026-12-15, RP90L front ring)

- **Derived picker lists each sketch of the source Part Studio:** click every sketch the part needs (they stay highlighted); connectors owned by those sketches come along.
- **Close-up of a small region:** keyboard zoom anchors on the view centre and the canvas cannot be dragged. Draw a throwaway circle over the region in a new sketch, accept, right-click the sketch in the list › Zoom to selection, then edit the sketch and delete the circle.
- **Part profile from derived geometry:** Use the derived edges (they stay as region boundaries), hide derived sketches that lie edge-on along the same lines, and draw only the part's own lines.
- **Overlapping end points:** a line started on a projected end point can land 0.01 mm off it. Right-click the spot › Select other… picks one vertex; reopen Select other and shift-click the second, then `i`.
- **A view shortcut typed while a dialog field has focus goes into the field** (`shift+7` put "7" into Extrude's end type). Click empty canvas first.
- **Revolve axis:** pick the derived Output connector in the feature list (works while hidden).

## Hole, pattern and sketch details from building split part studios (2026-12-15, EYOU RP90L parts)

- **Hole only takes real sketch points.** Instances of a derived sketch pattern are not offered ("Vertices of …" gives the seed and the centre, then an error). Pick the seed vertex with right-click › Select other…, set the start plane to a derived connector, then repeat the hole with Circular pattern › Feature pattern about the axis connector.
- **Each Hole tab (Simple, Counterbore, Countersink) remembers its own last settings,** so check Hole type and Size every time. Size is a filterable list: type `M3` and click the row.
- **Pattern dialog:** after Feature pattern is chosen the features field stays active, so a click on a connector in the list adds that Derive as a feature. Click the Axis field first. After the axis is set the fields shift down about 15 px; read positions from a fresh screenshot or the angle field gets the count.
- **A hidden derived connector is not taken as an axis or plane** by clicking its row. Show it (eye) first, then click the row; hide it again afterwards.
- **Return in a dimension's value box does not always apply the value** and Return in a feature field can commit the feature. Click the green tick next to the value instead, and use Tab to leave feature fields.
- **Starting a line on an existing point:** pressing `l` and clicking at once on the point selects it and draws nothing. Use the toolbar Line button, wait a second, then click the point. Ending a line on a point works either way.
- **Lines drawn near visible derived sketches snap to them** (endpoints and lines), sometimes to the wrong item a few pixels away. Hide the derived sketches you do not want to snap to before drawing, or tie to them on purpose afterwards (select both points, `i`).
- **Point-to-point dimensions are aligned (diagonal) unless placed outside both points:** place below or above both for a horizontal distance, left or right of both for a vertical one. Line-to-point dimensions are always perpendicular.
- **Removing a selection chip is unreliable;** cancel the feature and start again.
- **Thin-walled revolved parts:** a solid revolve, then Shell (faces to remove: the open face and the bore face), then a second revolve with Add and Merge scope for any flange thinner than the wall, is far fewer clicks than drawing inner offset lines.
- **Extrude › Remove flips the default direction** to into the part; check the arrow.
- **Clicking inside the sketch dialog can activate its Sketch plane field** (the view turns orange and clicks change the plane). Accept the sketch and reload the page.
- **A Hole started on the output connector (z = 0, normal pointing out of the actuator) drills outward** and cuts nothing. Use the flip button next to Termination.
- **Fastest simple revolved part:** duplicate a finished tab whose sketch is one rectangle, delete the extra features, then double-click each dimension and type the new value (the value is preselected; Return applies it). Change the dimensions in an order that never makes the rectangle cross itself.
- **Rectangles dimensioned to the origin keep their width:** setting one side moves the whole rectangle until the second side is set. Draw extra rectangles snapped to existing corners and lines to save dimensions.
- **Revolve › New with several touching regions makes one part per region.** Unite them with Boolean › Union. Regions that only touch at a corner stay separate.
- **A 0.2 mm wide region could not be picked at the usual zoom.** Make thin steps part of a larger region or skip them.
- **Assembly › Insert from the current document places each Part Studio at the origin** with no placement click. For parts built in one skeleton frame, insert them all, select all instances, right-click › Fix.
- **View cube curved arrows turn the view 15° per click** (six clicks for 90°).
- **The right-hand panel icons toggle side panels** (for example Configurations). A stray click there opens a panel that shifts the view; click the same icon again.
- **Check every skeleton connector's origin entity.** "On entity" with a sketch vertex can land on a nearby axis point instead of the origin; a connector 0.2 mm off is invisible on screen. Measure connector to connector (select both rows, then the Measure readout at the bottom right) and compare with the spec. Point the main frame at the Part Studio Origin.
- **Splitting a skeleton sketch:** roll back to just after the old sketch (right-click › Roll to here), add the new sketch there (it lands in the same folder), then Roll to end. A connector only travels through a Derive whose selected sketches include its *owner entity*, so moving a connector's owner to the new sketch removes it from every Derive that picked only the old one. Add the new sketch to each consumer's Derive; Onshape re-finds the connector by ID, and the features rebuild without reselecting.

## Native part modelling: what tripped a careful agent (2026-12-15, two brackets in the browser)

- **Dimensions:** press Escape before each new `d`. Otherwise the first click of the next dimension is swallowed and no dimension is made.
- **The screen scale changes after every driving dimension.** Re-read positions from a fresh screenshot before the next pick. Old pixel positions land on the wrong entity, or inside a region instead of on its edge.
- **Hole tool, "Start from selected plane":** this is the way to put the counterbore on the far face, with points picked from a derived pattern sketch on the near face.
  - It clears the head path *through the whole part* behind the start face.
  - Any material over a screw head is cut away silently. Check the volume, or look for unexpected slots.
  - This is also a free check that every screw head can go in.
- **Extrude "Add" between bodies that only touch face to face** reports "Boolean resulted in no geometry change" and does not merge. Overlap the new body by a millimetre or two.
- **Feature mirror of an "Add" extrude can fail** ("could not create all instances", even with Reapply). A second extrude from the same sketch, with the direction and the starting offset flipped, works.
- **Starting offset has its own direction arrow.** Flipping the main direction does not flip the offset. Check the preview against a reference part.
- **A fillet on an edge that runs tangent into an arc fails.** An example is a straight upright side meeting a round top. The same fillet succeeds in OCC (build123d).
- **Mass properties of a hidden part shows its old value** (the part name turns red). Show the part, then reselect it.
- **Boolean with a Derived part as the target fails.** To compare two versions, roll the feature tree back ("Roll to here") and read the volumes stage by stage.
- **Clicking a sketch's eye in the tree while a feature dialog is open selects the sketch instead.** Close the dialog, or use right-click › Show.

## Small detail features (2026-12-15, EYOU RP90L vendor match)

- **A sketch circle's diameter dimension can fail with "A dimension cannot be created between these items"** when the circle overlaps part edges. Instead, use the circle only for its centre point and cut with Hole (Simple, custom diameter, "Start from sketch plane", Blind). If Hole's preview points out of the part, use the flip arrow next to Termination. The flip can also clear Merge scope, so check that field again.
- **Hole fails with "Hole creates invalid geometry"** when the hole is exactly tangent to a face, for example a Ø2 hole whose edge touches the OD. Move the centre to break through cleanly, or keep it clear of the face.
- **Feature mirror of a Hole failed.** Mirror the circle in the sketch instead: search for the sketch "Mirror" tool, click the mirror line first, then the circle, and add the new centre point to the same Hole. A feature Circular pattern of the Hole then works. Use a skeleton mate connector as the pattern axis.
- **Dimension inputs open with the value selected:** type the new value straight away. Pressing cmd+a first can select the page instead, and the edit is lost.
- **Fields shift between dialogs.** An Offset tick or a Blind depth moves the rows below it, so a typed value can land in the wrong field (Angle instead of Instance count). Read the dialog again after each change.
- **An uploaded import does not show in the tab bar until the page is reloaded.** Check the notifications panel (it lists each import's steps) before uploading again.
- **Version descriptions refuse `>` and `<`** ("Description cannot contain HTML"). Write "to" instead of an arrow.

## Sketch seeds, patterns and holes on an existing part (2026-12-15, EYOU RP90L V6 polish)

- **Check every hole seed with the status-bar readout.** Select a sketch point and the bar at the bottom right shows `Point: X Y Z`. In one sketch a "33" dimension looked right, yet the point sat at Y 31.35. Read the coordinates before you cut.
- **The origin pixel is crowded.** Lines drawn "from the origin" often start on a nearby endpoint instead, so the click lands on that endpoint and a dimension from it measures the wrong thing. Dimension from the Origin row in the feature list instead (point to the axis line), then read the point again.
- **A sketch circular pattern's centre is wherever the seed started, and nothing constrains it.** If the seed line did not start exactly on the origin, every instance is off. For exact pitch-circle features, cut one seed with Hole and use a feature Circular pattern ("Feature pattern"). For the axis, pick a circular part edge such as the OD rim, not a sketch line.
- **Hole "Start from part" fails when the sketch plane lies inside material.** For example, with bosses 0.05 proud of the sketch plane, the preview runs from the far side of the part. Use "Start from selected plane" and pick the boss top or post end face. For a countersink on the far face of a plate (screws from behind), pick that face too.
- **The countersink diameter must exceed the hole's clearance diameter.** A tapped M2.5 shows a 2.7 clearance, so a 2.6 countersink goes red. Use 2.9 or more.
- **Hole leaves Merge scope empty when the sketch is on a default plane of a one-part studio.** The feature turns red. Click the Merge scope field, then the part in the view.
- **Wait about 1 s between dimension picks.** Fast clicks give "A dimension cannot be created between these items". The same picks then work with pauses: `d`, first entity, wait, second entity, wait, place.
- **Preselect the plane before clicking Sketch.** Clicking Sketch first can scroll the feature list, so the click meant for "Top" lands on "Right".
- **Do not rename a feature by typing into its dialog title.** If the title has not taken focus, the letters reach the canvas as shortcuts and open other tools (one opened a Revolve). Use right-click › Rename in the feature list instead.
- **Show a hidden sketch with right-click › Show.** In a narrow feature list the eye icon sits further right than it looks, at about x 185.
- **To change several standard-content screws:** right-click one › "Select instances with same configuration", right-click again › Edit standard content instance, change the length, press Update, then ✓. All selected instances change.
- **Create version is the second icon in the left rail.** The first icon is Versions and history. The count in the top bar is not the version count. The Named views list can show "No views created" and still refuse a name as "already in use".
- **Changing a part's hole style breaks fasteners mated to those hole edges.** Switching the output cap's plain holes to countersinks turned their three Fastened mates red. Re-mate after any hole-style change, and check Mate features for red icons.
- **Edit standard content cannot change the Component** (cap head to countersunk head): the field is greyed out. Delete the instances and insert the new type. With form_input, set the Component, then the Size, wait for the list to reload, and only then set the Length. Otherwise the size quietly stays at its old value; check the inserted part's name, for example "…M2x0.4 x 5".
- **Replicate across separate pockets:** each counterbore floor is its own face, so "Match edges on face" finds only one. "Match edges on plane" with one pocket floor finds all 12. Delete the old Replicate after moving its seed; it goes red as soon as the seed's mate changes.
- **Picking a hole edge through a pocket can grab the part underneath.** The tapped hole in the housing below won over the ring's own edge, and the connector name in the mate dialog showed "Housing". Hide the part underneath for that pick. For a screw's own connector, pick its "Near" row in the instance list rather than clicking the screw.
- **A screw that goes in from the far side lands upside-down.** Use the mate's flip-primary-axis button, then tune the Z offset in a section view. The offsets that gave a flush head here were: ISO 10642 M2 −2.0 and M2.5 −2.6 against the countersink's top rim.
- **A section view is not saved with the document**, and after a reload it comes back off. A section on the Front plane keeps the back half, so look from Back (shift+2) to see the cut.

## Lessons from the RP70H follower build (2026-12-16, side session)

- **Use real sketch lines to close a region.** "Use" on derived skeleton curves can pick short segments split by other derived sketches' points, leaving open ends. Derived curves alone never close a profile. Draw your own lines snapped onto the derived vertices.
- **Where you place a dimension sets its type.** Placed between the two points' y values it is a vertical distance; placed outside, it is aligned. Escape does not cancel a dimension that is already placed.
- **A duplicated Part Studio keeps the source's hidden state.** Derived sketches hidden in the source stay hidden in the duplicate. Show them in the expanded Derive feature before picking.
- **Choosing a feature-pattern axis by clicking a model face** adds that face's feature to "Features to pattern". Use a derived line, a circular edge or the Output connector row instead.
- **Annular parts are fastest as an offset plane, two diameter circles and an extrude.** Duplicate a finished tab, then edit the offset, the two diameters and the depth.
- **The scroll wheel zooms only about 2 % per tick.** "Zoom to selection" on a sketch line is the quick way in.
- **When a sketch region lies on a part face, clicking it in Extrude picks the face.** Use right-click › Select other… › "Face of Sketch N".
- **Ticking "Starting offset" in Extrude resets New/Add to New.** Set Add again afterwards.

## Native part from a variable skeleton in the browser (2026-12-16, method trade round 3)

- **Feature and sketch dialogs can be dragged by their header.** Move the dialog off the area you are drawing in (for example below the X axis when only v ≥ 0 matters); it stays there for later dialogs.
- **`r` is the centre-point rectangle, `g` the corner rectangle.** A centre rectangle drawn with "corner" clicks comes out twice the size around the first click.
- **A sketch hides itself after its first extrude.** Right-click › Show brings it back, and it then stays visible for the following extrudes from the same sketch. The eye icon position moves as the list scrolls, so a fixed-position eye click often misses.
- **Sketch fillet:** pick the fillet tool, click the vertex, press Return to open the radius box, type the radius, Return. Without the first Return only a preview appears.
- **A sketch region narrower than about 10 px cannot be picked:** the click takes the edge instead and Extrude switches to Surface. Zoom in first, or keep thin strips out of shared sketches.
- **A region that looks closed may not be.** A line end that stopped a fraction of a millimetre short, or a closing line that snapped to an edge midpoint, leaves the region unpickable or merges it with its neighbour; one such merge made an extrude cut the whole outer region. Check that the region is shaded before leaving the sketch, and pick regions with a preview screenshot.
- **Constraining a sketch line on an offset plane to the skeleton's construction line fails** ("Sketch could not be solved"), also on the Front plane. Pick Origin in the feature list instead (select the sketch entity, scroll the list up, shift-click Origin, then the constraint key).
- **If a dimension's value box did not open, the typed value goes to the canvas as shortcuts:** digits switch the view (one turned it to Left). `shift+5` then `f` restores a fitted Top view.
- **Clicking a feature-list row can scroll the list first,** so a double-click to edit a variable opens the wrong row. Scroll the list to the top, then double-click by position.
- **A hidden default plane is not taken as a mirror plane by clicking its row.** Type its name in the feature filter, right-click › Show, then click the row with the plane field active.
- **Dimension expressions take trigonometry:** `#rb*cos(15deg)` and `#rb*sin(15deg)` place a hole seed on a variable bolt circle without a construction line.
- **A driving-variable change can rebuild with no error and a wrong part.** Changing the skeleton length made a multi-region extrude re-resolve to a different region (volume dropped instead of rising). Read the volume after every skeleton edit; prefer one sketch per extrude for anything that moves with the skeleton.

## Native variable-driven part (2026-12-16, method trade round 4, native)

- **Some tools only start from a page-reference click.** Clicking a toolbar dropdown item by coordinates (Variable, Circular pattern) closed the menu and started nothing; a Search tools result did the same for Circular pattern. Opening the dropdown, finding the item ("Circular pattern") by page search and clicking its reference worked every time. Once Variable has been used, its own toolbar icon appears and works.
- **Never click a page reference that the search reports as hidden.** A hidden "Chamfer" reference resolved to the top-left corner, hit the Onshape logo and left the document. Chamfer has its own toolbar icon next to Fillet.
- **Hole "Start from sketch plane" on the Top plane drills along +Z** (into a part that sits on +Z). Flipping it makes it miss: the only signs are a red Merge scope and a red feature in the list. Extrude › Remove from the same plane defaults to −Z instead and needs the flip.
- **Hole depth is the full-diameter depth;** the 118° point is added below it (a 4-deep dowel and a 12-deep rod hole matched the expected volume exactly).
- **Extrude starting offset takes a variable** (`#t`). Features stacked on a plate this way follow a thickness change with no other edit; a cut with a fixed numeric offset keeps its floor where it is.
- **A dimension placed near the right edge of the canvas** can land on the right-hand panel icons and open a side panel; the typed value then goes to the page as shortcuts.
- **Dimension to the origin:** clicking the Origin row in the feature list as the second entity did not register (the dimension measured the first entity alone); clicking the origin glyph in the view did.
- **Read a volume after a variable edit in one batch:** double-click the variable row (its value is preselected), type the value, Tab, accept, click the part in the Parts list, click the Mass properties icon, then a page search for "Volume textbox".
