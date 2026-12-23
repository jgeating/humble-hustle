# encoders: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/encoders.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| chips | encoder chips and ready-made boards, all makers |
| joint-kits | bearingless rings, discs and reading heads for robot joints and motors |
| housed-linear | housed industrial encoders, motor-back encoders, linear encoders |
| makers-asia | makers in Japan, Korea, Taiwan and China not reached by the three above |
| shops | online shops and distributors that sell by card |
| marketplaces | AliExpress, Alibaba, Made-in-China, Amazon, eBay new listings |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
