# What has been searched for robot data collection devices

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

14 drops · 9 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| pictures and rate for records with none | searched | 1 | claude (spare compute) | 2026-12-27 | 12 | 0 | 0 | no |
| pictures | searched | 1 | claude-subagent (claude-opus-5-6) | 2026-12-25 | 8 | 0 | 0 | no |
| shops | searched | 2 | claude-subagent (claude-opus-5-6), gemini | 2026-12-25 | 87 | 4 | 23 | no |
| makers-asia | searched | 4 | claude-subagent (claude-opus-5-6), gemini, library@chatgpt (GPT-6) | 2026-12-25 | 72 | 11 | 24 | no |
| handheld | searched | 6 | claude-subagent (claude-opus-5-6), gemini (antigravity), library@chatgpt (GPT-6) | 2026-12-25 | 229 | 17 | 94 | no |
| leader-arms | searched | 6 | claude-subagent (claude-opus-5-6), gemini (antigravity), library@chatgpt (GPT-6) | 2026-12-25 | 163 | 19 | 76 | no |
| wearables | searched | 6 | claude-subagent (claude-opus-5-6), gemini, library@chatgpt (GPT-6) | 2026-12-25 | 241 | 22 | 104 | no |
| vr-mocap | searched | 6 | claude-subagent (claude-opus-5-6), gemini, library@chatgpt (GPT-6) | 2026-12-25 | 220 | 20 | 148 | no |
| open-designs | searched | 5 | claude-subagent (claude-opus-5-6), gemini, library@chatgpt (GPT-6) | 2026-12-25 | 204 | 7 | 17 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| 3Dconnexion | 2026-12-22 | 0 | partial | bechtle.com | current range through distributors | claude-subagent (claude-opus-5-6) |
| Fourier | 2026-12-22 | 0 | partial | support.fftai.com | GR-3 exoskeleton guide and pictures | claude-subagent (claude-opus-5-6) |
| OptiTrack | 2026-12-22 | 0 | partial | est-kl.com | whole range through distributors | claude-subagent (claude-opus-5-6) |
| 3D Systems | 2026-12-22 | 0 | done | 3dsystems.com | product pages | claude-subagent (claude-opus-5-6) |
| bHaptics | 2026-12-22 | 0 | done | bhaptics.com | product pages | claude-subagent (claude-opus-5-6) |
| Daimon Robotics | 2026-12-22 | 0 | done | dmrobot.com | product pages | claude-subagent (claude-opus-5-6) |
| Force Dimension | 2026-12-22 | 0 | done | forcedimension.com | product pages | claude-subagent (claude-opus-5-6) |
| GenRobot | 2026-12-22 | 0 | done | genrobot.ai | product pages | claude-subagent (claude-opus-5-6) |
| Haption | 2026-12-22 | 0 | done | haption.com | product pages | claude-subagent (claude-opus-5-6) |
| LinkerBot | 2026-12-22 | 0 | done | linkerbot.cn | four gloves with full tables | claude-subagent (claude-opus-5-6) |
| Mimetik | 2026-12-22 | 0 | done | mimetik.com | product pages | claude-subagent (claude-opus-5-6) |
| NOKOV | 2026-12-22 | 0 | done | en.nokov.com | product pages | claude-subagent (claude-opus-5-6) |
| Orbbec | 2026-12-22 | 0 | done | orbbec.com | product pages | claude-subagent (claude-opus-5-6) |
| PaXini | 2026-12-22 | 0 | done | paxini.com | product pages | claude-subagent (claude-opus-5-6) |
| PhaseSpace | 2026-12-22 | 0 | done | phasespace.com | product pages | claude-subagent (claude-opus-5-6) |
| Qualisys | 2026-12-22 | 0 | done | qualisys.com | Arqus, Miqus and Miqus Hybrid | claude-subagent (claude-opus-5-6) |
| Robotics Center | 2026-12-22 | 0 | done | roboticscenter.ai | product pages | claude-subagent (claude-opus-5-6) |
| Ropedia | 2026-12-22 | 0 | done | ropedia.com | product pages | claude-subagent (claude-opus-5-6) |
| Sunday Robotics | 2026-12-22 | 0 | done | sunday.ai | product pages | claude-subagent (claude-opus-5-6) |
| Ultraleap | 2026-12-22 | 0 | done | ultraleap.com | product pages | claude-subagent (claude-opus-5-6) |
| Vicon | 2026-12-22 | 0 | done | vicon.com | product pages | claude-subagent (claude-opus-5-6) |
| WEART | 2026-12-22 | 0 | done | weart.it | product pages | claude-subagent (claude-opus-5-6) |

