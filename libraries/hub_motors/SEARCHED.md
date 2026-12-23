# What has been searched for hub motors

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

4 drops · 7 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| testers | not searched | 0 | – | – | 0 | 0 | 0 | – |
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-west | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 28 | 13 | 5 | no |
| makers-asia | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 265 | 8 | 147 | no |
| shops | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 30 | 1 | 12 | no |
| self-balancing board and wheel hubs | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 45 | 1 | 18 | no |
| measured scooter hubs | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 95 | 1 | 12 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

testers, marketplaces

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aifitlab.com | 429 after two product pages | 2026-12-23 | 2 |
| alienrides.com | 429 | 2026-12-23 | 1 |
| aliexpress.us | redirected to a login host | 2026-12-23 | 1 |
| cluw.co.jp | 403 (HSM hub servo) | 2026-12-23 | 1 |
| core.ac.uk | 403 (scooter hub motor thesis) | 2026-12-23 | 1 |
| digikey.com | 403 | 2026-12-23 | 1 |
| directindustry.com | 403 (Ketterer, Honpine, Amer, Jiecang) | 2026-12-23 | 1 |
| ebikes.ca | 403 (Grin's 8 inch scooter motor page and simulator data not read) | 2026-12-23 | 1 |
| electric-skateboard.builders | 530 | 2026-12-23 | 1 |
| electrocraft.com | 403 (MPW140H direct-drive hub, MPW86, MPW52) | 2026-12-23 | 1 |
| en.developmentscout.com | no answer | 2026-12-23 | 1 |
| floatwheel.com | no answer (floatwheel.co works) | 2026-12-23 | 1 |
| hansbuch.dk | Fulling hub servo PDF: 404 | 2026-12-23 | 1 |
| imall.com | 403 | 2026-12-23 | 1 |
| kinco.cn | iWMC page: 404 | 2026-12-23 | 1 |
| leadwheel.com | 403, the domain is for sale | 2026-12-23 | 1 |
| maxongroup.com | 403 (MW500 wheel drive) | 2026-12-23 | 1 |
| mdpi.com | 403 | 2026-12-23 | 1 |
| monsterscooterparts.com | 429 on the hub motor collection (one product page read before) | 2026-12-23 | 1 |
| no connection | no connection: makerxmotor.com, unicoolmotor.com, yuyangking.com, wearedualtron.com, zlrobotmotor.com, floatwheel.com, pubmotefloatlife.com | 2026-12-23 | 1 |
| not asked, refused earlier today | not asked, refused earlier today: ebikes.ca, spintend.com, monsterscooterparts.com | 2026-12-23 | 1 |
| pcvarge.com | listing answers 404 | 2026-12-23 | 1 |
| peipeiscooter.com | 403 on the one page asked; listing figures come from search-engine text | 2026-12-23 | 1 |
| reach.dog | Lunyee 10 inch geared hub: 410 | 2026-12-23 | 1 |
| robotshop.com | 403 (Honpine) | 2026-12-23 | 1 |
| rollerplausch.com | 403, browser check on three threads | 2026-12-23 | 1 |
| spintend.com | 429 | 2026-12-23 | 1 |
| thefloatlife.com | 429 | 2026-12-23 | 1 |
| theses.cz | no document returned | 2026-12-23 | 1 |
| thevescbible.notion.site | page text needs scripts, nothing readable | 2026-12-23 | 1 |
| wheelyshop.se | VSETT 10+ motor page answers 404 | 2026-12-23 | 1 |
| wxjhmotor.com | 403 on the product page | 2026-12-23 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### makers-west (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-makers_20261223**: 20 pages, 2 new records, saturated no. Most western wheel drives put the motor behind the wheel. ElectroCraft, Ketterer and maxon refuse automated reading.
  Queries (10): Heinzmann · Ketterer · ebm-papst · Allient · Amer · ElectroCraft · STXI · Nanotec · maxon · PMW Dynamics
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 8 pages, 3 new records, saturated no. 
  Queries (3): ODrive · Fungineers · Grin (refused)

### makers-asia (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-makers_20261223**: 190 pages, 94 new records, saturated no. ZLTECH catalogue read whole up to 10 inch. Uumotor: pages with torque, bench tests or strong data taken; volt-and-watt listings skipped. No Asian maker of servo hubs with an air-filled 10 inch tire and published winding data was found.
  Queries (4): zlingkj.com product, drawing and catalogue pages · uumotor.com post sitemap, 106 pages · retail.uumotor.com store JSON · ZLTECH, Kinco, DMKE, Genisom, Waveshare, MinebeaMitsumi, CLUW
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 75 pages, 53 new records, saturated no. ZLTECH up to 10 inch complete except duplicate shaft versions; UU Motor small solid wheels left as leads
  Queries (4): ZLTECH drawings · UU Motor lists · Lunyee store · Waveshare DDSM

### shops (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 30 pages, 12 new records, saturated no. scooter part shops give price and power only, never torque or resistance
  Queries (1): Dualtron, Kaabo, Nami, EMOVE, Apollo parts

### self-balancing board and wheel hubs (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zhub-boards_20261223**: 45 pages, 18 new records, saturated no. Winding values are community ranges from VESC motor detection. No stall test and no dynamometer torque found for any of these motors.
  Queries (1): see searched

### measured scooter hubs (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zhub-measured_20261223**: 95 pages, 12 new records, saturated no. 5 records carry a resistance; four of them are on air-tire hubs (Zero 10X, Max G30 first generation, Xiaomi M365, Mantis 10 800 W), all from owners' controllers or word of mouth, none from a four-wire meter. Not found: Dualtron 10 inch models, Wolf Warrior, Nami, Weped, Laotie, any hoverboard air wheel, QS or MXUS 10 inch. Not searched for lack of budget: AKM, Tongxin, SilentMotion, Schaeffler, Elaphe, Parvalux, Gefeg, golf trolley and wheelchair hubs, CLUW, Heinzmann, Nidec, Uumotor.
  Queries (1): WebSearch, about 40 queries: VESC detection of Dualtron, Kaabo, Zero 10X, VSETT, Mantis, Nami, Ninebot G30, Xiaomi M365 in English, German and French; scooter hub theses and papers; off-road hoverboard wheels; ferrofluid tests; Grin 8 inch motor; 10 inch hub datasheets with resistance; replacement motor prices

