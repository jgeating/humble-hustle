---
title: Onshape tools
---

Small tools for [Onshape](https://www.onshape.com), the CAD program that runs in a browser. Free to use and change.

## View sets

*Chrome add-on. December 2026.*

![One gearbox model, two saved views: with its sketches and planes, and with only the parts.](img/view-sets.jpg)

Save what is shown in a tab, then bring it back with one key. (Model pictured: [Double Differential v2](https://cad.onshape.com/documents/f6a2d073d76eb77e8afd2ede/w/aebe6308cb1d28aff017fe73/e/be367e4ae1222687d2f5cc6f) by Avenues Robotics, public on Onshape.)

| Keys | What happens |
|---|---|
| Option + Shift + 1 to 9 | Save the current view |
| Option + 1 to 9 | Bring it back |
| Option + 0 | Settings: show or hide by type, in every tab |

Number 2 starts as "hide all sketches, planes, mates and curves". Alt replaces Option on Windows.

It is an add-on because an Onshape custom feature cannot show or hide anything. It presses the eye icons in Onshape's own list, so it never edits the model. It finds things by name: rename a sketch and it tells you, then you save again. If Onshape changes its page, it may need a fix.

**Get it:** [code and install steps](view-sets/README.md)

## Crossed roller bearing

*Onshape custom feature. December 2026.*

![A crossed roller bearing with a quarter cut away. Each roller is turned 90 degrees to the next.](img/crossed-roller-bearing.jpg)

Type the bore, outside diameter and width, and get the bearing as one part, rollers included. The outside sizes are exact. The inside is a typical layout, not one maker's drawing. The picture is a rendering with the same proportions, not an Onshape screenshot.

**Get it:** [the code](../featurescript/FS_CROSSED_ROLLER_BEARING.fs). Paste it into a new Feature Studio in your document and press Commit.
