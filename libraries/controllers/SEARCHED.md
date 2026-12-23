# What has been searched for motor controllers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

2 drops · 4 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| shops | not searched | 0 | – | – | 0 | 0 | 0 | – |
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-west | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 525 | 2 | 442 | no |
| makers-asia | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 60 | 2 | 65 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

shops, marketplaces

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| acsmotioncontrol.com | acsmotioncontrol.com: 403 | 2026-12-23 | 1 |
| analog.com | www.analog.com: connection closed on TMCM-1640 | 2026-12-23 | 2 |
| automate.org | www.automate.org: 403 (challenge page) | 2026-12-23 | 1 |
| cytron.io | product pages: 403 | 2026-12-23 | 1 |
| dunkermotoren.com | www.dunkermotoren.com: 403 | 2026-12-23 | 1 |
| elmomc.com | www.elmomc.com: 403 | 2026-12-23 | 1 |
| farnell.com | no answer | 2026-12-23 | 1 |
| im-tek.com | 403 | 2026-12-23 | 1 |
| manuals.plus | security check page | 2026-12-23 | 1 |
| maxongroup.com | www.maxongroup.com: 403 | 2026-12-23 | 1 |
| pdf.directindustry.com | pdf.directindustry.com: 403 | 2026-12-23 | 1 |
| steadywin.com | and www.steadywin.com: bot check page | 2026-12-23 | 1 |
| store.tmotor.com | no store data in the feed | 2026-12-23 | 1 |
| surgicalroboticstechnology.com | www.surgicalroboticstechnology.com: 403 | 2026-12-23 | 1 |
| technosoftmotion.com | technosoftmotion.com: 406 | 2026-12-23 | 1 |
| trampa.co.uk | product pages and pictures: 403 (the shop feed answered before that) | 2026-12-23 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### makers-west (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_controllers-compact_20261223**: 95 pages, 115 new records, saturated no. compact, open and maker-community drives only
  Queries (1): maker stores and documentation of mjbots, ODrive, SOLO, VESC Labs, Trampa, Zubax, Roboteq, Basicmicro, Dimension Engineering, Pololu, Freefly, Faulhaber, Trinamic
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_controllers-servo_20261223**: 430 pages, 327 new records, saturated no. Copley and AMC: every DC-fed servo drive with a data bus on the maker's site (AMC development boards, extended-environment twins and analogue-only AxCent drives are not records). Novanta: every current product page except Volcano.
  Queries (1): see searched

### makers-asia (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_controllers-compact_20261223**: 35 pages, 41 new records, saturated no. SteadyWin, ZLTECH and Makerbase still thin
  Queries (1): maker stores of Flipsky, MakerX, Spintend, CubeMars, Holybro, ZLTECH, Bluewhale, Banana Pi, SteadyWin
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_controllers-servo_20261223**: 25 pages, 24 new records, saturated no. Kinco and Leadshine low-voltage ranges only.
  Queries (1): Leadshine ELD2 DC servo

