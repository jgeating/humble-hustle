# What has been searched for robot grippers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

22 drops · 8 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | not searched | 0 | – | – | 0 | 0 | 0 | – |
| makers-cobot | searched | 1 | chatgpt | 2026-12-18 | 43 | 6 | 41 | no |
| makers-asia | searched | 1 | chatgpt | 2026-12-18 | 60 | 11 | 95 | no |
| open-designs | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-22 | 14 | 7 | 10 | no |
| shops | searched | 1 | chatgpt | 2026-12-18 | 8 | 7 | 4 | no |
| pictures | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 10 | 0 | 0 | no |
| makers-industrial | searched | 3 | chatgpt, claude-subagent (claude-opus-5-6) | 2026-12-25 | 585 | 24 | 259 | no |
| hands | searched | 14 | claude-subagent (claude-opus-5-6), gemini (spare compute) | 2026-12-25 | 3955 | 71 | 519 | no |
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
| active8robots.com | (AR10 hand): no answer | 2026-12-25 | 1 |
| agibot.com | product pages of OmniHand O12 and OmniHand 3 Ultra-M, and the PDF of August 2026: 404 | 2026-12-24, 2026-12-25 | 3 |
| aibangbots.com | no answer | 2026-12-25 | 1 |
| aifitlab.com | 429, host stopped; prices come from its listing page read earlier | 2026-12-22 | 2 |
| aiwiki.ai | 429 | 2026-12-22 | 1 |
| altbionics.com | 403 | 2026-12-23 | 1 |
| api.github.com | 403, hourly limit reached; stopped, model files already listed were read as raw files | 2026-12-25 | 1 |
| assets.robotiq.com | no answer; the same manuals were read on blog.robotiq.com | 2026-12-18, 2026-12-22 | 2 |
| automate.org | 403 | 2026-12-22 | 1 |
| autonews.gasgoo.com | 403 | 2026-12-22, 2026-12-23 | 2 |
| barrett.com | 404; only logo image found | 2026-12-21 | 1 |
| basenor.com | 403 | 2026-12-25 | 1 |
| bionitlabs.com | no answer | 2026-12-24 | 1 |
| ces.tech | (Mark 7D award page): 404 | 2026-12-25 | 1 |
| changingtek.com | no answer | 2026-12-23 | 1 |
| clearpathrobotics.com | closed to automated readers by robots.txt | 2026-12-25 | 1 |
| contactile.com | no answer | 2026-12-24 | 1 |
| cryptobriefing.com | HTTP 403 | 2026-12-22 | 1 |
| daimonrobotics.com | no answer | 2026-12-22 | 1 |
| datasheets.globalspec.com | 403 | 2026-12-24 | 1 |
| dh-robotics.com | 403 to automated fetch | 2026-12-18, 2026-12-21 | 2 |
| difesa.it | (Mia Hand brochure): no answer | 2026-12-25 | 1 |
| digitaltrends.com | robots.txt closes the site to our reader | 2026-12-25 | 1 |
| digtaitechwarehouse.com | 403 | 2026-12-18 | 1 |
| dobot-robots.com | no answer | 2026-12-25 | 1 |
| docs.fetchrobotics.com | no answer | 2026-12-23 | 1 |
| docs.galaxea-ai.com | 503; the older user guide on github.io opened | 2026-12-23 | 1 |
| docs.rs-online.com | 403 | 2026-12-18 | 1 |
| electronics360.globalspec.com | 403 | 2026-12-22 | 1 |
| en.dh-robotics.com | 403 | 2026-12-23 | 1 |
| en.inspire-robots.com | RH56 series user manual of 2024: 404 | 2026-12-25 | 1 |
| epaper.cena.com.cn | no answer | 2026-12-24 | 1 |
| eweek.com | 403 | 2026-12-22 | 1 |
| export.arxiv.org | 429 | 2026-12-25 | 1 |
| festo.com | refused or silent in earlier rounds, not opened again | 2026-12-18, 2026-12-25 | 3 |
| fftai.com | 404, hand pages removed | 2026-12-22 | 1 |
| galaxea-dynamics.com | 403 | 2026-12-25 | 1 |
| geeky-gadgets.com | HTTP 403 | 2026-12-22 | 1 |
| gimatic.com | robots.txt closes the site to our reader; the Gimatic sheet on thepneumaticstore.com was read instead | 2026-12-25 | 1 |
| gimatic.s3.eu-central-1.amazonaws.com | 403 | 2026-12-18 | 1 |
| global.agilex.ai | 429 | 2026-12-24 | 1 |
| global.honda | opened, but the host had refused before and should not have been asked again; nothing from it was used | 2026-12-23, 2026-12-24 | 2 |
| globaldronehq.com | 403 | 2026-12-25 | 2 |
| gotokepler.com | empty without a browser | 2026-12-25 | 1 |
| hackster.io | (article on the myGripper F100): 403 | 2026-12-23 | 1 |
| hardware-x.com | 403 | 2026-12-25 | 1 |
| hiwonder.com | 429 | 2026-12-18 | 1 |
| humanoid.guide | 404 | 2026-12-24 | 1 |
| humanoidroboticstechnology.com | HTTP 403 | 2026-12-22 | 1 |
| i2rt.com | 403 | 2026-12-24 | 1 |
| ia.omron.com | 403 | 2026-12-18 | 1 |
| iawpcontupl.s3.us-west-2.amazonaws.com | 403 | 2026-12-18 | 1 |
| iit.it | (Hannes page): 500 | 2026-12-25 | 1 |
| img.ne-time.cn | pictures did not answer | 2026-12-24 | 1 |
| industrial-production.de | (SCHUNK SIH article): closed to automated readers by robots.txt | 2026-12-25 | 1 |
| inelectronics.co.uk | 409 | 2026-12-25 | 1 |
| inspire-robots.store | 429, host stopped | 2026-12-24 | 1 |
| ip.festo-didactic.com | ip.festo-didactic.com: 403 on the component folder | 2026-12-25 | 1 |
| kickstarter.com | 403 | 2026-12-23 | 1 |
| knoxlabs.com | 429. Three more pages of that store (RH8D, RH8D with force sensors, GAOSHAN S1) were fetched by the same batch before it was stopped; nothin | 2026-12-22 | 3 |
| linkerbot.cn | no product text or photos in static HTML | 2026-12-21 | 1 |
| linkerbot.us | 403 | 2026-12-24 | 1 |
| m.leiphone.com | 502 | 2026-12-25 | 1 |
| machinery.co.uk | 403 | 2026-12-24 | 1 |
| magiclabglobal.com | no answer | 2026-12-23 | 1 |
| mand.ro | no answer | 2026-12-23 | 1 |
| manualslib.com | 403 | 2026-12-25 | 2 |
| maxongroup.com | (ALLEX article): 403 | 2026-12-24 | 1 |
| media-pim.rubix.com | 403 | 2026-12-18 | 1 |
| motion.com | www.motion.com: 403 | 2026-12-25 | 1 |
| nature.com | 503 | 2026-12-25 | 1 |
| ncbi.nlm.nih.gov | page empty without a browser | 2026-12-25 | 1 |
| onrobot.com | onrobot.com: 403 on picture files, after a request with a shortened address of ours; pages open | 2026-12-25 | 1 |
| open-bionics.com | no answer | 2026-12-25 | 1 |
| openelab.io | 429, host stopped | 2026-12-24 | 1 |
| oymotion.github.io | 404 | 2026-12-25 | 1 |
| pal-robotics.com | (Hey5 hand),   404 | 2026-12-25 | 1 |
| pdf.directindustry.com | 403 | 2026-12-25 | 1 |
| persona.ai | 404 | 2026-12-25 | 1 |
| pmc.ncbi.nlm.nih.gov | robot check; the same X-Limb paper opened at journals.plos.org | 2026-12-25 | 2 |
| prensilia.com | no answer | 2026-12-24 | 1 |
| printables.com | 403 | 2026-12-25 | 1 |
| publications.ri.cmu.edu | (Shaw thesis on the LEAP hands): file over the 40 MB limit set for one download, not read | 2026-12-25 | 1 |
| rcdrone.top | (product page of the Inspire EG2-4C2): 403 to the page reader; the listing file had opened before | 2026-12-23 | 1 |
| robomechjournal.springeropen.com | (Toyota HSR paper): 503 | 2026-12-25 | 1 |
| robotcub.org | 503 | 2026-12-25 | 1 |
| roboticscenter.ai | 429, host stopped (its product pages had opened earlier the same day) | 2026-12-24 | 1 |
| roboticstomorrow.com | 503 | 2026-12-23 | 1 |
| robotis.us | 429 when re-opened by the checker; the price was compared only with the page copy saved by the researcher | 2026-12-22, 2026-12-24 | 2 |
| robotnanohand.com | 403 | 2026-12-23, 2026-12-25 | 2 |
| robotshop.com | (Linker Hand O30 and L10 manuals, XHAND1 manual): refused in an earlier round, not opened | 2026-12-18, 2026-12-22, 2026-12-25 | 4 |
| robotstoreus.com | 525 | 2026-12-25 | 1 |
| sarcomeredynamics.com | empty without a browser | 2026-12-23, 2026-12-25 | 2 |
| scan.co.uk | 403 | 2026-12-22 | 1 |
| schmalz.com | login required for store pricing, product specifications public | 2026-12-18 | 1 |
| scic-robot.com | scic-robot.com: no answer | 2026-12-25 | 1 |
| scmp.com | HTTP 403 | 2026-12-22 | 1 |
| sdk.rethinkrobotics.com | (Baxter gripper): no answer | 2026-12-25 | 1 |
| seeedstudio.com | 403 | 2026-12-22 | 1 |
| sharpa.com | 403 | 2026-12-24 | 1 |
| shop.elephantrobotics.com | 429 | 2026-12-18 | 1 |
| shop.tetheria.ai | 429 | 2026-12-24 | 1 |
| shop.wowrobo.com | 429 | 2026-12-24 | 1 |
| smcpneumatics.com | www.smcpneumatics.com: 403 | 2026-12-25 | 1 |
| smcusa.com | GPTBot disallowed, stopped at robots.txt | 2026-12-18 | 1 |
| smcworld.com | GPTBot disallowed, stopped at robots.txt | 2026-12-18 | 1 |
| sourcing.hktdc.com | 403 | 2026-12-22 | 1 |
| spectrum.ieee.org | (Valkyrie article): closed to automated readers by robots.txt | 2026-12-25 | 1 |
| stella-robot.com | 206, only a page saying too many visitors | 2026-12-25 | 2 |
| store.agibot.com | 403 | 2026-12-24 | 1 |
| store.clearpathrobotics.com | 429 | 2026-12-22 | 1 |
| store.leadshine.com | 429, host stopped | 2026-12-24 | 1 |
| technode.global | 403 | 2026-12-22 | 1 |
| techxplore.com | (Hannes article): closed to automated readers by robots.txt | 2026-12-25 | 1 |
| tetheria.github.io | 404 | 2026-12-25 | 1 |
| thepneumaticstore.com | HTTP 409 for this listing | 2026-12-18 | 1 |
| therobotreport.com | HTTP 403 | 2026-12-22 | 1 |
| thinkbotsolutions.com | 429 | 2026-12-18 | 1 |
| typeset.io | 403 (paper on the SCHUNK SVH) | 2026-12-24 | 1 |
| uk.rs-online.com | 403 | 2026-12-18 | 1 |
| waveshare.com | ChatGPT-User disallowed | 2026-12-18 | 1 |
| weiss-robotics.com | 403 for one product picture, not asked again | 2026-12-25 | 1 |
| wevolver-project-images.s3.amazonaws.com | picture files refused | 2026-12-22 | 1 |
| x2-aimdk.agibot.com | and  OmniHand manuals: 404 | 2026-12-25 | 1 |
| xpeng.com | 404 | 2026-12-22 | 1 |
| xynova.com | no answer | 2026-12-25 | 1 |
| yqbionics.com | no answer | 2026-12-23 | 1 |
| zhuanlan.zhihu.com | 403 | 2026-12-25 | 1 |
| zimmer-group.com | www.zimmer-group.com: browser check (202) on picture files, pages open | 2026-12-18, 2026-12-25 | 2 |
| zoro.com | www.zoro.com: 403 | 2026-12-25 | 1 |
| zwhand.com | 403 in round one, not opened again | 2026-12-22 | 2 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| sandbox shell network proxy returns 403 | Sandbox shell network proxy returns 403 on direct HTTP/curl fetches; all research performed via web search. | 2026-12-24 | 1 |

