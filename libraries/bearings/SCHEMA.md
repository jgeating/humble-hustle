# robot bearings: record format

Made from `../common/template` on 2026-12-29. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric.

## Scope (owner, 2026-12-29)

In: rolling bearings that suit robot joints: **crossed roller**, **thin section** and **four-point contact** first; then small angular
contact bearings, single and as **matched sets sold as a set** (back to back, face to face, tandem), double row angular contact, compact
axial-radial rotary table bearings, and thin deep groove series (67, 68, 69 and inch thin sections). Outer diameter about 10 to 400 mm.
Out for now: heavy industrial bearings (spherical, cylindrical, tapered roller, slewing rings with gear teeth, 62/63 and heavier deep
groove series), housed units, linear bearings, plain bearings.

One record per part number **of one maker**. Variants that differ only in seal, cage, grease, clearance or precision class are ONE record: the open,
normal-precision one, with the others in `variants` (text), unless size, load or weight differ. A shop's own brand is a maker; a shop selling another maker's
bearing adds a price to that maker's record.

## Interchangeable bearings

Many makers sell the same size under other numbers. Never merge them: each keeps its own record, loads, weight and price. The builder groups them
by `size_key`: same kind, same bore, outer diameter and width (within 0.03 mm), same mounting (plain rings, bolt holes or flange), same number of
rows or bearings in the set, contact angle in the same band (up to 20, 35, 50, 90 degrees), and face-to-face or tandem sets apart from back-to-back ones (universal
pairs count as back to back). The page shows one dot per size and lists every maker of that size when it is opened. A match is a match of outside size only:
hole pattern, corner radius, exact contact angle, split ring, precision, clearance and preload still need checking. Equivalents a maker prints go in `equivalents` (text).

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_xr5008", "vendor": "ExampleMaker", "name": "XR5008", "family": "XR", "country": "JP", "category": "crossed_roller",
 "bore_mm": 50, "OD_mm": 66, "width_mm": 8, "corner_r_mm": 0.6, "pitch_d_mm": 57, "mount": "plain", "ring_split": "outer", "contact_angle_deg": 45,
 "arrangement": null, "n_in_set": 1, "width_each_mm": null, "n_rows": 1, "C_dyn_kN": 5.1, "C0_stat_kN": 7.19, "C_dyn_ax_kN": null, "C0_stat_ax_kN": null,
 "M0_Nm": null, "M_dyn_Nm": null, "load_basis": "ISO 281 / ISO 76, radial", "moment_stiff_Nm_mrad": null, "stiff_ax_N_um": null, "friction_Nm": null,
 "speed_grease_rpm": null, "speed_oil_rpm": null, "runout_um": null, "precision": "P0 to P2", "clearance": "CC0 or C0", "preload_N": null,
 "seal": "open", "variants": "UU sealed", "material": "bearing steel", "lubrication": "grease", "temp_max_C": 80, "mass_g": 80,
 "price_usd": 95, "price_unit": "each", "price_route": "card", "price_date": "2026-12-29", "stock": "in stock",
 "offers": [{"seller": "Example Shop", "price_usd": 95, "url": "https://...", "date": "2026-12-29"}], "equivalents": "THK RB5008", "cad_url": "https://...",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...#page=12", "kind": "datasheet", "accessed": "2026-12-29"}], "field_src": {"C_dyn_kN": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number published; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `crossed_roller`, `four_point` (four-point or X-type contact, thin or not, incl. QJ), `thin_radial` (thin section deep groove, type C, and 67/68/69 series), `thin_angular` (thin section angular contact, type A, one bearing), `angular` (one angular contact bearing), `angular_set` (a matched set with its own part number or price), `angular_double` (one bearing with two rows), `axial_radial` (rotary table bearings such as YRT), `unknown` |
| Size | `bore_mm`, `OD_mm`, `width_mm` (axial, of the whole part or whole set as mounted), `width_each_mm` and `n_in_set` (sets), `n_rows`, `corner_r_mm`, `pitch_d_mm` (roller or ball circle, only if printed), `mount` (`plain`, `holes`, `flange`), `ring_split` (`outer`, `inner`, `none`), `mass_g` (whole part or whole set) |
| Contact | `contact_angle_deg`, `arrangement` for sets: `DB` (back to back), `DF` (face to face), `DT` (tandem), `TBT` and so on, `universal` |
| Load | `C_dyn_kN`, `C0_stat_kN` (basic dynamic and static RADIAL ratings; of the whole set for a set), `C_dyn_ax_kN`, `C0_stat_ax_kN` (axial), `M0_Nm` (static moment rating), `M_dyn_Nm`, `load_basis` (standard or life, exactly as printed; say so when a maker rates at another life than 10^6 turns) |
| Behaviour | `moment_stiff_Nm_mrad`, `stiff_ax_N_um`, `friction_Nm` (starting or running torque), `speed_grease_rpm`, `speed_oil_rpm`, `runout_um`, `precision`, `clearance`, `preload_N` |
| Build | `seal` (`open`, `shielded`, `sealed`), `variants`, `material`, `lubrication`, `temp_max_C` |
| Commercial | `price_usd` for ONE part or ONE set as sold (`price_unit` `each`, `pair`, `set`; `price_route` `card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date`, `stock`, `offers`, `equivalents`, `cad_url` |

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `size_key`, `n_same` | the interchange group and how many makers sell that size |
| `M0_cmp` | the printed static moment rating; else, for one crossed roller bearing, C0 x roller circle / 2 (the static equivalent load the makers print, with moment alone), marked as worked out. The circle is the maker's, else that of an interchangeable bearing, else the middle of bore and outer diameter (plain rings). No figure for other kinds without a printed one |
| `section_mm`, `thin` | (OD - bore) / 2; thin when the section is at most 1/6 of the bore |
| `C0_per_kg`, `M0_per_kg`, `C0_per_usd` | static radial load and moment over weight and price |
