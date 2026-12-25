# What has been searched for cooling fans and blowers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

53 drops · 11 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| distributors | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-22 | 90 | 1 | 35 | no |
| fans-pq-curves | searched | 11 | claude-subagent (claude-opus-5-5) | 2026-12-16 | 0 | 11 | 0 | no |
| fans-delta-pq | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-15 | 0 | 1 | 0 | no |
| pq-curve | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-17 | 76 | 1 | 0 | no |
| zfill-l0 | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-15 | 36 | 1 | 0 | no |
| zfill-pq-gdstime-ystech | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-16 | 6 | 2 | 0 | no |
| zfill-pq-protechnic-evercool | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-16 | 114 | 2 | 0 | yes |
| makers-tw-jp | searched | 23 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), gemini, gemini (spare compute) | 2026-12-25 | 7880 | 36 | 7538 | no |
| makers-cn | searched | 8 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), gemini, gemini (spare compute) | 2026-12-25 | 1190 | 16 | 2049 | no |
| makers-west | searched | 33 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5), gemini, gemini (spare compute) | 2026-12-25 | 6600 | 52 | 6750 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

marketplaces

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| Akasa | 2026-12-22 | 0 | blocked | akasa.co.uk | 3 records | claude-subagent (claude-opus-5-6) |
| Asia Vital Components (AVC) | 2026-12-15 | 0 | blocked | avc.co | nothing | claude-subagent (claude-opus-5-5) |
| Fractal Design | 2026-12-22 | 0 | blocked | fractal-design.com | 10 records | claude-subagent (claude-opus-5-6) |
| HAVN | 2026-12-22 | 0 | no_site | – | 3 records | claude-subagent (claude-opus-5-6) |
| Mechatronics Fan Group | 2026-12-15 | 0 | blocked | mechatronics.com | nothing (robots.txt and sitemap read: 1044 product URLs incl. 8 DC cross-flow fans MXF series) | claude-subagent (claude-opus-5-5) |
| Noctua | 2026-12-15 | 1 | blocked | noctua.at | L1 via distributor and maker datasheets hosted by it | claude-subagent (claude-opus-5-5) |
| PCCooler | 2026-12-22 | 0 | no_site | – | 3 records | claude-subagent (claude-opus-5-6) |
| Scythe | 2026-12-22 | 0 | no_site | – | 3 records | claude-subagent (claude-opus-5-6) |
| Seasonic | 2026-12-22 | 0 | no_site | – | 3 records | claude-subagent (claude-opus-5-6) |
| SilverStone | 2026-12-22 | 0 | blocked | silverstonetek.com | 3 records | claude-subagent (claude-opus-5-6) |
| be quiet! | 2026-12-22 | 0 | partial | bequiet.com | 23 records | claude-subagent (claude-opus-5-6) |
| Micronel AG | 2026-12-15 | 0 | partial | micronel.com | 55 records L1 minus noise for 41; 14 spec sheets with noise and vector P-Q | claude-subagent (claude-opus-5-5) |
| Ningbo Wonsmart Motor Fan | 2026-12-15 | 0 | partial | wonsmart.com.cn, wonsmart.com | 44 blower records (L1 complete 24), 30 printed P-Q tables | claude-subagent (claude-opus-5-5) |
| Pelonis Technologies | 2026-12-15 | 1 | partial | catalog.pelonistechnologies.com | P-Q curves for 963 DC axial rows from the Intelligent Motion brochure | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) |
| Shenzhen Gdstime Technology Co., Ltd. | 2026-12-15 | 0 | partial | gdstime.com | 1036 DC fan/blower rows with L1 from 60 raster tables | claude-subagent (claude-opus-5-5) |
| Thermaltake | 2026-12-22 | 0 | partial | thermaltake.com | 10 records | claude-subagent (claude-opus-5-6) |
| Wakefield Thermal | 2026-12-15 | 0 | partial | wakefieldthermal.com | 37 DC blowers L1 complete | claude-subagent (claude-opus-5-5) |
| Yen Sun Technology (Y.S. Tech) | 2026-12-15 | 0 | partial | ystechusa.com | 720 DC fans/blowers via the US arm | claude-subagent (claude-opus-5-5) |
| AC Infinity | 2026-12-22 | 0 | done | acinfinity.com | 5 records | claude-subagent (claude-opus-5-6) |
| Alphacool | 2026-12-22 | 0 | done | shop.alphacool.com | 17 records | claude-subagent (claude-opus-5-6) |
| Antec | 2026-12-22 | 0 | done | antec.com | 4 records | claude-subagent (claude-opus-5-6) |
| Arctic | 2026-12-22 | 0 | done | arctic.de | 56 records | claude-subagent (claude-opus-5-6) |
| Asus | 2026-12-22 | 0 | done | asus.com | 9 records | claude-subagent (claude-opus-5-6) |
| Comair Rotron | 2026-12-15 | 0 | done | comairrotron.com | catalogue + product pages, vector P-Q | claude-subagent (claude-opus-5-5) |
| Cooler Master | 2026-12-22 | 0 | done | coolermaster.com | 12 records | claude-subagent (claude-opus-5-6) |
| Corsair | 2026-12-22 | 0 | done | corsair.com | 35 records | claude-subagent (claude-opus-5-6) |
| DeepCool | 2026-12-22 | 0 | done | deepcool.com | 28 records | claude-subagent (claude-opus-5-6) |
| Enermax | 2026-12-22 | 0 | done | enermax.com | 1 records | claude-subagent (claude-opus-5-6) |
| Gigabyte | 2026-12-22 | 0 | done | gigabyte.com | 5 records | claude-subagent (claude-opus-5-6) |
| HYTE | 2026-12-22 | 0 | done | hyte.com | 2 records | claude-subagent (claude-opus-5-6) |
| ID-Cooling | 2026-12-22 | 0 | done | idcooling.com.cn | 18 records | claude-subagent (claude-opus-5-6) |
| Jonsbo | 2026-12-22 | 0 | done | jonsbo.com | 13 records | claude-subagent (claude-opus-5-6) |
| Lian Li | 2026-12-22 | 0 | done | lian-li.com | 19 records | claude-subagent (claude-opus-5-6) |
| Noiseblocker | 2026-12-22 | 0 | done | blacknoise.com | 53 records | claude-subagent (claude-opus-5-6) |
| NZXT | 2026-12-22 | 0 | done | nzxt.com | 14 records | claude-subagent (claude-opus-5-6) |
| Oriental Motor | 2026-12-15 | 0 | done | catalog.orientalmotor.com | 210 DC fans/blowers, L1 198 | claude-subagent (claude-opus-5-5) |
| Orion Fans | 2026-12-15 | 0 | done | orionfans.com | 791 DC records, L1 complete 779; P-Q charts raster | claude-subagent (claude-opus-5-5) |
| Phanteks | 2026-12-22 | 0 | done | phanteks.com | 8 records | claude-subagent (claude-opus-5-6) |
| Qualtek Electronics Corp. | 2026-12-15 | 0 | done | qualtekusa.com | 534 DC axial fan records with L1 from the store API | claude-subagent (claude-opus-5-5) |
| Raijintek | 2026-12-22 | 0 | done | raijintek.com | 4 records | claude-subagent (claude-opus-5-6) |
| Same Sky | 2026-12-15 | 0 | done | sameskydevices.com | 2069 DC fans/blowers L1 complete | claude-subagent (claude-opus-5-5) |
| SEPA Europe GmbH | 2026-12-15 | 0 | done | sepa-europe.com | 163 DC fans/blowers with L1 | claude-subagent (claude-opus-5-5) |
| SPAL Automotive | 2026-12-22 | 0 | done | spal.com | 169 records | claude-subagent (claude-opus-5-6) |
| Thermalright | 2026-12-22 | 0 | done | thermalright.com | 63 records | claude-subagent (claude-opus-5-6) |
| Titan | 2026-12-22 | 0 | done | titan-cd.com | 358 records | claude-subagent (claude-opus-5-6) |
| WINSINN | 2026-12-22 | 0 | done | winsinn.com | 58 records | claude-subagent (claude-opus-5-6) |
| XINRUILIAN SCIENCE&TECHNOLOGY CO.,LTD. (X-Fan) | 2026-12-15 | 0 | done | x-fan.com | 849 DC fan/blower rows, 83 P-Q curves | claude-subagent (claude-opus-5-5) |
| YS Tech USA | 2026-12-15 | 0 | done | ystechusa.com | 720 records | claude-subagent (claude-opus-5-5) |

