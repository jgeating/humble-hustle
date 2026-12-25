# What has been searched for linear transmissions

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

16 drops · 5 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | searched | 1 | gemini | 2026-12-17 | 3 | 3 | 0 | no |
| roller-screw-makers | searched | 6 | claude-subagent (claude-opus-5-6), gemini, gemini (antigravity) | 2026-12-25 | 169 | 17 | 893 | no |
| ballscrew-tw-jp | searched | 6 | claude-subagent (claude-opus-5-6), gemini, gemini (antigravity) | 2026-12-25 | 882 | 15 | 1675 | no |
| ballscrew-eu-us | searched | 6 | claude-subagent (claude-opus-5-6), gemini, gemini (antigravity) | 2026-12-25 | 182 | 15 | 582 | no |
| ballscrew-cn-shops | searched | 4 | claude-subagent (claude-opus-5-6), gemini | 2026-12-25 | 46 | 7 | 33 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aliexpress.com | Dynamic client-side marketplace pricing + inconsistent C7 SFU vendor datasheets | 2026-12-17 | 1 |
| automate.org | 403 | 2026-12-22 | 1 |
| automationdirect.com | HTTP 410 Gone on direct category URL | 2026-12-17 | 1 |
| cdn.globalso.com | PDF text did not come through; no nut mass or efficiency read | 2026-12-25 | 1 |
| directindustry.com | 403 | 2026-12-22 | 1 |
| docs.rs-online.com | docs.rs-online.com: HTTP 403 on SKF 6971 PDF | 2026-12-25 | 1 |
| festo.com | 403 | 2026-12-22 | 1 |
| gsa-ag.ch | timeout | 2026-12-22 | 1 |
| haydonkerkpittman.com | 429 on robots.txt | 2026-12-22 | 1 |
| helixlinear.com | robots.txt disallows this crawler | 2026-12-22 | 1 |
| hepcomotion.com | robots.txt disallows this crawler | 2026-12-22 | 1 |
| hiwin.tw | robots.txt disallows this crawler | 2026-12-22 | 1 |
| igus.eu | Client-rendered SPA configurator without static catalog efficiency/load table in HTML | 2026-12-17 | 1 |
| kggfa.com | table has no nut mass, efficiency or labelled nut length column | 2026-12-25 | 1 |
| maxongroup.com | 403 | 2026-12-22 | 1 |
| mcmaster.com | HTTP 200 app shell with dynamic spec/price loading and anti-scraping protection | 2026-12-17 | 1 |
| mediahub.umbragroup.com | brochure: page asks for a form to be filled in | 2026-12-22 | 1 |
| medias.schaeffler.us | page needs JavaScript (Ewellix catalogue moved there) | 2026-12-22 | 1 |
| motiontech.com.au | HTTP 404 | 2026-12-25 | 1 |
| nookindustries.com | 403 | 2026-12-22 | 1 |
| omc-stepperonline.com | HTTP 404 on category path; actuator/screw catalog hosted elsewhere or discontinued | 2026-12-17 | 1 |
| pbclinear.com | 429 after a few pages | 2026-12-22 | 1 |
| schaeffler.com | 403 | 2026-12-22 | 1 |
| shell access was denied in this run, so | shell access was denied in this run, so image URLs could not be checked and the file could not be parse-tested | 2026-12-25 | 1 |
| steinmeyer.com | HTTP 503 | 2026-12-25 | 1 |
| tech.thk.com | 503 | 2026-12-22 | 1 |
| thk.com | catalogue PDFs: members-only login | 2026-12-22 | 1 |
| thomsonlinear.com | thomsonlinear.com: HTTP 403 (already listed in SEARCHED.md) | 2026-12-22, 2026-12-25 | 2 |
| tuli-shop.com | HTTP 403 | 2026-12-25 | 1 |
| us.misumi-ec.com | Client-rendered VONA configurator; static HTTP returns React shell without spec/price table | 2026-12-17 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### marketplaces (searched)

- **2026-12-17 · gemini · gemini_n_marketplaces_20261217**: 3 pages, 0 new records, saturated no. Probed major US industrial & marketplace portals; all automated non-browser paths returned JS shells or HTTP 410.
  Queries (3): Misumi US ball screws · McMaster-Carr ball screws · AutomationDirect linear motion

