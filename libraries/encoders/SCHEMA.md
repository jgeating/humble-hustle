# encoders: record format

Started 2026-12-22 at the owner's request. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope

In: bought position sensors for motors, robot joints and linear axes: encoder chips, breakout boards, bearingless kits (a ring,
disc or scale plus a reading head), complete housed encoders with a shaft or hollow shaft, and linear encoders. Absolute and
incremental; magnetic, optical, inductive, capacitive; resolvers too. Out: potentiometers, plain Hall switches, tachometers, whole
motors or actuators with an encoder inside (those are in `motors` and `actuators`; link them with `related`), bare magnets.

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_ring_40", "vendor": "ExampleMaker", "name": "Ring 40", "family": "Ring", "country": "SI",
 "category": "kit", "technology": "magnetic", "geometry": "off_axis", "motion": "rotary", "absolute": true, "multiturn": false,
 "resolution_bits": 18, "accuracy_deg": 0.05, "repeatability_deg": 0.004, "noise_deg": 0.002, "latency_us": 10, "update_rate_kHz": 16,
 "speed_max_rpm": 10000, "bore_mm": 28, "OD_mm": 42, "thickness_mm": 7, "mass_g": 18, "air_gap_mm": 0.2, "air_gap_tol_mm": 0.1,
 "voltage_min_V": 4.5, "voltage_max_V": 5.5, "current_mA": 90, "temp_min_C": -30, "temp_max_C": 85, "ip_rating": "IP40",
 "interfaces": ["BiSS-C", "SSI", "SPI"], "price_usd": 145, "price_route": "card", "price_date": "2026-12-22",
 "images": [{"url": "https://...", "page": "https://...", "kind": "product"}],
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "2026-12-22"}],
 "field_src": {"resolution_bits": 0, "accuracy_deg": 0}, "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Kind | `category`: `chip` (sensor IC you put on your own board), `board` (chip on a small board, sold ready), `kit` (bearingless: ring, disc or magnet plus a reading head), `housed` (own bearings, shaft or hollow shaft), `linear` (reads along a line), `other` |
| | `technology`: `magnetic` (Hall, AMR, GMR, TMR; say which in `sensing`), `optical`, `inductive`, `capacitive`, `resolver`, `other` |
| | `geometry`: `on_axis` (magnet on the shaft's end), `off_axis` (ring around a hollow shaft), `linear`; null for housed ones |
| | `motion`: `rotary` or `linear`; `absolute` (true: knows its angle at power-up), `multiturn` (true: also counts turns with the power off) |
| Fineness | `resolution_bits` (per turn, absolute, or log2 of the counts after x4 decoding for incremental; flag `derived:resolution_bits` when worked out), `counts_per_rev` (as printed), `resolution_um` (linear) |
| How right | `accuracy_deg` (plus or minus, over a full turn, as delivered; flag `accuracy_after_calibration` when it needs the user's own calibration), `accuracy_um` (linear, plus or minus; say per what length in notes), `repeatability_deg`, `noise_deg` (RMS), `hysteresis_deg`. Printed in arcseconds: divide by 3600 |
| How fast | `latency_us` (angle to output), `update_rate_kHz`, `speed_max_rpm`, `speed_max_mps` (linear) |
| Size | `OD_mm`, `bore_mm` (through hole a shaft can use), `thickness_mm` (stack height, ring and head together), `length_mm`, `width_mm` (chips, boards, heads), `mass_g` |
| Mounting | `air_gap_mm` (nominal), `air_gap_tol_mm` (plus or minus), `magnet_mm` (diameter asked for), `stray_field_immune` (true or false when the maker says so) |
| Electrical | `voltage_min_V`, `voltage_max_V`, `current_mA`, `interfaces` (list: SPI, I2C, PWM, ABI, UVW, SSI, BiSS-C, EnDat 2.2, HIPERFACE, RS-485, CANopen, EtherCAT, IO-Link, analogue sin/cos ...) |
| Rating | `temp_min_C`, `temp_max_C`, `ip_rating`, `safety` (text: SIL, ASIL, PL as printed) |
| Commercial | `price_usd` (quantity one), `price_route` (`card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

A family with many ring sizes: one record per size, since bore, diameter and accuracy change. Interfaces, connectors and cable
lengths do not make new records. Pictures are a key field: 1-3 direct URLs from the maker's own page.

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `step_deg` | 360 / 2^resolution_bits: the smallest step it reports |
| `accuracy_arcmin` | accuracy_deg x 60 |
| `true_bits` | log2(360 / (2 x accuracy_deg)): how many of the bits are right before calibration |
| `tip_error_um` | accuracy_deg in radians x 500 mm: the error at the end of a 0.5 m link when this encoder sits on the joint |
