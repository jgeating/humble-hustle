# What has been searched for scooter tires

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

3 drops · 5 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| makers-asia | not searched | 0 | – | – | 0 | 0 | 0 | – |
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-west | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 30 | 2 | 5 | no |
| shops | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 130 | 1 | 75 | no |
| sizes | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 300 | 1 | 208 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

makers-asia, marketplaces

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| CST | 2026-12-23 | 0 | blocked | csttires.com | – | claude-subagent (claude-opus-5-6) |
| TUOVT | 2026-12-23 | 1 | no_site | tuovt.com | – | claude-subagent (claude-opus-5-6) |
| Chaoyang | 2026-12-23 | 0 | partial | zc-rubber.com | – | claude-subagent (claude-opus-5-6) |
| HOTA | 2026-12-23 | 1 | partial | – | 8 patterns with full figures from the importer | claude-subagent (claude-opus-5-6) |
| Schwalbe, Michelin, Continental, Pirelli, Maxxis, Vee Rubber, Goodyear, Vredestein | 2026-12-23 | 0 | partial | schwalbe.com | no kick-scooter tire of 10 inch or less found by search | claude-subagent (claude-opus-5-6) |
| Innova | 2026-12-23 | 0 | done | innovatires.com | 7 e-scooter patterns with size, diameter, pressure and rim | claude-subagent (claude-opus-5-6) |
| Nedong | 2026-12-23 | 0 | done | nedongtire.com | – | claude-subagent (claude-opus-5-6) |
| PMT | 2026-12-23 | 0 | done | pmt-tyres.it | catalogue PDF 2025 and shop, whole e-scooter range | claude-subagent (claude-opus-5-6) |

8 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aio.lv | 403 | 2026-12-23 | 1 |
| alienrides.com | 429 on the catalogue | 2026-12-23 | 2 |
| bunnings.com.au | 403 | 2026-12-23 | 1 |
| cart.electricscooterparts.com | 403 | 2026-12-23 | 1 |
| cometkartsales.com | 429 (one product page was read first; stopped) | 2026-12-23 | 1 |
| cstbiketyres.com.au | 429 (CST Australia, scooter collection) | 2026-12-23 | 1 |
| csttires.com | robots.txt disallows Claude agents; no product page fetched | 2026-12-23 | 1 |
| decathlon.ie | 403 (Hota A-1031 and A-3058) | 2026-12-23 | 1 |
| decathlon.it | 403 | 2026-12-23 | 1 |
| digitec.ch | 403 | 2026-12-23 | 1 |
| durotire.com | www.durotire.com, www.hotatire.com, www.wandatyre.com, www.yidatire.com, www.pedalpioneer.com, www.urbanscooters.com: no answer | 2026-12-23 | 1 |
| dvirtex.lt | 403 | 2026-12-23 | 1 |
| e-watts.fr | 429 | 2026-12-23 | 1 |
| electricscooterslondon.com | 429 | 2026-12-23 | 1 |
| elektromos-roller-kerekpar-motor.hu | 403 to the checker on 2026-12-23 (readable earlier the same night) | 2026-12-23 | 1 |
| emmo.ca | 429 | 2026-12-23 | 1 |
| escootervision.eu | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| ewheels.com | 429 | 2026-12-23 | 1 |
| fluidfreeride.com | 429 | 2026-12-23 | 1 |
| hoosiertire.com | old kart FAQ and R55 news pages: redirect to the new site, durometer figures gone | 2026-12-23 | 1 |
| jegs.com | 403 | 2026-12-23 | 1 |
| liftyelectric.com | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| maxiscoot.com | 403 | 2026-12-23 | 1 |
| mondokart.com | 403 | 2026-12-23 | 1 |
| monsterscooterparts.com | 429 | 2026-12-23 | 1 |
| pbtech.co.nz | 403 | 2026-12-23 | 1 |
| pccomponentes.it | 403 | 2026-12-23 | 1 |
| pointkarting.com | 429 on checking (price not confirmed) | 2026-12-23 | 1 |
| raderides.com | 429 | 2026-12-23 | 1 |
| revrides.com | 429 | 2026-12-23 | 2 |
| riedis-electric.com | 403 | 2026-12-23 | 1 |
| scooterworks.com | 429 on the first catalogue request (its range was read at mototecusa.com) | 2026-12-23 | 1 |
| smartwheel.ca | 403 | 2026-12-23 | 1 |
| stormrides.nz | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| upzy.com | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| vegatyres.com | (Vega Mini data sheet): 403 | 2026-12-23 | 1 |
| wee-bot.com | 429 (about 12 CST and tubeless listings) | 2026-12-23 | 2 |
| woolworths.com.au | 403 | 2026-12-23 | 1 |
| xmi.ee | 403 after about 18 pages; the script sent 7 more requests before it stopped | 2026-12-23 | 1 |
| xmotorstore.com | product pages: 403 to the checker on 2026-12-23 (readable earlier the same night) | 2026-12-23 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### makers-west (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_performance_20261223**: 30 pages, 5 new records, saturated no. PMT complete.
  Queries (2): PMT · Schwalbe, Michelin, Continental, Pirelli, Goodyear, Vredestein

### shops (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_performance_20261223**: 130 pages, 75 new records, saturated no. Every Shopify scooter shop was rate-limited (429) and still to be read.
  Queries (1): Hungarian, Danish, Spanish, Austrian, Polish shops

### sizes (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_sizes_20261223**: 300 pages, 208 new records, saturated no. Good coverage of 10x3, 10x2.75, 10x2.5, 10x2.125, 9x3, 9.5x2.5, 8.5x3, 8.5x2 and 200x50. No air tire found in 200x60, 200x90, 6.5 inch hoverboard or 50/85-6.1. Makers' own data only from Innova.
  Queries (1): see searched

