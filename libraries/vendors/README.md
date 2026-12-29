# vendors/ — robotics vendor master

Who covers what: a network of the vendors a robot builder buys from (makers, distributors and resellers,
marketplaces), tagged with a shared list of part categories. It is a supplier map, not a parts library: the parts
libraries (actuators, arms, extrusions, fans next) hold the products; this folder holds the companies, and will
link to their records. Started 2026-12-15 from the owner's brief.

Page: [`index.html`](index.html): collapsible filter pane with preset views by role, a sortable vendor table, and a right pane with the selected vendor's page (linkable as `#v-<id>`, with links into the parts libraries), a geography view and a numbers view of the filtered set.

## Gated stages

| Stage | What | Gate to the next |
|---|---|---|
| **1. Discovery** (done 2026-12-15) | very broad list: name, website, country, role, categories, where and when found. No product data. | owner reviews the list and the stage-2 plan |
| 2. Evaluate (extrusions done 2026-12-15; other categories wait for the gate) | per vendor: confirm website and role (maker vs reseller), trace each reseller to its maker, brands carried, how data is reached (public datasheets, login, RFQ only, card-buyable). Narrow the list; strong leads with little info stay `lead` and go one step deeper each revisit. | owner picks the vendors to go deep on |
| 3. Deep | catalogues, datasheets, CAD for the kept vendors, fed into the parts libraries; library records link back here by vendor id. | ongoing |

## Files

| Path | What |
|---|---|
| `categories.json` | the shared category list and the three roles. Add a category here before using it. |
| `drops/<agent>/claude_n_<space>_YYYYMMDD.json` | search results, one file per search space and night ([SCHEMA.md](SCHEMA.md)); never edited after landing |
| `seed_from_libraries.py` | writes the `libraries` drop from vendors already in the actuator, arm and extrusion libraries |
| `aliases.json` | names that are one company (judgement calls, listed so they can be reverted) |
| `relevance.json` | how vendors are ranked for the owner (focus areas, category weights, home country, penalties). The builder writes `score`, `cat_score` and `why` on every vendor; the page sorts by them and hides anything under 40 by default |
| `SCORING.md`, `audience.py`, `check_audience.py` | how robot suppliers are ranked for research-grade hardware (owner 2026-12-16): the audience call, the research score, and the polite page check that feeds them |
| `owner_review.json` | the owner's verdicts (reseller-not-maker, role, status, note), applied last by the builder |
| `export_extrusions.py` | hands the extrusion vendors to the extrusions library: `../extrusions/VENDORS.md` and `vendors.json`, sorted into sweep tiers |
| `STAGE2_PLAN.md` | the stage-2 plan for the other categories |
| `build_vendors.py` | merges drops + verdicts into `data/vendors.json`, `data/vendors.csv` and `SEARCHED.md` |
| `SEARCHED.md` | generated: every query and site searched, and what blocked |

Build: `python3 libraries/vendors/seed_from_libraries.py && python3 libraries/vendors/build_vendors.py && python3 libraries/vendors/export_extrusions.py && python3 libraries/vendors/export_fans.py`

## Roles

`maker`, `distributor` (reseller, shop, trading company), `robot_reseller` (owner 2026-12-15: a shop selling
robot-ready assemblies from many makers in small quantities, e.g. RobotShop, Seeed Studio; always also a
distributor; the rule behind the first list is in `drops/claude/claude_n_roles_20261215.json`), `marketplace`.

## Rules (owner, 2026-12-15)

- Extrusions: T-slot profile is **not** part of the extrusion exploration. T-slot vendors stay in the vendor master
  (category `extrusion_tslot`, tier T in the export) for future use, and are not swept.

- Maker vs reseller matters; the owner flags "reseller, not the maker" through the page or `owner_review.json`, and
  the flag wins over every drop.
- AliExpress and Alibaba are marketplaces and a way to find makers: record the store, then go to the source.
- Cloud fetch first; a site that blocks goes to the owner's workstation browser only once blocked.
- Raw vendor files (catalogues, PDFs, CAD) stay in the private archive (index in the private design repository). This folder holds
  derived data only.
- This repository is not pushed to any public remote or made public from this work.
- Metric units. Null beats a guess. No accounts, no accepting terms, no RFQs, no seller chats: the owner does those.

## Logos

`fetch_logos.py` visits each company's home page once and saves its own icon or logo in `logos/`; `logos.json` says what happened per company, `logo_rejects.json` lists pictures seen and found wrong. Look at a contact sheet of the new ones before a release: partners' logos, stock icons and product photos slip through. `build_vendors.py` puts `logo` on the record.
