# gears and unhoused gearsets: record format

Made from `../common/template` on 2026-12-27. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric.

## Scope (owner, 2026-12-27)

In: bare gears and gearsets sold without a housing: **miter and bevel** first, then **planetary sets** (sun, planets, ring, with or
without carrier), **spur** and helical gears, internal ring gears, and **differential gear kits** (side and spider gears for cars, ATVs,
karts: strong and cheap). High power at a reasonable price leads: hardened steel gears that carry about 20 N·m to 1,500 N·m, sold in ones,
with a listed price. Soft steel, stainless, brass and plastic only where they are the common, cheap choice of a well-known maker.
Out: gearboxes in a housing (`../gearboxes/`), racks, worms, timing pulleys, chain sprockets, gears below about 2 N·m.

One record per part number. A pair sold as a pair (spiral bevel, hypoid) is one record with both tooth counts. A size range that differs
only in bore is one record per bore only when the price or the strength differs; else the bores go in `bores`.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_mm3_25", "vendor": "ExampleMaker", "name": "MM3-25", "family": "MM hardened miter", "country": "JP",
 "category": "miter", "tooth": "straight", "sold_as": "single", "module_mm": 3, "teeth": 25, "ratio": 1, "shaft_angle_deg": 90, "pressure_angle_deg": 20,
 "face_mm": 15, "OD_mm": 79.2, "pitch_d_mm": 75, "bore_mm": 20, "bore_kind": "keyway", "hub_d_mm": 50, "L_mm": 38, "mount_dist_mm": 60,
 "material": "SCM415", "material_class": "case_hardened", "hardness": "HRC 60, carburised", "finish": "ground", "grade": "JIS 3",
 "T_bend_Nm": 120, "T_surface_Nm": 80, "T_basis": "100 rpm, one direction, 10^7 cycles", "T_max_Nm": null, "speed_max_rpm": null, "backlash_mm": 0.1,
 "mass_g": 780, "price_usd": 95, "price_unit": "each", "price_route": "card", "price_date": "2026-12-27", "stock": "in stock",
 "mates_with": "itself", "cad_url": "https://...", "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-27"}], "field_src": {"T_bend_Nm": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number published; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `miter` (1:1 at 90°), `bevel` (other ratios or angles), `differential` (side and spider gear kits), `planetary` (sets), `spur`, `helical`, `internal` (ring gears), `unknown`; `tooth`: `straight`, `spiral`, `zerol`, `hypoid`, `helical`; `sold_as`: `single`, `pair`, `set` |
| Teeth | `module_mm` (outer end for bevels; 25.4 over the diametral pitch), `teeth`, `teeth2` (the mate of a pair, or the ring of a planetary set), `teeth_planet`, `n_planets`, `ratio`, `shaft_angle_deg`, `pressure_angle_deg`, `helix_deg`, `face_mm` |
| Size | `OD_mm`, `pitch_d_mm`, `bore_mm`, `bores` (text), `bore_kind` (`plain`, `keyway`, `setscrew`, `spline`, `D`, `hex`), `hub_d_mm`, `L_mm`, `mount_dist_mm` (apex to back face), `mass_g` |
| Strength | `T_bend_Nm`, `T_surface_Nm` (allowable, tooth bending and tooth surface, on THIS gear), `T_rated_Nm` (when the maker prints one rating only), `T_max_Nm`, `T_basis` (speed, direction, life, exactly as printed), `speed_max_rpm` |
| Material | `material` (as printed), `material_class`: `case_hardened` (carburised), `teeth_hardened` (induction or flame hardened teeth), `alloy_tempered` (such as 4140 or SCM440 through hardened), `soft_steel`, `stainless`, `sintered`, `cast_iron`, `brass`, `aluminium`, `plastic`, `unknown`; `hardness`, `finish` (`ground`, `lapped`, `cut`, `forged`, `sintered`, `moulded`), `grade` (AGMA, ISO, DIN or JIS), `backlash_mm` |
| Commercial | `price_usd` for ONE item as sold (`price_unit` `each`, `pair`, `set`; `price_route` `card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date`, `stock` |

Ratings of different makers rest on different speeds, lives and safety factors: always copy `T_basis`. Fatigue ratings are usually for one
direction of load; a gear loaded both ways, or a gear between two others (the middle gear of a differential), carries about 2/3 of that.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `T_pub` | the lowest published allowable torque of this gear |
| `T_est` | torque on THIS gear (the small one when a pair is sold together): the lower of tooth bending (Lewis formula at the middle of the face; bevels and miters reduced for load in both directions) and tooth surface (a limit per material class). One method for every maker, fitted to KHK's printed long-life ratings (2026-12-27: medians 0.8 to 1.3 of them). Materials without a rated gear to fit get none, and so does a bevel whose mate cannot be told. **An estimate to compare gears, not a rating** |
| `T_cmp` | `T_est`, for comparing makers on one footing |
| `T_per_usd`, `T_per_kg` | `T_cmp` over the price of one gear, over its weight |
