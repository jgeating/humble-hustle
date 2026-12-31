# Onshape: setup and driving the browser

**Open it when:** before the first Onshape session on a machine, or when a click, menu or dialog does not do what you expect. Sections are as they were written, oldest first; the index is [`../ONSHAPE_GOTCHAS.md`](../ONSHAPE_GOTCHAS.md).

## Zero-call setup

- **Simplest route: the owner's own Chrome on the laptop**, driven by a browser extension the agent controls (Claude in Chrome). The owner's Onshape sign-in is already there; if it has lapsed, the agent stops at the sign-in page and the owner signs in. Use the workstation route below only for long unattended work.
- **Route that works (2026-12):** Google Chrome on a Linux workstation with a dedicated profile folder (`--user-data-dir`) and the DevTools port on localhost only (`--remote-debugging-address=127.0.0.1 --remote-debugging-port=9222`). Claude Code on the same machine reaches it through `chrome-devtools-mcp --browserUrl http://127.0.0.1:9222 --no-usage-statistics`. The sign-in lives in the profile folder and survives restarts of the agent.
- **Block the API route in the agent's working folder.** A Claude Code account may carry a claude.ai Onshape connector (the Labs FeatureScript MCP), which spends calls. Deny it in the folder's `.claude/settings.json`: `"deny": ["mcp__claude_ai_Onshape", "mcp__claude_ai_Onshape__*"]`. Deny rules apply even before the folder is trusted; allow rules do not.
- **Sign-in is the owner's.** Never type the password. With the browser on a remote machine, the owner forwards the DevTools port (`ssh -N -L 9223:127.0.0.1:9222 <workstation>`), opens `chrome://inspect/#devices` in their own Chrome, adds `localhost:9223` under Configure, and clicks **inspect** on the Onshape tab: the DevTools screencast takes clicks and typing (the forward is tested; the screencast sign-in is not yet).

## Linux desktop traps

- **Chrome hangs at start on a locked GNOME Wayland session** with `--ozone-platform=wayland`: no window, no DevTools port, no error. Run it on the session's Xwayland display instead (`--ozone-platform=x11`, `DISPLAY=:0`, `XAUTHORITY=/run/user/<uid>/.mutter-Xwaylandauth.*`).
- **The keyring prompt blocks a headless start.** With an auto-login desktop the login keyring is locked, and Chrome waits on an unlock dialog nobody sees. Pass `--password-store=basic`.
- **Keep background pages rendering:** `--disable-backgrounding-occluded-windows --disable-renderer-backgrounding --disable-background-timer-throttling`, since nobody looks at the window.
- **Headless Chrome works too** (`--headless=new`), but its user agent says `HeadlessChrome`, which sign-in pages may refuse. Prefer a real window on the Xwayland display.

## Part Studio UI

- **The name in a feature dialog's header is not a text box.** Clicking it and typing sends the keys to the page as shortcuts; Return closed the dialog and the feature lost its reference (it turned red). Name a feature after accepting it: right-click it in the feature list › Rename (2026-12-15).
- **An offset plane goes along the reference's normal.** For a negative offset, click the arrow next to the distance; it does not take a minus sign. The flip resets if the reference is picked again (2026-12-15).
- **Search tools** (the box at the top right of the toolbar) finds any feature by name: click it, type `Plane`, click the result. Steadier than toolbar icons by position.
- **The first dimension in a sketch scales the whole sketch**, other unconstrained geometry included. Put the first dimension on the outermost circle before drawing the rest, or expect everything to move (2026-12-15).
- **Dimension value box:** after placing a dimension, triple-click inside its box, type the value with units (`59 mm`) and press Return. Escape cancels the edit and puts back the drawn value; clicking near the box's check mark can hit Tolerance options instead (2026-12-15).
- **Place a dimension off the sketch plane's square.** A placing click that lands on the plane makes Onshape try to dimension to the plane ("A dimension cannot be created between these items"). Cancelling a half-made dimension with the box's X can leave a grey reference dimension behind; select it and press Delete (2026-12-15).
- **Sketch circular pattern leaves its centre point free.** The pattern guesses the sketch origin as its centre but adds no constraint, so the copies stay blue and the sketch reads "not fully defined". Click the point at the origin (that picks the pattern centre), shift-click Origin in the feature list, press `i` (coincident); everything turns black. Small entities are hard to pick: make the seed big for the pattern, then dimension it back (2026-12-15).
- **Accepting a sketch pattern:** set the count by double-clicking the `3x` label, typing, Return, then click empty canvas to accept. Escape drops the whole pattern (2026-12-15).
- **Check "fully defined" from the feature list:** hover the sketch; its tooltip says "is not fully defined" when it is not, and the icon carries a small badge (2026-12-15).

## Native sketches and features, start to finish (2026-12-31, one bracket, 38 features)

- **Hover before every sketch click:** a few pixels off, then on the point, wait 1 s, then click. Without it a centre clicked on the origin gets no coincident, and a quick second pick with the dimension tool gives a distance instead of an angle.
- **Typing a dimension straight after drawing drops the second character.** Send the first digit as a key press, wait 1 s, type the rest. Dimensions placed with `d` take cmd+a and the whole value, `#names` included.
- **Hide the planes (`p`) before sketching.** Otherwise a line on an axis picks the plane, and the typed value fires shortcuts that flip the view.
- **`n` flips between the two sides of the sketch plane;** shift+1, 3, 4 and 5 are front, left, right and top.
- **To dimension to a plane, click its edge in the view.** Picking it in the feature list does nothing.
- **Circular sketch pattern away from the origin** centres on the origin. Accept it, click the pattern's centre point, click the real centre, press `i`.
- **Slot tool:** it copies its line's construction style, so make the line construction afterwards. Accept with a click on empty canvas.
- **Feature mirror of a cut can fail** until "Reapply features" is ticked.
- **Extrude Remove from Top goes down by default:** flip it. With the part visible, the merge scope fills itself in.
- **Hole "Start from part" can drill from the wrong side.** "Start from selected plane" with the face works. Flipping the direction clears the merge scope.
- **Fillet "Control: Distance" is the plain round;** an account may open on Width or Curvature.
- **`y` hides a part and may not bring it back:** use the eye icon in the parts list.
- **Search tools:** type the name and press Return. Clicking the highlighted menu entry can close the menu without starting the tool.
- **Dialog fields move as picks are added:** take a new screenshot before typing.

## Building a part on derived skeletons (2026-12-31)

- **Extrude "Up to vertex" takes a mate connector plus an offset:** the clean way to drive a depth from a skeleton frame.
- **A mate connector works as a sketch plane** and can be picked from the list while hidden.
- **Hide the part before sketching or picking skeleton points,** or clicks snap to its edges. Then pick it in the parts list as merge scope.
- **An arc or line end can snap to a hidden edge.** Turn on Show constraints and delete the stray one.
- **Offset from a derived outline:** draw a short construction line from its end point, put the far end on your circle, dimension the line.
- **The Derived picker reopens on the last-used tab.** Click "Current document" before searching.
- **Expanding a Derived scrolls the feature list,** so row positions change.