## How far each space went

### makers-cobot (searched)

- **2026-12-18 · chatgpt · chatgpt_n_makers-cobot_20261217**: 43 pages, 41 new records, saturated no. Robotiq, OnRobot and Weiss servo-electric product ranges. Heavier tooling excluded. Force values use the upper operating setting when the maker specifies an adjustable grip range. No distinct transient peak inferred. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (6): robotiq.com/sitemap.xml — adaptive, physical AI and vacuum grippers · site:robotiq.com gripper 2F-85 Hand-E specifications force stroke closing time manual technical · site:robotiq.com grippers Hand-E C50 EPick PowerPick airpick weight specifications gripper · site:robotiq.com Hand-E 2F gripper manual technical specifications force payload · onrobot.com/sitemap.xml — English mechanical, soft, adhesive, magnetic and vacuum grippers and linked datasheets · weiss-robotics.com/sitemap.xml — servo-electric series, full stroke and force-fit loads

### makers-asia (searched)

- **2026-12-18 · chatgpt · chatgpt_n_makers-asia_20261217**: 60 pages, 95 new records, saturated no. IAI specification chart and ELECYLINDER catalog plus DH-Robotics catalog hosted by ZTEC. Per-jaw forces remain in notes. Zero store prices excluded. Additional series and commercial checks remain. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (11): site:intelligentactuator.com gripper lineup pdf gripping force stroke weight gripper IAI chart filetype:pdf · site:intelligentactuator.com RCP6-GRT7B 150 300 gripping force 40 80 lead gripper speed · IAI America catalog and model sitemaps — GRS, RCD, RCP2, RCP2CR, RCP2W, RCP4, RCP6, RTCK rotary chucks, EC-GRB · site:smcusa.com electric gripper LEHZ LEHF LEHS gripper stroke filetype:pdf · DH-Robotics AG-95 PGC-50-35 gripper Add to Cart price industrial USA gripper specs · DH-Robotics PGE PGI gripper stroke weight price buy grippers robot store USA · PGE-2-12 PGE-50-40 weight DH gripping force repeatability · RGIC-35-12 RGI-100-30 DH robotics pdf · Aurotek DH-PGE and DH-RGI-RGIC specifications · ZTEC store sitemap — DH-Robotics PGE, PGSE, PGI, RGD, RGI, RGIC, CG and linked EN-2024.03 catalog · Fairino USA store sitemap — AG, PGC, PGE, RGI, RGIC, DH-3

