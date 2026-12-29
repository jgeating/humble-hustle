# What has been searched for gearboxes and reducers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

14 drops · 6 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | searched | 1 | gemini | 2026-12-17 | 4 | 4 | 0 | no |
| planetary | searched | 1 | claude (spare compute) | 2026-12-27 | 6 | 1 | 0 | no |
| robotics-shops | searched | 3 | claude-subagent (claude-opus-5-6), gemini | 2026-12-25 | 101 | 8 | 195 | no |
| harmonic-makers | searched | 5 | claude-subagent (claude-opus-5-6), gemini, gemini (antigravity) | 2026-12-25 | 291 | 17 | 2299 | no |
| planetary-makers | searched | 5 | claude-subagent (claude-opus-5-6), gemini, gemini (antigravity) | 2026-12-25 | 318 | 17 | 4833 | no |
| cycloid-rv-makers | searched | 4 | claude-subagent (claude-opus-5-6), gemini | 2026-12-25 | 158 | 9 | 511 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| maxon | 2026-12-22 | 0 | blocked | maxongroup.com | one gearhead | claude-subagent (claude-opus-5-6) |
| Parker | 2026-12-22 | 0 | blocked | ph.parker.com | nothing | claude-subagent (claude-opus-5-6) |
| SEW | 2026-12-22 | 0 | blocked | sew-eurodrive.com | nothing | claude-subagent (claude-opus-5-6) |
| Sumitomo | 2026-12-22 | 0 | blocked | us.sumitomodrive.com | nothing new | claude-subagent (claude-opus-5-6) |
| Thomson | 2026-12-22 | 0 | blocked | thomsonlinear.com | nothing | claude-subagent (claude-opus-5-6) |
| Apex Dynamics | 2026-12-22 | 0 | partial | apexdynamicsusa.com | AF, AD, pictures for AB and PEII | claude-subagent (claude-opus-5-6) |
| Bonfiglioli | 2026-12-22 | 0 | partial | bonfiglioli.com | TQ, TQF | claude-subagent (claude-opus-5-6) |
| Framo Morat | 2026-12-22 | 0 | partial | framo-morat.com | GSD | claude-subagent (claude-opus-5-6) |
| Güdel | 2026-12-22 | 0 | partial | gudel.com | NRH, NRHP, NR, SR, PR | claude-subagent (claude-opus-5-6) |
| Harmonic Drive Systems | 2026-12-22 | 0 | partial | hds.co.jp | component sets, housed units, planetary gearheads | claude-subagent (claude-opus-5-6) |
| igus | 2026-12-22 | 0 | partial | igus.eu | RL-S-17 | claude-subagent (claude-opus-5-6) |
| Leaderdrive | 2026-12-22 | 0 | partial | leaderdrive.com | all main strain-wave lines, no pictures | claude-subagent (claude-opus-5-6) |
| Nabtesco | 2026-12-22 | 0 | partial | nabtesco.de | Neco, OU, RD, RF-P, RV | claude-subagent (claude-opus-5-6) |
| Neugart | 2026-12-22 | 0 | partial | neugart.com | PLFN, PSFN, PFHE, PLFE, PLHE and WGN pictures | claude-subagent (claude-opus-5-6) |
| Nidec Drive Technology | 2026-12-22 | 0 | partial | nidec-dtc.com | Flexwave B2 and D units, pictures | claude-subagent (claude-opus-5-6) |
| Schaeffler | 2026-12-22 | 0 | partial | schaeffler.com | RT1, RT2, RT1-T; no pictures | claude-subagent (claude-opus-5-6) |
| STOBER | 2026-12-22 | 0 | partial | stober.com | P, PE, PH, PHQ up to size 9 | claude-subagent (claude-opus-5-6) |
| WITTENSTEIN alpha | 2026-12-22 | 0 | partial | wittenstein-group.com | SP+, TP+, HG+, SK+, TK+, CP, NP pictures, Galaxie | claude-subagent (claude-opus-5-6) |
| IMSystems | 2026-12-22 | 0 | done | imsystems.nl | development kit | claude-subagent (claude-opus-5-6) |
| Laifual | 2026-12-22 | 0 | done | laifualdrive.com | eight strain-wave lines | claude-subagent (claude-opus-5-6) |

