---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-26 to 2026-12-10]
---

# Parts libraries: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-22 **The picture tool downloaded a shared family photo once per product (127 pictures fetched 2,396 times)** → `photos.py` fetches each address once; 1:1 records the actuator build moves to the motor page now get their pictures too.
- 2026-12-23 **A chart view on Rotary transmissions sat empty for days: its field was kept back for the detail pane** → the shared build now stops when a plotted field is missing from the page's list (`common/pipeline.py`).
- 2026-12-23 **A frameless motor's outline was on file but nobody could design a housing from it** → stator and rotor diameters, lengths, fits, drawing and CAD link are their own drop kind ([`motors/DIMENSIONS.md`](../../libraries/motors/DIMENSIONS.md)); a gap diameter the drawing leaves out is measured in the maker's STEP file. Second-hand sizes were wrong on 54 motors: read the maker's drawing.
- 2026-12-23 **Asking a dozen shops for their full product list at once got the address refused by all of them** → one shop at a time, a page at a time; stop at the first refusal.
- 2026-12-22 **Price fills picked up sale prices, a sibling version's price and a catalogue two to four times too low** → file the regular price of exactly this version from a shop or the maker; a price aggregator is a lead, not a source; a second agent re-opens every price.
- 2026-12-22 **Corrections left the old value's doubt mark behind, and a drop that sorted early became the base record** → a correction now closes its field's doubts (`clears` names others), and correcting drops are named to load last ([common schema](../../libraries/common/SCHEMA_COMMON.md)).
- 2026-12-22 **A research round brought 9,000 products and with them catalogue tables, banners and logos as pictures** → after a big round, put the new pictures on contact sheets and have them looked at before release; refused ones go in `<lib>/image_rejects.txt`.
- 2026-12-22 **Lists and charts opened on whichever maker had the most complete datasheet, so Tesla, Figure and Sharpa sat behind names nobody knows** → grade every company per library with its size and funding (`common/companies.json`, `common/renown.py`), order every view by it, and brief sweeps with the famous names first ([library agent](../../libraries/AGENT.md))
- 2026-12-22 **A filter that was on by default hid 1,137 actuators over 200 N·m, and its label only mentioned diameter** → no page opens with a filter on unless the page says so in plain sight; a label names everything the filter hides.
- 2026-12-22 **Mobile robots were split over two libraries: their arms sat among the arms sold on their own, and the Mobile ALOHA rigs among the leader arms** → one test decides (does it drive or walk by itself, as sold?), a `moved.json` lists what left, and the build fails when one product is in two libraries ([robots schema](../../libraries/robots/SCHEMA.md))
- 2026-12-21 **The gripper library filled with industrial pick-and-place grippers (SCHUNK, IAI, SMC pneumatic jaws) when the owner wanted hands and research grippers for robot learning** → a library's scope says what it is for, not only what counts as the part; the builder sorts each record into a kind (hand, research jaw, industrial ...) and the page hides off-scope kinds until asked ([grippers schema](../../libraries/grippers/SCHEMA.md))
- 2026-12-21 **Spare compute ran on ChatGPT only, on the belief that Claude's and Gemini's remaining allowance could not be read** → both CLIs print it: `claude -p "/usage"` and `agy -p "/usage"` (percent used and reset time, no model turn); look for the tool's own command before calling something unreadable ([spare compute](methods/spare-compute.md))
- 2026-12-18 **HLabs A1045 showed Y Combinator's site banner, and 34 thumbnails showed images already on the reject list** → `common/tools/photos.py` reads `<lib>/image_rejects.txt`, skips those URLs and drops saved ones on every run; a maker that publishes no photo gets no picture, never a launch-page or social card.
- 2026-12-16 **Research agents run in parallel shared one web-search allowance per run (about 200), so every regional sweep stopped half done** → cap searches per agent in the brief, guess and fetch domains before searching, and send directory-only leads to a resolve pass ([vendor lists](methods/vendor-lists.md)).
- 2026-12-16 **The vendors the owner knew were buried under specialists** → one relevance order: web familiarity (Tranco), robot-part fit and major robot brands resold, each point shown with its reason (`vendors/RANKING.md`).
- 2026-12-16 **Machine photos were linked from the makers' sites and the release was sent back (nothing may load from another host)** → download once, shrink to WebP, serve from the library's own `img/` folder (`shops/fetch_images.py`).
- 2026-12-16 **Page edits made in the shared checkout were built on a copy 99 commits behind live** → work in your own worktree from `origin/main`, rebase before every release ([publishing](methods/publishing.md)).
- 2026-12-18 **Motors and actuators read as tangled: 320 direct-drive (1:1) products sat among the actuators, and the motor chart drew every actuator ÷ ratio by default** → the gear ratio alone decides: 1:1 is a motor (driver or not), above 1 an actuator; the actuator build moves 1:1 records to the motor page and drops ones the motor base already lists (`actuators/direct.py`); links naming a moved product follow it (`common/relations.py`).
- 2026-12-17 **A new library went to release without its links file, the viewer's link code or a menu entry** → before the PR, list the library in `common/relations.py` (it writes the page's `related.json`, even empty, so the page does not 404), load `linked.js` before `scatter.js` in its `index.html`, run `common/explorer/sync.py`, then add its `nav.ts` entry (a new public page needs the owner's own words).
- 2026-12-17 **Eye-reading efficiency charts and multi-column PDF tables slipped by up to 4.5 pp and swapped F/L columns** → calibrate chart curves directly against pixel gridlines, verify PDF text extraction against rendered drawings (`65` mm typo vs `165` mm, swapped `L`/`F` columns), and run an independent blind spot check (`reviews/*_spotcheck_flags.json`).
- 2026-12-17 **Ad-hoc library scaffolding drifted from common/pipeline.py, broke explorer columns, and skipped thumbnails** → scaffold with `common/new_library.py`, audit built non-null counts so presets/tables have zero empty columns, generate `explorer/thumbs.json` + inspect contact sheets via `fetch_images.py`, and run `explorer/sync.py --check` ([explorer rules](methods/explorer-rules.md)).
- 2026-12-10 **A project's own target design appeared among the bought products** → libraries hold bought products only; an own-work filter in the builder.
- 2026-12-10 **Colour-by used one neutral scale for metrics with a clear good direction** → good/bad metrics run red (bad) to green (good); neutral fields keep viridis.
- 2026-12-09 **Agent asked the owner where a spec table came from** → find the source document yourself first; the user manual carries the motor constants and inertia that the figures of merit need ([manual hunt](methods/manual-hunt.md)).
- 2026-12-08 **Estimated Km values sat among published ones** → removed every estimate; real data only, derived only from published numbers.
- 2026-12-08 **"Lacks it" drawn as a yellow dash read as "has it"** → green ✓ has, red ✕ lacks, dashed ? unknown.
- 2026-12-08 **Families grouped by name prefix were wrong** → family = maker's marketed series, then model (size), then variant, assigned by a reasoning agent; name rule only as fallback.
- 2026-12-08 **Owner easily found photos the library lacked; some links were dead** → nightly photo review with numbered rules; a borrowed family photo is a gap to close; nightly link check, no 404s.
- 2026-12-08 **Page performance dropped with the full data set** → ship a minified core file for first paint and load notes/sources/links after; table pages plotted points only.
- 2026-11-28 **Two tabs of the same explorer drifted apart in features** → one record shape and one code path for every tab; per-tab config only.
- 2026-11-26 **Sweeps kept only the plotted fields** → collect every published number, plotted or not.
- 2026-11-26 **Single-pass searches missed makers** → coverage spaces, a stop rule, and nightly multi-agent sweeps at high effort until saturated.
