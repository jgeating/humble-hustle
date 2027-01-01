# Actuator benchmark: record format and the motor link

Owner request 2026-11-26: extend the motor benchmark to COTS rotary actuators; cost and
sourceability count as much as performance and size. Owner: Claude.
Contributors (Claude sweeps, Codex, Gemini, Dot) all write **drops** in this format; only
`build_actuators.py` merges them into `data/actuators.json`.

## Scope

Rotary robot-joint actuators sold as one unit: motor + gearbox, usually with driver and encoder. An actuator
has a gear ratio above 1:1; a 1:1 product is a motor, with or without a driver (owner 2026-12-18). The build
moves the 1:1 records the sweeps find onto the motor page (`direct.py`); a record with no ratio stays here only
when it is geared (hobby and smart servos publish no ratio but always have a gear train). Gear classes (`derived.class`, set by `gear_class.py`): planetary 1 stage,
planetary 2+ stage, planetary with stages unknown, strain-wave (harmonic), cycloid, spur (smart servos),
gear not stated, ratio unknown. Stage count comes from the maker's stated count in the
record's text, then the model code (P1/P2), then the ratio (≤ 12:1 one stage, ≤ 100:1 two, above three),
the ratio only for records whose gear is planetary; `derived.stages_by` and `class_basis` say which. Every size and torque
is in scope and shown (owner 2026-12-22); the 40–130 mm, 1–200 N·m filter on the page is off until ticked. Linear actuators are out of scope for now.

## One record (JSON)

```json
{
  "id": "cubemars_ak70_10",                 // vendor_model, lowercase, [a-z0-9_]
  "name": "AK70-10 KV100",
  "vendor": "CubeMars", "vendor_local": "酷燃 (T-Motor)", "country": "CN",
  "gear": "planetary",                       // planetary|cycloid|strain_wave|direct|spur|other
  "ratio": 10,
  "integration": ["driver","encoder_motor"], // + encoder_output, brake, can, ethercat, rs485
  "voltage_V": 24,
  "OD_mm": 104, "L_mm": 49.6, "bore_mm": null, "mass_g": 521,
  "T_rated_Nm": 8.3, "T_peak_Nm": 24.8, "speed_rated_rpm": null, "speed_noload_rpm": 148,
  "Kt_out_NmA": 1.23, "Kt_basis": "out_Arms|out_Apk|motor|unknown",
  "R_ohm": null, "R_basis": "LL|phase|unknown",
  "backlash_arcmin": null, "J_out_kgm2": null,
  "price_usd": 459, "price_currency_orig": "USD", "price_orig": 459,
  "price_route": "official_store",           // official_store|aliexpress|taobao|1688|distributor|rfq|forum_quote
  "price_date": "2026-11-26", "qty": 1,
  "buy": "cc_direct",                        // cc_direct (credit card, ships to US)|cn_only|rfq|discontinued
  "lead_time_wk": null,
  "motor_ref": {"motor_id": null, "how": "vendor_states|same_frame|teardown|none", "note": ""},
  "sources": [{"url": "...", "kind": "datasheet|store|forum|teardown|paper", "accessed": "2026-11-26"}],
  "field_src": {"T_peak_Nm": 0, "price_usd": 1},   // index into sources for each number
  "flags": [],                               // e.g. "peak_duration_unknown", "price_reseller", "conflict:<what>"
  "notes": ""
}
```

Rules, same as the motor base: every number cites a source and an access date; copy the
maker's number and convention, never "fix" it, put doubt in `flags`; `null` beats a guess;
forum and marketplace numbers are allowed but their source `kind` says so. Prices: quantity 1,
the currency as listed, converted at the stated date (CNY ÷ 7.2 unless the drop says otherwise).

## Full quantitative field list (owner 2026-11-26: completeness)

"Make sure you collect all the info you can regardless of whether it is plotted. Go for completeness
in quantitative information." Fill **every** field the maker or a seller publishes, plotted or not.
All are optional numbers (null when unpublished); units are in the name; copy the maker's basis.

