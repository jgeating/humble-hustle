# What has been searched for robot arms

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

43 drops · 20 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| aliexpress | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-13 | 32 | 30 | 17 | no |
| aliexpress-makers | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-15 | 6 | 4 | 0 | no |
| mass-repeat | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-17 | 100 | 4 | 0 | no |
| reach-payload-image | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-17 | 25 | 1 | 0 | no |
| review | searched | 2 | claude (claude-opus-5-5), arms conflict reviewer, claude (claude-opus-5-5), arms joint-range reviewer | 2026-12-15 | 82 | 0 | 0 | no |
| zfill-hobby | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-15 | 62 | 19 | 0 | no |
| zfill-images | searched | 1 | claude-subagent (claude-opus-5-5) | 2026-12-15 | 62 | 1 | 0 | no |
| zfill-l0c | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-16 | 60 | 1 | 0 | no |
| zfill-mass-repeat | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-16 | 30 | 5 | 0 | no |
| pictures | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 51 | 0 | 0 | no |
| marketplaces | searched | 3 | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) | 2026-12-15 | 44 | 5 | 4 | no |
| region-eu-small | searched | 3 | claude-subagent (claude-opus-5-5), claude-subagent (claude-sonnet-5-5) | 2026-12-15 | 30 | 19 | 46 | no |
| industrial-cn | searched | 10 | claude (claude-opus-5-5), arms collector coordinator, claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 1000 | 34 | 590 | no |
| cobots-asia | searched | 11 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 778 | 44 | 303 | no |
| open-hobby | searched | 8 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 362 | 35 | 104 | no |
| humanoid-mobile | searched | 4 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 73 | 17 | 46 | no |
| industrial-west | searched | 11 | claude (claude-opus-5-5), arms collector coordinator, claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 1564 | 31 | 983 | no |
| industrial-jp-kr-tw | searched | 11 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 2072 | 43 | 874 | no |
| cobots-west | searched | 10 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 877 | 41 | 117 | no |
| research | searched | 11 | claude-subagent (claude-opus-5-5), claude-subagent (claude-opus-5-6), claude-subagent (claude-sonnet-5-5) | 2026-12-25 | 621 | 38 | 132 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |
| cn-1688 | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| Yeerde (China Tecmotion) | 2026-12-15 | 0 | blocked | – | nothing | claude-subagent (claude-opus-5-5) |
| QJAR | 2026-12-15 | 1 | partial | – | 22 models from reseller table with pictures | claude-subagent (claude-opus-5-5) |
| Robotics Center | 2026-12-22 | 0 | partial | roboticscenter.ai | prices only; its weights and specs are often wrong and were not used | claude-subagent (claude-opus-5-6) |
| Yamaha Motor | 2026-12-15 | 2 | partial | global.yamaha-motor.com | 42 YK-X SCARA from per-model spec PDFs + the 7-axis cobot | claude-subagent (claude-opus-5-5) |
| Elephant Robotics | 2026-12-13 | 1 | direct source on file | – | – | – |
| FAIRINO | 2026-12-13 | 3 | direct source on file | – | – | – |
| Hiwonder | 2026-12-13 | 6 | direct source on file | – | – | – |
| Waveshare | 2026-12-13 | 4 | direct source on file | – | – | – |
| WLKATA | 2026-12-13 | 2 | direct source on file | – | – | – |
| Yahboom | 2026-12-13 | 5 | direct source on file | – | – | – |
| Automation Distribution | 2026-12-22 | 0 | done | automationdistribution.com | current US prices for the Universal Robots range | claude-subagent (claude-opus-5-6) |
| Brooks Automation PreciseFlex (ex Precise Automation) | 2026-12-15 | 1 | done | manuals.brooks.com, preciseflexrobots.com | 6 PreciseFlex arms from datasheets; 1 usable picture | claude-subagent (claude-opus-5-5) |
| DUCO | 2026-12-15 | 1 | done | ducorobots.com, ducorobots.cn | GCR (10), SCR (2), BR (6) arms; reach, payload, repeatability, joints; no arm mass for GCR/SCR | claude-subagent (claude-opus-5-5) |
| EVST (EVS Tech, Chengdu) | 2026-12-15 | 1 | done | evsint.com | reseller/integrator of 13 arm brands; no own arms | claude-subagent (claude-opus-5-5) |
| Hanwha Robotics | 2026-12-15 | 1 | done | hanwharobotics.com | 7 HCR cobots, full L1/L2 + pictures | claude-subagent (claude-opus-5-5) |
| Heavth Technology (Changzhou Heavth Science & Technology) | 2026-12-15 | 1 | done | heavth.com | reseller: FAIRINO cobots and relabelled Borunte arms; no own arms | claude-subagent (claude-opus-5-5) |
| Hitbot | 2026-12-15 | 2 | done | hitbot.cc, hitbotrobot.com | 6 Z-Arm 4-axis + 5 Z-Arm S 6-axis, full L1/L2 + pictures | claude-subagent (claude-opus-5-5) |
| MakerMods | 2026-12-22 | 0 | done | makermods.ai | Metal Arm, Maker Arm | claude-subagent (claude-opus-5-6) |
| RobotAnno | 2026-12-15 | 1 | done | robotanno.com | Q/SJ light industrial 6-axis (9), EA cobots (3), J601 desktop; specs mostly from table images | claude-subagent (claude-opus-5-5) |
| Shibaura Machine | 2026-12-15 | 1 | done | shibaura-machine.co.jp | 17 SCARA (THE/THL/TH-A) + 7 vertical (TVL/TV/TVM), L1/L2; group shots skipped | claude-subagent (claude-opus-5-5) |
| Unchained Robotics | 2026-12-22 | 0 | done | unchainedrobotics.de | prices, joint tables and pictures of about 165 arms | claude-subagent (claude-opus-5-6) |
| YardStick Robotics | 2026-12-15 | 1 | done | yardstick-robotics.com | 6 YARO cobots from maker datasheet, pictures from ROS Components | claude-subagent (claude-opus-5-5) |