### roller-screw-makers (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 4 pages, 0 new records, saturated no. Filled speed_max_rpm for 16 Bosch Rexroth PLSA planetary roller screw records from vmax in pp. 206 & 208. Catalog p. 273 general efficiency approx. 0.8 kept in notes.
  Queries (1): Bosch Rexroth R999001185/2026-09 PLSA ZEM-E-S / FEM-E-S tables pp. 206 & 208 vmax (m/min) -> speed_max_rpm
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 10 pages, 0 new records, saturated no. Filled 107 Rollvis speed_max_rpm (RV/RVD/RVR within 15,000 rpm limit) from main catalog p. 14; filled 30 Ewellix ISR speed_max_rpm from p. 23 and 1 Ewellix SRF 75 x 10 mass_nut_kg (20.6 kg) from p. 64. Moog, KGG, KIM, CMC catalogs do not tabulate missing speed_max_rpm or mass_nut_kg.
  Queries (6): Moog Planetary Roller Screws catalog · Rollvis RV/RVD/RVR/RVI & main catalog · Ewellix IL-05003/1-EN catalog · KGG PRS catalog · KIM 2024 catalog · CMC r9 catalog
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-linear_transmissions_20261222**: 45 pages, 412 new records, saturated no. Rollvis, Moog, Rexroth, CMC, KGG and KIM catalogues read; Ewellix, Exlar and the Chinese humanoid suppliers still thin.
  Queries (6): 
- **2026-12-18 · gemini · gemini_n_roller-screw-makers_20261218**: 12 pages, 14 new records, saturated no. Added Bosch Rexroth PLSA flanged (FEM-E-S) and cylindrical (ZEM-E-S) planetary roller screws (14 variants across d0=20-39 mm).
  Queries (1): Bosch Rexroth PLSA FEM-E-S ZEM-E-S 20x5R 25x5R 25x10R 30x5R 30x10R 39x5R 39x10R C C0 D1 D5 L mass
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 74 pages, 113 new records, saturated no. Rollvis RV 3.5-23, RVR 8-40, RVI 10.5-28 with direct and backdrive efficiencies.
  Queries (1): Rollvis RV RVI RVR catalog
- **2026-12-17 · gemini · gemini_n_roller-screw-makers_20261217**: 24 pages, 354 new records, saturated no. Complete Ewellix planetary, preloaded, recirculating, and inverted roller screw families (324 SRC/SRF/PRU/PRK/SVC/SVF/PVU + 30 ISR).
  Queries (2): Ewellix roller screws catalog IL-05003/1-EN SRC SRF PRU PRK ISR SVC SVF PVU · KGG planetary roller screw

### ballscrew-tw-jp (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 52 pages, 0 new records, saturated no. Filled speed_max_rpm for 277 NSK, 47 HIWIN ground, and 15 THK (BIF/WTF) records. NSK/HIWIN/THK publish only general ballscrew efficiency ranges (e.g. 0.9-0.95), kept in notes; NSK assembly masses and HIWIN rolled/R1 without P.C.D. and THK MBF/BLR left null.
  Queries (3): NSK E3162 catalog permissible rotational speed and d*n limits (USS, HSS, PSS, BSS, MPFD, MSFD, SFD, SFT, LSFT, RNFTL, RNFBL, RNFCL, RNCT) · HIWIN S99TE22-2009 catalog p. 37 Dm*N <= 70000 and P.C.D. tables (FSZ, RSI, DFSV) · THK product pages & JSON tables (BIF, WTF, MBF, BLR) DN value = 70000 and dp
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 12 pages, 0 new records, saturated no. Filled 3 TBI MOTION nut masses (XSUR/XCYAR/XSYR) from 2-5 Ball Screw Weight List; TBI/KSS/PMI/Kuroda catalogs do not publish per-model efficiency_pct or unambiguous nut mass for remaining targets.
  Queries (4): TBI MOTION 26.05 catalog weight list · Kuroda AD/AH/AK/GT/NutSpecification · KSS 03/04/ISO/NSG/R-MSS catalogs · PMI MD09 catalog
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-linear_transmissions_20261222**: 689 pages, 1373 new records, saturated no. THK, NSK, HIWIN, KSS, Kuroda, PMI and TBI catalogues read; larger and double-nut sizes are parked in the held file.
  Queries (2): 
- **2026-12-18 · gemini · gemini_n_ballscrew-tw-jp_20261218**: 28 pages, 48 new records, saturated no. Added THK MDK/BLK/MTF (22), NSK PSS/RMA (13), KSS SR miniature (4), and TBI MOTION SFU C7 rolled ballscrews (9).
  Queries (3): THK MDK0401..1405 BLK1510..3232 MTF0601..1202 Ca C0a nut OD flange length mass · NSK Compact FA PSS0810..1520 C5 preloaded & RMA0801..1202 miniature ballscrews · KSS SR0401..0802 miniature rolled ballscrews & TBI MOTION SFU01204..03210 C7 rolled ballscrews
- **2026-12-17 · gemini · gemini_n_ballscrew-tw-jp_20261217**: 16 pages, 223 new records, saturated no. HIWIN FSI (32-100 + Miniature 6-14), FSC, FSH high-lead, and TBI MOTION OFU/DFU precision ground ballscrews.
  Queries (2): HIWIN FSI 32-100 FSC FSH Miniature catalog · TBI MOTION OFU DFU datasheet
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 85 pages, 31 new records, saturated no. HIWIN FSI 8-25 mm series from catalog p.67.
  Queries (1): HIWIN FSI catalog

