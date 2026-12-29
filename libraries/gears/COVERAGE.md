# gears and unhoused gearsets: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/gears.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space | state on 2026-12-27 |
|---|---|---|
| gears-bevel | miter and bevel gears, sold singly or in pairs | KHK, KG, Martin, Linn, Boston, Browning, Nozag, Ondrives read; open: SDP/SI, Maedler, HPC UK, Rush, Misumi |
| gears-diff | side and spider gears of car, tractor, kart and boat differentials | first pass; no maker prints a torque for the gear itself |
| gears-spur | spur, helical and internal gears of module 1.5 and up | KHK, AMECO (Maedler parts), HPC Europe, MAREK (norelem), Martin, Nozag, goBILDA |
| gears-planet | planetary sets without a housing, and their parts | Matex, Auburn, REV and shops; almost no prices next to a torque |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| SDP/SI, Boston Gear's own site, Maedler, Zoro, Motion | refuse automatic reading (403 or bot check) |