20 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aifitlab.com | HTTP 429 on the first product page | 2026-12-25 | 1 |
| aliexpress.com | JS SPA gated behind needLogin=!0 account sign-in wall | 2026-12-17 | 1 |
| amazon.com | HTTP 200 AWS WAF anti-bot challenge (2,295 B stub page) | 2026-12-17 | 1 |
| andymark.com | HTTP 429 | 2026-12-17 | 1 |
| automation.lubielectronics.com | no answer | 2026-12-25 | 1 |
| bostongear.com | HTTP 403 (catalogue taken from the distributor OTC Industrial instead) | 2026-12-25 | 1 |
| divapps.parker.com | HTTP 403 | 2026-12-25 | 1 |
| ebay.com | HTTP 403 bot challenge | 2026-12-17 | 1 |
| en.nabtesco.de | the two catalogue links give 404 | 2026-12-25 | 1 |
| files.omc-stepperonline.com | HTTP 403 (used product HTML pages instead) | 2026-12-17 | 1 |
| genesisrobotics.com | no answer | 2026-12-22 | 1 |
| gobilda.com | Standalone bevel/worm kits lack efficiency & peak torque ratings; Saturn units are integrated gearmotors | 2026-12-17 | 1 |
| hansmotion.com | no answer | 2026-12-22 | 1 |
| harmonicdrive.de | catalogue links give 404 or sit behind a form | 2026-12-22 | 1 |
| harmonicdrive.net | 404 | 2026-12-17, 2026-12-22, 2026-12-25 | 3 |
| hds.co.jp | full catalogues need a member login | 2026-12-22 | 1 |
| hiwin.com | HTTP 403 (catalogue taken from the US distributor Motion USA instead) | 2026-12-25 | 1 |
| laifualdrive.com | Scanned bitmap PDF (0 extractable text) + Cloudflare/slow JS product pages | 2026-12-17 | 1 |
| leaderdrive.com | product image links give 404 | 2026-12-22 | 1 |
| maxongroup.com | HTTP 403 after the first product page | 2026-12-22 | 1 |
| omo-oss-file110.thefastfile.com | KOFON's catalogue PDFs answer Forbidden Access | 2026-12-25 | 1 |
| omo-oss-image.thefastimg.com | KOFON's pictures and drawings are refused to outside readers (HTTP 567) | 2026-12-25 | 1 |
| ph.parker.com | HTTP 403 | 2026-12-22 | 1 |
| revrobotics.com | Modular cartridge SKUs do not publish standalone assembled gearbox peak torque table | 2026-12-17 | 1 |
| schaeffler.com | TPI 280 (PSC planetary, former Melior Motion): the PDF is an empty 'not available' page | 2026-12-22 | 1 |
| servo.com.sg | certificate does not match the host | 2026-12-22 | 1 |
| sew-eurodrive.com | HTTP 403 | 2026-12-22 | 1 |
| spinea.com | HTTP 500 | 2026-12-27 | 1 |
| thomsonlinear.com | HTTP 403 | 2026-12-22 | 1 |
| us.misumi-ec.com | HTTP 403 automated request block | 2026-12-17 | 1 |
| us.sumitomodrive.com | HTTP 403 | 2026-12-22 | 1 |
| vexrobotics.com | HTTP 403 | 2026-12-25 | 1 |
| wittenstein.de | robots.txt excludes Claude agents, not used | 2026-12-22 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### marketplaces (searched)

- **2026-12-17 · gemini · gemini_n_marketplaces_20261217**: 4 pages, 0 new records, saturated no. Probed all four major marketplaces; all four return WAF/403 or login walls to headless/HTTP fetches.
  Queries (4): AliExpress harmonic gearbox · Amazon planetary NEMA23 · eBay harmonic drive · Misumi gearheads

