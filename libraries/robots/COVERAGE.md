# robot systems: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/robots.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| humanoids-west | humanoids from makers in Europe, the Americas and Israel |
| humanoids-asia | humanoids from makers in China, Japan, Korea, Taiwan and Singapore |
| wheeled-arms | wheeled and tracked bases sold with one or more arms, research and industrial |
| legged-arms | quadrupeds and other legged robots sold with an arm |
| open-designs | open designs and papers with a bill of materials (Mobile ALOHA, TidyBot++, XLeRobot and similar) |
| shops | shops and distributors that list a price |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
