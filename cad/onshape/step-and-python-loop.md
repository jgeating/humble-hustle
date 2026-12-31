# Onshape: STEP import and the script-model loop

**Open it when:** bringing a build123d or other script model into Onshape as STEP, or updating one already there. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

## STEP import and Update from a script model (2026-12-15)

- **Import without the file picker:** the page has hidden file inputs. Setting a file on the first one (the agent's `file_upload`) opens the Import dialog directly.
  - **Combine to a single Part Studio** gives one tab, with one part per STEP solid, named from the STEP labels. This tab is only a staging tab. For production CAD, derive each part into its own Part Studio.
  - Each part keeps its own coordinates, so parts built in their own link frames all overlap at the origin. That is fine.
- **The uploaded file is kept** as a STEP element in an auto-made **CAD Imports** folder (tab manager).
  - Right-click it › **Update...** replaces the file, and everything downstream rebuilds: the Import feature, the Derives that picked its parts, and assemblies.
  - Update opens the browser's file chooser through the *second* hidden file input; set the file there.
  - Check the round trip with Mass properties against the script's volume; it matched to 0.2 mm³.
- **A Part Studio holding parts is offered in other Derived pickers.** So the import studio can feed each link studio, one part per Derive.
- **The tab manager panel shifts the whole layout.** Close it (× at its top right) before using fixed click positions.
- **Sketches used by a feature hide themselves.** To extrude a second set of regions from the same sketch, show it first. Pick from a view where the sketch is in front of the part: a sketch on the base plane needs the Bottom view (`shift+6`), or the pick takes the part face.
- **The sketch origin cannot be picked while the Origin is hidden.** The click goes through to whatever is behind it (a bore) and the dimension fails. Show the Origin while dimensioning to it.
- **A Hole feature puts its counterbore on the start face,** the plane of the points. For a counterbore on the far side, sketch the counterbore and through-hole circles on the far face (snapped to the derived hole centres, then a sketch circular pattern), and cut them with two Extrude › Remove features.

## Python → Onshape design loop (2026-12-15, build123d links + real screws)

- **A 3-D OCC fillet on a full-revolution edge** (a turned part's collar root) imports into Onshape with the wrong volume. One test read +34.5 cm³ (+9.5 %); the plain revolve and the profile-drawn fillet both matched exactly.
  - Draw such fillets as arcs in the 2-D profile before the revolve.
  - Always read back Mass properties after an import or Update: it was the only thing that caught this.
- **"Combine to a single Part Studio" can take over a minute** for a new STEP. Only the STEP element shows at first; the Part Studio appears later. Wait before importing again.
- **Update keeps the part names from the first import.** Changed STEP labels do not rename existing parts. Get the labels right before the first import.
- **The browser upload limit is about 10 MB per file.**
  - Deep-copied threaded screws (36) made a 29 MB STEP.
  - One labelled compound per screw instance keeps the geometry shared (2.5 MB) and every name.
- **The Reference manager ("update to latest / selective update") acts on the open tab only.** Version-bump each Part Studio that derives a publication.
- **A Derive's version can be chosen directly:** Part Studio field › version-graph icon › pick the version. This works even when no "newer version" badge shows yet.
- **A .zip upload is stored as a plain file, not translated**, with either import choice. Upload each STEP on its own.
- **Re-exporting a vendor STEP through OCC roughly doubles its size** (5.2 → 11.4 MB, 9.1 → 12.3 MB), past the upload limit. To place a vendor part in new coordinates without that, rewrite the STEP text instead: transform every 3-D CARTESIAN_POINT and DIRECTION, but leave alone the axis placement listed in the SHAPE_REPRESENTATION, which readers apply as a location (moving it too places the part twice). Exact for 90° turns, and the file stays its original size.
- **"Combine to a single Part Studio" with two files selected still made one Part Studio per file.** To see several imports together, make a new Part Studio and Derive each one with Placement "Base origin". The parts stay in their STEP coordinates.
- **Swap an import under a Derive** by editing the Derive and picking the new Part Studio. Back out of the drilled-in part list with the "<" arrow first, or the search finds nothing.
- **"f" (zoom to fit) fits the selection when something is selected**, for example right after confirming a feature. Press Escape and click empty space first.
- **A STEP made of labelled compounds (one per screw), imported with "Import to this document", becomes an assembly plus one Part Studio tab per instance** (about 70 tabs for 70 screws). It also makes a single "<name> parts" Part Studio, which is the one to Derive. Import such files with "Combine to a single Part Studio" instead.
- **If the browser window is covered or on another desktop Space, screenshots time out**, even though the page reports itself visible and DOM actions still work. Ask for the window to be brought to the front.
- **Clean, high-resolution views without an image export:**
  - Hide the planes ("p") and the Origin (right-click › Hide).
  - Turn on View in high quality (view-cube menu).
  - Use the named views: shift+1 front, shift+4 right, shift+5 top, shift+7 iso.
  - A browser region capture comes back at the display's native density (about 2.4 px per CSS px here), so tiles stitch into a sharp large image.
  - Move the pointer off the canvas first: hover highlights parts.
  - Each named view re-zooms to fit.

## Edit-loop test (2026-12-16, method trade round 2b)

- **The STEP Update route that worked:**
  1. Tab manager (bottom-left icon) › CAD Imports folder › right-click the .step › Update...
  2. Set the file on the second hidden file input (the one that appears after the menu click).
  3. The Part Studio rebuilds in about 10 s and keeps its tab.
- **Mass properties is the bottom-right icon in a Part Studio.** Pick the part from the Parts list, then read the Volume row.
- **The Import dialog's Import button moves after you choose "Combine to a single Part Studio".** A fixed-coordinate click can miss it and nothing imports. Click it by its page reference instead, and check the notifications panel for a new "Import …" entry.
- **An open tab manager moves the Feature Studio's Commit button.** A paste then stays uncommitted: the tab title shows a leading `*`. Close the tab manager before you commit, and check the title for the `*`.

## STEP edit loop from a variable skeleton (2026-12-16, method trade round 3, build123d)

- **A STEP Update can be done in one batch:** CAD Imports folder in the tab bar › right-click the STEP tab › Update... › set the file on the second hidden file input, wait about 10 s. The STEP tab is renamed to the new file's name; the Part Studio tab and the part keep theirs.
- **A STEP import does not follow the skeleton.** The script's driving value and the skeleton variable are two separate edits that nothing checks against each other. Check the skeleton after the change (select its line: the readout gives the length).
- **The Mass properties panel opens with the last selection.** Clicking the part again then removes it and the fields go blank. Read the panel first, and click the part only if Volume is empty.
- **Clicks sent back to back with no wait can be dropped** (an edge pick, then a shift-click on Origin). Put a 1 s wait between selection clicks.
- **Shift-click in the feature list selects a range**, not one extra item. To add Origin to an edge selection, select the edge in the view first, then shift-click Origin right after it (it worked that way), or use the Measured variable's entity field.
- **Checking a move along X:** a Measured variable (Distance, Minimum) from an end edge to the Origin fills hidden dx/dy/dz fields that a page search reads. Cancel the feature afterwards.
- **The part's context menu changes once a material is set** ("Assign material" becomes "Edit material" and the rows shift). A fixed-position click meant for Edit appearance opened Copy part (a Transform). Take a screenshot of the menu before clicking.

- **Assembly insert, many parts (2026-12-16):** clicking single parts in the Insert dialog placed some small parts away from their Part Studio positions, and fast consecutive clicks were dropped. Clicking the whole Part Studio row inserts every part where it sits in the studio, so split the parts into one Part Studio per rigid group (a FeatureScript choice per side) and insert each studio whole. That grouping is for concepts only: production CAD has one Part Studio per part, and each one is inserted whole the same way.
- **FeatureScript MCP `test_featurescript` (2026-12-16):** the lambda is called as `(context, <map>)`, not `(context, id)` as the tool text says, so `id + "x"` fails. Make your own with `const id = newId() + "tp";`. Each call costs 3 API calls even when it fails, and `get_api_usage` lags by about one call. Doc search and usage reads measured 0; `create_geometry` measured 10.
- **Id parents must be contiguous (2026-12-16):** every op under `id + "add"` has to run in one unbroken stretch. A boolean or chamfer with another id in between throws "Parent Id … used at two non-contiguous points in operation history" at the next op under that parent. Put each phase's ops, booleans included, under one parent.

## STEP import loop, single part (2026-12-16, method trade round 4, build123d)

- **In a Part Studio the Create version icon is the top icon of the left rail** (tooltip "Create version..."); hover to confirm before clicking. Its dialog preselects the name (V1, V2…): triple-click, type, Create.
- **Mass properties value without a screenshot:** open the panel, then a page search for "Volume textbox" returns the value as text (e.g. "53131.767 mm3").
- **A new Part Studio from "Combine to a single Part Studio" appears in the tab bar without a reload** in this run, next to a CAD Imports folder tab; the import took under 10 s for a 208 KB STEP.
- **If the browser window changes height mid-run, every fixed position from an earlier screenshot is off** (the tab bar moved about 30 px). Read `innerWidth x innerHeight` before a run of fixed clicks.

## Whole-robot STEP import with joints (2026-12-24, Penny V4, 1,200 instances)

- **"Import to a single document" fixes every loose part** in the assembly that holds it, so a rigid body only needs one Group to hold its nested sub-assemblies. A part made of several solids comes in as its own small assembly tab.
- **A script cannot read imported part names** (`getProperty` NAME came back undefined for 596 of 596). Match solids by volume plus centre point in the part's own coordinates; 589 of 596 matched within 0.5, the rest had been changed by Onshape's healing.
- **One pasted feature can set material and colour on every part** (`setProperty` MATERIAL and APPEARANCE). Read the total back with Mass properties.
- **Joint frames on imported parts:** a FeatureScript that makes a speck-size part per rigid body with `opMateConnector`, reading the skeleton sketches. Append new connectors at the end so mates keep theirs. Their names do not take; keep the order written down.
- **Section views accept a mate connector as the plane.** Named views store the section. Editing a section keeps the old plane: remove it, or the two cuts combine.
- **Files over 10 MB:** zip, split, set the pieces on an input you add to the page, join and unzip them in the page, then hand the file to Onshape's own `#upload-file` input. An 89 MB STEP took about 10 minutes to translate.
- **Lock (padlock on hover) grounds a sub-assembly**, which has no Fix.