22 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| 3dconnexion.com | 403, Cloudflare block page | 2026-12-22 | 1 |
| aifitlab.com | 429 | 2026-12-25 | 1 |
| api.openalex.org | 429 | 2026-12-25 | 1 |
| automate.org | 403 | 2026-12-22 | 1 |
| autonews.gasgoo.com | 403 | 2026-12-25 | 1 |
| bestware.com | bestware.com: 403 | 2026-12-25 | 1 |
| bhphotovideo.com | 403 or 429 | 2026-12-22 | 1 |
| cdw.com | refused | 2026-12-22 | 1 |
| channelxr.com | channelxr.com: 403 | 2026-12-25 | 1 |
| cloud-1251007531.bcdn8.com | 567, picture host of XVisio | 2026-12-25 | 1 |
| connection.com | 403 | 2026-12-22 | 1 |
| core-electronics.com.au | 403 or 429 | 2026-12-22 | 1 |
| digitec.ch | connection error | 2026-12-22 | 1 |
| dobot-robots.com | Product datasheets gated behind contact lead-generation form | 2026-12-17 | 1 |
| docs.qualisys.com | 403 | 2026-12-22 | 1 |
| docs.ultraleap.com | 403 | 2026-12-22 | 1 |
| electronics.sony.com | 403 | 2026-12-22 | 1 |
| en.nokov.com | 403 | 2026-12-22 | 1 |
| export.arxiv.org | 429 | 2026-12-25 | 1 |
| fastumi.com | no connection for the checker, arXiv copy used | 2026-12-23 | 1 |
| global.agilex.ai | global.agilex.ai: 429 | 2026-12-27 | 1 |
| globenewswire.com | 403 | 2026-12-25 | 1 |
| haptx.com | HTTP/2 protocol error on every request | 2026-12-22 | 1 |
| hiwonder.com | 429 | 2026-12-25 | 1 |
| huggingface.co | 429 after about 45 queries | 2026-12-25 | 1 |
| i2rt.com | 429 (the documentation site doc.i2rt.com opened) | 2026-12-25 | 1 |
| knoxlabs.com | and manus-metagloves-pro-haptic: 429 during the check | 2026-12-22 | 1 |
| lumosbot.tech | shop.elephantrobotics.com, shop.stretchsense.com, partabot.com, robotis.us, shop.wowrobo.com, store.trossenrobotics.com, usrobotstore.com, k | 2026-12-22, 2026-12-25 | 3 |
| manus-meta.com | 404, page gone | 2026-12-22, 2026-12-25 | 2 |
| memoryexpress.com | 403 or 429 | 2026-12-22 | 1 |
| meta.com | 400 to the reader | 2026-12-22 | 1 |
| newegg.com | 403 or 429 | 2026-12-22 | 1 |
| noitom.com | 404, page gone | 2026-12-25 | 1 |
| openelab.com | openelab.com product page: 429 | 2026-12-27 | 1 |
| openelab.de | 429 | 2026-12-25 | 1 |
| optitrack.com | 429 on every specs page | 2026-12-22 | 1 |
| partabot.com | 429 | 2026-12-25 | 1 |
| phasespace.com | 406 on pictures | 2026-12-22 | 1 |
| projectaria.com | 500 'something went wrong' | 2026-12-22 | 1 |
| prweb.com | www.prweb.com: 403 | 2026-12-25 | 1 |
| research.nvidia.com | 403 on guessed sub-pages; the index pages opened | 2026-12-22 | 1 |
| robotis.us | 429 | 2026-12-25 | 1 |
| robotopian.com | 429 | 2026-12-25 | 1 |
| robotshop.com | 403 | 2026-12-25 | 1 |
| scan.co.uk | 403 | 2026-12-22 | 1 |
| scmp.com | 403 | 2026-12-25 | 1 |
| senseglove.com | DK1 manual (2020): 404, file gone | 2026-12-25 | 1 |
| shi.com | 403 or 429 | 2026-12-22 | 1 |
| shop-us.vive.com | 429 | 2026-12-22 | 1 |
| shop.elephantrobotics.com | 429 | 2026-12-25 | 1 |
| shop.phospho.ai | shop.phospho.ai: does not resolve (shop is robots.phospho.ai) | 2026-12-27 | 1 |
| shop.stretchsense.com | 429 local_rate_limited | 2026-12-22 | 1 |
| shop.wowrobo.com | shop.wowrobo.com product detail pages: 429 | 2026-12-22, 2026-12-27 | 2 |
| sony.co.uk | 403 | 2026-12-22 | 1 |
| staples.ca | www.staples.ca: 403 | 2026-12-25 | 1 |
| store.agibot.com | 429 | 2026-12-25 | 1 |
| store.orbbec.com | 429 | 2026-12-25 | 1 |
| store.trossenrobotics.com | 403 to the checker | 2026-12-23 | 1 |
| support.haptx.com | 403 | 2026-12-25 | 1 |
| swanky-sphere-ad1.notion.site | not accessible to the web reader | 2026-12-23 | 1 |
| technode.global | 403 | 2026-12-25 | 1 |
| theresanaiforthat.com | 403 | 2026-12-25 | 1 |
| therobotreport.com | 403 | 2026-12-22 | 1 |
| thinkrobotics.com | 429 | 2026-12-25 | 1 |
| trossenrobotics.com | 403 after several pages opened | 2026-12-25 | 1 |
| udexreal.com | 429 on the product page | 2026-12-22 | 1 |
| usrobotstore.com | 429 | 2026-12-25 | 1 |
| wake.inc | robots.txt asks Claude's reader to stay out | 2026-12-25 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### pictures and rate for records with none (searched)

