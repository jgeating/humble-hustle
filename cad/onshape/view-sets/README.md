# View sets: how to use it

Save what is shown in an Onshape tab, then bring it back with one key. On Windows, use Alt where this says Option.

## 1. Install it

1. [Download the add-on](https://humblehustle.dev/downloads/onshape-view-sets.zip) and unzip it somewhere it can stay.
2. In Chrome, open `chrome://extensions` and turn on **Developer mode** (top right).
3. Press **Load unpacked** and pick the unzipped `view-sets` folder.
4. Reload any Onshape tab you had open.

![Chrome's Extensions page with Developer mode on, the Load unpacked button, and Onshape View Sets in the list.](../img/view-sets-1-install.jpg)

## 2. Save a view

Show and hide things as you like, then press **Option + Shift + 1**. A message says what was saved.

![A gearbox model with sketches and a plane showing. The message reads: Saved view 1, sketches shown 4, planes 1, parts 26.](../img/view-sets-2-save.jpg)

The count includes composite parts. Each tab has its own nine views, 1 to 9.

*Model pictured on this page: [Double Differential v2](https://cad.onshape.com/documents/f6a2d073d76eb77e8afd2ede/w/aebe6308cb1d28aff017fe73/e/be367e4ae1222687d2f5cc6f) by Avenues Robotics.*

## 3. Switch

Press **Option + 2**. It comes set up to hide every sketch, plane, mate connector, mate, curve and the origin.

![The same gearbox with only its parts showing.](../img/view-sets-3-hidden.jpg)

Press **Option + 1** and your saved view is back. A switch takes about a second, or up to three in a big assembly.

## 4. Make a rule for every tab

Press **Option + 0** for the settings. Under any number, open **Set by type** and choose Show, Hide or Leave for each type. Here, number 3 shows all sketches and hides all parts.

![The settings panel with number 3 opened: Sketches set to Show, Parts set to Hide, the rest set to Leave.](../img/view-sets-4-settings.jpg)

If a tab also has its own saved view under that number, the saved view wins. **Clear** removes it.

## 5. When a name changes

Views go by name. If you rename or delete something, the rest still works and the message names what is missing. Press **Option + Shift + 1** to save the view again.

![The message reads: View 1. Not found (renamed or deleted): Sketch 7.](../img/view-sets-5-renamed.jpg)

Sketches you add later are hidden by an older saved view. New parts are left alone.

## If something does not work

- **Nothing happens:** click an empty spot in the 3D view and try again. The keys are ignored while you type in a box.
- **"No feature list found":** open the list on the left side of Onshape.
- **Control + number** works too, but a Mac may use Control + 1 to switch desktops.
- **It stops working one day:** Onshape probably changed its page. Download the add-on again, or leave a comment on this site.

It never edits your model, and your saved views stay in your own Chrome.