48 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| akasa.co.uk | akasa.co.uk: robots.txt | 2026-12-22 | 1 |
| alza.cz | www.alza.cz: HTTP 403 on | 2026-12-22 | 1 |
| assets.lcsc.com | assets.lcsc.com: robots.txt (pictures not used) | 2026-12-22 | 1 |
| avc.co | Imperva/Incapsula bot challenge page (noindex, JS resource), no content to a scripted fetch | 2026-12-15 | 1 |
| avcfan.com | site suspended page ('站点已暂停') | 2026-12-15 | 1 |
| azerty.nl | www.azerty.nl: HTTP 403 on | 2026-12-22 | 1 |
| bequiet.com | www.bequiet.com: HTTP 429 on | 2026-12-22 | 1 |
| caseking.de | www.caseking.de: HTTP 403 on | 2026-12-22 | 1 |
| catalog.orientalmotor.com | catalog.orientalmotor.com: HTTP 429 on the 38th item page at 1 request/1.1 s; stopped for the run (only 37 pages and 1 chart image fetched) | 2026-12-17 | 1 |
| catalog.pelonistechnologies.com | catalog.pelonistechnologies.com: not refetched (HTTP 429 earlier today; SEARCHED.md lists it blocked) | 2026-12-15 | 2 |
| cdn-reichelt.de | and 17 more Noctua datasheets (NF-F12 industrialPPC, NF-P14s/P14r redux, NF-R8 redux, NF-S12A, NF-S12B redux): browser-check page after ~30  | 2026-12-15 | 1 |
| cn.msi.com | cn.msi.com: HTTP 403 on | 2026-12-22 | 1 |
| computeruniverse.net | www.computeruniverse.net: HTTP 403 on | 2026-12-22 | 1 |
| conrad.com | www.conrad.com: HTTP 403 on | 2026-12-22 | 1 |
| coolerguys.com | www.coolerguys.com: HTTP 429 on | 2026-12-22 | 1 |
| datasheets.ibselectronics.com | HTTP 403 'Enable JavaScript and cookies' (bot wall) | 2026-12-15 | 1 |
| ekwb.com | www.ekwb.com: HTTP 403 on | 2026-12-22 | 1 |
| endorfy.com | endorfy.com: HTTP 429 on | 2026-12-22 | 1 |
| fractal-design.com | www.fractal-design.com: robots.txt | 2026-12-22 | 1 |
| geizhals.eu | HTTP 403 | 2026-12-15 | 1 |
| gigabyte.com | HTTP 403 Forbidden on direct fetch | 2026-12-25 | 1 |
| hwcooling.net | HTTP 466 | 2026-12-25 | 1 |
| img.ebmpapst.com | HTTP 404 (listed in the product search, file missing) | 2026-12-15 | 1 |
| in-win.com | www.in-win.com: HTTP 403 on | 2026-12-22 | 1 |
| jamicon.com.tw | connection timeout from our network (DNS resolves; no TCP answer on 80/443) - network, not a refusal; maker site not read | 2026-12-15 | 1 |
| jamicon.teapo.com | TLS connection reset (http answers 404) | 2026-12-15 | 1 |
| kaimei.com.tw | connection timeout from our network | 2026-12-15 | 1 |
| koffler.com | 404 (gone) | 2026-12-15 | 1 |
| mechatronics.com | Cloudflare 'Sorry, you have been blocked' (403) to a scripted fetch; product pages and /pdf/ datasheets on the same host not used. Unblock:  | 2026-12-15, 2026-12-22 | 2 |
| micronel.com | spec sheets behind registered-account login wall (not attempted) | 2026-12-15, 2026-12-25 | 2 |
| montechpc.com | www.montechpc.com: HTTP 403 on | 2026-12-22 | 1 |
| mouser.com | 'Access to this page has been denied' (bot wall) | 2026-12-15 | 3 |
| newark.com | www.newark.com: HTTP 403 on | 2026-12-22 | 1 |
| nidec.com | 404 (old site path gone) | 2026-12-15 | 1 |
| noctua.at | HTTP 429 Too Many Requests | 2026-12-15, 2026-12-22, 2026-12-24, 2026-12-25 | 4 |
| orientalmotor.co.jp | HTTP 403 Cloudflare 'Just a moment...' challenge; orientalmotor.co.jp not used further | 2026-12-15 | 1 |
| pccasegear.com | www.pccasegear.com: HTTP 403 on | 2026-12-22 | 1 |
| pdf.directindustry.com | HTTP 403 to a scripted fetch | 2026-12-15 | 1 |
| product.minebeamitsumi.com | 404 (20 series have no public PDF; their L1 comes from the series page) | 2026-12-15 | 1 |
| quietpc.com | www.quietpc.com, highflow.nl, www.aquatuning.com, www.arrow.com, www.jameco.com, www.gskill.com, www.sharkoon.com: robots.txt | 2026-12-22 | 1 |
| reichelt.de | HTTP 503 on direct HTTP fetch | 2026-12-24 | 1 |
| sanyodenki.com | HTTP 403 Forbidden | 2026-12-15, 2026-12-25 | 2 |
| scan.co.uk | www.scan.co.uk: HTTP 403 on | 2026-12-22 | 1 |
| search.ebmpapst.com | HTTP 403 (the site's own /search/products handler is public and was used instead) | 2026-12-15 | 1 |
| silverstonetek.com | www.silverstonetek.com: HTTP 403 on | 2026-12-22 | 1 |
| static6.arrow.com | HTTP/2 stream error then timeout (our tools or the host) | 2026-12-15 | 1 |
| titan-cd.com | connection/fetch failures across 82 product pages | 2026-12-25 | 1 |
| tme.eu | www.tme.eu: HTTP 403 on | 2026-12-22 | 1 |
| us.media.yidingyi.com.cn | (Wonsmart drawing images and datasheets): 403 to scripts in round 1; not retried | 2026-12-15 | 2 |
| wakefieldthermal.com | and  HTTP 418 to a scripted fetch (bot filter); its datasheets (content/data_sheets/*.pdf) on the same host not tried | 2026-12-15 | 1 |
| wonsmart.com.cn | robots.txt now says Crawl-delay: 2200 (s); stopped after one product page | 2026-12-15 | 1 |
| xigmatek.com | www.xigmatek.com: HTTP 403 on | 2026-12-22 | 1 |
| ystech.com.tw | robots.txt disallows ClaudeBot; not fetched (per brief) | 2026-12-15 | 2 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### distributors (searched)

- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-fans_20261222**: 90 pages, 35 new records, saturated no. Only a few prices: Newark, TME, Conrad and Digi-Key style sites refuse scripts.
  Queries (1): LCSC, Newark, Overclockers UK

### fans-pq-curves (searched)

- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-cn_zfill-xinruilian-pq2_20261216**: 0 pages, 0 new records, saturated no. Xinruilian (X-Fan) series datasheets (x-fan.com PDFs, copies in the private vendor-files): P-Q curves vector-extracted from the chart paths (fans/tools/pq_hybrid.py + pq_fill.py); tick labels are outlined glyphs, read by OCR and pinned to the grid lines. Each curve matched to its model by its ends (free air and shut-off within 10 %, 5 % on multi-curve charts). Not filled: 39 models (raster charts, unreadable labels, or no match).
  Queries (1): xinruilian P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-delta-pq2_20261216**: 0 pages, 0 new records, saturated no. Delta spec PDFs (delta-fan.com, CAD-plotted vector pages): P-Q curves vector-extracted from the chart paths; the stroked tick labels read one by one by OCR and pinned to the grid. Only 121 of 708 passed; the rest: curve pieces missing from the vector layer, cross-hair grids, or charts that disagree with the table.
  Queries (1): delta P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-evercool-pq2_20261216**: 0 pages, 0 new records, saturated no. Evercool series pages (evercool.com.tw): each page links one P-Q chart image (cdn.ready-market.com.tw), one coloured curve per speed; traced with the colour tracer fans/tools/pq_color.py (axes from the round-2 OCR label reader), matched by ends within 5 % (multi-curve). Grey curves are not traced (same grey as the grid), so those speeds stay empty; 32 single-model pages carry no chart.
  Queries (1): evercool P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-jamicon-pq2_20261216**: 0 pages, 0 new records, saturated no. Jamicon (Kaimei) series datasheets (jamicon.net PDFs): 262 curves vector-extracted (curves drawn as filled outlines, glyph labels read by OCR), 35 traced from embedded raster charts (round-2 tracer, kept only within 3 % on these crowded multi-curve charts).
  Queries (1): jamicon P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-nidec-pq2_20261216**: 0 pages, 0 new records, saturated no. Nidec Components series PDFs (nidec-components.com): vector P-Q curves; the table airflow is rounded to 0.01 m3/min, so ends differ by 5-9 %.
  Queries (1): nidec P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-nmb-pq2_20261216**: 0 pages, 0 new records, saturated no. NMB (MinebeaMitsumi) series PDFs (product.minebeamitsumi.com): raster P-Q charts retraced with the round-2 raster tracer at the 10 % gate; only 2 more pass (the chart's shut-off sits 10 % above the table). 110 records have no local series PDF, most others fail the label read or the end check.
  Queries (1): nmb P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-sunon-pq2_20261216**: 0 pages, 0 new records, saturated no. Sunon DC fan and blower catalogue 255-E (2024-06-30, hosted by Digi-Key): vector P-Q curves on the pages that print each model, matched by ends.
  Queries (1): sunon P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-comair-rotron-pq2_20261216**: 0 pages, 0 new records, saturated no. Comair Rotron 2027 catalogue (comairrotron.com): vector P-Q curves read on the pages that print each model name (pq_fill --catalog), matched by ends. 199 models remain: not printed in the catalogue or no curve within the gate.
  Queries (1): comair-rotron P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-qualtek-pq2_20261216**: 0 pages, 0 new records, saturated no. Qualtek series spec sheets (qualtekusa.com PDFs): P-Q curves vector-extracted (pq_hybrid/pq_fill), OCR tick labels pinned to the grid, matched by ends (5 % gate on the multi-speed charts). Not filled: 40 models (FAD1-06025-A, FAD1-08025-A, FDD1-17251 charts unmatched).
  Queries (1): qualtek P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-same-sky-pq2_20261216**: 0 pages, 0 new records, saturated no. Same Sky series datasheets: 179 curves vector-extracted from the newer vector charts (text tick labels), 95 traced from raster charts with the round-2 tracer at the 10 % gate (5 % on multi-curve charts); most of the 95 have a chart-vs-table shut-off difference of 5-9 %, the chart drawn as published.
  Queries (1): same-sky P-Q curves digitized from the maker's charts (round 3)
- **2026-12-16 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-sepa-europe-pq2_20261216**: 0 pages, 0 new records, saturated no. SEPA Europe datasheets (sepa-europe.com PDFs; 88 are ADDA-made): single raster P-Q chart per sheet, traced with the round-2 raster tracer (tools/round2/pq_raster.py) and checked against the sheet's own Vmax / Pmax within 10 %.
  Queries (1): sepa-europe P-Q curves digitized from the maker's charts (round 3)

### fans-delta-pq (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-delta-pq_20261215b**: 0 pages, 0 new records, saturated no. Delta P-Q curves traced from chart images; only curves passing the 5% free-air end gate
  Queries (1): delta catalogue P-Q charts (raster trace)

### pq-curve (searched)

- **2026-12-17 · claude-subagent (claude-sonnet-5-5) · claude_n_pq-curve_20261217**: 76 pages, 0 new records, saturated no. Pelonis brochure: 963 of 1392 Pelonis rows filled, 429 rows without a curve within the gate (blowers, crossflow, micro fans and series not in the brochure).
  Queries (1): Pelonis Intelligent Motion DC axial brochure P-Q charts (vector, pq_fill --catalog)

### zfill-l0 (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_zfill-l0_20261215**: 36 pages, 0 new records, saturated no. Fill of L0 fans: 63 of 96 records get their missing field (Orion 12 frame, NMB 9 frame, Oriental Motor 12 frame, ebm-papst 8 frame + 1 voltage, Comair Rotron 6 voltage, Wonsmart 15 frame (2 with noise, 1 more noise)). Not published: Xinruilian 15 airflow, YS Tech 10 noise (only '<17'), Nidec 3 noise, Wonsmart 2 noise. Left: Wonsmart 3 frame sizes (drawing images on a CDN that refuses scripts).
  Queries (1): fans L0 worklist (96 records): frame size, max airflow, voltage, noise from saved maker files first, then the maker's own pages

### zfill-pq-gdstime-ystech (searched)

- **2026-12-16 · claude-subagent (claude-sonnet-5-5) · claude_n_zfill-pq-gdstime-ystech_20261216**: 6 pages, 0 new records, saturated no. GDSTIME: 57 of 60 series have a P@Q chart in the saved page-1 spec image (the sheet was cropped and traced) (at rated voltage, several speeds, CFM vs inH2O) in the left half of the page-1 spec image; 2 series (pro1/67, pro1/77) have no such image saved, pro1/106 shows none. Filled 298 of 1036 rows from 51 charts; rows whose speed has no curve on the chart (or whose ends miss the table by more than the gate) stay open. YS Tech USA: no chart image on the site, nothing filled.
  Queries (2): GDSTIME spec-image P-Q charts, 57 series · YS Tech USA product pages for P-Q chart images

### zfill-pq-protechnic-evercool (searched)

- **2026-12-16 · claude-subagent (claude-sonnet-5-5) · claude_n_zfill-pq-protechnic-evercool_20261216**: 114 pages, 0 new records, saturated yes. Protechnic Electric prints no P-Q chart anywhere on its public site (product pages hold a photo and an outline drawing; no catalogue PDF; sitemap lists no download page): 0 of 1,033 fillable. Evercool: 55 more P-Q curves, all on the grey (M or H) speed line that the colour tracer could not separate from the grid.
  Queries (2): protechnic.com.tw size pages (46), images viewed · evercool.com.tw P-Q chart images re-traced

### makers-tw-jp (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 42 pages, 0 new records, saturated no. Filled 22 Delta Electronics records from official spec PDFs; remaining 20 PDFs are raster scans or omit L10 life.
  Queries (1): Delta Electronics spec PDFs (life_h, mass_kg)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 17 pages, 0 new records, saturated no. Filled life_h for Nidec G76B-B-AZ (3,000 H circulation test); Nidec Precision PDFs omit life expectancy.
  Queries (1): Nidec Precision series PDFs + Nidec DC product pages (life_h, noise_dBA, bearing, mass_kg)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 25 pages, 0 new records, saturated no. Filled 68/68 NMB (MinebeaMitsumi) records from official series pages (42/42 bearing, 68/68 life_h).
  Queries (1): MinebeaMitsumi series pages (bearing, life_h)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 1197 pages, 0 new records, saturated no. Filled mass_kg for all 1,197/1,197 Sanyo Denki San Ace records (1,191 from official product pages, 6 from San Ace General Catalog PDF); neither publishes bearing type per series.
  Queries (1): Sanyo Denki San Ace product pages (mass_kg)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 10 pages, 0 new records, saturated no. Filled life_h (MTTF) for 14 Cooler Master records from official product pages.
  Queries (1): Cooler Master product pages (life_h MTTF)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 129 pages, 0 new records, saturated no. Sunon catalog 255-E (124 pp.) and Mighty Mini product pages omit L10 life expectancy.
  Queries (1): Sunon DC catalog 255-E and Mighty Mini pages (life_h, bearing, mass_kg)
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 160 pages, 0 new records, saturated no. Checked Jamicon (1-page catalogue PDFs omit life_h; placeholder - models have order-option bearings), Evercool (65 pages; series pages use X bearing placeholder and omit life_h), DeepCool (28 pages; no life_h published), Thermalright (62 pages; no life_h or missing weights published).
  Queries (1): Jamicon PDFs/pages, Evercool 65 pages, Protechnic, DeepCool 28 pages, Thermalright 62 pages: checked for missing bearing, life_h, mass_kg
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1652**: 1370 pages, 0 new records, saturated no. Added verified maker product images for Sanyo Denki (1197), Jamicon (725), Oriental Motor (60), Titan; added 32 Delta Electronics P-Q curves from official PDFs.
  Queries (5): Sanyo Denki San Ace product images · Jamicon product images · Oriental Motor product images · Delta Electronics AFB spec PDF P-Q curves · Titan product images
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-fans_20261222**: 700 pages, 480 new records, saturated no. Thermalright, Titan, Lian Li, Cooler Master, Asus and Gigabyte read to the end; Thermaltake stopped early.
  Queries (1): Taiwan and Japan PC-cooling brands, maker sites
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_20261215**: 48 pages, 72 new records, saturated no. Trial: Sunon (one 124-page maker catalogue, 8 frame tables) and Delta (35 product pages + spec PDFs). Far from saturated: Sunon has ~420 more catalogue rows, Delta's finder hides most series, and AVC/Adda/Yate Loon/Nidec/San Ace/Minebea are untouched.
  Queries (4): Delta Electronics DC axial fan datasheet AFB0812 specification table CFM dBA · Sunon MagLev fan series specification table 40x40x10 MF40100V CFM dB(A) site:sunon.com · Sunon DC brushless fan catalog PDF MagLev Vapo 40x40x10 60x60x25 80x80x25 performance table · Delta Electronics DC fan catalogue PDF AFB EFB FFB series 40x40 60x60 80x80 120x120 CFM dB-A
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_adda_20261215**: 150 pages, 582 new records, saturated yes. ADDA DC fan and blower range finished from the maker's own series tables: 582 models (502 axial 17-172 mm, 80 blowers), all L1. Option columns (IP52/55/68, GR487, RD, FG, PWM) are options on a row, not separate parts: listed in notes. No P-Q curves on the maker's site.
  Queries (1): ADDA product catalogue (maker site), every DC fan and blower series table
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_avc_20261215**: 4 pages, 0 new records, saturated no. AVC not reached: own site bot-walled, avcfan.com suspended, no catalogue PDF found.
  Queries (1): AVC Asia Vital Components DC fan catalogue pdf DS08025 specification table CFM dBA
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_delta_20261215**: 1280 pages, 1129 new records, saturated yes. Delta's whole fan range on delta-fan.com read from the sitemap: 1135 models with attribute tables (959 axial incl. 25-250 mm, 176 blowers), 134 EOL pages without specs, 5 motors skipped, 1 >250 mm skipped. L1 complete for all 1135. No P-Q curves: spec PDFs are raster scans. Saturated for delta-fan.com (sitemap enumerated).
  Queries (1): Delta Electronics fan sitemap (delta-fan.com/pub/sitemap.xml), every product page
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_evercool_20261215b**: 84 pages, 341 new records, saturated yes. Evercool (TW) whole public DC fan range from the maker's own pages: 341 models (328 axial 17-140 mm incl. 40x56/60x56 counter-rotating PWM, 13 blowers 51.5-97.5 mm), all L1. Series charts give noise as an upper bound ('< 25.0 dBA'), filed as the bound with flag upper_bound:noise_dBA. Bearing is an order option ('X' in the model) so left null on series rows. P-Q charts raster only. AC fans and Ufan units skipped. Saturated for evercool.com.tw (sitemap enumerated, category pages agree).
  Queries (1): Evercool sitemap (evercool.com.tw/en/product.xml), every DC fan, blower, PWM, IP68 and USB fan page
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_kaimei-jamicon_20261215b**: 250 pages, 725 new records, saturated no. Jamicon (Kaimei Electronic, TW): maker's own jamicon.com.tw/kaimei.com.tw time out from our network, so the range came from the Jamicon catalogue sheets (pages 2-x/3-x of the maker's DC fan catalogue) linked on jamicon.net: 700 rows from 64 DC and blower sheets read off each sheet's own vector table grid, plus 25 web-table-only rows; 725 records (712 axial 25-200 mm, 13 blowers), all L1. P-Q for 233 rows from 21 sheets' vector charts, scale fixed by the table (curve ends within 3 %; fitted full scales land on round axis values). The jamicon.net HTML tables misplace a column on some rows (nominal value in the power column), so catalogue sheets were preferred. Revisions of one series (-00/-01/-02) reuse model names with different numbers: later ones are named 'MODEL [SERIES]'. Not saturated: ~26 catalogue pages not linked from jamicon.net; maker site unreachable.
  Queries (1): jamicon.net (Jamicon sales site run by the maker's Shenzhen agent Jentech): sitemap + DC fan/blower list pages, every product page and every linked Jamicon catalogue spec sheet
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_nidec_20261215**: 168 pages, 157 new records, saturated yes. Nidec's current public fan range done: 133 models from nidec.com model pages (DC axial 25-172 mm incl. UltraFlo V/H/T, counter-rotating R, Gamma/D-series, and blowers/sirocco), 24 Nidec Precision micro fans (17-62 mm). P-Q only for 21 Nidec Precision fans (vector series datasheets); nidec.com P-Q charts are raster. Legacy Nidec America TA/Beta/Gamma line is not on the maker site (lead).
  Queries (3): nidec.com fan sitemap, every model page · Nidec Precision fan table + series datasheets · Nidec catalogue PDF (none public)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_nmb_20261215**: 230 pages, 428 new records, saturated yes. NMB (MinebeaMitsumi) current public DC range done: 428 models (DC axial 25-200 mm incl. counter-rotating, refrigerator evaporator/condenser fans, DC blowers 45-145 mm, high-power axial and motorized impellers), every row of every series table. Frame from the maker's overview tables; life/bearing from series PDFs. P-Q only for 7 models (old-name KL series matched to the 2009 vector catalogue): current curves are raster and the general catalogue is form-gated.
  Queries (4): MinebeaMitsumi product-site sitemap, every DC fan series page · category overview size tables · series datasheet PDFs · NMB 2009 catalogue (Farnell)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_oriental-motor_20261215b**: 228 pages, 210 new records, saturated yes. Oriental Motor's whole public DC range on the US catalogue: 210 items (182 axial 40-172 mm MDS/MD/MDA/MDE/MDP/MDV incl. legacy and discontinued, 12 MBD blowers, 16 MFD crossflow 150/300 mm impeller length). L1 for 198; the 12 MBD blowers lack a printed housing size. No vector P-Q (raster JPG charts; 2015/16 catalogue sections are price lists). AC series (MU, MRS, MRE, EMU, MB, MF) out of scope. Fan-kit (T-...) and enclosure (C-...) variants not filed: same fan, accessory added.
  Queries (1): Oriental Motor sitemap, every DC fan/blower item page on catalog.orientalmotor.com
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_protechnic_20261215b**: 66 pages, 1033 new records, saturated yes. Protechnic Electric (TW) whole public DC range from the maker's size pages: 1033 rows (1008 axial 25-172 mm, 25 large blowers) from 87 sub-series tables, all L1. Model names are printed with placeholders ('MG(1)4012HB-(2)10': (1)=T/A series letter, (2)=option) and the same name recurs in different sub-series tables (A/B/C... impeller/frame versions with different numbers), so ids carry the table label. Bearing filed only when one code (B/S) is printed. P-Q charts raster only. Saturated for protechnic.com.tw.
  Queries (1): Protechnic sitemap (protechnic.com.tw/wp-sitemap.xml), every DC fan / waterproof / blower size page and all its tables
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_sanyo-denki_20261215**: 757 pages, 1197 new records, saturated yes. Sanyo Denki San Ace DC range finished: 1197 models (DC, low-power, silent, splash/oil-proof, long-life, counter-rotating, ACDC, centrifugal, blowers; 36-250 mm) from the maker's search table, 1041 with P-Q curves read from the general catalogue's vector charts (rated-voltage / 100 % PWM curve picked by matching its ends to the model's rated max airflow and pressure: mean 0.24 % / 0.28 %). Saturated for the maker's site.
  Queries (2): San Ace advanced search, all products · San Ace General Catalog PDF, all P-Q charts
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_sunon_20261215**: 124 pages, 466 new records, saturated no. Sunon DC fan and blower range finished from the maker's 2024 catalogue: 466 unique models (17-140 mm axial, 50-120 mm blowers), 432 with P-Q curves read from the vector chart paths (9 points each; chart ends agree with the table within 0.3 % mean, 8 % max; rows over 5 % flagged pq_vs_table). Sunon is saturated for this catalogue; Sunon AC and large-frame DC catalogues not yet searched.
  Queries (1): Sunon DC Brushless Fan & Blower catalogue 255-E, whole range
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_yen-sun-technology_20261215b**: 756 pages, 718 new records, saturated yes. Yen Sun (Y.S. Tech) DC range via its US arm YS Tech USA (seller_role reseller, maker Yen Sun Technology): 720 models (646 axial 30-172 mm, 74 DC blowers 50-120 mm), L1 for 710 (10 tiny fans print noise only as '<17' dB). Product pages and listing tables agree on every shared number. IP43/55/56/67 pages with identical numbers folded into the base model (ip_rating set only when the model exists solely as an IP version). Xtreme/laminar rows (CL, SL, ST, PR, DF, SP) print current in A and pressure probably in inH2O under mA / mmH2O headings: current filed as A with doubt flag, pressure left null. EC blowers (QV/WV) and AC fans are mains-powered: skipped. No P-Q (raster). Maker site ystech.com.tw disallows Claude agents in robots.txt.
  Queries (1): YS Tech USA sitemap, every DC fan and DC blower product page and size listing table
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-tw-jp_zfill-nmb-pq_20261215b**: 85 pages, 0 new records, saturated no. Fill: pq_curve for NMB fans traced from low-resolution raster charts (round-2 tracer), kept only when both ends match within 5 %: 174 of 421; 110 series PDFs missing locally (404 in round 1) or no chart. Today's builder does not merge pq_curve from a fill drop; see round-2 notes.
  Queries (1): vendor-files/minebeamitsumi: series PDFs (round 1), 290 px 'Characteristic Curves' pictures, upscaled 3x

### makers-cn (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 60 pages, 0 new records, saturated no. OCR-read all 60 GDSTIME spec table images: filled bearing for 275 records across 19 single-bearing series (39 multi-option Sleeve/Ball or Hydraulic/Ball series left null).
  Queries (1): GDSTIME 60 spec table images (gdstime.com/static/upload/image/*.jpg): Bearing column
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 9 pages, 0 new records, saturated no. Filled bearing and life_h for 19 WINSINN records whose size/type has a single bearing option on the maker page.
  Queries (1): WINSINN 9 product pages (winsinn.com): Model & Bearing dropdown and life_h
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 4 pages, 0 new records, saturated no. Checked Xinruilian (X-Fan) series PDFs and HTML product pages: life_h is not published.
  Queries (1): Xinruilian (X-Fan) PDFs/HTML: checked for life_h
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1652**: 110 pages, 0 new records, saturated no. Added verified product images for Wonsmart (44), Xinruilian, ID-Cooling, WINSINN, PCCooler; added 6 Wonsmart P-Q curves and closed L0 noise gaps for Wonsmart (2), ID-Cooling (1), PCCooler (1).
  Queries (5): Wonsmart product images, P-Q tables, noise · Xinruilian product images · ID-Cooling AS-120-K noise & images · WINSINN images · PCCooler CPS F9 R120 noise & images
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-fans_20261222**: 270 pages, 120 new records, saturated no. Current ranges read.
  Queries (1): DeepCool, ID-Cooling, Jonsbo, WINSINN maker sites
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-cn_gdstime_20261215b**: 341 pages, 1036 new records, saturated no. GDSTIME (Shenzhen) DC range from its raster data-sheet tables: 60 model tables, 1036 rows (one record per voltage x speed row). Read by OCR and checked by eye on 3 tables (all numbers matched; OCR drops a few current cells, filed null). Rated voltage taken from the operating-voltage range of each block. Size and depth from the model code (flag derived:size_mm). Not saturated: 28 product pages carry no table (server, RGB, EC, some blowers).
  Queries (2): gdstime.com sitemap, all DC product pages · gdstime.com data-sheet table images (OCR)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-cn_wonsmart_20261215**: 112 pages, 44 new records, saturated yes. Wonsmart (Ningbo) English-site DC blower range finished: 44 DC brushless centrifugal blowers 12-48 V (220 VAC versions and driver boards skipped). Pages are template-copied in places (identical tables across models, part numbers in blocks that differ from the title); values filed as printed with notes and flags. 30 records carry the page's printed 3-point P-Q table (free air, working point, shut-off); 7 tables did not match the headline values and were not used. Housing size printed for 31 of 44.
  Queries (2): Wonsmart English site sitemap, all product pages · Wonsmart Chinese site download centre
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-cn_xinruilian_20261215b**: 284 pages, 849 new records, saturated yes. Xinruilian (X-Fan) whole public DC range: 849 rows (702 axial 20-190 mm incl. 2 external-rotor fans, 147 blowers), 834 with L1 (15 frameless RD9025 rows lack airflow). 83 rows carry a P-Q curve read from the vector chart in the datasheet. Rows whose printed model name repeats across voltages get the voltage appended to the name.
  Queries (3): x-fan.com sitemap + product listings, DC fan / DC blower / external DC · x-fan.com renderItemTable data request, all items · x-fan.com series datasheet PDFs

### makers-west (searched)

- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 204 pages, 0 new records, saturated no. Filled 114 ebm-papst records from official datasheet PDFs ({'noise_dBA': 0, 'bearing': 103, 'life_h': 6, 'mass_kg': 5}).
  Queries (1): ebm-papst Solr DC index + individual product datasheet PDFs (bearing, life_h, mass_kg, noise_dBA)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 46 pages, 0 new records, saturated no. Filled life_h (MTTF > 150,000 h) for 18 Noctua records from Overclockers UK product pages; noctua.at rate-limited (HTTP 429).
  Queries (1): Overclockers UK Noctua product pages (life_h MTTF)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 9 pages, 0 new records, saturated no. Filled 7 be quiet! records from Overclockers UK product pages.
  Queries (1): Overclockers UK be quiet! product pages (life_h, mass_kg)
- **2026-12-25 · gemini · gemini_o_fill_20261225_a**: 37 pages, 0 new records, saturated no. Corsair pages print placeholder 0kg and omit life_h; Arctic spec sheets publish Sone only and omit life_h.
  Queries (2): Corsair product pages (mass_kg, life_h) · Arctic product pages and spec sheet PDFs (noise_dBA, life_h)
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 85 pages, 0 new records, saturated no. Read all 85 Same Sky series datasheet PDFs: filled life_h for 2051 records and mass_kg for 1106 records (models with min-max weight ranges left null).
  Queries (1): Same Sky (formerly CUI Devices) 85 series datasheet PDFs: life expectancy and weight
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 40 pages, 0 new records, saturated no. Read 40 Orion Fans datasheet PDFs across 11 series: filled bearing, life_h and mass_kg for 45 records.
  Queries (1): Orion Fans series datasheet PDFs (orionfans.com/productFiles/datasheet/*.pdf): bearing, life_h, weight
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 140 pages, 0 new records, saturated no. Filled bearing and L10 life_h for 219 Comair Rotron records from official 2027 catalog PDF.
  Queries (1): Comair Rotron 2027 catalog PDF (catalog_2027.pdf): bearing and rated L10 life per series
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 62 pages, 0 new records, saturated no. Filled bearing, life_h and mass_kg for 60 additional Comair Rotron records from individual product pages.
  Queries (1): Comair Rotron individual product pages (product_details.html): bearing, life_h, weight
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 81 pages, 0 new records, saturated no. Read Pelonis IM-Series DC axial fan catalog (76 pages) and 5 PTA mini blower datasheets: filled bearing (1026) and life_h (897) for 1026 records.
  Queries (1): Pelonis Technologies IM-Series catalog PDF & PTA mini blower datasheets: bearing and operating life
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 46 pages, 0 new records, saturated no. Filled Alphacool (15), Jonsbo (13), Wonsmart (0), Thermaltake (0).
  Queries (1): Alphacool, Jonsbo, Wonsmart, Thermaltake product pages: bearing, life_h, mass_kg, noise_dBA
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 17 pages, 0 new records, saturated no. Read 17 Noiseblocker datasheet PDFs: filled bearing, MTBF life_h and mass_kg for 39 records.
  Queries (1): Noiseblocker (blacknoise.com) 17 official datasheet PDFs: bearing, MTBF life_h, weight
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 169 pages, 0 new records, saturated no. Filled mass_kg for 55 SPAL Automotive axial fan records from official 2026 catalog PDF.
  Queries (1): SPAL Automotive 2026 Axial Fans catalog PDF: weight per model
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 200 pages, 0 new records, saturated no. Filled mass_kg for 54 additional SPAL centrifugal blower and brushless axial fan records from official 2026 catalogs.
  Queries (1): SPAL Automotive 2026 Centrifugal Blowers & Brushless Axial catalogs: weight per model
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 109 pages, 0 new records, saturated no. Filled mass_kg, noise_dBA and life_h for 9 SPAL Brushless records from official 2026 Brushless catalog.
  Queries (1): SPAL Automotive 2026 Brushless Axial catalog PDF: weight, noise_dBA, lifetime hours
- **2026-12-25 · gemini · gemini_o_fill_20261225_b**: 1 pages, 0 new records, saturated no. Filled life_h for Phanteks M25 G2-140 D-RGB (40,000 h MTBF). Micronel spec sheets remain behind login wall (per SEARCHED.md).
  Queries (1): Phanteks M25 G2-140 D-RGB product page: MTBF life_h
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1652**: 395 pages, 0 new records, saturated no. Added verified product images for Pelonis (1381), Comair Rotron (35), Corsair AF120 Elite, Arctic P14 PWM PST CO; closed L0 voltage/noise gaps for Corsair (16), Alphacool (3), Noctua (1), SilentiumPC (1).
  Queries (7): Pelonis catalog product images · Comair Rotron product images · Corsair iCUE LINK 12V DC & AF120 Elite images · Noctua NF-A14x25r G2 PWM noise · Alphacool L0 noise/voltage · Arctic P14 PWM PST CO image · SilentiumPC Sigma Pro Corona RGB 120 noise
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-fans_20261222**: 2300 pages, 560 new records, saturated no. Arctic, Corsair, Phanteks, NZXT, Noiseblocker, Alphacool and SPAL (up to 225 mm) read to the end; be quiet! and Noctua through a dealer. New fields are mostly pictures and sound power for existing makers.
  Queries (1): famous Western and PC-cooling brands, maker sites
- **2026-12-17 · claude-subagent (claude-sonnet-5-5) · claude_n_l0-noise-frame_20261217**: 44 pages, 0 new records, saturated no. Fill of size_mm / size_h_mm / depth_mm for Pelonis blowers at L0 for lack of frame size; no new records.
  Queries (2): Pelonis blower series header dimensions · Pelonis mini blower datasheets
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_comair-rotron_20261215**: 560 pages, 407 new records, saturated yes. Comair Rotron (US) DC range: catalogue 2027 tables (axial, mixflow, EC, blowers, COTS) plus product-page-only variants; P-Q read from the catalogue's vector curves matched by letter and checked against the table ends. AC fans and impellers skipped.
  Queries (2): Comair Rotron catalogue 2027 tables and vector P-Q charts · Comair Rotron product pages (sitemap)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_ebm-papst_20261215**: 407 pages, 685 new records, saturated yes. ebm-papst DC range (axial, diagonal, centrifugal/blowers, tangential; 25-250 mm) finished from the maker's catalogues and product search: 685 records, 597 with P-Q. Saturated for the maker's public site; Noctua in a separate drop.
  Queries (3): ebm-papst product search (Solr) all products · ebm-papst DC axial + DC centrifugal catalogues 2025-08, every table and chart · ebm-papst web datasheets for product-search-only models
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_mechatronics_20261215**: 8 pages, 0 new records, saturated no. blocked; 0 records
  Queries (1): Mechatronics sitemap
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_micronel_20261215**: 120 pages, 55 new records, saturated yes. Micronel AG (CH) public range finished: 55 base articles from the product finder (31 radial blowers, 8 tube fans counted axial, 16 flat fans); 46 nozzle/flange option articles skipped as same-performance options (named in notes of none; listed in the product overview). L1 complete except noise: noise and P-Q only for the 14 articles whose spec sheet is public via a distributor mirror; the rest is behind Micronel's registered-account wall.
  Queries (3): Micronel product finder (sitemap) · Micronel product overview catalogue · Micronel spec sheets (distributor mirror)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_noctua_20261215**: 234 pages, 53 new records, saturated no. Noctua: 53 fans with L1 (size, voltage, airflow, noise) from reichelt's spec tables and Noctua's own datasheets; static pressure for 23; no P-Q curves (Noctua publishes none in its datasheets). Not saturated: maker site blocked, so models reichelt does not stock are missing.
  Queries (3): noctua.at (blocked) · reichelt product sitemap, all Noctua articles · Noctua datasheets on cdn-reichelt.de
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_orion-fans_20261215**: 240 pages, 791 new records, saturated yes. Orion Fans (Knight Electronics, Dallas TX) DC range: 791 records (737 axial, 54 blowers/centrifugal) from the maker's series datasheets; option-variant pages (with PWM / tach / alarm suffixes, same numbers) not repeated; motorized impellers skipped. No P-Q (raster charts).
  Queries (1): Orion Fans sitemap, all DC series pages and datasheets
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_pelonis-technologies_20261215**: 430 pages, 1396 new records, saturated no. Pelonis Technologies (Exton PA): 1396 records (1030 DC axial, 115 blowers, 251 DC and EC crossflow / tangential fans 98-485 mm long). DC axial voltage for listing-only rows read from the part number (rule checked against 68 item pages, 0 mismatches; flagged from_part_number:voltage_V). Crossflow size_mm = impeller length A, so lengths over 250 mm are filed as printed. Not saturated: item pages rate-limited.
  Queries (1): Pelonis catalogue (all DC fan, blower and crossflow series listings)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_qualtek_20261215b**: 60 pages, 534 new records, saturated yes. Qualtek DC range finished from the maker's own product data: 1178 DC axial part numbers (25x25x10 to 172x150x51 mm, 5-48 V) collapse to 534 records with distinct numbers; part numbers that differ only by lead count, FG/RD/PWM option keep one record (the 2-wire part) and are listed in notes. Every record has L1. Qualtek lists no DC blowers on qualtekusa.com.
  Queries (2): qualtekusa.com WooCommerce Store API, category dc_fans (154), all pages · qualtekusa.com series spec sheets (21)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_same-sky_20261215**: 6 pages, 2069 new records, saturated yes. Same Sky (formerly CUI Devices) current DC range finished: 1693 axial + 376 centrifugal blowers, L1 complete for all from the maker's own parametric table. No P-Q (raster charts).
  Queries (1): Same Sky DC fan parametric table (all series)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_sepa-europe_20261215b**: 340 pages, 163 new records, saturated yes. SEPA Europe (Eschbach, DE) whole public DC range: 137 axial + 26 blowers, all L1 (size and depth from the product page, numbers from the datasheet). 88 of them carry ADDA part numbers (AD/AG/AS/AB) and are filed as reseller records with maker ADDA; the rest (MF, MFB, LF, PLB, HY, HYB, HFB, LY) are SEPA's own lines (seller_role maker). Noise is 'typical @1 m' per the product page. life_h = L10 at 40 C; MTTF in notes.
  Queries (3): sepa-europe.com REST product list, categories Axiallüfter DC + Radiallüfter DC · sepa-europe.com per-product datasheets (163) · SEPA catalogue 2024 + News 2026
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_wakefield-thermal_20261215**: 15 pages, 37 new records, saturated no. Wakefield Thermal: 37 DC blowers (40-120 mm, 12 V) from the maker's DC Blowers datasheet via Farnell. DC axial and server fans not reached (maker site 418). Not saturated.
  Queries (1): Wakefield Thermal DC blowers datasheet (distributor copy)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-ebm-papst-lwa_20261215b**: 2 pages, 0 new records, saturated no. Fill: noise_LwA_dB for ebm-papst fans at L0 for lack of noise. 109 from the catalogue tables (LwA at operating point 1 = free air, Bel(A) x10 -> dB), 19 from the product search record. 46 records (R1G/G1G/D1G centrifugal tables, 6312 TDH, W1G250HJ1402) publish no noise in any source read: left null. Named 'zfill' so it sorts after the drop it fills: the builder folds duplicates into the first drop seen (by path), and a fill seen first becomes the base record.
  Queries (2): vendor-files/ebm-papst DC_axial_compact_fans_catalog.pdf and DC-centrifugal-fans-catalog.pdf (2025-08): every table page with a 'Sound power level' Bel(A) column · vendor-files/ebm-papst solr_products_start*.json (the maker's product search, saved round 1): SCHALLLEIST_BEL, SCHALLDRUCK
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-orion-fans-pq_20261215b**: 108 pages, 0 new records, saturated no. Fill: pq_curve for Orion fans traced from raster charts (round-2 tracer; several curves per chart, the one whose ends match the model's table row taken), kept only when both ends match within 5 %: 510 of 791. Units identified from the table ratio among CFM/m3/min x inH2O/mmH2O/Pa. Today's builder does not merge pq_curve from a fill drop; see round-2 notes.
  Queries (1): vendor-files/orion-fans: 108 series datasheet PDFs (round 1), the raster P-Q chart on each page that names the model
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-pelonis-fix_20261215b**: 0 pages, 0 new records, saturated no. Correction fill for the Pelonis parser bugs found by the 2026-12-15 spot check: 31 EC crossflow '0~X A' currents (upper value, derived:current_A), 7 item-page records with airflow, pressure, noise and speed also filed 0, 14 'x oz' weights filed as x g (now x*0.02835 kg, converted_units + doubt flag). Each record carries 'supersedes' {field: the spot-check file} so the builder replaces the old value, and 'corrects' {field: old value} for the record.
  Queries (1): claude_n_makers-west_pelonis-technologies_20261215 notes (page text transcribed in round 1) for the 41 ids in reviews/20261215_spotcheck_flags.json
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_makers-west_zfill-same-sky-pq_20261215b**: 85 pages, 0 new records, saturated no. Fill: pq_curve for Same Sky fans from the raster P-Q charts (round-2 tracer, axes from the chart's own OCR'd tick labels, units from the PDF's axis titles), kept only when free-air and shut-off ends both match the table within 5 %. 1355 of 2069 kept; 320 no chart for that model in the series PDF, 382 ends off or not traced. Named zfill so it sorts after the drop it fills. NOTE: today's builder does not merge pq_curve from a fill drop (records.merge lists only numeric/text fields); see round-2 notes.
  Queries (1): vendor-files/same-sky: 85 series datasheet PDFs (fetched today), PERFORMANCE CURVES pages, one raster chart per model