- **2026-12-27 · claude (spare compute) · claude_n_spare_20261227_0552**: 12 pages, 0 new records, saturated no. Few records filled: maker sites rate-limited.

### pictures (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-pictures_20261225**: 8 pages, 0 new records, saturated no. Pictures for records that had none, and more views for well known ones.

### shops (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 75 pages, 12 new records, saturated no. Whole catalogue listed; relevant pages read.
  Queries (1): roboticscenter.ai catalogue
- **2026-12-18 · gemini · gemini_n_shops_20261218**: 12 pages, 11 new records, saturated no. Covered direct card-checkout teleop arms, dual handheld kits, and LeRobot / Koch retail bundles across Trossen, Seeed, PartaBot, WowRobo, and Waveshare.
  Queries (3): Trossen WidowX AI Leader ALOHA Stationary Solo AI TRumi Dual store prices · Seeed Studio SO-ARM101 PartaBot SO-ARM101 WowRobo SO-ARM101 TwinArm Koch v1.1 prices · Waveshare RoArm-M2-S RoArm-M3-S leader-follower teleop prices

### makers-asia (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 20 pages, 11 new records, saturated no. Press articles are often the only source; maker pages rarely carry tables.
  Queries (3): UMI 数采 2026 · 触觉手套 2026 · 头戴 Ego 采集 2026
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 30 pages, 0 new records, saturated no. Skyworth XR, XVisio, PsiBot, OctoSense, PIA Automation and Melt added; new records are counted under their device type.
  Queries (2): 数采手套 2026 · 头戴 数采 2026
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 6 pages, 0 new records, saturated no. No rate transferred to the four-camera C4. Under 300 g is a limit, not a mass. Ego 2.0 explicitly lacks spatial trajectory output. Older six-camera documentation does not establish support. Page counts are conservative and exclude search snippets.
  Queries (3): Virdyn binocular VDEgo frame rate and C2 model identification · GenRobot DAS single-controller encoder feedback topics and jaw travel · GenRobot Ego 2.0 vs Ego 1 pose support, Orbbec EGO-D3B and GI Labs EGO2 headset weights
