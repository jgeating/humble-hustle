# View sets: how to use it

Turn sets of sketches, planes and surfaces on and off in Onshape with one key. On Windows, use Alt where this says Option.

## 1. Install it

1. [Download the add-on](https://humblehustle.dev/downloads/onshape-view-sets.zip) and unzip it somewhere it can stay.
2. In Chrome, open `chrome://extensions` and turn on **Developer mode** (top right).
3. Press **Load unpacked** and pick the unzipped `view-sets` folder.
4. Reload any Onshape tab you had open.

![Chrome's Extensions page with Developer mode on, the Load unpacked button, and Onshape View Sets in the list.](../img/view-sets-1-install.jpg)

## 2. Hide everything but the solids

Press **Option + 1**. Sketches, planes, mate connectors, mates, curves, points, surfaces and the origin all go.

![A gearbox model with only its parts showing.](../img/view-sets-3-hidden.jpg)

*Model pictured on this page: [Double Differential v2](https://cad.onshape.com/documents/f6a2d073d76eb77e8afd2ede/w/aebe6308cb1d28aff017fe73/e/be367e4ae1222687d2f5cc6f) by Avenues Robotics.*

## 3. Save a set

Show the sketches, planes or surfaces you want in the set, then press **Option + Shift + 2**. A message says what was saved. Solids are never part of a saved set.

![The same model with sketches and a plane showing. The message reads: Saved 2, 4 sketches, 1 plane.](../img/view-sets-2-save.jpg)

Each tab has its own sets, on numbers 2 to 9. In an assembly, first open the sub-assembly that holds a sketch or mate you want in the set.

## 4. Turn it on and off

Press **Option + 2** to hide the set you just saved. Press it again to show it. If only some of it is showing, the next press shows the rest.

You can have 2 and 3 on together. Something that is in both goes off with either one. For one set alone, press **Option + 1** first. A set usually takes about half a second, longer with dozens of items in it.

## 5. Make a set by type, for every tab

Press **Option + 0** for the settings. Under any number, open **Set by type** and tick the types it should turn on and off. Here, number 3 is all sketches and planes.

![The settings panel with number 3 opened: Sketches and Planes are ticked.](../img/view-sets-4-settings.jpg)

If a tab also has its own saved set under that number, the saved set wins. **Clear** removes it.

## 6. When a name changes

Sets go by name. If you rename or delete something, the rest still works, that item stays as it is, and the message names it. Save the set again to fix it.

![The message reads: Not found (renamed or deleted): Sketch 7.](../img/view-sets-5-renamed.jpg)

## If something does not work

- **Nothing happens:** click an empty spot in the 3D view and try again. The keys are ignored while you type in a box.
- **"View Sets was updated":** reload the Onshape tab. Chrome cuts the add-on off from tabs that were open when it changed.
- **"No feature list found":** open the list on the left side of Onshape.
- **One number never responds:** another program on your computer may be using that shortcut. Try **Control + number** instead, though a Mac may use Control + 1 to switch desktops.
- **It stops working one day:** Onshape probably changed its page. Download the add-on again, or leave a comment on this site.

It never edits your model, and your saved sets stay in your own Chrome.
