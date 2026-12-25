# Manufacturing vendors (machine shops and networks) — schema

Owner brief 2026-12-15: a new vendor list for manufacturing. Conventional local job shops and the online
networks (Xometry, Fictiv, Protolabs Network/Hubs, ...). Each shop is on a map. For local job shops the
machine list and the industries they say they serve matter most.

Rules (same as the vendor master): cite a page for every fact, null beats a guess, metric units
(travels in mm, convert inches x25.4 and keep the stated inch value in `stated`), never log in, accept terms
or submit a quote form. Derived data only.

## Drop

`drops/claude/claude_n_<space>_YYYYMMDD.json`

```json
{"drop": "claude_n_<space>_20261215", "author": "claude-subagent (<model id>)", "date": "2026-12-15",
 "space": "<space>", "searched": ["query or page"], "blocked": ["url: why"],
 "shops": [{
   "name": "Example Precision Inc.", "website": "https://...",
   "kind": "job_shop | network | network_partner | captive_proto | lead",
   "address": "street, city, state ZIP", "city": "", "region": "CA", "country": "US",
   "lat": 37.0, "lon": -122.0, "geo_basis": "address | city | null",
   "locations": [{"city": "", "region": "", "country": "", "lat": 0, "lon": 0}],
   "employees": null, "founded": null,
   "processes": ["cnc_mill_3ax", "cnc_mill_5ax", "cnc_turn", "mill_turn", "swiss", "edm_wire", "edm_sinker",
                 "grinding", "sheet_laser", "tube_laser", "sheet_bend", "waterjet", "plasma", "welding", "fabrication",
                 "3dp_metal", "3dp_polymer", "injection_molding", "urethane_casting", "die_casting",
                 "anodize", "plating", "powder_coat", "heat_treat", "inspection_cmm", "assembly", "pcb"],
   "materials": ["aluminium", "steel", "stainless", "titanium", "plastics", "..."],
   "machines": [{"make": "Haas", "model": "UMC-750", "type": "cnc_mill_5ax", "count": 2,
                 "axes": 5, "travel_mm": [762, 508, 508], "max_part_mm": null, "bar_mm": null,
                 "year": null, "spindle_rpm": null, "tonnage_t": null, "laser_kw": null,
                 "stated": "30 x 20 x 20 in", "page": "https://.../equipment"}],
   "machine_list_url": "https://.../equipment", "machine_list_status": "full | partial | none_public | not_checked",
   "industries": ["aerospace", "defense", "medical", "semiconductor", "robotics", "automotive", "energy",
                  "oil_gas", "consumer", "industrial_automation", "space", "ev", "research", "food", "optics"],
   "industries_stated": "verbatim-ish short list from their page", "industries_url": "https://...",
   "certs": ["ISO 9001", "AS9100", "ISO 13485", "ITAR", "NADCAP"],
   "quoting": "instant_online | rfq_form | email_phone | null", "min_order": null, "lead_time": null,
   "tolerance_mm": null, "max_part_mm": null,
   "network": null,
   "blurb": "<= 35 words, from their own pages",
   "source": {"url": "https://...", "kind": "own_site|directory|search|list_article|forum", "via": "", "accessed": "2026-12-15"},
   "notes": ""}]}
```