### open-designs (searched)

- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-grippers_20261222**: 14 pages, 10 new records, saturated no. Named designs only; GitHub and papers not swept.
  Queries (7): leaphand.com · ruka-hand.github.io · orcahand.com · TetherIA aero-hand-open on GitHub · TheRobotStudio V1.0-Dexhand on GitHub · inmoov.fr · ROBOTIS HX Friends

### shops (searched)

- **2026-12-18 · chatgpt · chatgpt_n_shops_20261217**: 8 pages, 4 new records, saturated no. One Pololu and three ServoCity kits. The Sub-Micro needs a separate servo. Public cart listings do not demonstrate private checkout eligibility. Other shop hosts blocked access. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (7): buy Robotiq 2F-85 2F-140 Hand-E grippers price add to cart USD gripper kit USA · site:shop.elephantrobotics.com products gripper mycobot adaptive pro parallel electric gripper price · site:pololu.com product gripper micro gripper servo price robot gripper kit · site:servocity.com gripper kit servo gripper parallel weight $ · ServoCity Gripper Kits category and specifications · Hiwonder product sitemap — mechanical gripper and servo kits · goBILDA product sitemap — claw and gripper kits

### pictures (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-pictures_20261225**: 10 pages, 0 new records, saturated no. Pictures for records that had none, and more views for well known ones.

