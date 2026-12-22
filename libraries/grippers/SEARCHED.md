# What has been searched for robot grippers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

5 drops · 7 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| hands | not searched | 0 | – | – | 0 | 0 | 0 | – |
| open-designs | not searched | 0 | – | – | 0 | 0 | 0 | – |
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-cobot | searched | 1 | chatgpt | 2026-12-18 | 43 | 6 | 41 | no |
| makers-industrial | searched | 1 | chatgpt | 2026-12-18 | 200 | 22 | 211 | no |
| makers-asia | searched | 1 | chatgpt | 2026-12-18 | 60 | 11 | 95 | no |
| shops | searched | 1 | chatgpt | 2026-12-18 | 8 | 7 | 4 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

hands, open-designs, marketplaces

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| assets.robotiq.com | network error, no HTTP response | 2026-12-18 | 1 |
| barrett.com | 404; only logo image found | 2026-12-21 | 1 |
| dh-robotics.com | 403 to automated fetch | 2026-12-18, 2026-12-21 | 2 |
| digtaitechwarehouse.com | 403 | 2026-12-18 | 1 |
| docs.rs-online.com | 403 | 2026-12-18 | 1 |
| festo.com | 403 | 2026-12-18 | 1 |
| gimatic.s3.eu-central-1.amazonaws.com | 403 | 2026-12-18 | 1 |
| hiwonder.com | 429 | 2026-12-18 | 1 |
| ia.omron.com | 403 | 2026-12-18 | 1 |
| iawpcontupl.s3.us-west-2.amazonaws.com | 403 | 2026-12-18 | 1 |
| linkerbot.cn | no product text or photos in static HTML | 2026-12-21 | 1 |
| media-pim.rubix.com | 403 | 2026-12-18 | 1 |
| robotshop.com | 403 | 2026-12-18 | 1 |
| schmalz.com | login required for store pricing, product specifications public | 2026-12-18 | 1 |
| shop.elephantrobotics.com | 429 | 2026-12-18 | 1 |
| smcusa.com | GPTBot disallowed, stopped at robots.txt | 2026-12-18 | 1 |
| smcworld.com | GPTBot disallowed, stopped at robots.txt | 2026-12-18 | 1 |
| thepneumaticstore.com | HTTP 409 for this listing | 2026-12-18 | 1 |
| thinkbotsolutions.com | 429 | 2026-12-18 | 1 |
| uk.rs-online.com | 403 | 2026-12-18 | 1 |
| waveshare.com | ChatGPT-User disallowed | 2026-12-18 | 1 |
| zimmer-group.com | HTTP 202 on product sitemap sections 4–16, no usable listings | 2026-12-18 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### makers-cobot (searched)

- **2026-12-18 · chatgpt · chatgpt_n_makers-cobot_20261217**: 43 pages, 41 new records, saturated no. Robotiq, OnRobot and Weiss servo-electric product ranges. Heavier tooling excluded. Force values use the upper operating setting when the maker specifies an adjustable grip range. No distinct transient peak inferred. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (6): robotiq.com/sitemap.xml — adaptive, physical AI and vacuum grippers · site:robotiq.com gripper 2F-85 Hand-E specifications force stroke closing time manual technical · site:robotiq.com grippers Hand-E C50 EPick PowerPick airpick weight specifications gripper · site:robotiq.com Hand-E 2F gripper manual technical specifications force payload · onrobot.com/sitemap.xml — English mechanical, soft, adhesive, magnetic and vacuum grippers and linked datasheets · weiss-robotics.com/sitemap.xml — servo-electric series, full stroke and force-fit loads

### makers-industrial (searched)

