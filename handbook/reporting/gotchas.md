---
owner: communications
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback on review pages and hubs, 2026-11-08 to 2026-12-28
---

# Reporting: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Published page with missing images

**Symptom:** the published page shows broken images; one failing view blanks every tab.
**Cause:** publishing an `index.html` that loads `figs/*.png` by relative path; one uncaught error (a log axis given zero) stops the whole script.
**Workaround:** build a self-contained snapshot (images inlined, downscaled, stored once by hash; size checked), load it in a local browser before publishing, and require zero broken images and zero console errors.

## Colour-bar threshold reversed

**Symptom:** sliding the colour-bar threshold whites out exactly the region you wanted to see.
**Cause:** the mask hides values above the cursor.
**Workaround:** keep in colour what is over the value (under it where low is the problem, such as a magnet working point), grey the rest; click to hold.

## Coarse field sections

**Symptom:** a cut through a solved field looks blocky beside the solver's own picture.
**Cause:** sampling by nearest element mean.
**Workaround:** interpolate from the solver's output (for VTU: `vtkProbeFilter` with `vtkStaticCellLocator`, P1 interpolation).

## Jagged part outlines

**Symptom:** straight edges drawn stair-stepped over a field plot.
**Cause:** outlines traced from the mesh or the pixel grid.
**Workaround:** draw outlines from the analytic geometry.

## Plots too wide and short

**Symptom:** side-panel plots squashed to strips; labels collide.
**Cause:** plots stretched to the panel width with a fixed height.
**Workaround:** a grid that fills the height with toggleable plots; aspect no wider than about 2:1; check screenshots at desktop and narrow widths.

## Slow interactive page

**Symptom:** scrubbing or animation stutters.
**Cause:** full redraws, layout or style reads inside the draw loop.
**Workaround:** redraw only what changed; no layout reads in the loop; target about 30 fps; interpolated frames for motion only, snap to a real solve at rest.

## Air paths that pass through walls

**Symptom:** streamlines from a flow solution cross a solid lid or fin.
**Cause:** the tracer interpolates across a thin wall between two air cells, or takes too long a step.
**Workaround:** resample to an even grid with a mask of what is air, stop a path at the first step outside it, then check a section through the wall. (One case, 2026-12-27.)

## Old term survives a rename

**Symptom:** a page is corrected, but its viewer or tooltip still shows the old name.
**Cause:** the words also live in the page's script and in data files, not only its text.
**Workaround:** search the whole project folder for the old term, scripts included, and hover each label in a browser. (2026-12-28.)