### makers-industrial (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 330 pages, 48 new records, saturated no. A check of the products on file against makers' pages: 313 of 320 confirmed, 7 left open. Page count approximate.
  Queries (1): see searched
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-verify_20261225b**: 55 pages, 0 new records, saturated no. 46 SCHUNK versions, 3 Gimatic, 1 Weiss, 1 DH-Robotics and 1 Robotiq gripper compared: all figures agree. Four stay open: ADH-5-6 (a hand), PGEA-2-10, Gimatic MPCF3270 and the Galbot gripper.
  Queries (1): see searched
- **2026-12-18 · chatgpt · chatgpt_n_makers-industrial_20261217**: 200 pages, 211 new records, saturated no. Compact electric, angular, pneumatic and vacuum families. SCHUNK coverage includes the first displayed variant lists, not all pages. Skipped discontinued models, heavy tools and vacuum configurations with no comparable mass or electrical data. Pages count distinct cited documents and selected follow-up pages, excluding search results and sitemaps.
  Queries (22): schunk.com US English series sitemaps and Variants tables — EGP, Co-act EGP-C, EGH, EGK, EGU, PGN-plus-E, EGL, EGI, EGN, EZN, EZU, MPG-plus, MPZ, GMP, KTG, PWG-plus · site:schunk.com/us/en EGP 25 40 EGP 50 gripper force per jaw closing time filetype:pdf · site:schunk.com EGP gripper series data table 25 40 50 64 pdf gripper closing time · SCHUNK EGP 25 40 50 64 catalog pdf closing time kg EGP IO link technical data pdf · SCHUNK EGP pdf series catalog technical data EGP 25 40 50 64 pdf · www.zimmer-group.com/en-us/sitemap.xml — handling technology and electric grippers · GEP2006 GEP2010 gripping force closing time Zimmer gripper mass pdf · GEP2006IL-00-A Zimmer price weight closing time · Zimmer Group Benelux GEP2000 and GEP5000 series sheets · gimatic.com English electric gripper series — MPBM, MPLM, MPPM, MPXM, MPTM, MPLF, MPCF · MPPM1606 Gimatic 67 N closing force filetype:pdf · MPLM1630 63 N Gimatic closing force gripper pdf · MPXM1612 closing force N 68 Gimatic pdf · thepneumaticstore.com — exact Gimatic part numbers and linked catalogs · weiss-robotics.com — RPG and ZPG pneumatic series manuals · Festo small parallel gripper HGPT DHPS price product closing time weight · SMC MHZ2 gripper bore weight effective gripping force opening stroke site:rs-online.com filetype:pdf · MHZ2-10D MHZ2-16D opening closing stroke weight force PDF · Festo DHPS gripper open close time weight gripping force product data sheet pdf · www.schmalz.com/en-us/sitemap.xml — ECBPi and ECBPMi handling sets · www.piab.com US sitemap — piCOBOT, piCOBOT L and Electric · Fairino USA vacuum gripper sets by Schmalz part number

