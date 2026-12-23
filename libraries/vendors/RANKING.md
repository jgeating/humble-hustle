# Relevance: the default order of the Components, Systems page

The owner said on 2026-12-16 that the list was overwhelming and the vendors he knows (Seeed Studio, RobotShop) were not
near the top, and asked for more weight on resellers of the big actuator and robot brands. `rank.py` gives every
vendor one `rank` (0 to 100) with `rank_why`, one line per point. Weights live in `relevance.json` → `rank`.

| Part | Points | Source |
|---|---|---|
| Familiarity | up to 35 | The vendor's own domain in the public Tranco top-million list (`popularity.py` → `data/popularity.json`), log scale: full points at rank 1,000 or better, none at 1,000,000. Scaled down for famous names that are not robot-part vendors (Huawei, Nikon) and for marketplaces. Shared hosts (github.io, gitbook.io, wixsite...) never count |
| Robot-part fit | up to 40 | `research_score` (SCORING.md) × 0.4; vendors with no robot part get half their general score |
| Major brands resold | 3 each, at most 18 | `brands` from profile and brand-partner drops, matched to `rank.big_brands` (Unitree, AgileX, UBTECH, ROBOTIS, CubeMars, T-Motor, Franka, UR, Kinova...) |
| Well-known name | up to 20 | the company's best renown grade (0 to 5) in `../common/companies.json` |
| Robot parts shop | 6 | One place for many brands |
| In a parts library | 4 | |
| Kept by the owner | 30 | `owner_review.json` `pin: true` or the Keep star's verdict |
| Unconfirmed lead | −10 | |
| Mainly schools and competitions | −8 | |
| Dead or hidden | −40 | |

When a non-robot part is picked (fans, extrusions) the page falls back to that part's own score.

With no part picked, the reader's role orders the page (`role.js`, shared with every library): Exploring = best known
companies first (`fame` + 1.5 × relevance, so Seeed Studio and RobotShop stay near the top), Buying = card checkout first, Designing = datasheets, CAD and SDK first. Relevance settles ties.

The page adds two filters for this: **Brands resold** (searchable; the major robot brands are listed first) and **How well
known** (household, well known, known, niche, not in the top million).

Refresh the familiarity data: download the current Tranco list and run
`python3 libraries/vendors/popularity.py <top-1m.csv> <list id>`, then `build_vendors.py`.