- `kind`: `job_shop` an independent shop that runs its own machines; `network` a platform that routes jobs
  to a supplier network (Xometry, Fictiv, Protolabs Network); also mark `in_house: true|false|partial`
  in `notes` for networks that also run their own factories (Protolabs, Fictiv's own plants); `network_partner`
  a shop publicly named as a partner of a network (`network` = network name); `lead` too little to place.
- `machines[].type` uses the process ids above. `count` null when not stated.
- `sheet_laser` covers flat sheet, plate and plastics; `tube_laser` covers rotary / 3-D tube, pipe and structural-profile laser cutting.
- `lat`/`lon`: from the street address when the shop states one (geocode with public data, say how in
  `geo_basis`), else the city centre (`geo_basis: city`).

## Stage 2: resolve drops and verdicts

- A resolve drop (`claude_n_resolve-N_*`, brief `prompts_resolve.md`) repeats a shop's `name` exactly and adds
  `"resolves": "<id>"` and `status`: `closed`, `acquired:<by>`, `not_found` (no site found), `no_site` (exists in
  directories, no site of its own), or null when resolved. A resolve record's `kind` overrides discovery's.
- `review.json` → `not_shop`: ids found not to be machine or finishing shops; kept, hidden by default.
- Built kinds: `job_shop`, `network`, `network_partner`, `finisher` (finishing only, or set by a drop),
  `captive_proto`, `lead`, `closed`, `not_shop`. Machine types matching accessories (rotary tables, robot loaders,
  presetters...) become `accessory` and are not counted.
- Built extras: `km` from Boston City Hall, `n_machines`, `n_5ax`, `makes`, `max_mill_mm` (largest mill travel,
  sorted), `fit` 0-100 with `fit_why`. The page measures distance from any town and filters by part size.
- `make_basemap.py` builds `data/basemap.json` from US Census 2023 cartographic boundaries (towns MA/NH/RI).

## Machines (owner 2026-12-16: see machines, search them, estimate what they cost)

`machines.py` turns each drop machine into a structured one; `prices.json` holds the cited price table;
`taxonomy.json` → `machine_kinds` lists the kinds (grouped, with labels). The drop's own text is never changed.

Per machine in `shops.json` (`shops[].machines[]`), besides the drop fields `model`, `type` (process id), `count`,
`travel_mm`, `max_part_mm`, `bar_mm`, `stated` (the shop's words, kept raw) and `page` (where it was read):

| field | meaning |
|---|---|
| `maker` | one spelling per maker (Haas, DMG MORI, Mori Seiki for pre-2013 machines, Mazak, Okuma, Fanuc, Citizen, Star, GF AgieCharmilles, ProtoTRAK, LVD Strippit ...); null when not stated |
| `model_stated` | the shop's own model spelling, only when `model` was set to the one spelling for that model (`model_names.py`, `model_names.json`: brackets and option words dropped, -I = -1, Roman numerals after the number, series prefix present or missing; display = the maker's own spelling where listed) |
| `maker_stated` | the shop's own spelling, only when it differs; `make` repeats `maker` until the page moves to `maker` |
| `kind` | machine kind id from `machine_kinds` (vmc, drill_tap, mill_5ax, hmc, lathe, mill_turn, swiss, edm_wire, cmm, laser_cutter, press_brake, printer_fdm ...); `accessory` (rotary tables, loaders, presetters) is kept but not counted or priced |
| `axes` + `axes_basis` | stated, or `kind` (5 for a 5-axis mill) |
| `x_mm`, `y_mm`, `z_mm` | travels in mm as stated (inches x 25.4), else null |
| `year`, `spindle_rpm`, `tonnage`, `laser_kw` | the drop's field, else only when the stated text says it outright (`tonnage` as the shop wrote it, US ton or tonne) |
| `price_usd_low`, `price_usd_high` | estimated price of one machine, USD. Never a quote |
| `price_basis` | `list price` (maker's price), `dealer`, `used market` (out-of-production makes: Fadal, Mori Seiki, Bridgeport, older Matsuura and Hardinge ...), `published estimate` (a published estimate that names the model or series, e.g. machinetoolindex), `class estimate` (the type's range; no source names the model) |
| `price_tier` | what matched: `model` (maker + model family), `maker` (maker + kind), `kind` (class range only) |
| `price_quality` | `good` a published price for that model, `fair` a sibling model or dealer range, `rough` a class estimate (every `kind`-tier match is rough) |
| `price_rule` | index into `meta.price_rules` (`why`: one sentence naming the number and where it came from; `src`: the page read) |

Per shop: `capital_usd` (sum over priced machines of count x midpoint, rounded to $1k), `capital_usd_low`, `capital_usd_high`,
`capital_units` (machines priced; a machine line with no count counts as one), `capital_basis` (plain sentence: share priced by
model / maker / class, how many at used prices, and "lower bound" when the list is not `full`), `capital_quality`
(`fair` when at least 60 % of units are priced by model or maker, else `rough`). It says how heavy a shop is, not what it is worth.

### data/machines.json (flat table for the machine view and search)

`{meta, machines: [{shop_id, type, maker, model, count, axes, x_mm, y_mm, z_mm, year, price_low_usd, price_high_usd,
price_basis, price_quality, price_why, price_rule, source_url}]}`: one row per machine line, closed and not-shop records and
accessories left out. `type` is the machine kind; `count` null = not stated (one or more); `source_url` is the shop page
that lists it; `price_why` is a place in `meta.whys`, the sentence that names the price source, and `meta.price_srcs[price_rule]` links it. `meta.types` = `[id, label,
group, rows]` in display order, `meta.makers` = `[maker, rows]`, `meta.fields`, `meta.note`. Join `shop_id` to `shops.json`
for name, town and km. A line leaves out its empty fields. Keep it under about 1 MB as sent (compressed); it is loaded only when the machine view opens.

### data/shops_list.json and data/shops_detail/NNN.json (what the page loads)

The page never loads `shops.json`, the whole record. It loads `shops_list.json` first: the fields the table, filters, map and
search read, and per machine only make, model, type, count and travel. The rest of a shop (address, sources, machine prices,
points) comes from its shard when the shop is opened; `d` on the list row says which. A field the page starts to use goes into
`LIST` or `PANE` in `build_shops.py`. The site allows 1,500 kB sent and 8,000 kB of JSON before a page is usable.

### Prices (`prices.json`)

Rules in order, first match wins: maker + `model_re` (case-insensitive regex on the model), then maker + kind, then the
kind's class range (one per kind). A rule applies only to its own kind. Researched 2026-12-15: Haas list prices (via a
published copy of the Haas list; haascnc.com refused the fetch), dealer listings, used listings, and for most Japanese
and European makers machinetoolindex.com estimates, which that site labels as estimates; those rules are `rough`.
Machine size moves real prices more than the maker does, and no rule scales with size yet.