### hands (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-checked_20261225**: 25 pages, 2 new records, saturated no. Checks of eleven hands. The figures on file for the ADH-5-6 belonged to the DH-5-6 and are withdrawn.
  Queries (1): see searched
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-fill_20261225**: 628 pages, 0 new records, saturated no. Gap filling only. Supply ranges such as 24 to 60 V were left empty, as before. A drive the maker calls self-locking is filed as not backdrivable. Nothing found on backdrive for Allegro, LEAP, Sharpa, Tesollo, ORCA, Franka Hand or Weiss WSG. Few prices exist beyond those on file: most makers quote on request.
  Queries (1): see searched
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-new_20261225**: 330 pages, 148 new records, saturated no. Page count approximate. About half of the new products are published research hands and grippers, which come with figures but are not sold. 24 hands rest mainly on one catalogue (humanoid.guide): their weight, joints and lift are flagged, its round-number prices were left out, and its degrees of freedom are filed as joints because it does not say how many are driven. Chinese hands of 2026 seen only in press round-ups have few figures. Searches on arXiv for new hands were still giving a few new designs per query at the end; commercial hands were close to exhausted.
  Queries (1): see searched
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-new_20261225b**: 900 pages, 98 new records, saturated no. Page count approximate. Most new products are published research hands and grippers of 2018 to 2026; few are sold. Paper titles were screened by keyword, so designs whose title names only a method were missed. Five research prostheses rest on the comparison table of another paper and are flagged. Forces are given as each source measured them: fingertip push, whole grip or pull-out, and each is flagged when it is not a whole-hand squeeze.
  Queries (1): see searched
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-verify_20261225b**: 150 pages, 5 new records, saturated no. The hands left open are known from one catalogue or from press reports only; no maker sheet was found for them. Searches for new commercial hands returned only hands already on file. arXiv still gave a few designs not on file.
  Queries (1): see searched
- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zzy-hands-2_20261224**: 430 pages, 18 new records, saturated no. 18 new hands and 25 filled values, 5 missing pictures; page count approximate. No iREX, Humanoids 2026 or new Shopify hand was found; most stores answered 429 or 403. Many 2026 hands appear only in press reports, so the makers' own figures still need checking. No new price, closing time or weight was found for hands on file: makers give cycles per second or finger speed, which were not converted. Hands with touch sensing only as an option were left empty.
  Queries (1): see searched
