# common: what every benchmark library shares

Used by `../actuators/`, `../arms/` and `../extrusions/`, and by every library made with `new_library.py`.
A library's own code is its schema (fields, ranges, categories), its duplicate key, its derived numbers and the
`CFG` of its page; everything else lives here. Factored on 2026-12-13 with every library rebuilt before and after:
actuator outputs identical apart from the build date; arm values identical (one key moved within records); extrusion values identical, with a `filled_by` note added to
the 12 merged profiles and the richer shared coverage summary in `meta`.

## Start a new library

    python3 libraries/common/new_library.py grippers --title "robot grippers" --rows grippers

That writes `libraries/grippers/` from `template/` and builds it once. Then edit, in this order:

1. `SCHEMA.md`: scope and fields only (envelope, sourcing and flags are in `SCHEMA_COMMON.md`).
2. `build_grippers.py`: the CAPITALS (`CATEGORIES`, `NUM_FIELDS`, `TEXT_FIELDS`, `PLAUSIBLE`, `COMMERCIAL`,
   `KEY_FIELDS`), `dup_key` if vendor + model is not the identity, and `derive()` for the figures of merit.
3. `COVERAGE.md`: the search spaces.
4. `explorer/index.html`: the `CFG` block (fields, presets, colours, card, detail). The page shell, styles,
   chart, phone layout and table come from here.
5. `prompts/sweep_common.md`: the goal and this library's easy-to-miss fields. Brief each sweep agent with it,
   `prompts/sweep_rules.md`, `SCHEMA.md` and `COVERAGE.md`, plus its space and drop path.

Then: `build_<lib>.py --check`, `linkcheck.py <data json> <rows> --strict`, `gaps.py <lib>`, spot-check 5 records
per drop into `reviews/<date>_spotcheck_flags.json`, publish `explorer/` as a page.

## Modules

| File | What it does | Used by |
|---|---|---|
| `pipeline.py` | the build steps: `clean_base` (numbers, required fields, id, sources, FX), `enum`, `ingest` (clean + merge duplicates), `unique_ids`, `spotcheck` (reviews flags and id patterns), `cited_but_null`, `drops_meta`, `registry`, `write` (data/, explorer/, viewer files), `report`, `main` | arms, extrusions, template |
| `records.py` | `slug`, `num`, `host`, `load_drops`, `implausible(r, PLAUSIBLE)`, `merge` (fill, corroborate, flag conflicts), `tier` (T4/T5, protocol TIERS.md) | all |
| `coverage.py` | search-space table and stop rule from a library's `COVERAGE.md` → `meta.coverage` | all |
| `searchlog.py` | `<lib>/SEARCHED.md` at every build: per space the searches so far (pages, queries, saturated), blocked hosts (site vs our network), spaces never searched; agents read it before searching | all |
| `links.py` | product page / maker shop / distributor / document links from a record's sources | actuators, arms |
| `images.py` | product thumbnails from each record's own source pages (og:image), banner and logo rejection | actuators, arms |
| `linkcheck.py` | source integrity (URL, access date, `field_src`) and optional online status → `<lib>/reviews/linkcheck.md` | arms, extrusions |
| `gaps.py` | which makers' records lack which numbers (from `data/registry.json`) → `<lib>/reviews/gaps.md` | any |
| `new_library.py`, `template/`, `test_new_library.py` | scaffold a library (above); the test checks a new library reads Claude's, Gemini's and ChatGPT's drops | new libraries |
| `relations.py` | links between records of different libraries, both directions, into `<explorer>/related.json`; sources: `relations.json` (confirmed edges), arm `joints[].actuator_link`, actuator `motor_ref`, any record's `related` list | all |
| `SCHEMA_COMMON.md` | drop envelope, sourcing rules, shared flags, coverage and stop rule, tiers | every SCHEMA.md |
| `prompts/sweep_rules.md` | the sweep rules every brief shares | every sweep prompt |
| `explorer/limits.js` | "Add filter": any number of limits (at most, at least, between) on any number field of the page |
| `explorer/scatter.js`, `scatter.css` | the page: scatter (colour by group, one-tap `colorBy` switches, hollow, marker shape), table, sources tabs; hover card, click to pin; a finger tap snaps to the nearest point; a swipeable card strip of the filtered records in x order, or of their families (`card`, `family`) | arms, extrusions, template |
| `explorer/mobile.css`, `mobile.js` | phone layer: one column under 760 px, filters behind a toggle, a quick bar of one-tap chart and colour chips mirrored from the page's own controls (`window.MQUICK`), tap-opened bottom-sheet card, thumb-sized controls, tap snapping for SVG charts | all three pages |
| `explorer/sync.py` | `--check` that every page's copy of the viewer matches this folder (builders copy it on every build) | all |

## Rules for changing shared code

Never change a shared function's behaviour for one library: add a parameter with the old behaviour as default,
rebuild every library and diff the outputs before committing. Viewer files are copied, not linked, because each
page is published as a flat folder; `explorer/sync.py --check` catches drift.

Not shared yet: the actuator page (`../explorer/`) is its own app and takes only the phone layer;
`extrusions/section.py` (section properties and to-scale SVG) moves here when a second library needs sections.
