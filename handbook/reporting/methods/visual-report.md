---
owner: communications
status: working
last_reviewed: 2026-12-31
sources:
  - owner feedback 2026-11-08 to 2026-12-31 (field viewer, node-graph pilot, benchmark explorer, dashboards)
---

# Visual report or page

**Use it when:** building any report, review page, dashboard or chat answer a person will read.
**Result you get:** one screen that answers the question with a picture of the real thing and two or three numbers, readable at a glance.

## Steps

1. **Pick the question,** then the one picture and the two or three numbers that decide it. Choose what to plot from the engineering question, not from what the solver happens to output. Leave everything else out.
2. **Lead with the real thing:** a to-scale 2-D section or plan and a 3-D render from the actual CAD or solver output; never a stock picture. Not-to-scale sketches only in early concept work, labelled "not to scale". Options: first the part as it arrives or stands today, then A above B laid flat, same view and scale (owner, 2026-12-28); no table before the pictures. Results: a bar chart per question with the target marked, not a table (owner, 2026-12-25).
3. **Label locations on the picture:** numbered badges on the parts; the same numbers on the bars or rows that carry the values; every term used in the text appears as a label and is defined once.
4. **Draw the finding on the plot:** pins on peaks and minima with values, limit and reference lines labelled on the axis, the over-limit region hatched or outlined on the picture with its size, verdict chips. The "why" is at most a one-sentence (i) tooltip. Show the governing material or limit curve with the hovered point on it where it helps.
5. **Make it interactive where it pays:** every plot reads its value at the cursor (ship the sampled data); hovering the colour bar thresholds the field; plots double as scrub bars; animations run at about 30 fps; part outlines from the analytic geometry.
6. **Fit one screen:** tabs (two tiers if needed), tooltips and collapsible carets instead of scrolling; the main widget front and centre, detail in a sidebar or below; every page links back to the overview. Organise review tools by question or failure mode (one tab each) and propose the tab list before building.
7. **Colour honestly:** green / yellow / red only for meets / marginal / misses against a stated target, with a legend; unreviewed or draft work grey; estimates marked. Foundedness uses other hues (grey, blues, violet).
8. **One house style:** a single sans-serif face, medium weight for emphasis, shared tokens and controls across every page and figure.
9. **Stamp it:** every block shows the version and date it was last updated (hover = what changed) and names the truth it was drawn from.
10. **Deliver it where the reader can comment,** and open or reload it for them. In chat, show the picture or clip itself with ≤ 5 lines; a path or link alone does not count.

## Showing a test

A core rule for every test, simulated or on the bench (owner, 2026-12-31): "Everything should be visually obvious and intuitive, for all tests." How we apply it:

1. **Plan the picture before the run,** so the frames and fields it needs are saved. A test without its picture is not finished.
2. **What happened and what it is compared with go in one view:** the part moving, bending or heating, beside the measurement, the exact answer or the old design.
3. **Draw the range that counts as good** and put the result on it, so pass or miss is seen before a number is read. With no limit set, show what the result is made of instead ([what drives it](../../process/methods/what-drives-it.md)); do not invent one.
4. **Write what is still unknown on the picture,** including "stopped, no result".
5. **Label what kind of picture it is:** teaching drawing, simulated, or measured. Never let one pass for another.

Then cover the text: can someone new to it still say what was tested and how it went?

## Check it worked

Before showing, screenshot at 1280 and 2560 px wide, light and dark, and walk this list. Desktop comes first (owner, 2026-12-22); a phone-width look is a bonus for pages and still needed for pictures sent to chat or the room:

- Plot aspect no wider than about 2:1; nothing overlapping.
- Zero broken images, zero console errors; interactions responsive.
- Every number has a unit and what it is measured against.
- Every label sits at its part; no boxes of prose.
- Then run [owner review](owner-review.md). Show finished work, not iterations.

## Known limits

- Static images in chat beat widgets for quick answers; build a page only when one is asked for.
- Input devices matter: a reader working with a pen alone needs an on-screen button or pen gesture for every action, keys only as extras.