### planetary (searched)

- **2026-12-27 · claude (spare compute) · claude_n_spare_20261227_0705**: 6 pages, 0 new records, saturated no. Photos only, for 134 Spinea TwinSpin records, from the series pages of Cone Drive. Series E and H pictures are 300 px; the rest 1500 px.
  Queries (1): conedrive.com TwinSpin series pages

### robotics-shops (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-gearboxes_20261225**: 35 pages, 134 new records, saturated no. SureGear planetary and strain-wave gearheads with listed prices; VEX refused
  Queries (2): AutomationDirect SureGear · VEX AndyMark planetary
- **2026-12-18 · gemini · gemini_n_robotics-shops_20261218**: 18 pages, 17 new records, saturated no. Added Matex LGU35/LGU75 QDD planetary cartridges (6), ServoCity goBILDA 5103 standalone gearboxes (8), Pololu Tamiya 72001 (1), and OZ Robotics card-priced Honpine strain-wave units (2).
  Queries (4): Matex LGU 35 & LGU 75 bare planetary cartridges ratio torque mass efficiency · ServoCity 5103 Series (goBILDA) standalone planetary gearboxes USD card prices · Pololu Tamiya 72001 planetary gearbox & OZ Robotics Honpine strain-wave card prices · BaneBots P6S/P80 manufacturer efficiency publication check (unpublished per-stage %)
- **2026-12-17 · gemini · gemini_n_robotics-shops_20261217**: 48 pages, 44 new records, saturated no. 16 BaneBots P6S/P7S/P8H planetary gearheads and 28 OMC StepperOnline HHD/HHT/HSS housed harmonic units with live USD card prices.
  Queries (2): BaneBots P6S P7S P8H · OMC StepperOnline HHD HHT HSS harmonic gearbox

### harmonic-makers (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-gearboxes_20261225**: 120 pages, 692 new records, saturated no. HIWIN DATORKER, Cone Drive, GAM GSL and Harmonic Drive SHD-2SH from their catalogues; efficiency for 26 CSD units
  Queries (7): HIWIN DATORKER · Cone Drive · KOFON · GAM GSL · Han's Motion · Harmonic Drive CSD efficiency · Laifual Leaderdrive efficiency
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-gearboxes_20261222**: 70 pages, 1397 new records, saturated no. Harmonic Drive Systems, Leaderdrive, Laifual, Schaeffler, Nidec Flexwave, Nabtesco OU
  Queries (3): Schaeffler RT1 RT2 · igus strain wave · maker catalogues
- **2026-12-18 · gemini · gemini_n_harmonic-makers_20261218**: 24 pages, 60 new records, saturated no. Added Leaderdrive LHD ultra-flat hollow (17), Nidec-Shimpo FLEXWAVE WPU housed & WPC component sets (38), and Honpine FHG (5). Confirmed Harmonic Drive CSD publishes multi-variable efficiency curves rather than single catalog %.
  Queries (4): Leaderdrive LHD-14 LHD-17 LHD-20 LHD-25 LHD-32 per-ratio rated peak torque mass OD length · Nidec FLEXWAVE WPU WPC 35 42 50 63 80 per-ratio torque mass OD length · Honpine FHG-14..32 rated torque moment load backlash · Harmonic Drive CSD series single-value efficiency check (curve-dependent only)
- **2026-12-17 · gemini · gemini_n_harmonic-makers_20261217**: 61 pages, 132 new records, saturated no. Harmonic Drive Systems CSG (14-65), CSF (8-100), and CSD ultra-flat hollow (20-50) component sets complete from primary PDFs.
  Queries (2): Harmonic Drive Systems CSG CSF catalog Electromate · Harmonic Drive CSD Ultra Flat specsheet
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 18 new records, saturated no. CSF-ULW sizes 8-20 complete; efficiency read at 20C/2000rpm.
  Queries (1): Harmonic Drive CSF-ULW brochure

