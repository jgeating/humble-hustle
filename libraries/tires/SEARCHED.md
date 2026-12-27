# What has been searched for scooter tires

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

10 drops · 9 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-asia | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 42 | 2 | 3 | no |
| sizes | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 300 | 1 | 208 | no |
| solid tires | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-23 | 45 | 2 | 15 | no |
| tires for 5 and 6 inch board hubs | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-24 | 62 | 4 | 18 | no |
| pictures | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 33 | 0 | 0 | no |
| makers-west | searched | 3 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 200 | 4 | 55 | no |
| shops | searched | 4 | claude-subagent (claude-opus-5-6), library@gemini (Gemini high-effort Antigravity model) | 2026-12-25 | 1100 | 8 | 172 | no |
| small high-load air tires | searched | 2 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 285 | 65 | 125 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

marketplaces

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
| 50factory.com | robots.txt keeps automated readers out | 2026-12-25 | 1 |
| 9012.dev.myracepass.com | bot check | 2026-12-24 | 1 |
| 99bikes.com.au | 429 (Wanda 10x2 not compared) | 2026-12-25 | 1 |
| acedeckboards.com | 429 | 2026-12-25 | 1 |
| aio.lv | 403 | 2026-12-23 | 1 |
| alienrides.com | 429 on the catalogue | 2026-12-23 | 2 |
| antegowheels.com | 403 (data sheets on the file host were readable) | 2026-12-23 | 1 |
| autodoc.co.uk | www.autodoc.co.uk: 403 | 2026-12-25 | 1 |
| benbucklerboards.com.au | 429 | 2026-12-24 | 1 |
| bigtyres.co.uk | 403 on the shop (the Duro catalogue PDF had been read before that; no Duro pictures) | 2026-12-23 | 1 |
| bikescootergarage.com.au | 429 | 2026-12-25 | 1 |
| biospeed.fr | 404 | 2026-12-25 | 1 |
| bohnenkamp-prod-assets.s3.eu-central-1.amazonaws.com | 403 on robots.txt, its pictures were not used | 2026-12-25 | 1 |
| bolzzen.com | 429 (CST C9379 10x2.7-6.5) | 2026-12-25 | 1 |
| bunnings.com.au | 403 | 2026-12-23 | 1 |
| cart.electricscooterparts.com | 403 | 2026-12-23 | 1 |
| cdn.solideal.com | 403 (Camso data book) | 2026-12-25 | 1 |
| chalmersind.com | 429 | 2026-12-25 | 1 |
| cometkartsales.com | 429 (one product page was read first; stopped) | 2026-12-23 | 1 |
| cstbiketyres.com.au | 429 (CST Australia, scooter collection) | 2026-12-23 | 1 |
| csttires.com | robots.txt disallows Claude agents, not opened | 2026-12-23 | 2 |
| csttires.eu | robots.txt keeps automated readers out | 2026-12-25 | 1 |
| cyrusher.com | 429 | 2026-12-25 | 1 |
| decathlon.ie | 403 (Hota A-1031 and A-3058) | 2026-12-23 | 1 |
| decathlon.it | 403 | 2026-12-23 | 1 |
| digitec.ch | 403 | 2026-12-23 | 1 |
| doctorscooter.co.uk | no answer | 2026-12-25 | 1 |
| durotire.com | www.durotire.com, www.hotatire.com, www.wandatyre.com, www.yidatire.com, www.pedalpioneer.com, www.urbanscooters.com: no answer | 2026-12-23 | 1 |
| dvirtex.lt | 403 | 2026-12-23 | 1 |
| e-watts.fr | 429 | 2026-12-23 | 1 |
| electricscooterslondon.com | 429 | 2026-12-23 | 1 |
| elektromos-roller-kerekpar-motor.hu | 403 to the checker on 2026-12-23 (readable earlier the same night) | 2026-12-23 | 1 |
| emmo.ca | 429 | 2026-12-23 | 1 |
| escooterhut.co.uk | 429 | 2026-12-25 | 1 |
| escootervision.eu | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| escootnow.com.au | escootnow.com.au /products/tyre-80/65-6 and tyre-90/55-6.5: photo may show other brands' tires, not attached | 2026-12-27 | 1 |
| ewheels.com | 429 | 2026-12-23 | 1 |
| exwayboard.com | 429 (Venator semi-slick board tires) | 2026-12-25 | 1 |
| ezeryders.com | 429 | 2026-12-24 | 1 |
| fallshaw.com.au | 403 | 2026-12-25 | 1 |
| fluidfreeride.com | 429 | 2026-12-23 | 1 |
| ggcracing.com | 429 | 2026-12-24 | 1 |
| hendrys.com.au | 429 | 2026-12-25 | 1 |
| hollandbikeshop.com | 403 | 2026-12-25 | 1 |
| hoosiertire.com | old kart FAQ and R55 news pages: redirect to the new site, durometer figures gone | 2026-12-23 | 1 |
| jegs.com | 403 | 2026-12-23, 2026-12-24 | 2 |
| karting.net.au | 403 on the LeCont specification sheets | 2026-12-25 | 1 |
| kartstore.it | 403 (LeVanto KRT) | 2026-12-25 | 1 |
| laciclomoto.it | 403 | 2026-12-25 | 1 |
| ladehier.com | no answer | 2026-12-25 | 1 |
| ladenxl.com | 429 | 2026-12-25 | 1 |
| liftyelectric.com | 429 to earlier contributors, not tried again (Pirelli 10x2.5-6.5) | 2026-12-23 | 2 |
| longboarderlabs.com | bot check | 2026-12-24 | 1 |
| magickart.eu | magickart.eu: 403 (Dunlop kart distributor) | 2026-12-25 | 1 |
| maxiscoot.com | 403 | 2026-12-23 | 1 |
| maxxis.com | 403 | 2026-12-24 | 1 |
| mediaexpert.pl | 403 | 2026-12-25 | 1 |
| mgtires.com | mgtires.com: no answer | 2026-12-25 | 2 |
| mitas-moto.com | mitas-moto.com kart leaflet and kart page: 404 | 2026-12-23 | 1 |
| mondokart.com | 403 | 2026-12-23 | 1 |
| monsieurtrottinettes.be | no answer | 2026-12-25 | 1 |
| monsterscooterparts.com | 429 | 2026-12-23 | 1 |
| mototecusa.com | mototecusa.com: HTTP 403 for every page (Green Line, CST NIU KQi Air, CST Razor, Kenda 200x50) | 2026-12-27 | 1 |
| mtbiker.shop | 403 (Rubena Jumbo V20 200x50) | 2026-12-25 | 1 |
| nhlocation.com | robots.txt keeps automated readers out | 2026-12-25 | 1 |
| nordicx.com | 401 | 2026-12-25 | 1 |
| onestopboardshop.com | 429 | 2026-12-24 | 1 |
| onewheel.com | 429 | 2026-12-24 | 1 |
| onlineshop.bohnenkamp.de | robots.txt keeps automated readers out of the data sheets; the product pages are open | 2026-12-25 | 1 |
| onsra.eu | 429 | 2026-12-25 | 1 |
| oro2u.com | bot check (SunF K-001) | 2026-12-25 | 1 |
| pbtech.co.nz | 403 | 2026-12-23 | 1 |
| pccomponentes.it | 403 | 2026-12-23 | 1 |
| pointkarting.com | 429 | 2026-12-23, 2026-12-25 | 2 |
| powerslide.com | 429 | 2026-12-25 | 1 |
| pu-tire.com | 403 after three pages | 2026-12-25 | 1 |
| raderides.com | 429 | 2026-12-23 | 1 |
| reach.dog | 410 | 2026-12-24 | 1 |
| reifen.com | product pages: request rejected (CST C-920 3.00-4) | 2026-12-23 | 1 |
| revrides.com | 429 | 2026-12-23 | 2 |
| riedis-electric.com | 403 | 2026-12-23 | 1 |
| scooterteile24.de | no usable answer (436) | 2026-12-25 | 1 |
| scooterworks.com | 429 on the first catalogue request (its range was read at mototecusa.com) | 2026-12-23 | 1 |
| shop.hoosiertire.com | password page | 2026-12-24 | 1 |
| shopabunda.com | 403 | 2026-12-24 | 1 |
| smartwheel.ca | 403 | 2026-12-23 | 1 |
| sohars.com | 403 | 2026-12-25 | 1 |
| stormrides.nz | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| summitracing.com | www.summitracing.com: bot check page | 2026-12-24, 2026-12-25 | 2 |
| tacticalsurplususa.com | 403 | 2026-12-24 | 1 |
| thefloatlife.com | 429 | 2026-12-25 | 1 |
| tirendo.co.uk | 403 | 2026-12-25 | 1 |
| tires-easy.com | 429 after 15 product pages; stopped | 2026-12-25 | 1 |
| twelveboardstore.com.au | 429 | 2026-12-24 | 1 |
| univair.com | 404 on both Air Trac pages | 2026-12-25 | 1 |
| upzy.com | 429 (all Shopify stores answered 429 to this address; stopped) | 2026-12-23 | 1 |
| vegatyres.com | (Vega Mini data sheet): 403 | 2026-12-23 | 1 |
| walmart.com | bot check | 2026-12-24 | 1 |
| wee-bot.com | 429 to earlier contributors, not tried again | 2026-12-23 | 3 |
| wingsandwheels.com | bot check | 2026-12-25 | 1 |
| woolworths.com.au | 403 | 2026-12-23 | 1 |
| xmi.ee | 403 after about 18 pages; the script sent 7 more requests before it stopped | 2026-12-23 | 1 |
| xmotorstore.com | product pages: 403 to the checker on 2026-12-23 (readable earlier the same night) | 2026-12-23 | 1 |
| zipnorth.com | zipnorth.com: 403 | 2026-12-25 | 1 |
| zoro.com | 403 | 2026-12-25 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### makers-asia (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 12 pages, 0 new records, saturated no. No factory data sheet for a scooter tire was found; the makers' sites are closed, refuse or list no small sizes. New tires of these makers came from shops.
  Queries (1): Deestone, Vee Rubber, CST, Kenda, Wanda, Xuancheng, YuanXing, Tuovt, Chaoyang catalogues; searches in Chinese
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 30 pages, 3 new records, saturated no. CST keeps automated readers out on both of its sites. Duro does not say which small tires are tubeless.
  Queries (1): Kenda, Duro, Innova, CST