### Checks (`machine_checks.py`, run by every build; 2026-12-16 review)

- **One model, one kind, one price.** Machines are grouped by maker + model spelling (brackets dropped, alpha = A,
  letters and digits only, an option written into the model such as "w/ 4th axis" or "5-axis" dropped). The group takes
  the kind its model name alone gives (else the shops' majority) and the most specific price among its spellings. When
  the shop states an added 4th/5th axis, the row keeps the base price and `price_why` says so.
- **The price agrees with its reason.** When the reason names the row's model next to a range (also SC-200 for
  "SC-200II", 3Xi for "3XiG"), that range is the price.
- **Owner-review rule (2026-12-16, round 3).** A model-level price needs a source that names that model or its series;
  otherwise the row takes its type's class range, basis `class estimate`, with a reason that names no model. A rule whose
  reason gives several models' ranges prices only the models it names, each with its own range. Robodrill spellings
  (alpha, α, a- before a T/D number, the word Robodrill) and options written into the model (w/ 4th axis, PC2, pallet)
  are normalised before comparing. Haas: one rule per model from the published Haas starting prices (+25 % for usual
  options, stated in the reason).
- **Hard faults stop the build** (nothing is written): a group with two kinds or prices; a price that differs from the
  range its reason gives that model; a reason containing "reasoned" or "placeholder"; a price rule whose range is
  neither a range its reason states nor two figures it gives; a class rule whose reason names a model; and, within a
  maker's numbered series (same letters around the number, same type, new or used), a bigger number priced lower.
- **Type conflicts** go to `shops.json` → `meta.checks.type_conflicts` and the build log: a row whose own name (model,
  else the shop's words) says another type than its `kind` (VMC, HMC, lathe, mill, grinder, EDM, CMM, press brake,
  printer, waterjet, saw, weld, laser, plating/tumbler, furnace). Fix the rule in `machines.py`, never the value.
- **Soft flags** go to `shops.json` → `meta.checks.price_soft`: a price range that misses every dollar figure in its
  reason (to review). Kind `other` has no price (no source); capital sums skip unpriced machines and say how many.