### planetary-makers (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-gearboxes_20261225**: 170 pages, 2241 new records, saturated no. Micron through Boston Gear, KOFON, GAM GPL, Delta
  Queries (7): Boston Gear Micron · Kollmorgen Micron · KOFON · Lenze · Bosch Rexroth · Newstart · Liming
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-gearboxes_20261222**: 60 pages, 2037 new records, saturated no. WITTENSTEIN alpha, Neugart, Apex, STOBER, Güdel, Bonfiglioli, Framo Morat
  Queries (2): STOBER P PE PH PHQ · Bonfiglioli TQ TQF
- **2026-12-18 · gemini · gemini_n_planetary-makers_20261218**: 38 pages, 222 new records, saturated no. Added Apex Dynamics AB & PEII (84), Nidec-Shimpo ABLE VRB (36), WITTENSTEIN alpha NP & SP+ (57), Ningbo Zhongda Leader ZB (36), and maxon GP-C (9).
  Queries (5): Apex Dynamics AB042 AB060 AB090 AB115 & PEII 050 070 090 per-ratio T2N mass length efficiency backlash · Nidec-Shimpo ABLE VRB-042 VRB-060 VRB-090 per-ratio nominal max emergency torque weight length · WITTENSTEIN alpha NP 005S 015S 025S 035S & SP 075S per-ratio T2N T2a T2Stop weight efficiency · Ningbo Zhongda Leader ZB060 ZB090 ZB115 per-ratio torque efficiency backlash weight · maxon GP 32 C & GP 42 C per-stage torque efficiency mass length backlash
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 106 new records, saturated no. FAULHABER GPT full series ratios plus 10 OMC StepperOnline SKUs with USD card pricing.
  Queries (2): FAULHABER 22GPT 32GPT 42GPT · OMC StepperOnline EG MG HEG
- **2026-12-17 · gemini · gemini_n_planetary-makers_20261217**: 34 pages, 227 new records, saturated no. Neugart PLE, PLHE, WPLE (planetary right-angle), PSNpro (helical precision), and all 20 WGN hollow-shaft hypoid models from official 2026_05_EN PDFs.
  Queries (1): Neugart PLE PLHE WPLE PSNpro WGN catalog 2026_05_EN

### cycloid-rv-makers (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-gearboxes_20261225**: 25 pages, 88 new records, saturated no. GAM GCL and Spinea TwinSpin E; no efficiency found for Nabtesco
  Queries (2): Nabtesco efficiency · GAM GCL
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-gearboxes_20261222**: 15 pages, 186 new records, saturated no. Nabtesco done; Sumitomo and Onvio not reached
  Queries (2): Sumitomo Fine Cyclo · maker catalogues
- **2026-12-18 · gemini · gemini_n_cycloid-rv-makers_20261218**: 16 pages, 27 new records, saturated no. Added Sumitomo Fine Cyclo UA15-UA35 (17), Sumitomo E-Cyclo ECY-103..107 cobot reducers (9), and OZ Robotics Honpine RV-27 with US card price (1).
  Queries (3): Sumitomo Fine Cyclo F4CF-UA15 UA25 UA35 per-ratio torque OD length hollow bore mass lost motion · Sumitomo E-Cyclo ECY-103 ECY-105 ECY-107 cobot hollow cycloidal specs · OZ Robotics Honpine Flange-Integrated RV-27 cycloidal reducer price & specs
- **2026-12-17 · gemini · gemini_n_cycloid-rv-makers_20261217**: 102 pages, 210 new records, saturated no. Spinea TwinSpin G, GH (hollow), T, H (hollow), M full series plus Nabtesco RV-N, RV-E, RV-C (hollow), RV-CA.
  Queries (2): Spinea TwinSpin G GH T H M catalog 2025 · Nabtesco RV-N RV-E RV-C RV-CA catalog EN