### ballscrew-eu-us (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 22 pages, 0 new records, saturated no. Filled speed_max_rpm for 154 Bosch Rexroth BASA and 11 SKF SD/SH records, plus mass_nut_kg for 3 SKF SD records (and noted 2 SKF mass discrepancies vs IL-05004/2-EN p. 22). Bosch general efficiency approx. 0.9 kept in notes; thomsonlinear.com blocked (403).
  Queries (3): Bosch Rexroth R999001185/2026-09 BASA nut tables vmax (m/min) -> speed_max_rpm · Bosch Rexroth RE 83302 FFM-E-B / FLM-E-B nut mass check (not published) · Ewellix/SKF IL-05004/2-EN SD/BD/SH miniature ball screw nut weights (p. 22) and n*d0 < 50000 speed limit (p. 14)
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 8 pages, 0 new records, saturated no. Filled 170 Eichenberger Carry speed_max_rpm from p. 14 rotational speed characteristics and exact d1; filled 40 Steinmeyer Series 8xxx/2xxx/3xxx speed_max_rpm from Rolled catalog p. 20 DN limits.
  Queries (5): Steinmeyer Miniature/Large/Rolled catalogs · Eichenberger Main Catalogue 2018 · Rockford Metric 2023 catalog · Roton Torqspline pages · Haydon Kerk catalog
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-linear_transmissions_20261222**: 59 pages, 514 new records, saturated no. Rexroth, Steinmeyer, Eichenberger and Rockford read; Thomson, Nook, Helix and PBC Linear refuse automated reading.
- **2026-12-18 · gemini · gemini_n_ballscrew-eu-us_20261218**: 32 pages, 41 new records, saturated no. Added SKF SD/SH miniature rolled ballscrews (11), Thomson metric rolled ballscrews (9), Bosch Rexroth FEM-E-B/S (15), and Haydon Kerk TFE >60%-efficiency leadscrews (6). Confirmed igus dryspin and PBC Linear compute efficiency via interactive lead-angle formulas rather than static per-SKU tables.
  Queries (4): SKF SD 8x2.5..16x5 & SH 6x2..12.7x12.7 miniature rolled ballscrews · Thomson KGM/KGF metric precision rolled ballscrews 12x4..32x10 · Bosch Rexroth FEM-E-B miniature (8-12 mm) & FEM-E-S standard (16-32 mm) flanged ballscrews · Haydon Kerk Pittman Kerkote TFE ZBX & BFW high-lead (>60% eff) leadscrews; igus dryspin & PBC Linear efficiency table audit
- **2026-12-17 · gemini · gemini_n_ballscrew-eu-us_20261217**: 48 pages, 16 new records, saturated no. 16 Bosch Rexroth machine-tool FFM-E-B/FLM-E-B precision ballscrews with mass_shaft, Rnu stiffness, Tpr0 drag torque, and vmax speed.
  Queries (2): Bosch Rexroth RE 83302 FFM-E-B FLM-E-B · igus dryspin high-helix leadscrew
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 13 pages, 11 new records, saturated no. All 11 RH Torqspline high-efficiency leadscrews (65-72% fwd, 52-70% backdrive) with sleeve nut USD prices.
  Queries (1): Roton Torqspline engineering data

### ballscrew-cn-shops (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 1 pages, 0 new records, saturated no. Filled 1 DOLD Mechatronik SFU1605 nut mass (0.15 kg) from Item information on product page.
  Queries (1): DOLD Mechatronik SFU1605 product page
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-linear_transmissions_20261222**: 20 pages, 0 new records, saturated no. Only KGG read; searches for the Chinese humanoid roller screw makers found no size tables.
  Queries (2): 
- **2026-12-18 · gemini · gemini_n_ballscrew-cn-shops_20261218**: 10 pages, 6 new records, saturated no. Added 5 Tuli-shop card-priced TBI SFNU C7 ball nuts ($73-$141) and 1 DOLD Mechatronik low-cost SFU1605 ball nut (EUR 25).
  Queries (2): Tuli-shop TBI MOTION SFNU01605..03205 single-unit card checkout prices & nut weights · DOLD Mechatronik SFU1605 low-cost C7 ball nut EUR card checkout
- **2026-12-17 · gemini · gemini_n_ballscrew-cn-shops_20261217**: 15 pages, 27 new records, saturated no. 27 distinct KGG GT stock C5/Ct7 miniature ballscrews (GT0805G shares identical envelope/ratings with GT0805).
  Queries (2): KGG GT miniature ballscrew PDF drawings · StepperOnline ball screw catalog

