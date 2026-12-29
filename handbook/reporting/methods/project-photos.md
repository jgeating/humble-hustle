---
owner: communications
status: working
last_reviewed: 2026-12-29
sources:
  - rebuild of one robot's project pages, 2026-12-22 to 2026-12-28
  - site/qa/RULES.md (load budget)
---

# Pictures and clips for a project page

**Use it when:** choosing or preparing photos, renders and video for a page.
**Result you get:** the right kind of picture for each job, safe to publish and light enough to load.

## Which picture

| To show | Use |
|---|---|
| The whole machine | A clean CAD render (owner, 2026-12-24) |
| A bought part | The maker's product photo, not a crop from a photo of the machine (owner, 2026-12-24). The order record says which version was bought |
| That it was built and works | A real photo, bare and then installed |
| How it moves | A clip, starting at the motion |

**Choosing action clips:** search the machine's own logs for the highest acceleration and fastest reversals, then cut the video at those times. A recut keeps the length and number of clips the owner already approved.

## Before a photo is public

1. Strip the metadata (location, device, time).
2. Zoom to 100 % and look for serial labels, QR codes, screens, faces and the room. Blur or crop. One board photo held two readable codes (2026-12-28).
3. Check that the caption names what is in the picture: one mixed up a tray and a lid (2026-12-28).
4. Resize to about 1300 px wide, WebP near quality 75: 100 to 190 kB each. Give width and height; below the first screen add `loading="lazy"`.
5. Measure the whole page, not the photo. The limit is 1,500 kB before the page is usable.

## Check it worked

`npm run qa -- --only=/projects/<page>/` in `site/`, then read the page weight and leave room under the limit. On 2026-12-28 two pages passed on the Mac and failed on GitHub at 1,932 and 1,557 kB; after resizing, 810 and 1,049 kB.

## Known limits

- The gate measures what loaded before the page was usable, so a page near the limit can pass on one machine and fail on another.
- Renders go stale when the design changes: a render of a green board stays wrong after a black one is built. Keep the list of pictures per part.