### sizes (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_sizes_20261223**: 300 pages, 208 new records, saturated no. Good coverage of 10x3, 10x2.75, 10x2.5, 10x2.125, 9x3, 9.5x2.5, 8.5x3, 8.5x2 and 200x50. No air tire found in 200x60, 200x90, 6.5 inch hoverboard or 50/85-6.1. Makers' own data only from Innova.
  Queries (1): see searched

### solid tires (searched)

- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zsolid_20261223**: 45 pages, 15 new records, saturated no. Only tires with weight, load or hardness were filed, plus the PMT airless tire.
  Queries (2): solid honeycomb tire Shore A · Greentyre solid

### tires for 5 and 6 inch board hubs (searched)

- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hub-tires_20261224**: 62 pages, 18 new records, saturated no. Hoosier publishes measured size and rim width for every tire and has a line made for one-wheeled electric boards. No load, pressure limit or weight is published for these. Nothing new in 80/60-6, 90/65-6, 10x6.00-5, 10x4.00-6 or 10x4.50-6 with real documentation: those listings sit on sites that refuse.
  Queries (4): WebSearch: Onewheel Pint 10.5x4.5-6 tires (English, German) · WebSearch: 10x4.50-5 on 5 inch board hubs; Superflux 5 inch, BabyCore Atom, MTE hub tires · WebSearch: 10x6.00-5; 90/65-6 and 90/70-6; 10x4.00-6 and 10x4.50-6 (English, Chinese); 80/60-6 road · WebSearch: Hoosier quarter midget, enduro, Whisper Wide and MonoRide; Burris; Vega and Maxxis 4.50-6 oval tires