- **2026-12-24 · claude-subagent (claude-opus-5-6) · claude_n_zz-hand-force_20261224**: 230 pages, 0 new records, saturated no. Gap filling only, page count approximate. Tesollo's hardware manuals give a force for all six of its hands; papers give a force for RUKA, LEAP, Allegro V4, InMoov and ISyHand. A finger load of 10 N for Shadow and SCHUNK SVH in the DexHand 021 paper was checked and left out: it is a load, not a force. No newton figure was found for the newer Allegro hands, LEAP v2, qb SoftHand, ORCA v2.1, Dex3-1, Dex5-S, UMI, the Stretch and Kinova Gen3 lite grippers, or the hands of Tesla, Figure, XPENG, Apptronik and Boston Dynamics. OnRobot gives only the force of the SG spindle, not of the fingers. Robotiq, ROBOTIS, Weiss, UFACTORY and Contactile give a closing speed, not a closing time; it was not converted.
  Queries (1): see searched
- **2026-12-24 · gemini (spare compute) · gemini_n_spare_20261224_1057**: 205 pages, 1 new records, saturated no. Gap fills and product images across 61 existing in-scope grippers/hands plus 1 new open-source hand (ETH Zurich ORCA Hand v1).
  Queries (1): see searched
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-hands_20261223**: 241 pages, 56 new records, saturated no. New hands of 2025 and 2026 and published research hands. The hands of Tesla, Figure, Apptronik, XPENG and Boston Dynamics still have no published weight or force.
  Queries (1): see searched
- **2026-12-23 · claude-subagent (claude-opus-5-6) · claude_n_zz-learning-grippers_20261223**: 190 pages, 72 new records, saturated no. Learning-lab parallel, adaptive and two- or three-finger grippers. Page count is approximate. New ranges: ChangingTek, DH-Robotics PGEA, PGIA and PGHL, Inspire EG2, tactile grippers and published research designs. Not reached: Fetch, Toyota HSR, Rainbow RB-Y1, ARX and AgiBot beyond what is on file.
  Queries (1): see searched
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-grippers_20261222**: 306 pages, 98 new records, saturated no. Famous makers' whole current ranges from their own pages; smaller makers through one authorised distributor. Not saturated: ZWHAND, Fourier, XPeng, UBTECH and Galbot remain.
  Queries (58): sharpa.com · wuji.tech and docs.wuji.tech · shadowrobot.com · psyonic.io · allegrohand.com · en.inspire-robots.com · linkerbot.cn · unitree.com hand pages · agilink-ai.com · brainco.tech · paxini.com and mall.paxini.com · robotera.com · dex-robot.com · tesollo.com · 1x.tech · figure.ai · bostondynamics.com · proception.ai · mimicrobotics.com · agile-robots.com · clonerobotics.com · sanctuary.ai · barrett.com · qbrobotics.com · orcahand.com · leaphand.com (v1, v2, v2-adv) · ruka-hand.github.io · docs.robotis.com, robotis.us · dexmate.com · docs.trossenrobotics.com · docs.pollen-robotics.com · franka.de · roboticscenter.ai store (sitemap and about 110 product pages) · Tesla Optimus V3 hand specifications · Figure 03 hand specifications · 1X NEO hand 25 degrees of freedom · Boston Dynamics GR2 and GR3 gripper · Proception ProHand specifications · new dexterous hands 2026 · ROBOTERA XHAND 1 Pro-U specifications · ROBOTIS HX5-D20 specifications · TetherIA Aero Hand Open specifications · Kinova Gen3 lite, KG-2, KG-3 gripper specifications · Clone Robotics hand specifications · OYMotion ROHand parameters · Xynova Flex 1, ZWHAND, Galbot hands · Daimon DM-Hand1 specifications · Genesis AI hand · Tesla Optimus 22 degrees of freedom hand 2024 · Figure 02 hand 16 degrees of freedom · XPeng IRON, Apollo, Digit, Fourier FDH-6 hands · Franka Hand product manual · SCHUNK SVH datasheet · Meta Digit Plexus, Amazon research hand · ZWHAND B17 A17 specifications · Trossen WidowX AI, ARX X5, UMI gripper opening and force · Daimon, XPeng, Galbot, UBTECH official hands · robot hand start-ups raising over 100 million dollars 2026
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-grippers_20261222**: 75 pages, 21 new records, saturated no. Second round on the checker's list of missing famous makers and models.
  Queries (1): see searched
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_round3-hands-a_20261222**: 95 pages, 0 new records, saturated no. Third round: second check of 30 records and gap filling for half of the makers.
  Queries (1): see searched
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_round3-hands-b_20261222**: 150 pages, 0 new records, saturated no. Second check and gap filling only, no new products.
  Queries (1): see searched

