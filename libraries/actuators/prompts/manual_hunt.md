# Manual hunt: fill Km and inertia facts from maker sheets

Used by ANS-7016/7018 (chatgpt) and ANS-7017/7019 (gemini). Ranked family gaps: `python3 libraries/actuators/manual_gaps.py`.

1. **Pick a family nobody else holds** (your night item names them). Do not repeat a family listed as taken.
2. **Find the maker's user manual or full datasheet.** Official PDF first. Mirrors (e.g. `zj-motor/dynamic-robot-joint-actuators` on GitHub) are secondary: add the flag `secondary_source:<where>`.
3. **File per existing catalog row** with its exact `vendor`, `name` and existing `id` (from `data/actuators.json`); a new `id` makes a duplicate row.
4. **Fields, copied as published; unknown = null:**
   - `R_ohm` + `R_basis`: `phase` or `LL`. File only what the sheet says ("line resistance", "phase-to-phase", "terminal resistance" = LL); say nothing when it says nothing. The builder then reads it as line to line and marks it as assumed (owner, 2026-12-26).
   - `Kt_out_NmA` or `Kt_motor_NmA` + `Kt_basis`: `out_Arms`, `out_Apk`, `motor`. **State A rms or A peak**: the builder computes Km only when the current basis is stated.
   - `ts_curve`: a published torque-speed curve, read at 5 to 15 points (`SCHEMA.md`). Few are on file and it is one of the seven that count.
   - `specs_extra` `flux_linkage` in Wb, `line_line_back_emf_constant` with its unit, the maker's own `motor_constant_Km`, and the no-load speed with its voltage: each is a separate way to Km.
   - `pole_pairs`, `L_mH`, `J_rotor_kgm2` and/or `J_out_kgm2` with a note saying rotor, output or reflected; show unit conversions (g·cm² × 1e-7 = kg·m²; g·mm² × 1e-9 = kg·m²).
   - Servo makers rarely print Kt: file stall torque, stall current, the voltage and winding R as published; do not derive Kt in the drop.
5. **Basis disagreements are not averaged.** If your sheet states a basis that differs from the row's, file it anyway: the builder flags `conflict:R_basis` / `conflict:Kt_basis` and withholds Km for that row (R-1211-1) until a maker sheet settles it. Quote the sheet's exact words in `note`.
6. **Every drop carries a `coverage` list** (families and spaces searched, with an honest `saturated` / `not saturated` verdict). Schema: `SCHEMA.md`.
