# 3D printers: record format

Made from `../common/template` on 2026-12-23. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope (owner, 2026-12-23: a public library of 3D printers)

In: complete machines that build solid parts layer by layer, from desktop filament and resin printers to industrial
powder, metal and large-format machines. Current products of the best known makers first and most completely; then
machines still widely used though discontinued (say so in `availability`); open designs sold as kits (Voron, RatRig).
Out: 3D pens, food, bioprinting and construction printers, bare hot ends and other parts, scanners, wash-and-cure stations.

One record per machine a buyer chooses between. A bundle with a multi-material unit is its own record only when it is
sold as its own model (Bambu "Combo"): otherwise the unit goes in `multi_material`. Regional and colour variants are not records.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_x2", "vendor": "ExampleMaker", "name": "X2", "family": "X", "country": "CZ",
 "category": "filament", "process": "FDM", "motion": "corexy", "class": "desktop", "availability": "for_sale",
 "build_x_mm": 256, "build_y_mm": 256, "build_z_mm": 256, "layer_min_um": 80, "layer_max_um": 320, "xy_resolution_um": null, "accuracy_um": null,
 "speed_max_mm_s": 500, "accel_max_mm_s2": 20000, "flow_max_mm3_s": 32, "build_rate_cm3_h": null,
 "nozzle_temp_max_C": 300, "bed_temp_max_C": 110, "chamber_temp_max_C": 60, "chamber": "actively heated", "enclosed": true,
 "n_extruders": 1, "n_materials": 16, "multi_material": "AMS, up to 4 units", "materials": "PLA, PETG, ABS, ASA, PA, PC, carbon-filled",
 "laser_W": null, "n_lasers": null, "screen_px": null,
 "size_x_mm": 389, "size_y_mm": 389, "size_z_mm": 457, "mass_kg": 14, "power_max_W": 1000, "noise_dB": 48,
 "open_source": false, "works_offline": true, "connectivity": "Wi-Fi, USB", "camera": true,
 "price_usd": 1199, "price_route": "card", "price_date": "2026-12-23",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...", "kind": "product", "accessed": "2026-12-23"}],
 "field_src": {"build_x_mm": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `filament` (FDM/FFF, fibre-reinforced too), `pellet` (large-format granulate), `resin` (SLA, MSLA, DLP), `powder` (polymer SLS, MJF, SAF), `metal` (LPBF, EBM, binder jet, DED, bound filament sold as a metal system), `jetting` (PolyJet, MJP and similar), `other` |
| | `process` (the maker's word: FDM, MSLA, SLS, MJF, LPBF ...), `motion` (filament only: `corexy`, `bed_slinger`, `cartesian`, `delta`, `gantry`, `idex` when two heads move independently, `toolchanger`, `belt`), `class`: `desktop` (sits on a table, card price), `professional` (office or workshop machine sold to companies), `industrial` |
| | `availability`: `for_sale`, `preorder`, `announced`, `kit`, `discontinued` |
| Build | `build_x_mm`, `build_y_mm`, `build_z_mm` (single-head volume; the smaller two-head volume goes in `notes`; a round bed: x = y = diameter, flag `round_bed`), `layer_min_um`, `layer_max_um`, `xy_resolution_um` (pixel or laser spot, resin and powder), `accuracy_um` (as stated, with its condition in `notes`) |
| Speed | `speed_max_mm_s` and `accel_max_mm_s2` (the maker's maxima; travel-only figures get flag `travel_speed`), `flow_max_mm3_s` (hot end), `build_rate_cm3_h` (powder, metal, pellet), resin: vertical speed `speed_z_mm_h` |
| Heat | `nozzle_temp_max_C`, `bed_temp_max_C`, `chamber_temp_max_C` (only when actively heated), `chamber` (text), `enclosed` |
| Material | `n_extruders` (nozzles that can print), `n_materials` (most in one print, with the maker's add-on), `multi_material` (text), `materials` (the maker's list) |
| Light, laser | `laser_W` (per laser), `n_lasers`, `screen_px` (text, e.g. 15120 x 6230) |
| Body | `size_x_mm`, `size_y_mm`, `size_z_mm`, `mass_kg`, `power_max_W`, `noise_dB` |
| Use | `open_source` (true when hardware design files are published), `works_offline` (prints without an account or cloud, only as stated), `connectivity`, `camera` |
| Commercial | `price_usd` (the plain machine at its regular price; a sale price goes in `notes`), `price_route` (`card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

Measured results from an independent test (real flow, dimensional accuracy, noise, print time of a known part) go in
`specs_extra`: `[{"key": "benchy_time", "value": 17, "unit": "min", "basis": "maker's profile, 0.2 mm", "src": 1}]`.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `volume_L` | build_x × build_y × build_z, in litres |
| `usd_per_L` | price_usd / volume_L |
| `volume_to_machine` | build volume / machine volume |
| `volume_per_kg` | volume_L / mass_kg |
