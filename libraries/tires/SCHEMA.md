# scooter tires: record format

Made from `../common/template` on 2026-12-23. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric unless the name says inches.

## Scope (owner, 2026-12-23)

In: air-filled tires for electric kick scooters and other small-wheeled personal vehicles, **10 inch nominal outer
diameter at most** (10x3.0, 80/65-6, 10x2.5, 9x3, 8.5x3, 8x2, 200x50, 6x2 ...). High-performance tubeless tires come
first and most completely: racing and street compounds, slicks, soft and dual compounds, wide profiles, radials. Tubed
tires are in too.

The nominal diameter is the whole tire, not the rim. A moped tire such as 3.50-10 fits a 10 inch *rim* and is about 17
inches across: out. 11 inch tires (90/65-6.5, 100/65-6.5, 110/50-6.5) are out. A tire sold as 10 inch that measures a
little over 254 mm when inflated (10x3 is often 255 to 265 mm) is in.
Tires sold as 10 inch that measure up to about 10.6 inch stay in (owner, 2026-12-23).
Solid, honeycomb and foam-filled tires are in since 2026-12-23 as the lowest priority: `category` `solid`, listed last.
Out: bicycle tires, inner tubes sold alone. A motor with a tire on it belongs in `../hub_motors/`.

One record per tire model AND size. A front/rear or tread variant sold under its own code is its own record; colours are not.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_grip_r_10x3_0", "vendor": "ExampleMaker", "name": "Grip R 10x3.0", "family": "Grip R", "country": "IT",
 "size": "10x3.0", "size_alt": "80/65-6", "category": "tubeless", "use": "racing", "tread": "slick", "construction": "radial",
 "nominal_in": 10, "OD_mm": 257, "width_mm": 78, "rim_in": 6, "rim_width_mm": 63, "tread_depth_mm": 3.5,
 "mass_g": 900, "load_kg": 150, "speed_max_kmh": 100, "pressure_max_bar": 3.5, "ply": 4, "hardness_shoreA": 52,
 "compound": "soft, silica", "self_sealing": false, "road_legal": "E-mark (ECE R75)", "fits": "Dualtron Thunder, Kaabo Mantis",
 "price_usd": 65, "price_route": "card", "price_date": "2026-12-23",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...", "kind": "product", "accessed": "2026-12-23"}],
 "field_src": {"OD_mm": 0, "mass_g": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number published; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `tubeless`, `tubed`, `either` (the maker says it runs with or without a tube), `solid` (needs no air), `unknown` (not stated) |
| | `use`: `racing`, `kart` (kart and mini-kart tires, for 5 and 6 inch rims: the stickiest tubeless rubber this size, but no scooter rim takes them), `street_performance` (sold on grip or speed), `commuter`, `off_road`, `winter` |
| | `tread`: `slick`, `semi_slick`, `street`, `knobby`, `studded`; `construction`: `radial`, `bias`, or null when not stated |
| Size | `size` (as moulded or sold), `size_alt` (the other marking for the same tire), `nominal_in` (outer diameter in inches as sold, 10 at most), `OD_mm` and `width_mm` (measured or published in millimetres; never worked out from the nominal inches), `rim_in` (bead seat diameter), `rim_width_mm` (recommended or measuring rim), `tread_depth_mm` |
| Rating | `load_kg`, `speed_max_kmh` (from the speed letter: J 100, K 110, L 120, M 130 ..., the letter goes in `notes`), `pressure_max_bar` (the sidewall maximum; 1 psi = 0.06895 bar), `ply`, `road_legal` (text: E-mark, DOT) |
| Rubber | `compound` (text), `hardness_shoreA`, `self_sealing` (true when sold with a sealing gel layer), `mass_g` |
| Fit | `fits` (scooter models the maker or shop names), `maker` (who moulds it, when it is sold under another brand) |
| Commercial | `price_usd` for ONE tire (`price_route` `card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

A size printed as inches only leaves `OD_mm` and `width_mm` empty. A shop's measured value is allowed with its source `kind` `store`.
Test figures from an independent review (grip, rolling resistance, wear) go in `specs_extra`:
`[{"key": "rolling_resistance", "value": 12.3, "unit": "W", "basis": "one tire, 25 km/h, 80 kg", "src": 1}]`.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `width_to_OD` | width_mm / OD_mm |
| `usd_per_kg` | price_usd / mass_kg |
| `load_per_kg` | load_kg / mass_kg |