- **2026-12-18 · chatgpt · chatgpt_n_makers-industrial_20261217**: 200 pages, 211 new records, saturated no. Compact electric, angular, pneumatic and vacuum families. SCHUNK coverage includes the first displayed variant lists, not all pages. Skipped discontinued models, heavy tools and vacuum configurations with no comparable mass or electrical data. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (22): schunk.com US English series sitemaps and Variants tables — EGP, Co-act EGP-C, EGH, EGK, EGU, PGN-plus-E, EGL, EGI, EGN, EZN, EZU, MPG-plus, MPZ, GMP, KTG, PWG-plus · site:schunk.com/us/en EGP 25 40 EGP 50 gripper force per jaw closing time filetype:pdf · site:schunk.com EGP gripper series data table 25 40 50 64 pdf gripper closing time · SCHUNK EGP 25 40 50 64 catalog pdf closing time kg EGP IO link technical data pdf · SCHUNK EGP pdf series catalog technical data EGP 25 40 50 64 pdf · www.zimmer-group.com/en-us/sitemap.xml — handling technology and electric grippers · GEP2006 GEP2010 gripping force closing time Zimmer gripper mass pdf · GEP2006IL-00-A Zimmer price weight closing time · Zimmer Group Benelux GEP2000 and GEP5000 series sheets · gimatic.com English electric gripper series — MPBM, MPLM, MPPM, MPXM, MPTM, MPLF, MPCF · MPPM1606 Gimatic 67 N closing force filetype:pdf · MPLM1630 63 N Gimatic closing force gripper pdf · MPXM1612 closing force N 68 Gimatic pdf · thepneumaticstore.com — exact Gimatic part numbers and linked catalogs · weiss-robotics.com — RPG and ZPG pneumatic series manuals · Festo small parallel gripper HGPT DHPS price product closing time weight · SMC MHZ2 gripper bore weight effective gripping force opening stroke site:rs-online.com filetype:pdf · MHZ2-10D MHZ2-16D opening closing stroke weight force PDF · Festo DHPS gripper open close time weight gripping force product data sheet pdf · www.schmalz.com/en-us/sitemap.xml — ECBPi and ECBPMi handling sets · www.piab.com US sitemap — piCOBOT, piCOBOT L and Electric · Fairino USA vacuum gripper sets by Schmalz part number

### makers-asia (searched)

- **2026-12-18 · chatgpt · chatgpt_n_makers-asia_20261217**: 60 pages, 95 new records, saturated no. IAI specification chart and ELECYLINDER catalog plus DH-Robotics catalog hosted by ZTEC. Per-jaw forces remain in notes. Zero store prices excluded. Additional series and commercial checks remain. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (11): site:intelligentactuator.com gripper lineup pdf gripping force stroke weight gripper IAI chart filetype:pdf · site:intelligentactuator.com RCP6-GRT7B 150 300 gripping force 40 80 lead gripper speed · IAI America catalog and model sitemaps — GRS, RCD, RCP2, RCP2CR, RCP2W, RCP4, RCP6, RTCK rotary chucks, EC-GRB · site:smcusa.com electric gripper LEHZ LEHF LEHS gripper stroke filetype:pdf · DH-Robotics AG-95 PGC-50-35 gripper Add to Cart price industrial USA gripper specs · DH-Robotics PGE PGI gripper stroke weight price buy grippers robot store USA · PGE-2-12 PGE-50-40 weight DH gripping force repeatability · RGIC-35-12 RGI-100-30 DH robotics pdf · Aurotek DH-PGE and DH-RGI-RGIC specifications · ZTEC store sitemap — DH-Robotics PGE, PGSE, PGI, RGD, RGI, RGIC, CG and linked EN-2024.03 catalog · Fairino USA store sitemap — AG, PGC, PGE, RGI, RGIC, DH-3

### shops (searched)

- **2026-12-18 · chatgpt · chatgpt_n_shops_20261217**: 8 pages, 4 new records, saturated no. One Pololu and three ServoCity kits. The Sub-Micro needs a separate servo. Public cart listings do not demonstrate private checkout eligibility. Other shop hosts blocked access. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (7): buy Robotiq 2F-85 2F-140 Hand-E grippers price add to cart USD gripper kit USA · site:shop.elephantrobotics.com products gripper mycobot adaptive pro parallel electric gripper price · site:pololu.com product gripper micro gripper servo price robot gripper kit · site:servocity.com gripper kit servo gripper parallel weight $ · ServoCity Gripper Kits category and specifications · Hiwonder product sitemap — mechanical gripper and servo kits · goBILDA product sitemap — claw and gripper kits