- **2026-12-18 · gemini · gemini_n_makers-asia_20261218**: 16 pages, 13 new records, saturated no. Covered Chinese, Japanese, Korean, and Singaporean data gloves, IMU mocap kits, force-feedback master arms, and handheld collectors, plus filled ROBOTIS OMY-L100.
  Queries (3): Wuji Tech Wuji Glove 526 taxels EMF specs price Sharpa AE01 22-DOF 500 Hz · Noitom Perception Neuron Studio PN3 Virdyn mHand Pro VDSuit Full Sony mocopi Rebocap · RealMan GLN-RX75 GLN-RX71 Aloha Local Teleop Galaxea LEMO AgileX PiKA PRO

### handheld (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 55 pages, 32 new records, saturated no. Research grippers from papers plus Daimon, Almond, Xense and Robotics Center products.
  Queries (2): UMI variants 2025-2026 · buy UMI kit 2026
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 85 pages, 21 new records, saturated no. The last extended search returned only makers already on file.
  Queries (2): assembled UMI grippers for sale · 2026 arXiv title lists
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 9 pages, 0 new records, saturated no. For multi-rate devices the recorded motion stream is used, with aligned rates in the notes. ActiveUMI reports 30 Hz for a robot experiment. No separate handheld recording rate verified. Page counts are conservative and exclude search snippets.
  Queries (7): ForceMimic ForceCapture equipped device weight · ViTaMIn gripper mass and ViTaMIn-B synchronized demonstration frequency · FastUMI raw T265 and video rate before alignment · FreeTacMan pose acquisition vs synchronized data · UMI-FT recorded pose and RGB frequency · YUBI original timestamped Quest controller frequency · ActiveUMI operator vs robot rate and original UMI GoPro settings
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-collectors_20261222**: 45 pages, 18 new records, saturated no. GenRobot, Orbbec, Maniformer, GI Labs, NVIDIA, Hugging Face, PiKA kits.
  Queries (2): UMI-style data collection gripper product 2026 Genrobot DAS · AgiBot MEgo data collection device
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-collectors_20261222**: 14 pages, 3 new records, saturated no. GenRobot's three controllers. Lumos still unreachable.
  Queries (1): XDOF, Build AI, Mecka hardware
- **2026-12-17 · gemini (antigravity) · gemini_1_handheld_20261217**: 21 pages, 20 new records, saturated no. First-pass handheld UMI, tactile-UMI, wearable DexUMI, and ego-capture rig sweep across academic & commercial devices.
  Queries (3): UMI FastUMI FastUMI Pro TRumi PiKA Sense I2RT Yumi YES Cap · UMI-FT ForceMimic FreeTacMan Touch in the Wild ViTaMIn ViTaMIn-B MagiClaw · DexUMI RealDexUMI ActiveUMI DexCap arXiv hardware specs

### leader-arms (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 40 pages, 15 new records, saturated no. Open designs and dealer kits.
  Queries (1): low-cost leader arms 2025-2026
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 30 pages, 4 new records, saturated no. Haply added; most shops with leader kits refuse readers.
  Queries (2): leader arm kits 2026 · force-feedback controllers
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 13 pages, 0 new records, saturated no. Verify C650 tare vs shop weight before publishing.  Multiple Waveshare product tables indexed with the same value. Direct page unavailable to the reader. Software defaults are specific to the cited configuration and are not hardware limits. Page counts are conservative and exclude search snippets.
  Queries (9): Elephant Robotics C650 tare weight section II vs Americas store · Glide Teleoperation Leader Arm weight without stand · Waveshare RoArm M3 S robotic arm mass without clamp · ALOHA 2 project paper leader and follower recorded joint frequency · JoyLo BEHAVIOR Robot Suite recording rate Appendix A.4 · I2RT YAM-ABC-Reproduce passive YAM leader and bimanual station collection rate · LeRobot SO101Leader recording example FPS and record_loop · Enactic dora-openarm-data-collection leader timing for KER · Force Dimension device vs moving mass, Franka GELLO kit weight, ROBOTIS OMY and OMX camera vs joint frequency, Trossen Solo
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-collectors_20261222**: 35 pages, 26 new records, saturated no. Haptic master arms (Force Dimension, Haption, 3D Systems) added; pictures for leader arms that had none.
  Queries (2): HopeJR LeRobot exoskeleton glove · NuExo exoskeleton
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-collectors_20261222**: 16 pages, 4 new records, saturated no. No mass found in any of Force Dimension's six spec sheets.
  Queries (2): Force Dimension price and weight · 3Dconnexion SpaceMouse data sheets
