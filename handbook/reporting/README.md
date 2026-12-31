---
owner: communications
status: working
last_reviewed: 2026-12-29
sources:
  - owner feedback on review pages, hubs and reports, 2026-11-08 to 2026-12-28
  - agents/AGENTS.md (reporting rules), tools/viewer/README.md
---

# Reporting

Owner-facing output: visuals first, plots, hub cards, room posts, owner review.

## Best current method

1. **Answer first, then stop.** Two or three lines, then the one picture and the two or three numbers that decide something. Leave the rest out, not collapsed. Budgets: page face ≤ 120 words, status line ≤ 15, tooltip ≤ 25. Derivations, if kept, go in a collapsed `<details>`.
2. **Picture of the real thing first,** to scale, from the real CAD or solver output; then the one chart that answers the question. Spatial claims get numbered labels on the picture. Viewers only post-process solver output: no synthetic field math, unlit per-pixel colormaps.
3. **Draw the finding onto the plot:** pins on peaks with values, limit lines labelled, over-limit regions marked. No "why / takeaway" paragraphs; a one-sentence tooltip at most. **Every test must be obvious from its picture** ([showing a test](methods/visual-report.md#showing-a-test)).
4. **Interactive plots read their values at the cursor.** Ship the data, not a screenshot; retina 1:1 canvases; HTML entities, not LaTeX.
5. **One screen per page:** tabs, tooltips and collapsible carets instead of length; the main widget in the centre, detail beside or below; every page leads back to the overview.
6. **Honest colour:** green, yellow, red only for what a result says against its target; draft or unreviewed is grey; estimates marked; every number carries its evidence tier when it matters ([`TIERS.md`](../../protocol/TIERS.md)).
7. **One front door per project,** every block version-stamped; each update deletes what it supersedes; blocks are shown as current only when their sources are proven unchanged ([single-truth](../process/methods/single-truth.md)).
8. **Teach as a serial story** for any new subject: first principles → how it works → what limits it → how the sim shows it → decision criteria.
9. **Decisions go as short briefs,** one decision each, a recommended pick, its cost against the runner-up, what a yes unblocks.
10. **Review before the owner sees it:** run the [six tests](methods/owner-review.md) and a [visual self-check](methods/visual-report.md); show finished work, not iterations.

## Methods

- [`methods/owner-review.md`](methods/owner-review.md): six tests every owner-facing page passes; decision-brief format; rules that evolve from feedback.
- [`methods/visual-report.md`](methods/visual-report.md): building a report or page: picture-led, annotated plots, hover values, one screen, self-check. Includes how to show a test.
- [`methods/hub-and-room.md`](methods/hub-and-room.md): keeping a project hub fresh (snapshot, version stamps, freshness check) and posting to a shared room.
- [`methods/room-posting.md`](methods/room-posting.md): posting etiquette for the shared room: hard rules, headline, picture or animation, report link, talking to agents.
- [`methods/teaching-story.md`](methods/teaching-story.md): teaching a new subject as one serial, picture-led story.
- [`methods/running-log.md`](methods/running-log.md): a dated design journal that never needs updating.
- [`methods/project-photos.md`](methods/project-photos.md): which picture for which job, and what to check before a photo is public.
- [`methods/build-film.md`](methods/build-film.md): a film of a machine assembling itself: storyboard first, then render.
- [Types of public pages](../site/methods/page-types.md): what goes on each kind of page, in what order (kept under site).

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`tools/viewer/README.md`](../../tools/viewer/README.md) (cadview; [agent notes](../../tools/viewer/AGENTS.md)): 3-D model viewer for build123d/STEP: live view, version flipping, embeddable `<cad-view>` widgets, hatched to-scale snapshots. Use it to put a model in a report or page.
- [`agents/AGENTS.md`](../../agents/AGENTS.md): the standing reporting rules every agent follows (visual first, watts dissipated at every operating point, collapsed derivations, retina canvases).
- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md): the vision gate (static PNGs audited by a critic before any interactive viewer) and the dumb-viewer rule.
- [`site/qa/RULES.md`](../../site/qa/RULES.md): what a public page must pass (one bar, theme, load budget, no outside hosts, reset button). Read before publishing a report as a site page.
- [`pcba/PROCESS.md`](../../pcba/PROCESS.md) and [`pcba/hubs/`](../../pcba/hubs/): worked examples of a per-project hub regenerated from design files, with open items and owner review pages.
- [`skills/single-truth/SKILL.md`](../../skills/single-truth/SKILL.md): stamps and sync check so every picture on a page matches the current design.