### pictures (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-pictures_20261225**: 33 pages, 0 new records, saturated no. Pictures for records that had none, and more views for well known ones.

### makers-west (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 75 pages, 37 new records, saturated no. Homologation forms of 2020 to 2022 give full figures for kart tires. No kick scooter tire of 10 inches or less was found from Continental, Michelin, Schwalbe, Vee, Maxxis or Mitas. PMT publishes no load.
  Queries (1): Mitas, Continental, Trelleborg, Vega, LeCont, MG, Bridgestone, Pirelli, Heidenau, PMT, MBS
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 95 pages, 13 new records, saturated no. All 10 inch kart forms of 2020 to 2023 are now on file or read. No list of the 2027 to 2029 approvals was found.
  Queries (1): FIA kart forms, Vega, LeCont, Mitas, Carlisle, Mojo, Trelleborg, Continental, MBS, Evo-Spirit
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_performance_20261223**: 30 pages, 5 new records, saturated no. PMT complete.
  Queries (2): PMT · Schwalbe, Michelin, Continental, Pirelli, Goodyear, Vredestein

### shops (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 235 pages, 35 new records, saturated no. The German parts shop escooter.de prints weight, load, speed, rim width and pressure for most of its CST tires. Stores built on Shopify still refuse.
  Queries (1): escooter.de, scootsusa.com, dviraciudalys.lt, happytec, bmikarts.com, electricscooterparts.com, board shops, aircraft shops
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 620 pages, 62 new records, saturated no. EScooterShop shows a measured photo and a sharp sidewall photo of most tires: load, pressure and pattern code can be read there. Few other European shops print any of these.
  Queries (1): EScooterShop, Garage Trott, E-Step Roeselare, Delmenhorst, ScooterDoc, escooter.de, Bohnenkamp, Priority Tire, Aircraft Spruce
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_performance_20261223**: 130 pages, 75 new records, saturated no. Every Shopify scooter shop was rate-limited (429) and still to be read.
  Queries (1): Hungarian, Danish, Spanish, Austrian, Polish shops