22 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| a.storyblok.com | a.storyblok.com: 403 on robots.txt | 2026-12-25 | 1 |
| active-robots.com | Cloudflare 530 origin DNS error (site down); active-robots.com no response | 2026-12-15 | 1 |
| addverb.com | 403 to the first request this run (plain request); stopped, Addverb Syncro left without a picture | 2026-12-15 | 1 |
| agilebot.com.cn | no connection | 2026-12-15 | 1 |
| aifitlab.com | 403 | 2026-12-25 | 3 |
| aiwiki.ai | aiwiki.ai: 429 | 2026-12-25 | 1 |
| alibaba.com | www.alibaba.com product-detail: captcha/punish page | 2026-12-15 | 1 |
| aliexpress-only records (unbranded abxy | AliExpress-only records (unbranded ABXY clamp kit, SCARA UNO kit, AR3 6-axis, 6DOF 20/25KG servo arm, AR4-style 2KG, eBay ARM-21N2): login w | 2026-12-15 | 1 |
| aliexpress.us | aliexpress.us/.com: login-walled (recorded 2026-12-13, not retried); unbranded AliExpress records not filled | 2026-12-13, 2026-12-15 | 2 |
| all3dp.com | all3dp.com: 403 | 2026-12-25 | 1 |
| anninrobotics.com | not fetched per brief (Vercel bot wall); AR4 MK5 picture. Unblock: workstation browser | 2026-12-15, 2026-12-17, 2026-12-22 | 6 |
| antratek.com | 403 | 2026-12-22 | 1 |
| api.github.com | api.github.com: 403 after a run of repository searches; stopped, project pages read instead | 2026-12-25 | 1 |
| arx-x.com | JS single-page app with no specs (store arx-global.us not tried) | 2026-12-15 | 1 |
| aubo-robotics.cn | aubo-robotics.cn: the spec tables load from /sysaspx/, which robots.txt disallows | 2026-12-25 | 1 |
| aubo-robotics.com | and  TLS certificate expired / host name mismatch (curl error 60); AUBO global English site unreadable | 2026-12-15 | 1 |
| automate.org | 403 Cloudflare challenge | 2026-12-15 | 1 |
| blog.univ-angers.fr | blog.univ-angers.fr, www2.fanuc.eu, www.bi-system.it, www.eurosald.com, www.gskcnc.com: no connection | 2026-12-22, 2026-12-25 | 2 |
| blueskyrobotics.com | parked domain; blueskyrobotics.ai is an unrelated hospital-vision company; no site found for the UFACTORY reseller | 2026-12-15 | 1 |
| borunte.com | the product page loads its data (and picture) by a POST to this endpoint; not queried this run (the page itself shows nothing without it), B | 2026-12-15 | 1 |
| borunte.net | 403 on first request; host stopped | 2026-12-17 | 1 |
| brooks.com | brooks.com and www.brooks.com PreciseFlex data sheets: 404 (read from manuals.brooks.com) | 2026-12-25 | 1 |
| category.yahboom.net | 403 | 2026-12-25 | 2 |
| cdn.kyklo.co | (image CDN of shop1.us.mitsubishielectric.com): Cloudflare 403 "Attention Required" on direct image fetch; store pictures unusable | 2026-12-15 | 1 |
| cdn.robodk.com | cdn.robodk.com: 403 on a file name we tried that does not exist; ten named pictures opened before it | 2026-12-25 | 1 |
| cdn.robotshop.com | cdn.robotshop.com: 403 on robots.txt | 2026-12-25 | 1 |
| chaifuglobal.com | SF ARC welding series has no per-model spec block on the page (table not parsed) | 2026-12-15 | 1 |
| codroid.com | codroid.com: no such host | 2026-12-25 | 1 |
| commons.wikimedia.org | commons.wikimedia.org: opened, no clear picture of an arm still missing one | 2026-12-25 | 1 |
| contractsfinder.service.gov.uk | 403 | 2026-12-25 | 1 |
| control.com | 403 | 2026-12-22 | 1 |
| crossco.com | crossco.com: 403 | 2026-12-25 | 1 |
| daihen-robot.com | standard specification sheets and CAD need a login; public catalogue shares used | 2026-12-15 | 1 |
| daihen-usa.com | robots.txt disallows ClaudeBot and anthropic-ai; not fetched | 2026-12-15 | 1 |
| deltathailand.com | HTTP 500 'Your request was blocked by security policy' (WAF); host stopped | 2026-12-15 | 1 |
| deltaww.com | product pages are JS-rendered (specs load client-side); used the Delta catalogue PDF on landing.deltaww.com instead, pictures from the pages | 2026-12-15 | 1 |
| develop.realman-robotics.com | develop.realman-robotics.com: 403 | 2026-12-25 | 1 |
| digikey.hk | 403 Cloudflare challenge | 2026-12-15 | 1 |
| directindustry.com | www.directindustry.com: Cloudflare 403 'Just a moment' on the first request; host stopped, nothing retried | 2026-12-15, 2026-12-16 | 3 |
| docs.airbots.online | redirects to docs.discover-robotics.com which serves 404 for the old paths | 2026-12-15 | 1 |
| docs.niryo.com | docs.niryo.com robot pages, realman-robotics.com, docs.kinovarobotics.com, docs.openarm.dev, kuka.com download files: built by script, nothi | 2026-12-25 | 1 |
| docs.poppy-project.org | domain lapsed (redirects to a domain-sale page) | 2026-12-15 | 2 |
| doosanrobotics.com | doosanrobotics.com (403; not needed, Doosan already corrected in claude_n_review-conflicts_20261215c) | 2026-12-15 | 2 |
| dorna.ai | dorna.ai mirror: certificate does not match, not opened | 2026-12-15, 2026-12-25 | 2 |
| download.franka.de | download.franka.de: 403 on robots.txt | 2026-12-25 | 1 |
| ducorobots.cn | (robots) and ducorobots.com (Cloudflare): known; Siasun GCR20-1100 (a DUCO arm) left without a picture | 2026-12-15 | 2 |
| ducorobots.com | HTTP 403 on first request; host stopped | 2026-12-15, 2026-12-16 | 3 |
| e-learning.kuka.com | e-learning.kuka.com: 403 | 2026-12-25 | 1 |
| e-mechatronics.com | (directory URL): 403 Apache 'Forbidden' (no index page; the sitemap-listed spec.html pages answer 200 and were used) | 2026-12-15 | 1 |
| ebay.co.uk | www.ebay.co.uk/itm/175239920656: 403 | 2026-12-15 | 1 |
| efort-overseas.com | efort-overseas.com, efort.com.cn, kawasakirobotics.com, rokae.com, staubli.com, ducorobots.com, my.kuka.com: refused earlier, not asked agai | 2026-12-15, 2026-12-25 | 3 |
| efort.com | www.efort.com and www.annin.io: DNS did not resolve | 2026-12-17 | 1 |
| efort.com.cn | (robots.txt and /en/ product pages): 403 "Sorry, you have been blocked - Denied by http_ratelimit" (Alibaba ESA WAF) on the first request of | 2026-12-15 | 2 |
| elektor.com | www.elektor.com: 403 on robots.txt | 2026-12-15, 2026-12-25 | 3 |
| en.borunte.com | TLS handshake failure;  expired certificate (Chinese www.borunte.com used instead) | 2026-12-15 | 1 |
| en.estun.com | en.estun.com: 502 Bad Gateway on the first page | 2026-12-15, 2026-12-17, 2026-12-25 | 3 |
| engineering.com | 403 | 2026-12-22 | 1 |
| estun.com | redirect loop (302 to itself) on robots.txt; en.estun.com not tried (brief: other hosts only) | 2026-12-15 | 1 |
| evsint.com | evsint.com, qjar.eu: QJAR resellers only; no maker page for QJAR found | 2026-12-25 | 1 |
| f.machineryhost.com | f.machineryhost.com: robots.txt 403 | 2026-12-25 | 1 |
| fa.omron.co.jp | www.fa.omron.co.jp: 403 on robots.txt | 2026-12-25 | 1 |
| fanuc.eu | old datasheet links: 410 gone | 2026-12-13, 2026-12-22 | 2 |
| fanucamerica.com | HTTP 429 when fetched 6 in parallel; re-fetched sequentially at 5 s spacing with the same tool, all 153 pages then returned 200 | 2026-12-15, 2026-12-22 | 2 |
| files.seeedstudio.com | files.seeedstudio.com: 403 on robots.txt | 2026-12-25 | 1 |
| find-tender.service.gov.uk | 403 | 2026-12-25 | 1 |
| franka manual, docs and production 3 dat | franka manual, docs and Production 3 data: download.franka.de refuses, so repeatability, protection rating and power of the Production 3 sta | 2026-12-25 | 1 |
| funduinoshop.com | 403 | 2026-12-25 | 1 |
| galaxea-dynamics.com | 429 (Shopify rate limit) | 2026-12-15 | 1 |
| global.agilex.ai | 429 on | 2026-12-13, 2026-12-15 | 4 |
| hanwharobotics.com | hanwharobotics.com, jaka.com, aubo-robotics.com, neuromeka.com: pages built by script, nothing readable | 2026-12-25 | 1 |
| hd-hyundairobotics.com | hd-hyundairobotics.com picture store: 403 | 2026-12-25 | 1 |
| heavth.en.alibaba.com | Alibaba bot wall; used heavth.com instead | 2026-12-15 | 1 |
| hexfellow.com | hexfellow.com: 403 on robots.txt | 2026-12-25 | 1 |
| hiwin.com | and HIWIN-Product-Directory-2023W.pdf: 404 (removed) | 2026-12-15, 2026-12-17 | 2 |
| hiwin.tw | hiwin.tw (robots), kawasakirobotics.com (403), efort.com.cn / efort-overseas.com (403), daihen-usa.com (robots): known refusals, skipped wit | 2026-12-15 | 2 |
| hiwonder.com | (Shopify): not fetched per brief (429 local_rate_limited from this address on 2026-12-15); the Hiwonder, Yahboom SE/Pro/Ultra and WLKATA Mir | 2026-12-15 | 4 |
| hiwonder.com.cn | redirects to www.hiwonder.com (Shopify, 429 local_rate_limited) | 2026-12-15 | 1 |
| hiwonder.hk | www.hiwonder.hk: robots.txt request answered 301 (to the blocked hiwonder.com family); not followed | 2026-12-16 | 1 |
| i2rt.com | Cloudflare 403 'Verifying your connection' (unblock: workstation browser) | 2026-12-15, 2026-12-17 | 2 |
| industrial-production.de | www.industrial-production.de: 403 | 2026-12-25 | 1 |
| industrialautomationco.com | 403 | 2026-12-22 | 1 |
| inrobots.shop | 429 | 2026-12-25 | 1 |
| janomeie.com | empty reply / HTTP2 stream error to a browser user agent (Janome desktop and SCARA robots); not retried with another client | 2026-12-15 | 1 |
| kamami.pl | 403 | 2026-12-25 | 1 |
| kassowrobots.com | per-model 'Product specifications' behind a contact form (not submitted) | 2026-12-15 | 1 |
| kawasakirobot.ru | kawasakirobot.ru: 500 on a listing page after ten good pages; stopped | 2026-12-25 | 1 |
| kawasakirobotics.cn | not tried (same-maker mirror of a blocking host; left alone) | 2026-12-15 | 1 |
| kawasakirobotics.com | kawasakirobotics.com, my.kuka.com, efort hosts, kinovarobotics.com, rokae.com: known refusals from 2026-12-15, not fetched | 2026-12-15, 2026-12-16, 2026-12-22 | 5 |
| kinovarobotics.com | robots.txt disallows ClaudeBot (Disallow: /); not fetched | 2026-12-15, 2026-12-22 | 2 |
| knoxlabs.com | 429 (brands taken from search index instead) | 2026-12-15 | 2 |
| kuka.com | www.kuka.com download links: answer with the download centre page, not the file | 2026-12-15, 2026-12-25 | 3 |
| kukaroboticsuk.madeinthemidlands.com | 403; host stopped | 2026-12-17 | 1 |
| library.e.abb.com | library.e.abb.com: 403 on the second document | 2026-12-13, 2026-12-15, 2026-12-25 | 3 |
| m.indiamart.com | 429 (IndiaMART) | 2026-12-15 | 1 |
| makerfabs.com | and wiki.makerfabs.com: robots.txt disallows ClaudeBot / anthropic-ai / Claude-Web, so not read (unblock: owner decision or a human read) | 2026-12-15 | 1 |
| mecademic.com | 403 Cloudflare bot wall | 2026-12-15, 2026-12-22 | 2 |
| mip-robotics.com | mip-robotics.com: 403 on robots.txt | 2026-12-25 | 1 |
| mitsubishielectric.com | (RH-FRH SCARA and RV-2FR formNm): returns "We apologize for the inconvenience. Please wait a while and try again" (likely wrong formNm for t | 2026-12-15 | 1 |
| mitsubishifa.co.th | HTTP 403 | 2026-12-13 | 1 |
| motioncontrolsystems.hiwin.com | motioncontrolsystems.hiwin.com: DNS did not resolve | 2026-12-15, 2026-12-16 | 2 |
| motoman.com | robots.txt disallows the datasheet PDFs and the download area is behind a contact form; NHC10 left | 2026-12-13, 2026-12-15 | 2 |
| my.kuka.com | Downloads tab (data sheets, specification PDFs): every file has data-show-login=true (needs a my.KUKA login); robots.txt also disallows /*ta | 2026-12-15 | 2 |
| new.abb.com | HTTP/2 INTERNAL_ERROR (no response), checked once | 2026-12-13, 2026-12-15 | 2 |
| no.yaskawa.eu.com | no.yaskawa.eu.com: 403 | 2026-12-25 | 1 |
| omo-oss-file110.thefastfile.com | (STEP Electric datasheet PDFs, e.g. sa12-2000h焊接机器人单页.pdf): 403 'Forbidden Access' without Referer; not retried. These one-page PDFs likely  | 2026-12-15 | 1 |
| omo-oss-image.thefastimg.com | omo-oss-image.thefastimg.com and tlibot.com picture folder: 403 on pictures | 2026-12-15, 2026-12-25 | 2 |
| one.robotics.abb.com | one.robotics.abb.com picture files: 403 | 2026-12-25 | 1 |
| openelab.com | openelab.com, hn.svelte.dev, wiki.opensourceecology.org, cloudspress.com: robots.txt disallows | 2026-12-15, 2026-12-25 | 2 |
| openelab.io | openelab.io: 403 on robots.txt | 2026-12-16, 2026-12-22, 2026-12-25 | 3 |
| panasonic.com | Akamai 'Access Denied' (403) on robots.txt; Panasonic Connect (connect.panasonic.com) used instead | 2026-12-15 | 1 |
| pdf.directindustry.com | pdf.directindustry.com, assets.robots.com, robotics.kawasaki.com: same owners as sites that refused before, not asked | 2026-12-25 | 2 |
| peitian.com | connection timed out | 2026-12-15 | 1 |
| plateforme.icube.unistra.fr | 403 | 2026-12-22 | 1 |
| pollen-robotics.com | 404 (removed); the docs hardware guide was used instead | 2026-12-15 | 2 |
| poppy-project.org | poppy-project.org: domain lapsed (DropCatch sale page) | 2026-12-15 | 1 |
| qviro.com | qviro.com: 404 to a plain request | 2026-12-25 | 1 |
| ramcoi.s3.us-east-2.amazonaws.com | ramcoi.s3.us-east-2.amazonaws.com: robots.txt 403 | 2026-12-25 | 1 |
| rbtx.com | bot check (HTTP 202 empty page) after the first two product pages; the fetch loop did not stop on 202 and sent 66 more requests before it en | 2026-12-22 | 1 |
| rcdrone.top | rcdrone.top: 403 on robots.txt | 2026-12-25 | 1 |
| realman-robotics.com | robots.txt disallows /prop/, where every RM75 / GEN72 picture sits; not fetched | 2026-12-15, 2026-12-17 | 3 |
| resources.mecademic.com | resources.mecademic.com, docs.niryo.com, www.igus.eu, robodk.com, robots.ros.org: WebFetch DNS failure (host outside session network allowli | 2026-12-13 | 2 |
| rethinkrobotics.com | DNS does not resolve (site gone) | 2026-12-15 | 1 |
| revereelectric.com | www.revereelectric.com: robots.txt 403 | 2026-12-25 | 1 |
| robodk.com | 404 | 2026-12-15 | 1 |
| robostore.com | 403 | 2026-12-25 | 1 |
| robot-store.co.uk | www.robot-store.co.uk: 502 | 2026-12-25 | 1 |
| robotanno.en.alibaba.com | Alibaba bot wall (empty JS page); used maker site robotanno.com instead | 2026-12-15 | 1 |
| robotics.kawasaki.com | connection timeout | 2026-12-13, 2026-12-15, 2026-12-17 | 5 |
| robotis.us | Shopify store, skipped per brief (its robots.txt also carries agent-directed shopping instructions, ignored) | 2026-12-15, 2026-12-22 | 3 |
| robots.com | 403 Cloudflare (robots.com also lists KUKA KR 3 R540) | 2026-12-15 | 1 |
| robotsbritain.co.uk | www.robotsbritain.co.uk: Cloudflare 403 on the second request (page tool); host stopped | 2026-12-16 | 1 |
| robotshop.com | www.robotshop.com: robots.txt 403 | 2026-12-15, 2026-12-25 | 5 |
| rokae.com | LOGIN: MyROKAE (xMate ER7 Pro downloads; known); also robots.txt Crawl-delay 300 and specs by JavaScript; not fetched | 2026-12-15 | 3 |
| rotrics.com | www.rotrics.com/products/dexarm: HTTP 429 (Shopify) | 2026-12-15 | 1 |
| s3.ap-northeast-2.amazonaws.com | s3.ap-northeast-2.amazonaws.com (Neuromeka catalogue): 403 on robots.txt | 2026-12-25 | 1 |
| scan.co.uk | scan.co.uk: 403 on robots.txt | 2026-12-25 | 1 |
| search.abb.com | 404 (IRB 1200 product specification link on the product page) | 2026-12-15 | 1 |
| seeedstudio.com | www.seeedstudio.com, dobot-robots.com, www.dobot-robots.com, cdn.shopify.com, www.robotlab.com, robodk.com, robotis.us, evelta.com, qviro.co | 2026-12-13 | 1 |
| shop.elephantrobotics.com | 'local_rate_limited' (Shopify rate limit for this IP) | 2026-12-15 | 1 |
| shop.nexos.works | no connection | 2026-12-25 | 1 |
| shop.pandaily.com | non-JSON (bot page) | 2026-12-15 | 1 |
| shophebi.com | 429 on a second page of the product feed (the first page had everything used) | 2026-12-25 | 1 |
| sonnyrobotics.com | 404 on the product feed, then 403 on the collection page | 2026-12-25 | 1 |
| source-robotics.com | source-robotics.com/products/parol6-robotic-arm: HTTP 429 (Shopify) | 2026-12-15 | 1 |
| standardbots.com | product pages: script-only, no specifications in the HTML | 2026-12-22 | 1 |
| static.machinetools.com | static.machinetools.com: robots.txt 403 | 2026-12-25 | 1 |
| staubli.com | www.staubli.com: 403 | 2026-12-15, 2026-12-22, 2026-12-25 | 6 |
| stemfinity.com | stemfinity.com: robots.txt 403 | 2026-12-25 | 1 |
| storage.mtender.gov.md | no connection | 2026-12-25 | 1 |
| store.arduino.cc | store.arduino.cc/products/arduino-braccio-plus-plus: HTTP 429 (Shopify) | 2026-12-15 | 2 |
| store.clearpathrobotics.com | store.clearpathrobotics.com, openelab.io, openelab.com, aifitlab.com, robotshop.com, a.storyblok.com: known refusals, not asked | 2026-12-25 | 2 |
| store.trossenrobotics.com | 403 on the first page; one more request to the host was already queued and went out | 2026-12-25 | 1 |
| strobotics.com | strobotics.com: connection error | 2026-12-25 | 1 |
| support.barrett.com | joint-range wiki page: 404 (page moved or closed) | 2026-12-22 | 1 |
| techfinder.stanford.edu | techfinder.stanford.edu: 403 on robots.txt | 2026-12-25 | 1 |
| therobotreport.com | 403 | 2026-12-22 | 1 |
| thinkrobotics.com | 429 | 2026-12-15 | 1 |
| uk.robotshop.com | uk.robotshop.com: 403 Cloudflare 'Just a moment' | 2026-12-15 | 1 |
| uk.rs-online.com | 503 | 2026-12-25 | 2 |
| unchainedrobotics.de | 404 | 2026-12-15 | 1 |
| universal-robots.com | www.universal-robots.com, www.ufactory.cc, www.robotshop.com, robodk.com, www.fanucamerica.com: WebFetch failed with getaddrinfo ENOTFOUND ( | 2026-12-13 | 1 |
| webfetch | WebFetch: every host failed DNS (www/docs/store.trossenrobotics.com, global.agilex.ai, robots.ros.org, en.wikipedia.org: getaddrinfo ENOTFOU | 2026-12-13 | 1 |
| wiki.lynxmotion.com | wiki.lynxmotion.com: 403 on robots.txt | 2026-12-25 | 1 |
| wlkata.com | 429 on | 2026-12-15, 2026-12-17 | 3 |
| wtp.hoechsmann.com | wtp.hoechsmann.com, www.acomee.com.mx, www.robotforum.ru: robots.txt disallows; they hold KUKA, FANUC and Comau catalogues | 2026-12-25 | 1 |
| xpert.kuka.com | robots.txt Disallow: / (not fetched beyond robots.txt and the landing redirect) | 2026-12-15 | 1 |
| yahboom.store | 429 on | 2026-12-15 | 2 |
| yaskawavn.com | yaskawavn.com, machexhibition.com, ballardintl.com, meltrade.hu, siriustrading.ro: catalogue files gone (404) | 2026-12-25 | 1 |
| yeerde.en.alibaba.com | Alibaba bot wall (punish/captcha page); also yeerde.m.en.alibaba.com and WebFetch of productlist return empty; no own site found | 2026-12-15 | 1 |
| zoro.com | www.zoro.com: 403 on robots.txt | 2026-12-25 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| assets.kuka.com | robots.txt Disallow: / ; images were fetched only through the www.kuka.com/cdn-cgi/image proxy URLs the my.KUKA pages themselves use | 2026-12-15 | 1 |
| new.abb.com | connection reset by proxy (HTTP/2 INTERNAL_ERROR), not retried | 2026-12-13, 2026-12-15 | 2 |

## How far each space went

### aliexpress (searched)

- **2026-12-13 · claude-subagent (claude-opus-5-5) · claude_n_aliexpress_20261213**: 32 pages, 17 new records, saturated no. AliExpress pages unfetchable (login cookie-sync redirect); 30 web searches restricted to aliexpress domains plus 2 fetch attempts. Every record is summary_only from search snippets; prices are seller asking prices and often show inflated strikethroughs. Not saturated: FAIRINO FR3/FR10, generic 10 kg cobots, SCARA, myCobot 320, Unitree Z1, AgileX PiPER listings remain unconfirmed. new_records counts records filed, some merge into existing registry ids.
  Queries (30): aliexpress SO-ARM101 LeRobot · aliexpress myCobot 280 · aliexpress.us 6 axis desktop robot arm price · site:aliexpress robot arm 6 DOF desktop · site:aliexpress SO-ARM101/SO-101 · site:aliexpress Hiwonder xArm ArmPi · site:aliexpress Waveshare RoArm · site:aliexpress Yahboom DOFBOT · site:aliexpress Dobot Magician · site:aliexpress FAIRINO cobot 5kg · site:aliexpress 6DOF 2KG stepper AR4 · site:aliexpress Elephant myCobot/mechArm/myPalletizer · site:aliexpress Hiwonder LeArm MaxArm miniArm · site:aliexpress UFACTORY Lite 6 xArm · site:aliexpress AgileX PiPER · site:aliexpress FR5 922mm price · site:aliexpress WLKATA Mirobot · site:aliexpress Seeed/Waveshare SO-ARM101 price · site:aliexpress small 6-axis industrial arm · site:aliexpress Unitree Z1/myCobot 320/Magician Lite · site:aliexpress ArmPi FPV · site:aliexpress AR4 kit · site:aliexpress 10kg welding arm · site:aliexpress desktop SCARA · site:aliexpress polishing cobot item · site:aliexpress 2KG stepper price · site:aliexpress UFACTORY xArm price · site:aliexpress Hiwonder xArm 1S specs · site:aliexpress 20KG/25KG servo arm · site:aliexpress Waveshare SO-ARM101 / RoArm-M3 Pro

### aliexpress-makers (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 6 pages, 0 new records, saturated no. all Alibaba storefronts behind bot wall; own sites used where found
  Queries (4): yeerde.en.alibaba.com · robotanno.en.alibaba.com · heavth.en.alibaba.com · WebSearch Yeerde/Tecmotion, Heavth

### mass-repeat (searched)

- **2026-12-17 · claude-subagent (claude-sonnet-5-5) · claude_n_mass-repeat_20261217**: 100 pages, 0 new records, saturated no. Fill pass only.
  Queries (4): Kawasaki spec PDFs · Topstar product-data PDFs · ENCY Efort/STEP · vendor web searches

### reach-payload-image (searched)

- **2026-12-17 · claude-subagent (claude-sonnet-5-5) · claude_n_reach-payload-image_20261217**: 25 pages, 0 new records, saturated no. 8 pictures filed (7 Daihen, 1 Rokae); most remaining L0 records have no maker page with the number or picture.
  Queries (1): see searched

### review (searched)

- **2026-12-15 · claude (claude-opus-5-5), arms conflict reviewer · claude_n_review-conflicts_20261215c**: 71 pages, 0 new records, saturated no. corrections for merge conflicts, review reviews/20261215c_conflicts.md
- **2026-12-15 · claude (claude-opus-5-5), arms joint-range reviewer · claude_n_review-jointrange_20261215d**: 11 pages, 0 new records, saturated no. joint range_deg half-range corrections, review reviews/20261215d_jointrange.md

### zfill-hobby (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_zfill-hobby_20261215**: 62 pages, 0 new records, saturated no. Fill run on 43 L0 hobby/open records. 11 records get reach (1 also mass). Hiwonder (9) and Yahboom SE/Pro/Ultra print no arm specs outside their Shopify stores; Braccio++, Moveo, Adeept, Vassar Navrim, ARX R5, Dobot CRH and Fashion Star FL do not publish reach or payload; unbranded kits untraceable.
  Queries (19): wiki.hiwonder.com (xArm AI, MaxArm, LeArm AI, ArmPi mini, miniArm, ArmPi Pro, LeRobot SO-ARM101) · yahboom.net study pages + sitemap (DOFBOT Pro, SE, Jetson Nano) · waveshare.com RoArm-M1 product page + wiki + detail images, robot-arm-for-pi, robot-arm-for-micro-bit, wiki SO-ARM100/101 (61 s pacing per robots.txt Crawl-delay 60) · dobot-robots.com CRH page · docs.pollen-robotics.com general specifications · pollen-robotics.com/reachy-2 · elephantrobotics.com myArm C650 · fashionstar.com.hk Star Arm 102 · wiki.dfrobot.com ROB0036 · adeept.com p0453, p0368 · docs.arduino.cc llms.txt + arduino/docs-content Braccio Carrier datasheet · bcn3d.com Moveo page · GitHub READMEs/URDFs: AngelLM/Thor, AngelLM/Thor-ROS, BCN3D-Moveo, poppy-ergo-jr, TheRobotStudio/SO-ARM100, jess-moss/koch-v1-1, AlexanderKoch-Koch/low_cost_robot, ARXroboticsX (R5, ARX_Model, R5 SDK PDF), Annin-Robotics/ar4-hmi · seeedstudio.com SO-ARM101 Pro, SO-ARM100 Pro, product PDF 100046482 · wiki.seeedstudio.com lerobot_so100m_new · vassarrobotics.com · arx-x.com · cnx-software.com DOFBOT article · web search: Hiwonder xArm AI / MaxArm / xArm 1S / ArmPi FPV specs, Yahboom DOFBOT specs, RoArm-M1, Dobot CR7HT/CR12HT reach, Reachy 2 arm length, Braccio++ datasheet, ARX R5, Vassar Navrim, WLKATA MiroMAX

### zfill-images (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_zfill-images_20261215**: 62 pages, 0 new records, saturated no. 19 of 75 filled with a picture checked by eye on contact sheets. Unitree G1-D reach not published on unitree.com (only a 0-2 m vertical working range of the whole robot). 10 Staubli skipped (Cloudflare). Remaining records: group shots or banners only, model not on the maker site, robots.txt or a refusing host (see blocked and leads).
  Queries (1): maker product pages for the 75 L0 arms of brief A1 (pictures; G1-D reach)

### zfill-l0c (searched)

- **2026-12-16 · claude-subagent (claude-sonnet-5-5) · claude_n_zfill-l0c_20261216**: 60 pages, 0 new records, saturated no. 11 pictures filed (10 Staubli via Staubli Japan's page on ipros, RealMan RM75-B via a reseller). Everything else checked is not published on the pages open to us; see leads.
  Queries (1): maker, national subsidiary and reseller pages for the L0 arms of brief A2

### zfill-mass-repeat (searched)

- **2026-12-16 · claude-subagent (claude-sonnet-5-5) · claude_n_zfill-mass-repeat_20261216**: 30 pages, 0 new records, saturated no. Fill pass only. Mass for 49 KUKA, 9 STEP, 2 Efort, 4 Kawasaki CL, RS013N, 1 Trossen; repeatability/axes for 10 Kawasaki and 2 Efort.
  Queries (5): KUKA catalogue table · Kawasaki CL/R/lineup · ENCY STEP/EFORT · Trossen · i2RT, Kinova, Unitree, Galaxea, JAKA, DUCO, Comau

### pictures (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-pictures_20261225**: 51 pages, 0 new records, saturated no. Pictures for records that had none, and more views for well known ones.

### marketplaces (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-hobby_20261215**: 3 pages, 0 new records, saturated no. AliExpress login wall, eBay 403, Alibaba captcha; unbranded records not filled.
  Queries (1): ARM-21N2 6DOF robot arm
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 35 pages, 0 new records, saturated no. reseller -> maker traces; new makers listed in leads
  Queries (1): 16 reseller catalogues (reseller_traces)
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_open-hobby_20261213**: 6 pages, 4 new records, saturated no. AliExpress/Amazon not directly fetchable; eBay/aggregator snippets only.
  Queries (3): AliExpress 6DOF aluminum arm · eBay 6DOF kit · robotshop/openelab/Amazon listings

### region-eu-small (searched)

- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-west_20261215**: 25 pages, 20 new records, saturated no. Kassow new KR1240/KR1824 added; Niryo NR2 added.
  Queries (6): igus.com /product/REBEL*, 0-REBEL-KID-00 · kassowrobots.com /products/* · productiverobotics.com ob7* · bcn3d.com Moveo · niryo.com Ned2/Ned3 Pro/NR2 · fruitcore-robotics.com
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 5 pages, 0 new records, saturated no. overlaps industrial-west
  Queries (3): igus ReBeL · Staubli · Mecademic
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_regional_20261213**: 0 pages, 26 new records, saturated no. Wandelbots (software only), Schunk, Robotnik, Haddington Dexter, Enabled Robotics: no usable specs. Korea/Taiwan/India/JP lines (Hiwin, Rainbow, Neuromeka, Hyundai, Kawasaki, Doosan, Addverb) added under this drop for lack of a better space.
  Queries (10): igus ReBeL · Niryo Ned2 · Mecademic Meca500 · Kassow KR · fruitcore HORST · Productive Robotics OB7 · Neura LARA · Staubli TX2 · Comau e.DO · Schunk/Haddington/Robotnik/Wandelbots

### industrial-cn (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 279 pages, 23 new records, saturated no. Efort: 83 arms still without an open maker page.
  Queries (1): Topstar, Siasun, HSR, Peitian, Chaifu, Turin, Inovance, Estun, Efort, ROKAE, STEP, Agilebot, RobotAnno tables and catalogues
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-sheets_20261225b**: 3 pages, 0 new records, saturated no. No open maker document found.
  Queries (1): GSK, Efort, Borunte, Leantec, AUCTECH, Estun
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-cnind_20261215**: 430 pages, 390 new records, saturated no. Whole current lineups read for Inovance, Borunte, Efort, Siasun, HSR, Peitian, STEP (STEP-brand only), Chaifu (no pictures: hotlink 403), Estun (list cards only: detail pages and images 502). Not done: ADTECH SCARA range under STEP, Chaifu ARC, Estun repeatability/mass, Inovance China-only models (JS list).
  Queries (2): sitemaps + product indexes: inovance.com/global (+2026 selection guide PDF), borunte.com, efort-overseas.com, efort.com.cn/en, en.estun.com lists, en.siasun.com, en.hsrobotics.cn, peitianrobot.com(.cn), stepelectric.com, chaifuglobal.com · AUBO/Siasun/Inovance model searches
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-cnind-a_20261215b**: 95 pages, 0 new records, saturated no. Estun en detail pages answered 200 this run; specs are only in spec-sheet pictures, typed by eye and flagged read_from_image. Efort blocked.
  Queries (4): en.estun.com list + detail pages · www.estun.com CN spec tables · peitianrobot.com list pages · efort hosts (blocked)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-cnind-b_20261215b**: 52 pages, 6 new records, saturated no. Chaifu fully filled (mass, dof, images). Siasun mass filled for 38/39 from maker PDFs. STEP mass blocked by the PDF CDN. New: 3 Chaifu, 3 Siasun catalogue models.
  Queries (4): chaifuglobal series pages · siasun catalogue PDFs · stepelectric product pages · borunte ProductDetails
- **2026-12-15 · claude (claude-opus-5-5), arms collector coordinator · claude_n_upkeep2-spotfix_20261215b**: 0 pages, 0 new records, saturated no. supersedes re-files for 3 spot-check reach corrections filed without supersedes
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 30 pages, 33 new records, saturated no. QJAR 22 via reseller table; RobotAnno 10; Topstar specs not public; Heavth/EVST are resellers
  Queries (4): robotanno.com Q/SJ · evsint.com QJAR table · heavth.com BR (Borunte relabels) · topstarmachine.com
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors2-new-industrial_20261215b**: 110 pages, 84 new records, saturated no. Agilebot 15, Turin 25, Topstar (SCARA + six-axis). GSK image-only specs left as lead; CODROID overlaps Estun ids (lead).
  Queries (6): sh-agilebot.com product pages · turinrobot.com product categories · topstarltd.com SCARA + six-axis · gsk.com.cn robots · codroid.ai · evsint.com
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 1 pages, 6 new records, saturated no. Borunte, Efort, Estun, Siasun not fetched this pass
  Queries (1): Inovance robot selection brochure 2026
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_regional_20261213**: 0 pages, 48 new records, saturated no. Page fetch was blocked network-wide; all numbers are from web-search result summaries (flag snippet_only). Turin, Ti5, Topstar, Szgh, Systemantics: nothing found.
  Queries (11): ESTUN ER series specs · Efort ER specs · Siasun SR/GCR specs · Inovance IR-R · Borunte BRTIRUS (EN+CN) · STEP SR/SA · HSR JR · Peitian · Chaifu/Turin (CN) · Lebai LM3 · Ti5/Topstar/Szgh/Addverb/Systemantics

### cobots-asia (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 95 pages, 0 new records, saturated no. AUBO spec data is closed to automated reads.
  Queries (1): Techman, Elite, DUCO, Han's, Rainbow, Hanwha, Hitbot, Realman, JAKA, Elephant
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 60 pages, 50 new records, saturated no. Tlibot is a new maker with 24 light models; no pictures, its picture host refuses.
  Queries (4): Huayan Elfin-Pro and Elfin-Ex · Tlibot TCB · Dobot CRS, CRAF, IP68 · FAIRINO humanoid arm
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-price_20261225**: 130 pages, 0 new records, saturated no. Prices only. Han's, DUCO, Siasun, AUBO heavy models, Hanwha, Rainbow, Agilebot, Turin: no price found.
  Queries (1): JAKA, Realman, Hitbot, Rokae, Elephant, Elite prices
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-joints_20261225b**: 120 pages, 0 new records, saturated no. Fills only. Torques come from the makers' robot model files; placeholder values were left out and listed as leads.
  Queries (1): AUBO, Elite, Rokae, JAKA, Dobot, FAIRINO, DUCO, Han's, Neuromeka, Hanwha, Lebai, UFACTORY, Realman
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-asia_20261215**: 40 pages, 33 new records, saturated no. Techman TM AI Cobot + S series complete; Neuromeka current US lineup + catalogue; cobot lines of the industrial makers above.
  Queries (7): tm-robot.com + TM spec catalogue · us.neuromeka.com · Kawasaki CL · Yaskawa HC · Hyundai HDC · Denso COBOTTA · Nachi CMZ
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-cncobot_20261215**: 95 pages, 76 new records, saturated no. 35 fill records for existing arms (re-read specs and/or pictures; new_fields counts re-read numbers + pictures on those). Not saturated: Elephant consumer line, Rokae ER, ARX lineup and Shopify-hosted stores (AgileX, Galaxea, Elephant shop, openelab) were rate-limited or JS-only.
  Queries (8): jaka.com sitemap · dobot-robots.com/products · rokae.com en products · lebai.ltd · frcobot.com FR series · flexiv.com/product/rizon · ufactory.cc · elephantrobotics.com/en/specifications/
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-cnind_20261215**: 90 pages, 43 new records, saturated no. AUBO, Elite and Han's (Huayan) current lineups added; variant lines (Pro/SE/Ex, F/Ex/ES, Elfin-Pro/Ex) noted on the base record, not split. Only these three makers were in this group's brief.
  Queries (4): aubo-robotics.cn product JSON (iS, G, E series) · eliterobots.com + elibot.com (CS, CSA, CSF, CSH, ES, LS) · huayan-robotics.net (Han's Robot: Elfin, S, Echo/HY) · aubo.co.th, grema3d.com, mechatronicsbh.com, machinetoolproducts.com for discontinued AUBO i / Elite EC
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-cobots-asia_20261215b**: 57 pages, 0 new records, saturated no. Fill pass only, no new records. DUCO masses from the online hardware manual; AUBO i7/i12 from the HQ i-series brochure; RobotAnno from spec images on maker pages. Realman and DUCO images blocked by robots.txt; Rokae by a 300 s crawl delay.
  Queries (1): maker product pages and manuals for the round-2 cobots-asia worklist (42 records) and 12 spot-check fixes
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 75 pages, 40 new records, saturated no. DUCO (16 new + 2 fills into Siasun ids), Hitbot 11, Hanwha 7, RobotAnno EA 3; DUCO BR arms lack pictures (Cloudflare on images)
  Queries (4): ducorobots.com/.cn product pages · hitbot.cc lineup · hanwharobotics.com cobot lineup · robotanno.com EA cobots
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 16 pages, 0 new records, saturated no. Dobot CR3/5/10/16, JAKA Zu 3/5/7/12/18, Elite EC66, UFactory xArm5/6/7/Lite6/850, TM5-900 conflicting; AUBO, Flexiv, Rokae, Han's, Nova not read.
  Queries (5): Dobot CR pages · JAKA Zu pages · Elite EC66 datasheet · UFactory pages · Techman TM5-900
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots_20261213**: 0 pages, 61 new records, saturated no. Same limitation. Han's, Agile Robots, Neura, Dobot CR20 missing or thin.
  Queries (8): 

### open-hobby (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 75 pages, 38 new records, saturated no. Robonine SO-ARM102, ElRobot, AIRA, Forte, TinyARM-7, EverydayVLA, Faze4, Dummy and others. Lynxmotion and Dorna still open.
  Queries (3): LeRobot third-party robots · GitHub robot arm projects · arXiv low-cost arms
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-price_20261225**: 15 pages, 0 new records, saturated no. Prices only.
  Queries (1): Hiwonder, Yahboom, Waveshare, PAROL6, Arctos prices
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-joints_20261225b**: 60 pages, 0 new records, saturated no. Fills only.
  Queries (1): Elephant Robotics, ROBOTIS, Waveshare, Niryo
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-hobby_20261215**: 70 pages, 20 new records, saturated no. Shopify stores (Hiwonder, Yahboom, WLKATA, Rotrics, Arduino, Source Robotics) rate-limited product pages all session; re-run from a workstation browser to fill Hiwonder/Yahboom specs.
  Queries (3): Waveshare/Hiwonder/Yahboom/WLKATA/Adeept/DFRobot/Seeed lineups via sitemaps · SO-101/Koch/PAROL6/Thor/OpenArm/Poppy READMEs · Arctos, Star Arm 102, reBot B601
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-shopify_20261215b**: 88 pages, 0 new records, saturated no. Gap fill + spot-check fixes only. Every Shopify store hit 429 (local_rate_limited) on its first product request: the IP-wide limit from round 1 had not cleared.
  Queries (1): maker docs/wikis first (Elephant gitbook, Hiwonder wiki, Yahboom study, Trossen docs, Galaxea guide), then one pass per Shopify store
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 4 pages, 0 new records, saturated no. Niryo docs and Dobot pages are JS-only shells; myCobot pages not read
  Queries (3): Waveshare RoArm pages · Elephant mechArm datasheet · SO-ARM100 GitHub
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_open-hobby_20261213**: 50 pages, 42 new records, saturated no. Most data from search summaries (maker sites not resolvable); price quality medium; many payload/reach unpublished.
  Queries (19): SO-101/SO-100 kits · Koch v1.1 · Elephant myCobot/mechArm/myPalletizer/myArm · uArm · Waveshare RoArm · Dobot · AR4 · Moveo · Thor · PAROL6 · OpenArm · OpenMANIPULATOR-X · Hiwonder · Yahboom · Rotrics · Braccio · WLKATA · Poppy Ergo Jr · Niryo
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_research_20261213**: 0 pages, 4 new records, saturated no. partial; Koch, Moveo, Thor, uArm etc. not searched
  Queries (4): OpenArm · AR4 · SO-101 · OpenManipulator-X

### humanoid-mobile (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 40 pages, 12 new records, saturated no. Fixed upper bodies only; anything on wheels is left to the robots library.
  Queries (2): fixed two-arm robots · humanoid arms sold alone
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-joints_20261225b**: 15 pages, 0 new records, saturated no. Fills only.
  Queries (1): Unitree H2-A, R1-A5, R1-A7, TianJi, Mercury, Realman
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-cncobot_20261215**: 18 pages, 17 new records, saturated no. 9 fill records for existing arms (re-read specs and/or pictures; new_fields counts re-read numbers + pictures on those). Not saturated: Elephant consumer line, Rokae ER, ARX lineup and Shopify-hosted stores (AgileX, Galaxea, Elephant shop, openelab) were rate-limited or JS-only.
  Queries (4): realman-robotics.com en products · unitree.com D1-T, D2, g1, G1-D, h1 · rokae AR arms · jaka K1
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoid-mobile_20261213**: 0 pages, 17 new records, saturated no. WebFetch failed on every host (DNS blocked), so every value comes from WebSearch result summaries only, flagged search_snippet_only; no joint tables, no actuator links made. Re-run with fetch access.
  Queries (10): 

### industrial-west (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 65 pages, 0 new records, saturated no. KUKA -C and MT variants and the LBR iico are not in the brochure.
  Queries (1): KUKA range brochure 03/2026, Comau pages, ABB data sheets, fruitcore
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 688 pages, 547 new records, saturated no. Mostly older and discontinued factory arms, with payload, reach, repeatability, weight and a picture from RoboDK. Names that looked like a renamed product on file were left out.
  Queries (1): RoboDK robot library, whole list
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-sheets_20261225b**: 250 pages, 117 new records, saturated no. KUKA palletizers of the KR C4 years still open.
  Queries (1): KUKA, ABB, Staubli, Comau catalogues and data sheets
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-arms_20261222**: 110 pages, 7 new records, saturated no. ABB joint ranges and speeds filled; 60-odd KUKA models still without joint data.
  Queries (1): ABB datasheets, KUKA ROS files
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-arms_20261222**: 25 pages, 32 new records, saturated no. KUKA joint data filled for 40 arms; the ceiling (C) versions and SCARA Z450 arms remain.
  Queries (2): KUKA axis data brochure · ABB datasheets
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-west_20261215**: 150 pages, 253 new records, saturated no. ABB full robot catalogue (articulated, SCARA, paint, palletizer; deltas skipped), KUKA all family pages (L1 only: KUKA Download Center is script-only), Comau all 48 pages. Not saturated: Stäubli HTML blocked (TX2-140/160, TX200 not covered), KUKA L2 fields missing.
  Queries (7): one.robotics.abb.com sitemap /en/robots/p/ + 57 ABB datasheets · kuka.com industrial-robots family pages (27) · comau.com robot-team pages (48) · staubli.com datasheet PDFs · fruitcore-robotics.com /en/horst* · unchainedrobotics.de robot pages (Mecademic, ABB, KUKA) · niryo.com /product/
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-kuka_20261215b**: 152 pages, 0 new records, saturated no. KUKA public data now complete for repeatability, dof, rated/max payload on every current worklist model via my.KUKA product pages; mass is login-gated except 3 records. KR 12 R750 Z600 and KR 20 Z450 / KR 60 SCARA pages give no repeatability.
  Queries (3): kuka.com family pages · kuka.com download-center API · my.kuka.com product sitemaps + product pages
- **2026-12-15 · claude (claude-opus-5-5), arms collector coordinator · claude_n_upkeep2-robodk_20261215b**: 66 pages, 0 new records, saturated no. Fallback pass for fields the maker hides (KUKA mass behind my.KUKA login, Kawasaki/Efort blocked). Third-party simulation library; every value flagged source:third_party_library. Records whose RoboDK reach/payload differs >5 % carry doubt flags or were skipped.
  Queries (1): robodk.com /robot/<brand>/<model> pages, one request per ~2 s
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-west_20261215b**: 45 pages, 0 new records, saturated no. Gap fill only. ABB LID repeatability from product-specification footnote; Stäubli still blocked (no pictures).
  Queries (3): one.robotics.abb.com product pages + search.abb.com datasheets/product specifications (19 PDFs) · comau.com robot-team pages · staubli.com (403)
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 13 pages, 3 new records, saturated no. datasheet pass; KUKA page lacks repeatability/mass; Comau not touched
  Queries (5): ABB IRB 1200/1100/2600 datasheets · KUKA KR AGILUS product page · Staubli TX2/TS2 datasheets · Mecademic Meca500 brochure · igus ReBeL product pages
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial_20261213**: 0 pages, 24 new records, saturated no. WebFetch blocked; search summaries only; far from exhausted
  Queries (6): ABB · KUKA · Staubli · Mecademic · Comau · igus

### industrial-jp-kr-tw (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 440 pages, 8 new records, saturated no. Every record with a readable maker source compared number by number.
  Queries (1): maker pages and catalogues of FANUC, Yaskawa, Epson, Nachi, Kawasaki, Hyundai, Mitsubishi, Daihen, IAI, Yamaha, Panasonic, Shibaura, Hiwin, Delta
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-sheets_20261225b**: 190 pages, 155 new records, saturated no. FANUC iA and iB before 2008, Motoman UP and SV arms still open.
  Queries (1): FANUC, Yaskawa, Mitsubishi, Daihen, Kawasaki catalogues and manuals
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-arms_20261222**: 150 pages, 33 new records, saturated no. FANUC Europe range complete against the sitemap.
  Queries (1): fanuc.eu sitemap, denso-wave, khi_robot
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-arms_20261222**: 9 pages, 5 new records, saturated no. 
  Queries (2): FANUC CR series · Kawasaki astorino
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-asia_20261215**: 900 pages, 490 new records, saturated no. Whole current lineups read for FANUC (US), Yaskawa (JP spec site + US extras), Kawasaki (US), Nachi (US), Epson (US), Hyundai, Denso (main families). Partial: Mitsubishi (RV-FR/RH-FRH only), Hiwin (RA605/RA610-GC), Delta (catalogue columns that map unambiguously). Not yet: Mitsubishi RV-CR/RH-CRH/ASSISTA, Hiwin SCARA, Delta newer R65/LA series, Nachi EZ/EC SCARA variants, Denso HM/XR.
  Queries (12): fanucamerica.com sitemap · e-mechatronics.com spec pages · motoman.com · kawasakirobotics.com + spec PDFs · nachirobotics.com · denso-wave.com · epson.com · shop1.us.mitsubishielectric.com + mitsubishielectric.com faspec · hd-hyundairobotics.com detail pages · hiwin.com / hiwin.tw · deltaww.com + Delta catalogue PDF · tm-robot.com
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-jp-a_20261215b**: 142 pages, 13 new records, saturated no. Nachi: every worklist record filled from maker PDFs; JP lineup diffed against registry. Kawasaki: blocked; 23 of 25 worklist records left.
  Queries (3): nachirobotics.com product pages + spec PDFs · nachi-fujikoshi.co.jp robot lineup + catalogues · kawasakirobotics.com (blocked)
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-jp-tw_20261215b**: 75 pages, 0 new records, saturated no. Fill pass only; no new models added. Yamaha and Shibaura publish series photos only.
  Queries (1): worklist jp-tw (84) + spot_jp-tw (16): maker pages, sitemaps, spec PDFs
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 60 pages, 67 new records, saturated no. Yamaha 42 SCARA + cobot (YA discontinued); Shibaura 24
  Queries (2): Yamaha YK-X per-model spec PDFs + cobot · shibaura-machine.co.jp TH/THL/THE/TV/TVL/TVM pages
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors2-new-industrial_20261215b**: 95 pages, 72 new records, saturated no. Daihen FD range complete (29) incl. 7-axis and cobots; Panasonic TS/TM/TL/LA/RS manipulators (11); IAI IXA + IXP SCARA (32, 3- and 4-axis). Not done: IAI old IX series, Janome (blocked), Daihen FD-S3 (catalogue only).
  Queries (5): daihen-robot.com sitemap + catalogue shares · connect.panasonic.com manipulator spec · iai-robot.co.jp scara series · nidec instruments robots · janome
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial-datasheets_20261213**: 11 pages, 3 new records, saturated no. Denso, Hiwin (404), Mitsubishi (403), Yaskawa GP7-GP25 (403/JS) not read; RS080N connection failed
  Queries (5): FANUC LR Mate/M-10/M-20 datasheets · Kawasaki RS007N/R-series brochure · Epson LS-B manual · Yaskawa GP50 page · Nachi R7709E
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_industrial_20261213**: 0 pages, 28 new records, saturated no. WebFetch blocked; search summaries only; far from exhausted
  Queries (10): FANUC · Yaskawa · Epson · Denso · Kawasaki · Mitsubishi · Nachi · Hiwin · Delta · Hyundai

### cobots-west (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-price_20261225**: 250 pages, 0 new records, saturated no. Prices only. No price found for KUKA iiwa 7, FANUC CR series, Comau, Brooks, Productive Robotics, Kassow KR1240 and KR1824.
  Queries (1): Techman, Universal Robots, Neura, igus, Agile Robots, KUKA iiwa prices
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-joints_20261225b**: 95 pages, 0 new records, saturated no. Fills only. KUKA and Franka figures sit behind closed downloads.
  Queries (1): Universal Robots, Kassow, Doosan, Rainbow, Brooks, Productive Robotics, Standard Bots, igus, Kinova, ABB, KUKA, Techman
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-arms_20261222**: 330 pages, 24 new records, saturated no. Prices and joint tables filled for most famous cobots. Kinova Gen2/Jaco joint data and Standard Bots joint data still missing.
  Queries (1): unchainedrobotics, vention, GitHub, maker datasheets
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-arms_20261222**: 30 pages, 0 new records, saturated no. Makers that sell by quotation still have no public price.
  Queries (1): UR, Neura, Flexiv, Kinova, Standard Bots
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-asia_20261215**: 48 pages, 15 new records, saturated no. Group asia makers only (FANUC CRX/CR, Doosan, Rainbow). All current Doosan and Rainbow cobot pages read; FANUC CRX food/paint variants folded into base records.
  Queries (3): fanucamerica.com CRX/CR pages · doosanrobotics.com + manual.doosanrobotics.com · rainbow-robotics.com products
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-west_20261215**: 45 pages, 28 new records, saturated no. UR full current list incl. CB5 and g-Series; ABB PoWa found via reseller then maker page; KUKA iisy L2 from reseller.
  Queries (6): universal-robots.com sitemap /products/ (+ CB5 pages) · one.robotics.abb.com GoFa, PoWa CRB 1910/1920, YuMi · kuka.com lbr-iisy, lbr-iiwa · neura-robotics.com /products/lara, /maira · comau.com MyCo pages · unchainedrobotics.de UR5e/UR10e/iisy
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep2-west_20261215b**: 40 pages, 0 new records, saturated no. Gap fill only; new_fields counted per record in the records list.
  Queries (9): neura-robotics.com LARA/MAiRA datasheets · kassowrobots.com · kinovarobotics.com · productiverobotics.com · manuals.brooks.com · hello-robot.com · barrett.com · pal-robotics.com · niryo.com
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors-new-makers_20261215**: 25 pages, 21 new records, saturated no. Standard Bots 3, Agile Robots 6, YARO 6, PreciseFlex 6; Dorna JS-only
  Queries (5): standardbots.com products · agile-robots.com Thor/Diana flyers · yardstick-robotics.com datasheet · manuals.brooks.com PreciseFlex datasheets · dorna.ai
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 14 pages, 1 new records, saturated no. UR3e/5e/10e/16e/20/30, Franka FR3, Kinova Gen3 x3, Doosan M/H/A series (8 incl. M0617 new) from maker pages; ABB, FANUC, KUKA not read (404 / JS / no connection).
  Queries (6): UR datasheets · UFactory store · Franka datasheet · Kinova Gen3 page · Doosan manual · Kassow home
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots_20261213**: 0 pages, 28 new records, saturated no. WebFetch unavailable; search snippets only; joint ranges, speeds, IP, power, controller not captured.
  Queries (8): 

### research (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 19 pages, 0 new records, saturated no. 
  Queries (1): HEBI, Discover Robotics, ROBOTIS, Quanser, Agile Robots, Brooks
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 170 pages, 44 new records, saturated no. New makers include Duatic, RT Corporation, LinkerBot, Foxtech, Box2AI, Synria, Almond, Ti5, Vstone, DLR, Proception.
  Queries (5): leader and follower arms · backdrivable and quasi-direct-drive arms · two-arm sets · seven-joint arms · DLR and KUKA light arms
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-price_20261225**: 60 pages, 0 new records, saturated no. Prices only. Barrett WAM, Quanser QArm, Flexiv Rizon and Kinova Gen2: no price found.
  Queries (1): HEBI, Trossen, Unitree, Franka, Kinova, Barrett prices
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-joints_20261225b**: 70 pages, 0 new records, saturated no. Fills only.
  Queries (1): HEBI, AgileX, i2RT, Galaxea, OpenArm, ARX, Barrett, RT Corporation, HighTorque, Unitree
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-arms_20261222**: 200 pages, 12 new records, saturated no. 
  Queries (1): maker stores, docs, GitHub
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-arms_20261222**: 14 pages, 0 new records, saturated no. 
  Queries (1): Barrett, ARX, SO-100, Franka, Galaxea
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-cncobot_20261215**: 22 pages, 11 new records, saturated no. 13 fill records for existing arms (re-read specs and/or pictures; new_fields counts re-read numbers + pictures on those). Not saturated: Elephant consumer line, Rokae ER, ARX lineup and Shopify-hosted stores (AgileX, Galaxea, Elephant shop, openelab) were rate-limited or JS-only.
  Queries (5): docs.trossenrobotics.com specs · roboticscenter.ai ARX · userguide-galaxea A1 · unitree.com R1-7a, z1 · dobot VEGA 7
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_upkeep-west_20261215**: 20 pages, 1 new records, saturated no. Gen2 Kinova, Sawyer discontinued; TIAGo Pro arm reach not published.
  Queries (7): barrett.com/wam · kinovarobotics.com /product/* · franka.de products-overview · pal-robotics.com tiago, tiago-pro · pollen-robotics.com/reachy-2 · hello-robot.com/stretch-4 + Stretch 3 docs · websearch Rethink Sawyer
- **2026-12-15 · claude-subagent (claude-opus-5-5) · claude_n_vendors2-new-research_20261215b**: 38 pages, 28 new records, saturated no. new makers HEBI (15), HighTorque (1), Discover Robotics (2), i2RT (6), TianJi (2), Quanser (1), LimX (1); i2RT and TianJi values via a US distributor (maker sites refuse or none found)
  Queries (10): HEBI arm kit datasheets · Panthera-HT · AIRBOT Play/P7 · i2RT YAM family · TianJi MARVIN · Quanser QArm · LimX TRON 2 · Dorna · TRLC DK1 · Makerfabs
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_cobots-datasheets_20261213**: 8 pages, 0 new records, saturated no. PiPER full spec from user manual plus store price; Z1 Air/Pro spec table with joints; ARX, Galaxea not reached.
  Queries (5): AgileX PiPER manual and store · Trossen WidowX AI / ViperX · Unitree Z1 · Franka · Kinova
- **2026-12-13 · claude-subagent (claude-sonnet-5-5) · claude_n_research_20261213**: 0 pages, 36 new records, saturated no. Page fetch unavailable; summaries only. Needs a rerun with working WebFetch to confirm every number.
  Queries (1): 22 web searches, see searched