- **2026-12-17 · gemini (antigravity) · gemini_2_leader-arms_20261217**: 29 pages, 27 new records, saturated no. First-pass sweep across 25 kinematic leader arms, ALOHA/NERO rigs, and upper-limb teleop exoskeletons with arm and actuator links.
  Queries (3): GELLO leader arm Franka UR5 xArm7 YAM Lite6 ROBOTIS bundles · ALOHA Mobile ALOHA Trossen Glide Cockpit SO-101 Leader Koch OpenArm KER · AgileX Universal Master Arm COBOT MAGIC OPEN PiPER OPEN NERO I2RT YAM Leader Elephant myArm C650 S570 Linker TA

### wearables (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 50 pages, 33 new records, saturated no. Research gloves and exoskeletons; Chinese touch gloves shown in summer 2026.
  Queries (1): data gloves and hand exoskeletons 2025-2026
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 75 pages, 17 new records, saturated no. Chinese glove makers announce faster than they publish tables; brochures on the World Robot Conference site carry real tables.
  Queries (3): touch gloves 2026 · sEMG wristbands 2026 · 2026 arXiv title lists
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 8 pages, 0 new records, saturated no. 30 Hz is the resampling rate, not a published raw capture frequency. No inference from actuator count, wrist-only tracking, motor frequency or package mass. Page counts are conservative and exclude search snippets.
  Queries (3): RealDexUMI tables 1 and 4 device mass and recorded hand state · Fourier GR-3 teleoperation recorded joint list and data conversion section 6.4 · WEART closure and abduction, StretchSense hand vs wrist channels, Linker MCG mass, Sharpa AE01 mass, bHaptics DK3 mass, AirExo recording rate
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-collectors_20261222**: 60 pages, 33 new records, saturated no. MANUS re-read: nothing new to add, range complete.
  Queries (4): Daimon DM-EXton2, PaXini, Udexreal gloves · StretchSense robotics glove · Genesis AI glove · MaxGlove
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-collectors_20261222**: 30 pages, 5 new records, saturated no. LinkerBot's four gloves and Fourier's exoskeleton added; prices for MANUS and SenseGlove.
  Queries (5): LinkerBot force feedback data glove · Maxinsights MaxGlove · Sunday Skill Capture Glove · Genesis AI glove · MANUS Metagloves price
- **2026-12-18 · gemini · gemini_n_wearables_20261218**: 18 pages, 16 new records, saturated no. Covered MANUS, SenseGlove, HaptX, Rokoko, StretchSense, Teslasuit, and CyberGlove ranges plus filled Elephant myController S570 L0->L2.
  Queries (6): site:manus-meta.com Metagloves Pro Metagloves Pro Haptic Quantum Metagloves Prime 3 specs · site:senseglove.com Nova 2 Nova DK1 specs weight DOF Hz force feedback · site:haptx.com HaptX Gloves G1 specs DOF Hz weight price · site:rokoko.com Smartgloves Smartsuit Pro II specs DOF Hz latency price · site:stretchsense.com Reality Glove spatial tracking specs Hz price · site:teslasuit.io Teslasuit Glove & CyberGlove III 18/22-sensor specs