- **2026-12-23 · library@gemini (Gemini high-effort Antigravity model) · gemini_n_tubeless-fill_20261223**: 115 pages, 0 new records, saturated no. Gap-fill pass, cut off before it finished. Checked against the sources 2026-12-23: 66 fields on 34 of 64 records stand; the rest were removed (see corrections).
  Queries (5): CST C-9351 / C-9368 / CM531 / CM560 / NIU / Xiaomi tubeless load, pressure, mm · Innova IA-2146 / IA-1189 / IA-1277 / 70/65-6.5 / 80/65-6 load, pressure, mm · Chaoyang H-689 / H-789 / H-790 / H-860 / 50/75-6.1 / 10x2.50-6.5 load, pressure, mm · TUOVT TD-8006..TD-8056, Xuancheng TH-011A/TH-018/X8032/XC-060, YuanXing CY-329/YX-P318A/250x54/85/65-6.5/60/70-6.5 · AoXin, Green Line, Feleko, CityRoad, HOTA A-3051, Kenda K473, Heidenau MSC1, Wanda P1069A, PMT E-Fire 60/70

### small high-load air tires (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 175 pages, 53 new records, saturated no. Industrial dealer Bohnenkamp and two US tire stores read for every size up to 10.6 inches. The four small Kenda sizes in Kenda's own catalogue agree with those on file.
  Queries (40): WebSearch: Bohnenkamp / Kings / Veloce 3.00-4 · WebSearch: Deestone lawn and garden catalogue (twice) · WebSearch: Vee Rubber small tires, Vee Rubber kick scooter tires · WebSearch: 2.50-3 and 3.00-3 · WebSearch: Starco small tires · WebSearch: Mitas kart SRB SRW SRC · WebSearch: Burris 10x4.50-5 · WebSearch: CST C-9368 / C-6559 data · WebSearch: Heidenau HSR and HEH kart · WebSearch: Schwalbe / Continental / Michelin wheelchair tires · WebSearch: tailwheel tires (twice) · WebSearch: 10x2.70-6.5 in Chinese · WebSearch: SunF / Wanda kart K-001 · WebSearch: Maxxis kick scooter tires · WebSearch: LeCont SVA SVB SVC · WebSearch: Maxxis rental kart T4 · WebSearch: e-scooter tires in German, Polish, French, Spanish, Italian, Czech, Romanian, Nordic languages · WebSearch: CIK-FIA forms 2017 to 2022 · WebSearch: Bridgestone kart YDS YLR YHC YLP YJL · WebSearch: Komet K1H K3H, LeVanto KRT · WebSearch: wheelchair tires 8x2 7x1 3/4 6x1 1/4 · WebSearch: Stens / Marathon / Oregon 9x3.50-4 · WebSearch: Made-in-China 80/65-6 · WebSearch: Kenda K1190 / K912 / K1080 · WebSearch: Segway Ninebot original tires · WebSearch: Xuancheng loads · WebSearch: pocket bike tires of 10 inches · WebSearch: robot and AGV air tires · WebSearch: Rubena V20 200x50 · WebSearch: Continental IC10 3.00-4 · WebSearch: Impac IS311 IS302 (twice) · WebSearch: Primo Power Edge / Durotrap (twice) · WebSearch: MBS / Trampa / Scrub board tires · WebSearch: electric skateboard air tires, Exway Venator · WebSearch: roller-ski air tires · WebSearch: Trelleborg small tires · WebSearch: Maxxis kart 5 and 6 inch · WebSearch: PMT weights and loads · WebSearch: Onewheel Pint size tires · WebSearch (extended): wheelchair tire catalogues; lawn and garden tire catalogues
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zsolid_20261223**: 110 pages, 72 new records, saturated no. Kenda, Carlisle and Duro read from the makers' own tables. No kick scooter tire from Schwalbe, Michelin, Continental, Hutchinson, Vee or Mitas was found. The gaps of CST, Innova, Wanda, Chaoyang and Tuovt scooter tires stay mostly open.
  Queries (25): Schwalbe 3.00-4 / 10x2 / 200x50 · Maxxis, Kenda, Carlisle 4.10/3.50-4 · Hutchinson scooter tire · Heidenau small tires · Kenda small sizes · Carlisle 9x3.50-4 · Vee Rubber scooter tire · Duro 3.00-4 / 4.10/3.50-4 · solid honeycomb tire Shore A · Mitas, Trelleborg, Deli 3.00-4 · Michelin, Pirelli, Continental kick scooter tire · Pirelli 10x2.5-6.5 · Bohnenkamp small tires (5 searches) · CST C-154 / C-248 / C-190 / C-9210 · Trelleborg light service · Mitas kart leaflet · Heidenau HSR kart · performance tubeless scooter tire 2026 · Hutchinson / Michelin pneu trottinette · Greentyre solid · Duro product pages · Duro HF-242 kart · Innova IA-2611 / 2146 / 2135 · Primo Durotrap C9210 · Heidenau MSC1 3.00-4