| Group | Fields |
|---|---|
| Size | `OD_mm`, `L_mm`, `width_mm`, `height_mm` (box-shaped units), `bore_mm` (through-hole), `hollow` (bool: true = through-hole for cables/shaft, false = maker shows a solid shaft), `mass_g` |
| Torque | `T_rated_Nm`, `T_peak_Nm` (repeatable start-stop peak), `T_max_Nm` (one-off instantaneous maximum), `T_peak_duration_s`, `T_stall_Nm`, `T_backdrive_Nm` (output torque to back-drive it; `T_backdrive_cond`) |
| Speed | `speed_rated_rpm`, `speed_noload_rpm`, `speed_max_rpm` |
| Gear | `ratio`, `efficiency_pct` (maker's gearbox or actuator efficiency; `efficiency_cond` says which and where), `backdrivable` (true/false only as stated; `backdrivable_cond`), `backlash_arcmin`, `stiffness_Nm_per_arcmin`, `J_out_kgm2`, `J_rotor_kgm2` |
| Bearing loads | `load_axial_N`, `load_radial_N`, `load_moment_Nm` |
| Electrical | `voltage_V` (nominal), `voltage_min_V`, `voltage_max_V`, `I_rated_A`, `I_peak_A`, `I_basis` (rms/peak/dc), `Kt_out_NmA`, `Kt_motor_NmA`, `Kv_rpm_per_V`, `R_ohm`, `L_mH`, `pole_pairs`, `power_rated_W`, `power_peak_W` |
| Feedback, control | `encoder_motor_bits`, `encoder_out_bits`, `control_rate_kHz`, `comm` (text: CAN, CAN-FD, EtherCAT, RS485…), `brake` (bool) |
| Propeller test (drone and aircraft motors) | `prop_test`: `{"prop", "voltage_note", "esc", "src", "rows": [[throttle %, V, A, N·m, rpm], ...]}`, every row of the largest propeller tested on that winding. `merit.km_test` turns it into `derived.Km_test`. All losses count, so it reads about half the catalogue Km (175 motors, 2026-12-28): compare tested with tested, never with a printed Km |
| Country of manufacture, supply chain risk | not drop fields: `supply.json` holds one sourced entry per maker (factory country, age, size, listing, status, sellers abroad) and the US trade rules per country; `supply_risk.py` turns them into `made_cc`, `derived.risk` (0 to 100) and `risk_why`. An office address or a registration is not a place of manufacture. Trade rules move: re-read them when `as_of` is over three months old |
| Built-in driver: field weakening | not a drop field: `field_weakening.json` holds one sourced rule per maker or family, `field_weakening.py` applies it to joints with a built-in driver as `derived.fw` |
| Environment | `temp_max_C` (winding or case limit), `temp_ambient_max_C`, `ip_rating` (text), `noise_dB` |
| Commercial | `price_usd`, `price_breaks` ([{"qty", "usd"}]), `moq`, `lead_time_wk`, `warranty_months` |

**Peak torque (owner 2026-12-04, HFB-0267):** the catalog ranks by the repeatable start-stop peak. Put the maker's
start-stop (repeated, 启停) peak in `T_peak_Nm` and the one-off instantaneous or momentary maximum (瞬时最大) in
`T_max_Nm`. When the maker prints a single peak without saying which, it goes in `T_peak_Nm` with flag
`peak_basis_unknown`. A row flagged `T_peak_is_instant...` is kept but left out of peak rankings until fixed.

**Resistance: line to line unless the maker says otherwise (owner 2026-12-26).** In robot motors and joints a resistance printed without
a basis is nearly always line to line. A drop still files only what the sheet says (`R_basis` `unknown` or missing); the builder then
sets `R_basis` to `LL` with `R_basis_how` `assumed`, and the page says so. A sheet that says one phase stays `phase`. Two sources that
state different bases still withhold Km. The ampere behind a torque constant is not covered by this rule: unstated stays unused.

**Torque-speed curve:** `ts_curve`: `[{"V": 48, "kind": "peak|continuous|measured|calculated|published", "read": "vector|traced|table|equation",
"points": [[rpm, N·m], ...], "eff": [[rpm, N·m, %], ...], "cond": "winding 100 °C", "src": 0}]`, at the output for a joint, at the shaft
for a motor. Only published curves, never one worked out from Kt and R; `calculated` is a line the maker itself simulated or drew straight from no load to stall, `published` a chart whose maker does not say if it was tested; a traced one is redrawn over the original before it is filed
([`common/curves.py`](../common/curves.py)).

Anything else with a number (thermal resistance, time constants, holding torque, repeatability…)
goes in `specs_extra`: `[{"key": "thermal_resistance", "value": 1.2, "unit": "K/W", "basis": "...", "src": 0}]`.
Flags: `doubt:<field> <sentence>` is shown and, on R, Kt, Kv, Km or J, withholds the motor constant or inertia; `noted:<field> <sentence>` is shown only.
`settled: "reviews/<file>"` with `clears: [flags word for word]` ends old disagreements the maker's document decides, without changing a value.
Keys the builder reads for Km: `stall_torque_<V>V` with `stall_current_<V>V` (supply amps, `7_4V` for 7.4 V), `speed_torque_gradient`
(rpm/mN·m), `mechanical_time_constant` (ms), `motor_constant_Km` (N·m/√W; a basis starting "worked out" when the maker does not print it).
Each filled number gets its `field_src` index. A completeness drop may carry only `vendor`, `name`
(exactly as in the registry, so it merges onto the existing row), the fields it adds, and sources.

## Sourceability score (0–3, computed, not entered)

3 = buy today by card, ships to US, price listed · 2 = listed price but China-only marketplace or
distributor · 1 = RFQ / quote only · 0 = discontinued or no buying route found.

## Derived (computed by `build_actuators.py`, never entered)

| Quantity | Formula | Why |
|---|---|---|
| Peak torque density | T_peak / m [N·m/kg] | the headline actuator number |
| Cost per peak N·m | price / T_peak [$/N·m] | the owner's cost lens |
| Output Km | Kt_out / √R (only when the ampere is stated), else speed constant, back-EMF or flux linkage with R (`merit.py`) | heat per torque at the output |
| `km_ways`, `km_agree`, `km_off` | every separate way to Km the sheet allows, how many agree within 10 % and how many do not (`km_methods.py`) | can the number be trusted |
| Watts at rated torque | (T_rated / Km_out)² | owner rule: every operating point shows dissipation |
| Motor-side peak torque | T_peak / ratio | the link below |

## The motor ↔ actuator link (proposal for the owner)

1. **Reflect every actuator to the motor side.** Motor-side torque T/N and, when R and Kt are
   published, motor-side Km = Km_out / N. These points drop onto the motor plots as hollow
   markers, so a geared actuator and a bare motor sit on one chart.
2. **Name the motor inside when known** (`motor_ref`): vendor statement > same-frame match
   (OD, KV, pole count all agree) > teardown. Never inferred from the name alone.
3. **Synthesize the other way:** any motor in the motor base × a gear ratio N and an efficiency η
   gives a predicted actuator point (T_peak·N·η, mass + gearbox mass ≈ k·T_out). This is
   how a reference design (`reference.local.json`, e.g. your own target) appears on the actuator chart, labelled baseline, unvalidated,
   until verified claims exist.
4. **Compare at equal reflected inertia, not equal ratio.** Higher N always wins Km_out and
   loses transparency; the chart colours by gear class so single-stage planetary and strain-wave never mix silently.

## Lineage drops: clones, white labels and where things are made

Owner 2026-11-26: "find out which are clones or white labels of each other. And where they're
actually made." Lineage goes in its own drop (`"kind": "lineage"`), never in product records:

```json
{"drop": "claude_lineage_vendors", "kind": "lineage", "author": "...", "date": "2026-11-26",
 "vendors": [{"vendor": "RobStride", "legal_entity": "...", "legal_entity_local": "灵足时代…",
   "hq": "Beijing, CN", "made_in": "City, Country", "made_in_basis": "factory address on manual",
   "role": "designer_maker|brand_only|reseller|oem_factory|unknown",
   "sources": [{"url": "...", "kind": "registry|official|manual|news|forum|teardown", "accessed": "..."}],
   "confidence": "confirmed|likely|suspected|unknown", "notes": ""}],
 "links": [{"members": ["<actuator id>", "<actuator id>"],
   "relation": "white_label|clone|shared_platform|same_component|licensed|unrelated",
   "made_by": "...", "made_in": "...",
   "evidence": [{"kind": "identical_specs|identical_drawing|same_photo|same_manual|statement|registry|teardown|patent",
                 "detail": "...", "url": "..."}],
   "confidence": "confirmed|likely|suspected|ruled_out", "notes": ""}]}
```

Relations: `white_label` = same product sold under another brand; `clone` = copied design, different
maker; `shared_platform` = same motor or gearbox inside, different product; `same_component` = specs
match only because both use one catalogue part (e.g. a size-20 strain-wave gear's own ratings);
`corporate_only` = investor, parent, alumni or incubator tie between companies, no shared product (never grouped);
`unrelated` = looked alike, checked, not related. Vendor entries may add `designs_own` (bool); links may add
`company_relation` (free text). Matching spec sheets alone are `suspected`; a
shared drawing, manual, photo, factory address or a statement makes it `likely` or `confirmed`.

## Does it suit a dexterous robot (owner, 2027-01-01)

`derived.fit` (a group of `robot_fit.json`), `derived.sense` (`in` = load sensing built in, `opt` = an option) and `fit` = {why, url}. Written by
`robot_fit.py` from `robot_fit.json`, where a reader sorted every product family of every maker. The page opens on `yes`.

- In: planetary joints of one or two stages in a compact body; harmonic joints with load sensing, built in or orderable; cycloids of about 80 % efficiency or
  more, easily turned from the output, or with load sensing; any other joint sold for humanoid, legged, hand or force-controlled arm robots.
- A version without a sensor whose sister product has one is out; an option in the order code is in.
- "Not found" is not "no": `sensor` and `cycloid` are groups of their own, so a later find moves a family without touching the rules.
- A new product gets `rule()` until someone reads it; the page says "Sorted by rule, not read yet".
