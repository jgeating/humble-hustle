# robot bearings: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/bearings.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| bearings-cross | crossed roller and rotary table bearings of the best-known makers |
| bearings-cross2 | crossed roller bearings from China, Taiwan, Korea and shops, with prices |
| bearings-thin | thin section and four-point contact bearings |
| bearings-angular | angular contact bearings, double rows and matched sets |
| bearings-slim | metric thin deep groove series, and shop prices |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
