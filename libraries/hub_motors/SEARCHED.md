# What has been searched for hub motors

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

10 drops · 7 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| testers | searched | 1 | gemini (spare compute) | 2026-12-24 | 6 | 2 | 0 | no |
| measured scooter hubs | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 95 | 1 | 12 | no |
| makers-west | searched | 5 | claude-subagent (claude-opus-5-6), gemini (spare compute) | 2026-12-24 | 114 | 24 | 11 | no |
| makers-asia | searched | 7 | claude-subagent (claude-opus-5-6), gemini (spare compute) | 2026-12-24 | 490 | 24 | 191 | no |
| shops | searched | 4 | claude-subagent (claude-opus-5-6), gemini (spare compute) | 2026-12-24 | 173 | 11 | 49 | no |
| self-balancing board and wheel hubs | searched | 4 | claude-subagent (claude-opus-5-6), gemini (spare compute) | 2026-12-24 | 77 | 10 | 18 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

marketplaces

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
| atomicev.co.nz | store data: 406 | 2026-12-24 | 1 |
| cluw.co.jp | 403 (HSM hub servo) | 2026-12-23 | 1 |
| core.ac.uk | 403 (scooter hub motor thesis) | 2026-12-23 | 1 |
| digikey.com | 403 | 2026-12-23 | 1 |
| digitec.ch | 403 | 2026-12-23 | 1 |
| directindustry.com | 403 (Ketterer, Honpine, Amer, Jiecang) | 2026-12-23 | 1 |
| divapps.parker.com | divapps.parker.com: 403 (servo wheel catalogue) | 2026-12-23 | 1 |
| dualtron-shop.com | 403 | 2026-12-24 | 1 |
| dualtron.uk | dualtron.uk: 403 on the product list | 2026-12-23 | 2 |
| e-watts.fr | 403 | 2026-12-23 | 1 |
| ebikes.ca | 403 (Grin's 8 inch scooter motor page and simulator data not read) | 2026-12-23 | 1 |
| electric-skateboard.builders | 530 | 2026-12-23 | 1 |
| electrocraft.com | 403 (MPW140H direct-drive hub, MPW86, MPW52) | 2026-12-23 | 1 |
| en.developmentscout.com | no answer | 2026-12-23 | 1 |
| floatwheel.com | no answer (floatwheel.co works) | 2026-12-23 | 1 |
| fluidfreeride.com | fluidfreeride.com: 403, browser check | 2026-12-23 | 1 |
| galaxus.ch | 403 | 2026-12-24 | 1 |
| gyroorboard.com | gyroorboard.com: 403, browser check | 2026-12-23 | 1 |
| hansbuch.dk | Fulling hub servo PDF: 404 | 2026-12-23 | 1 |
| hiboy.com | www.hiboy.com: 403, browser check | 2026-12-23 | 1 |
| howlingmoto.com | 403 | 2026-12-23 | 1 |
| imall.com | 403 | 2026-12-23 | 1 |
| inmotionworld.com | inmotionworld.com: 403 | 2026-12-23 | 1 |
| inokimusa.com | www.inokimusa.com: no answer | 2026-12-23 | 1 |
| kaabousa.com | kaabousa.com: 403, browser check | 2026-12-23 | 1 |
| kinco.cn | iWMC page: 404 | 2026-12-23 | 1 |
| kugooescooters.com | 403 | 2026-12-24 | 1 |
| leadwheel.com | 403, the domain is for sale | 2026-12-23 | 1 |
| lifty.co | www.lifty.co: 403 | 2026-12-23 | 1 |
| lunyeemobility.com | 403, then 429 on one page | 2026-12-23 | 1 |
| manuals.plus | 403 | 2026-12-24 | 1 |
| maxongroup.com | 403 (MW500 wheel drive) | 2026-12-23 | 1 |
| mdpi.com | 403 | 2026-12-23 | 1 |
| mercane.us | mercane.us: no answer | 2026-12-23 | 1 |
| minimotorsusa.com | minimotorsusa.com: 403, browser check | 2026-12-23 | 1 |
| monsterscooterparts.com | 429 on the hub motor collection (one product page read before) | 2026-12-23 | 1 |
| mwmotors.cz | 404 on the in-wheel motor test PDF | 2026-12-23 | 1 |
| nami-usa.com | www.nami-usa.com: no answer | 2026-12-23 | 1 |
| nanrobot.com | www.nanrobot.com: 403, browser check | 2026-12-23 | 1 |
| no connection | no connection: makerxmotor.com, unicoolmotor.com, yuyangking.com, wearedualtron.com, zlrobotmotor.com, floatwheel.com, pubmotefloatlife.com | 2026-12-23 | 1 |
| not asked, refused earlier today | not asked, refused earlier today: ebikes.ca, spintend.com, monsterscooterparts.com | 2026-12-23 | 1 |
| parts.eevees.com | parts.eevees.com: 403 | 2026-12-23 | 1 |
| pcvarge.com | listing answers 404 | 2026-12-23 | 1 |
| peipeiscooter.com | 403 on the one page asked; listing figures come from search-engine text | 2026-12-23 | 1 |
| ph.parker.com | ph.parker.com: 403 | 2026-12-23 | 1 |
| reach.dog | Lunyee 10 inch geared hub: 410 | 2026-12-23 | 1 |
| revrides.com | www.revrides.com: 403, browser check | 2026-12-23 | 1 |
| ridefatdaddy.com | 403 | 2026-12-23 | 1 |
| riedis-electric.com | www.riedis-electric.com: 403 | 2026-12-23 | 1 |
| robotshop.com | 403 (Honpine) | 2026-12-23 | 1 |
| rollerplausch.com | 403, browser check on three threads | 2026-12-23 | 1 |
| shop.apolloscooters.co | shop.apolloscooters.co: no answer | 2026-12-23 | 1 |
| smartwheel.ca | 403 | 2026-12-23 | 1 |
| spintend.com | 429 | 2026-12-23 | 1 |
| stormrides.nz | stormrides.nz: 403, browser check | 2026-12-23 | 1 |
| tecowheel.com | 500 on store data | 2026-12-23 | 1 |
| teverunusa.com | teverunusa.com: 403, browser check | 2026-12-23 | 1 |
| thefloatlife.com | 429 | 2026-12-23 | 1 |
| theses.cz | no document returned | 2026-12-23 | 1 |
| thevescbible.notion.site | page text needs scripts, nothing readable | 2026-12-23 | 1 |
| uumotor.com | 404 | 2026-12-24 | 1 |
| varlascooter.com | varlascooter.com: 403, browser check | 2026-12-23 | 1 |
| veichi.com | veichi.com: RB100 wheel page: 404 | 2026-12-23 | 1 |
| voltes.nl | voltes.nl: 403, browser check | 2026-12-23 | 1 |
| voromotors.com | www.voromotors.com: 403, browser check | 2026-12-23 | 1 |
| wee-bot.com | www.wee-bot.com: 403 on the collection list | 2026-12-23 | 2 |
| weped.com | 403 | 2026-12-23 | 1 |
| wheelyshop.se | 403 | 2026-12-23 | 2 |
| wxjhmotor.com | 403 on the product page | 2026-12-23 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### testers (searched)

- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1242**: 6 pages, 0 new records, saturated no. Community VESC ranges for scooter hubs are wide and uncalibrated; only verified pole counts and maker-stated specs were filed.
  Queries (2): VESC motor detection Ninebot G30/G2, Xiaomi M365/Pro 2, VSETT 10+, Dualtron, Kaabo Mantis, Nami Klima · pev.dev Float Hub FOC table

### measured scooter hubs (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zhub-measured_20261223**: 95 pages, 12 new records, saturated no. 5 records carry a resistance; four of them are on air-tire hubs (Zero 10X, Max G30 first generation, Xiaomi M365, Mantis 10 800 W), all from owners' controllers or word of mouth, none from a four-wire meter. Not found: Dualtron 10 inch models, Wolf Warrior, Nami, Weped, Laotie, any hoverboard air wheel, QS or MXUS 10 inch. Not searched for lack of budget: AKM, Tongxin, SilentMotion, Schaeffler, Elaphe, Parvalux, Gefeg, golf trolley and wheelchair hubs, CLUW, Heinzmann, Nidec, Uumotor.
  Queries (1): WebSearch, about 40 queries: VESC detection of Dualtron, Kaabo, Zero 10X, VSETT, Mantis, Nami, Ninebot G30, Xiaomi M365 in English, German and French; scooter hub theses and papers; off-road hoverboard wheels; ferrofluid tests; Grin 8 inch motor; 10 inch hub datasheets with resistance; replacement motor prices

### makers-west (searched)

- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-tests_20261224**: 32 pages, 0 new records, saturated no. OZO test reports read; the resistance and inductance lines in its datasheets are left empty by the maker. No other maker with an air tire and a published winding resistance or thermal test turned up.
  Queries (3): ozo-electric.com test reports · Pelonis XR15-W · scooter and wheelchair hub test reports
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1242**: 9 pages, 0 new records, saturated no. Found Rs=2 Ohm / Ls=5.5 mH on OZO 160 mm (enabling Km), KV=8.33 on OZO 10 inch, plus temp_sensor and cooling on OZO, ODrive BotWheel, and PMW XR15-W.
  Queries (3): ozo-electric.com 5 wheel motor pages · odriverobotics.com BotWheel docs and shop · pelonistechnologies.com XR15-W PDF
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-makers_20261223**: 20 pages, 2 new records, saturated no. Most western wheel drives put the motor behind the wheel. ElectroCraft, Ketterer and maxon refuse automated reading.
  Queries (10): Heinzmann · Ketterer · ebm-papst · Allient · Amer · ElectroCraft · STXI · Nanotec · maxon · PMW Dynamics
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 8 pages, 3 new records, saturated no. 
  Queries (3): ODrive · Fungineers · Grin (refused)
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-new_20261223**: 45 pages, 6 new records, saturated no. OZO publishes datasheets, 2-D and 3-D files and bench tests without a sign-in; its test reports for the 160, 200 and 220 mm wheels are linked but were not read. No liquid or oil cooled hub at this size was found.
  Queries (5): OZO · Akrodyn · Volrad · Parker · Livguard

### makers-asia (searched)

- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-3_20261224**: 45 pages, 14 new records, saturated no. JYX publishes peak torque ranges and drawings for wheels up to 10.5 inch, but no weight, resistance or heat test.
  Queries (2): WebSearch: 10 inch hub torque, weight, resistance and heat tests in French, Russian, Korean, German, Chinese, Italian, Spanish and Polish (one search each); Onewheel motor torque; JYX hub weights · jyxing.com: five product lists, 26 product pages, 14 drawings
- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-tests_20261224**: 78 pages, 8 new records, saturated no. Every UU Motor test sheet linked from a product on file was read. The sheets give torque, current, speed and efficiency on the bench, never winding resistance or temperature. The FLD10GL sheet was found in the check.
  Queries (5): uumotor.com test sheets and drawings · BeUDMKE · Eriksen · ATO · 3X Motion
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1242**: 22 pages, 1 new records, saturated no. Added Waveshare DDSM400 and filled outline dimensions, cooling, and 800x800 images on DDSM115/210/315; filled mass_kg on 3 LonnYo 10-inch pneumatic hubs and missing images on 4 ZLTECH hubs.
  Queries (3): waveshare DDSM115/210/315/400 wiki and outline drawings · zlingkj.com catalog PDF and ZLLG55ASM/65ASM images · lonnyomotor.com weight tables
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-makers_20261223**: 190 pages, 94 new records, saturated no. ZLTECH catalogue read whole up to 10 inch. Uumotor: pages with torque, bench tests or strong data taken; volt-and-watt listings skipped. No Asian maker of servo hubs with an air-filled 10 inch tire and published winding data was found.
  Queries (4): zlingkj.com product, drawing and catalogue pages · uumotor.com post sitemap, 106 pages · retail.uumotor.com store JSON · ZLTECH, Kinco, DMKE, Genisom, Waveshare, MinebeaMitsumi, CLUW
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 75 pages, 53 new records, saturated no. ZLTECH up to 10 inch complete except duplicate shaft versions; UU Motor small solid wheels left as leads
  Queries (4): ZLTECH drawings · UU Motor lists · Lunyee store · Waveshare DDSM
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-fill_20261223**: 45 pages, 4 new records, saturated no. UU Motor's bench sheets give torque at the rated current for the geared 80 and 100 N·m hubs. No maker page gives a winding resistance or a heat path.
  Queries (2): uumotor.com drawings and test sheets for hubs on file · lyhubmotor.com product pages
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-new_20261223**: 35 pages, 17 new records, saturated no. Torque without test conditions, usually a range over several magnet heights.
  Queries (4): lunyee.com · lonnyomotor.com · Eriksen · BeUDMKE

### shops (searched)

- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1242**: 18 pages, 0 new records, saturated no. Filled missing wheel sizes (nominal_in/OD_mm), pneumatic category, torque (KuKirin G2 Max 25 Nm, Inokim Light 2 15 Nm), and missing product images (Xiaomi Pro/Pro 2, Inokim OX/OXO type C, Kaabo Mantis 10 800W, PEI phub-188 800W).
  Queries (1): kaabo.com, inokim.com, inokim.shop, zeroelectricscooter.com, ezwheel.ca, otolectric.com, voltride.com, ebikescooter.com, scooterworks.com, wattiz.fr
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_hub-performance_20261223**: 30 pages, 12 new records, saturated no. scooter part shops give price and power only, never torque or resistance
  Queries (1): Dualtron, Kaabo, Nami, EMOVE, Apollo parts
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-fill_20261223**: 30 pages, 7 new records, saturated no. Weights exist for VSETT and Kaabo only. Dualtron shops give price and picture.
  Queries (1): store data of kissmywheels.ch, ebikescooter.com, dualtron-shop.com, vsett-shop.com, voltride.com
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-new_20261223**: 95 pages, 30 new records, saturated no. Scooter part shops give price, watts and volts, never torque. Rage Mechanics adds no-load speed per winding. Many US shops now ask for a browser check.
  Queries (8): Dualtron rear motor 10 inch 60 V · Teverun Blade / Fighter Mini motor · Segway F2 Pro, ZT3, GT1, P100S rear motor · Kaabo Mantis Pro / V2 / Skywalker motor · NIU KQi, Apollo City motor · Segway parts store hub motor assemblies · InMotion Climber / S1 / RS motor · Weped, Mercane, Hiley, Currus, Teverun motor

### self-balancing board and wheel hubs (searched)

- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-3_20261224**: 6 pages, 0 new records, saturated no. No 10 inch tire confirmed on Superflux, CannonCore, Sidewinder, Lencore, LonnYo or Lunyee bare hubs. Searches in seven languages gave no motor weight, torque or resistance beyond whole-scooter figures.
  Queries (3): atomicev.co.nz: Superflux 5 inch page and Onewheel guide · floatgear.one: first Superflux · fungineers.crisp.help: X7 parts list
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1242**: 12 pages, 0 new records, saturated no. Filled heat_path/cooling (ferrofluid on CannonCore, aluminium_hub + hollow_axle on Hypercore, aluminium_hub on TFL) and pole_pairs across 9 board hubs.
  Queries (4): floatwheel.co CannonCore V2/V3 · pev.dev Float Hub documentation · onewheel.com Hypercore pages · thefloatlife.com MTE 5 and Sidewinder
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zhub-boards_20261223**: 45 pages, 18 new records, saturated no. Winding values are community ranges from VESC motor detection. No stall test and no dynamometer torque found for any of these motors.
  Queries (1): see searched
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-fill_20261223**: 14 pages, 0 new records, saturated no. A 10.5 inch tire is confirmed on the Pint motor only. No named build with a 10.0 inch tire on a 5 or 6 inch board hub was found.
  Queries (2): 10 inch tires on 5 and 6 inch hubs · motor weights

