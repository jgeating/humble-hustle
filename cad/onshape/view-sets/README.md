# Onshape View Sets

A Chrome add-on: save what is shown in an Onshape tab, bring it back with one key. It clicks the eye icons in Onshape's own list, so it uses 0 API calls and never edits the model. (FeatureScript cannot do this: it has no access to show/hide or to keys.)

| Keys (Option or Control) | What it does |
|---|---|
| Option+Shift+1 … 9 | Save what is shown now, for this tab |
| Option+1 … 9 | Bring it back |
| Option+0 | Settings: per number, Show / Hide / Leave by type, for every tab |

- View 2 starts as "hide all sketches, planes, mate connectors, mates, origin and curves". A view saved in a tab wins over the by-type rule.
- Matching is by name. A renamed item is skipped and named in the message; save again to fix it. Lines made after a save are hidden, new parts are left alone.
- macOS uses Control+1 to switch desktops unless that is turned off, so Option is the safe key.
- Saved views live in this Chrome only.

Install: [download this repository](https://github.com/jgeating/humble-hustle/archive/refs/heads/main.zip) and unzip it. In Chrome open `chrome://extensions`, turn on Developer mode, press Load unpacked and pick `cad/onshape/view-sets`. Reload open Onshape tabs. Leave the folder in place.

If Onshape changes its page: every class name is in `rows.js`. `sets.js` holds the views, `panel.js` the keys and panel.
Tested 2026-12-31 in a clean Chrome 159 on a public part studio (55 features, 24 parts) and assembly (82 instances, 88 mates): save, hide, restore, rename, fast presses, reload. About 1.2 s and 0.7 to 3 s per switch.
