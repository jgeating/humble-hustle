---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-26 to 2026-12-10]
---

# Explorer rules

**Use it when:** building or adding a field, filter or view to a library's explorer page.
**Result you get:** a page the owner trusts and can scan fast.

## Steps

1. **Data.** Real data only; derived numbers only from published ones. No estimates anywhere.
2. **Fields.** When a field is added, decide whether it is "common" on purpose; never leave it to row counts. Split common into absolute ("total": price, diameter) and specific (per kg, per $, figures of merit). Figures of merit get plain names (e.g. Thermal FOM, Dynamics FOM) and always sit under common.
3. **First-order features visible everywhere** (e.g. transmission type, output encoder, force sensor, hollow bore, included drive): one feature strip reused in hero, hover, compare, families and right after the name in the table.
4. **Families** = maker's series → model (size) → variant, assigned by reasoning, not name prefix.
5. **Symbols.** Green ✓ has, red ✕ lacks, dashed ? unknown.
6. **Colour.** Metrics with a clear good direction run red (bad) to green (good); neutral fields keep viridis.
7. **Photos** of the actual product on hover; a borrowed family photo is a gap. **Links** all live: nightly link check.
8. **Parity.** Every tab shares one record shape and one code path; a new feature goes in for all tabs.
9. **Performance.** Minified core data for first paint, detail after; table shows plotted points, paged.
10. **Cost and sourceability** next to performance in every view.

## Chart markers: one grammar (owner, 2026-12-18)

Every library chart draws the same marker, so a reader learns it once. The shared viewer (`libraries/common/explorer/scatter.js`) owns it; a library page never sets its own shapes (`CFG.shape` is gone).

- **Colour** is the grouping the reader picked ("Colour by").
- **Shape:** a dot if the record has a picture, a diamond if not. "Has a picture" is `CFG.hasPic(r)` if the page sets it, else the gallery's `pic(r)`, else `r.images`.
- **Fill:** filled or hollow by the page's own completeness rule (`CFG.hollow`), worded in `CFG.legend`.
- **Ring:** the record has linked parts in other libraries. **Big dark edge:** hovered or opened.
- The **Key** button on the chart lists all of it. A new mark means a new row in `keyHTML()`, never a note in the page.

- **Checkbox groups** (types, colours, facets) carry Show all and Hide all above the list, the same buttons as the actuator vendor list; a new group in the shared viewer gets them from `_bar()`.
- **Motors vs actuators** (owner, 2026-12-18): a motor has gear ratio 1:1, an actuator above 1. The motor chart no longer draws actuator-divided-by-ratio rings unless the reader turns them on.

## Big libraries: keep the page small (owner asked for a shared pattern, 2026-12-18)

- **Every choice a reader can make goes into the shared view.** `common/explorer/share.js` makes the link and code; each page's `shared` object (`scatter.js`, the actuator page's `app.js`, the two lists) says what the view is. Add a filter, sort or view and it must be added to `get()` and `set()` there, or a shared link silently loses it. Test: set it, copy the link, open it in a fresh tab, compare. A code comes from a stranger: `set()` lets through only keys and values the page itself knows.
- **A new feature on a library page comes with its lesson on the how-to-use page** (owner, 2026-12-28): add it to `site/howto/lessons.json` and run `site/howto/make.mjs`, which makes the picture and the link; run it again when a change makes a lesson's picture wrong.
- **A choice a reader can make must survive Share.** After changing `shared` in `libraries/explorer/app.js`, run `node libraries/explorer/test_share.mjs`: it sets every kind of choice, shares it, and reopens it. A `//` comment in the middle of a long line once cut off six of them without an error.
- **Search, selection and compare are one shared file.** `common/explorer/select.js`: a page calls `SEL.use()` once, and calls `SEL.shift()` first in every click on a product.
- **Variable lists and tooltips are one shared file.** `common/explorer/varpick.js` turns every variable list into a searchable one and puts the explanation on every variable name.
- **What a variable means is written once,** in `common/explorer/glossary.js`: a new field needs a line there, and `node libraries/common/explorer/test_glossary.mjs` lists what is missing.
- **A choice from a list is the same shared file.** A page that hands `limits.js` its `cats` (name, values with counts) gets a searchable tick list under "Add filter"; `CATF` in the actuator page's `fields.js` is the example. Give "not stated" its own entry, never fold it into a guess.
- **A limit on a number is one shared file.** `common/explorer/limits.js` draws and applies the "Add filter" rows for the shared viewer and the actuator and motor pages; every number in a page's `fields` is in its menu by itself, so a new field needs no filter of its own.
- **Never put every record in the page as elements.** Fans has 15,000 records; a full table was 220,000 elements, which made every later click slower, even on other tabs. The viewer draws points on one canvas, the gallery and the strip show a window of cards, and the table shows 250 rows and adds 250 as the reader scrolls (`table()` in `scatter.js`).
- **Interchangeable parts share a dot, never a record** (bearings, 2026-12-29): the builder numbers the groups (`same` = same type and outside size, `env` = same outside size of any type) and the page sets `CFG.same`. Records of a group on one point are drawn as one marker that grows with their number, a small pie when types differ; on axes where they differ each has its own point. Each maker keeps its own record, numbers and price.
- **A new view of all records** (a list, a map, a grid) gets a window like these, or it does not ship.
- **Slim first load plus shards** (done for motors, 2026-12-18): the motor page loads `meta.json` and `motors.json` (about 1 MB), merges `motors_detail/NNN.json` when a record opens, and fetches the 4.6 MB `actuators.json` only when the ÷ ratio rings are on or a link opens an actuator. The actuator page still loads everything; give it the same shape next.

## Check it worked

Open the page cold: every value has a source on hover, no dead link in the nightly report, first paint under a few seconds.

## Known limits

- Photo and link quality decay; they need the nightly review, not a one-off pass.
- **A filter that is on when the page opens says so and can be undone in one click.** It sits first in the pane, counts what it hides, sorts the hidden ones by reason, and each record says why it is in or out. A link to a hidden record shows it, and a shared code made before the filter existed still shows everything.
