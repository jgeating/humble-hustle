---
owner: hh-site
status: working
last_reviewed: 2026-12-31
sources: [owner feedback 2026-11-26 to 2026-12-16, libraries/AGENT.md, libraries/COSTS.md, libraries/common/]
---

# Parts libraries

How a benchmark library of bought parts is researched, built, reviewed and published.

## Best current method

1. **Real data only.** Every number is published by the maker or a cited source; derived values come from published numbers (e.g. Km from published Kt and R). Where a page does show an estimate, it is marked ≈ and never counted as best. `null` beats a guess ([`SCHEMA_COMMON.md`](../../libraries/common/SCHEMA_COMMON.md)).
2. **Plottable records beat raw count; fill gaps before adding products.** Each library defines L1 (plottable) and L2 (complete for its job); a maker's range is finished before a new maker is opened. Every record carries a progress chain (listed → datasheet → key specs → key item → CAD → checked) with what blocks each step ([`AGENT.md`](../../libraries/AGENT.md) §2).
3. **Completeness.** Collect every quantitative number the source gives, plotted or not; the schema's full field list plus a catch-all for the rest.
4. **Search agents write drops, the builder merges.** Never edit a value by hand; conflicting drops are flagged, never averaged ([sweep rules](../../libraries/common/prompts/sweep_rules.md)). Every brief names the dashboard gap it closes.
5. **Find the maker, not the reseller.** Tag every seller `maker` or `reseller` and trace resellers to the maker; marketplaces are only for finding makers ([two-stage search](../../libraries/common/prompts/aliexpress_two_stage.md)). Behind a login → queue it for the owner ([`LOGIN_QUEUE.md`](../../libraries/LOGIN_QUEUE.md)); agents never sign up.
6. **Depth comes from the user manual.** Product pages give torque, mass and price; the manual has the motor table and inertia ([manual hunt](methods/manual-hunt.md)).
7. **Scripts before models, small models for bulk.** Fetching known files, parsing vector PDFs and link checks are scripts; small models find pages; big models judge conflicts and review ([`COSTS.md`](../../libraries/COSTS.md)).
8. **Exhaustive, then stop.** Coverage spaces with an honest saturated verdict; agents read `SEARCHED.md` and never repeat a query.
9. **Blind spot checks.** A different context checks each drop against its sources (5+ records per drop, plus every flagged or derived value); never reuse the collector's scripts. Unchecked records say so on their card and are never hidden.
10. **Bought parts only;** raw catalogues and CAD stay private, the public repo gets derived data. **Cost and sourceability sit next to performance** in every view.
11. **The explorer page is judged by trust and scan speed** ([explorer rules](methods/explorer-rules.md)).
12. **Records link across libraries** when a source says so: an arm and its actuators, an actuator and its motor, a data collection rig and its gripper. Drops give a `related` list; `common/relations.py` resolves both directions into each page's `related.json` (owner, 2026-12-17).

13. **What we measured ourselves is kept apart from what makers publish.** It lives in Test Data ([`libraries/test_data/`](../../libraries/test_data/README.md)), one report per physical unit with its serial number; a library's own numbers stay the maker's, and the product only links to the report.

## Methods

- [Manual hunt](methods/manual-hunt.md): finding the maker's user manual and reading the motor tables.
- [Explorer rules](methods/explorer-rules.md): fields, families, photos, colours and links on a library page.
- [Vendor lists](methods/vendor-lists.md): Components, Systems and Manufacturing: sweeps, resolve passes, ranking, Value, the machine catalog and its photos.
- [Company files](methods/company-files.md): who sells how much to whom, from research files to the Actuator companies page.
- [Publishing](methods/publishing.md): getting a library change live, photos and the room for them.
- [Spare compute](methods/spare-compute.md): using allowance that would run out, by share per library.

Also: [lessons](lessons.md) (the full record is in [archive](archive/lessons-to-2026-12-27.md)), [gotchas](gotchas.md).

## Reference docs

- [`libraries/README.md`](../../libraries/README.md): folder map, build command per library, where drops go, publish step. Read first.
- [`libraries/AGENT.md`](../../libraries/AGENT.md): the library agent's role, goal and levels, stages, rules, checking, nightly loop, decisions log. Read at the start of any library session.
- [`libraries/skills/library-start/SKILL.md`](../../libraries/skills/library-start/SKILL.md): session-start checklist (role, dashboard, gaps, parallel work).
- [`libraries/common/README.md`](../../libraries/common/README.md): shared pipeline modules, how to start a new library (`new_library.py`), rules for changing shared code. Read before starting a library or touching `common/`.
- [`libraries/common/SCHEMA_COMMON.md`](../../libraries/common/SCHEMA_COMMON.md): drop envelope, sourcing rules, shared flags, coverage and stop rule, tiers. Every search brief includes it.
- [`libraries/common/prompts/sweep_rules.md`](../../libraries/common/prompts/sweep_rules.md): rules every sweep brief shares. Include it in every brief.
- [`libraries/common/prompts/aliexpress_two_stage.md`](../../libraries/common/prompts/aliexpress_two_stage.md): marketplace search in two stages, then the maker directly.
- [`libraries/COSTS.md`](../../libraries/COSTS.md): which model for which job, prices, batch and cache savings. Read before dispatching paid search agents.
- [`libraries/LOGIN_QUEUE.md`](../../libraries/LOGIN_QUEUE.md): sites behind a login, waiting on the owner. Add a row instead of signing up.
- `libraries/<lib>/SCHEMA.md`, `COVERAGE.md`, `SEARCHED.md`, `prompts/`, `reviews/`: each library's fields, search spaces, search log, briefs and spot checks (e.g. [actuators](../../libraries/actuators/SCHEMA.md), [fans](../../libraries/fans/README.md)).
- [`libraries/vendors/README.md`](../../libraries/vendors/README.md): the vendor master (companies per part category, maker vs reseller). Build on it, never overwrite it.
- [`libraries/shops/`](../../libraries/shops/VALUE.md): machine-shop and factory list with fit and value scores.
