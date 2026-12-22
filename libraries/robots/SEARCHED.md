# What has been searched for robot systems

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

5 drops · 6 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| humanoids-west | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 60 | 4 | 22 | no |
| humanoids-asia | searched | 2 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 75 | 2 | 56 | no |
| wheeled-arms | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 90 | 1 | 47 | no |
| legged-arms | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 20 | 4 | 4 | no |
| open-designs | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 10 | 6 | 0 | no |
| shops | searched | 1 | claude-subagent (claude-sonnet-5-5) | 2026-12-22 | 20 | 5 | 0 | no |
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
| agilex specification documents | AgileX specification documents     download sits behind a form; not submitted | 2026-12-22 | 1 |
| anybotics.com | page returns no content to a plain fetch | 2026-12-22 | 1 |
| en-engineai-sv-1304599088.cos.na-siliconvalley.myqcloud.com | AccessDenied (referer rule) on EngineAI pictures; not worked around | 2026-12-22 | 1 |
| galaxea-dynamics.com | product pages: 429 local_rate_limited; host not used further | 2026-12-22 | 2 |
| global.agilex.ai | rate limited (local_rate_limited); stopped using that endpoint | 2026-12-22 | 1 |
| hiwonder.com | rate limited (local_rate_limited); stopped using that endpoint, later fetched single products slowly | 2026-12-22 | 1 |
| kuka.com | page returns no readable product content to a plain fetch | 2026-12-22 | 1 |
| robotshop.com | refused; not retried | 2026-12-22 | 1 |
| store.clearpathrobotics.com | no machine-readable product list | 2026-12-22 | 1 |
| tesla.com | refused; not retried | 2026-12-22 | 2 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### humanoids-west (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoids-2_20261222**: 25 pages, 5 new records, saturated no. 
  Queries (3): direct maker pages · Toyota T-HR3 · Kawasaki Kaleido
- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoids_20261222**: 35 pages, 17 new records, saturated no. Open: Tesla, Sanctuary, Figure 02, 1X EVE, Toyota, Kawasaki, Honda, Mentee, Devanthro, Sunday, Reflex, K-Scale.
  Queries (1): direct maker pages

### humanoids-asia (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoids-2_20261222**: 25 pages, 11 new records, saturated no. 
  Queries (1): direct maker pages
- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_humanoids_20261222**: 50 pages, 45 new records, saturated no. Open: Leju, Kepler, Noetix, Robotera, XPeng, Galaxea R1 Pro/Lite, many smaller Chinese makers.
  Queries (1): direct maker pages

### wheeled-arms (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_mobile-manipulators_20261222**: 90 pages, 47 new records, saturated no. Research platforms well covered; industrial AMR+cobot packages (KUKA, Clearpath, MiR integrators) thin
  Queries (1): maker product pages listed in searched

### legged-arms (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_mobile-manipulators_20261222**: 20 pages, 4 new records, saturated no. Few sold packages; most combinations are integrator or research builds
  Queries (4): Spot Arm · Unitree B2/Go2 arm · ANYmal DynaArm · DEEP Robotics arm

### open-designs (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_mobile-manipulators_20261222**: 10 pages, 0 new records, saturated no. Records for these are counted under wheeled-arms
  Queries (6): LeKiwi · XLeRobot · TidyBot++ · YOR · AhaRobot · Mobile ALOHA

### shops (searched)

- **2026-12-22 · claude-subagent (claude-sonnet-5-5) · claude_n_mobile-manipulators_20261222**: 20 pages, 0 new records, saturated no. Hobby and teaching kits; many more variants exist
  Queries (5): Hiwonder · Waveshare · Yahboom · Elephant · RobotShop/Robostore for Unitree D1