### vr-mocap (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 45 pages, 24 new records, saturated no. Head-worn recorders are the fastest growing group; most start-ups publish weight but not price.
  Queries (2): head-worn recorders 2026 · VR toolkits
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 55 pages, 33 new records, saturated no. Small makers in Shenzhen, India and the United States now sell head-worn recorders with public prices from 300 to 2,900 dollars.
  Queries (1): head-worn recorders 2026 with prices
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 5 pages, 0 new records, saturated no. 251 kg exceeds the generic 100 kg plausibility threshold. Manufacturer explicitly lists 251 kg twice. Ignored parcel weights and radio frequencies. A standalone camera has no fixed count of tracked joints. Page counts are conservative and exclude search snippets.
  Queries (5): Vicon Valkyrie Reference Guide camera weights with strobe · Miqus Hybrid 2026 product information weight · Shadow Robot complete system mass without ballast · Apple Vision Pro native hand tracking frequency in developer presentation · HTC tracker pose rate, Rokoko worn vs shipping weights, Perception Neuron complete suit weight, Unitree PICO capture axes
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-collectors_20261222**: 55 pages, 50 new records, saturated no. Head-worn first-person recorders are a new, fast-growing group; optical cameras flagged as borderline scope.
  Queries (6): Meta Quest 3 specifications · OptiTrack PrimeX specifications · VIVE Tracker 3.0 · Leap Motion Controller 2 · Xsens body model joints · Project Aria Gen 2
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_round2-collectors_20261222**: 45 pages, 29 new records, saturated no. OptiTrack and Qualisys ranges now complete apart from colour and special-purpose cameras; all are flagged as borderline scope.
  Queries (3): Qualisys Arqus Miqus specifications · OptiTrack SlimX VersaX Flex Duo Trio · OptiTrack price list
- **2026-12-18 · gemini · gemini_n_vr-mocap_20261218**: 15 pages, 12 new records, saturated no. Covered VR teleop frameworks, whole-body mocap teleop rigs, Movella Xsens MVN Link/Awinda, Phospho VR kits, and filled Stanford DexCap.
  Queries (3): Unitree xr_teleoperate avp_teleoperate Open-TeleVision Bunny-VisionPro OpenTeach specs · TWIST arXiv:2505.02833 TWIST2 arXiv:2511.02832 OmniH2O arXiv:2406.08858 HumanPlus arXiv:2406.10454 · Movella Xsens MVN Link MVN Awinda & Phospho Meta Quest VR teleop specs price

### open-designs (searched)

- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zz-deep_20261225**: 90 pages, 0 new records, saturated no. New designs are counted under their device type.
  Queries (1): reference lists of papers
- **2026-12-25 · claude-subagent (claude-opus-5-6) · claude_n_zzz-more_20261225b**: 75 pages, 0 new records, saturated no. Title lists are the most complete way to find research devices.
  Queries (1): arXiv cs.RO 2026-01 to 2026-12
- **2026-12-23 · library@chatgpt (GPT-6) · chatgpt_n_collectors-fill_20261223**: 5 pages, 0 new records, saturated no.  Page counts are conservative and exclude search snippets.No DexUMI weight copied from the RealDexUMI comparison table. 
  Queries (2): GELLO official run_env.py default rate and control_utils.py recording loop · ARCap hand recording channels, DexUMI own device mass, NuExo timing
- **2026-12-22 · claude-subagent (claude-opus-5-6) · claude_n_famous-collectors_20261222**: 20 pages, 8 new records, saturated no. Pictures for 14 research rigs that had none.
- **2026-12-18 · gemini · gemini_n_open-designs_20261218**: 14 pages, 9 new records, saturated no. Covered open-source handhelds, haptic gloves, isomorphic exoskeletons, and low-cost leader arms with published BOMs, plus filled DexUMI and ALOHA.
  Queries (3): Dobb-E The Stick arXiv:2311.16098 BOM DOGlove arXiv:2502.07730 HOMIE arXiv:2502.13013 · ACE arXiv:2408.11805 ACE-F arXiv:2511.20887 JoyLo arXiv:2503.05555 FACTR arXiv:2502.17432 DexWild arXiv:2505.07813 · TheRobotStudio SO-ARM100 leader BOM servos

