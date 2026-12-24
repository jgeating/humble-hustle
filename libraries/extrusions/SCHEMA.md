# Closed aluminium profile library: record format

Owner request 2026-12-13: a sourced library of closed rectangular or square aluminium hollow profiles with
longitudinal bores or screw channels in the corners, built the way the actuator library is (`../actuators/`).
Contributors write **drops**; only `build_extrusions.py` merges them into `data/extrusions.json`. Metric only.

## Scope

In: pneumatic cylinder barrel profiles (ISO 15552 / ISO 6431 / VDMA 24562, ISO 21287 compact, ISO 6432 is round
and out), tie-rod or corner-hole profiles, closed structural profiles whose corners carry a bore or screw channel.
Out: open T-slot / 80/20-style profiles (keep a borderline closed-face slotted tube only with flag
`borderline:slotted`), round tube without corner features, plain rectangular tube with no corner bores.

## One record (JSON)

```json
{
  "id": "examplealu_cyl40",                  // supplier_partnumber, lowercase, [a-z0-9_]
  "supplier": "ExampleAlu", "maker": null,   // who sells it; who extrudes it if different and stated
  "part_number": "CYL-40-ISO", "name": "ISO 15552 barrel, bore 40",
  "country": "DE",
  "kind": "cylinder_barrel",                 // cylinder_barrel | tie_rod_profile | corner_hole_structural | other
  "standard": "ISO 15552",                   // or null
  "outer_w_mm": 52, "outer_h_mm": 52,        // outer envelope (square: both equal); lugged barrels: A, across the lugs on the diagonals (2026-12-15)
  "bore_mm": 40, "bore_shape": "round",      // main longitudinal bore (cylinder barrels) or null; round | rect | other
  "inner_w_mm": null, "inner_h_mm": null,    // rectangular inner cavity, when that is the main hollow
  "wall_mm": 3.0,                            // thinnest published wall; say where in notes
  "corner_hole_d_mm": 5.0, "corner_holes": 4,
  "corner_thread": "M6",                     // thread size it takes, or null
  "corner_hole_type": "tap_ready",           // threaded | tap_ready | clearance | screw_channel | unknown
  "corner_hole_pitch_mm": 38,                // centre-to-centre spacing of corner holes, if published
  "alloy": "6063", "temper": "T5",           // 6061 | 6063 | 6060 | 6082 | 6005 | other; temper as written
  "area_mm2": null,                          // published cross-section area; the builder computes its own
  "mass_kg_m": null,                         // published mass per metre; the builder checks it
  "Ix_mm4": null, "Iy_mm4": null, "Wx_mm3": null, "Wy_mm3": null,   // published only
  "bore_finish": "anodized, honed",          // text
  "lengths_mm": [500, 1000, 2000, 3000],     // stock lengths; "cut_to_length": true when sold cut to order
  "cut_to_length": true,
  "price_usd_m": null, "price_orig": null, "price_currency_orig": null, "price_unit": "per_m",
  "price_date": "2026-12-13",
  "purchase_route": "credit_card",           // credit_card | rfq | both | distributor
  "moq": null, "moq_unit": "m",
  "ship_region": ["EU", "US"],
  "drawing": {"url": "...", "kind": "pdf|image|cad"},   // the supplier's section drawing, if any
  "sources": [{"url": "...", "kind": "datasheet|catalog|store|drawing|marketplace|forum", "accessed": "2026-12-13"}],
  "field_src": {"outer_w_mm": 0, "price_usd_m": 1},     // index into sources for each number
  "flags": [], "notes": ""
}
```

**Synthetic example**: numbers above are made up to show the format.

Rules: every number cites a source and access date (`field_src`); copy the supplier's number and convention, never
"fix" it, put doubt in `flags`; `null` beats a guess. Dimensions read off a drawing: flag `from_drawing:<field>`.
Imperial-only pages: convert, show the conversion in `notes`, flag `converted_units`. Prices: quantity 1 at the
smallest stock length, normalised per metre in `price_usd_m`, with the listed price and currency kept in
`price_orig` / `price_currency_orig` and `price_unit` (`per_m`, `per_piece_<L>mm`). FX: CNY ÷ 7.2, EUR × 1.08,
GBP × 1.27, JPY ÷ 150, INR ÷ 84, TRY ÷ 51.5 (2026-12-24) unless the drop says otherwise.

## Envelope convention (library agent, 2026-12-15, from the spot check)

For barrels with corner lugs ("mickey-mouse"), `outer_w_mm` is **A**: the envelope with the lugs on the diagonals, the
number that says whether the barrel fits inside the ISO head. Makers that print **S** (lugs on the axes, drawing turned
45°) give `S` in notes and A = S − T(√2 − 1) filed with flag `envelope_from_S`. For profiles that are not 4-fold
symmetric, `outer_w_mm` is the width and `outer_h_mm` the height over any top lugs or flats, as drawn.

## Sections (owner 2026-12-15, replaces the 2026-12-13 "exact sections only" rule)

The cross section is the core of this library; wall thickness is dropped as a target (file it only when published).

| Level | Needs |
|---|---|
| L1 | `outer_w_mm` and the maker's section image (`drawing` or `images`) |
| L2 | a vector outline in `section`: the maker's CAD, else traced from the maker's datasheet drawing. The builder computes area, kg/m and stiffness from it |

```jsonc
"section": {
  "basis": "maker_cad",          // maker's DXF/STEP; or "maker_dimensioned_drawing" (every coordinate read off a dimensioned drawing);
                                 // or "traced_drawing" (outline traced from the maker's drawing, scaled to the published outer size)
  "source": {"url": "...", "file": "DNC-50_profile.dxf", "accessed": "2026-12-13"},
  "by": "claude", "checked_by": null,        // who transcribed it; a different agent that re-derived it, if any
  "outer": [[x, y], [x, y, bulge], ...],     // mm, closed loop; bulge = tan(arc angle / 4) of the segment starting there (DXF convention)
  "holes": [[[x, y], ...], {"circle": [cx, cy, d]}]
}
```

`section.gate()` refuses any other basis, a missing source URL or transcriber, and an outer loop whose extent differs
from `outer_w_mm` x `outer_h_mm` by more than 0.05 mm. A section counts as **checked** when a second agent re-derived
it, or its computed kg/m is within 3 % of the maker's published `mass_kg_m` (`section.checked`). Unchecked sections
are drawn and plotted, ringed red. A published area, mass or Ix more than 10 % from the section is flagged
`check:<field>`. The raw drawing or CAD file stays in the private archive; only the outline lands here.

## Re-drawn sections (`recad/`, 2026-12-16)

Owner 2026-12-16: "work out the process, and then swap out images with these re-cadded views". A re-drawn section
("re-CAD") is the maker's dimensioned drawing rebuilt as a small parametric sketch: one file per profile,
`recad/<record id>.json`, written by an agent and compiled by `tools/recad.py` (shapely). Format, checks and the
step-by-step process: [`prompts/recad_brief.md`](prompts/recad_brief.md).

- Every parameter carries where it came from: `dim` (printed), `table`, `scaled` (measured off the drawing), `std`, `derived`.
- `tools/recad.py` writes a `compiled` block: the loops, a hash of the sketch, and the checks (envelope exact, area,
  kg/m against the maker's or a same-die `reference`, thinnest wall round the bore). `tools/recad_overlay.py` lays the
  section on the maker's drawing and stores the mismatch (`overlay`).
- The build (no shapely needed) turns a compiled file into `section.basis = "redrawn_drawing"`, refuses it when the
  sketch changed since it was compiled (flag `recad:`), and prefers it to any section but the maker's own CAD. Its
  picture is drawn in the house style (`section_svg.py`: hatched, outlined, overall sizes, "re-drawn from <maker>
  drawing" in the caption) and becomes the profile's picture everywhere, ahead of the supplier photo.
- Checked as any section: within 3 % of the maker's published kg/m, or re-derived by a second agent. A same-die
  reference kg/m and the overlay are shown, but do not tick it.
- The maker's drawing itself stays in the private repository; the file cites its URL.

## Derived (computed by `build_extrusions.py`, never entered)

| Quantity | Formula |
|---|---|
| `area_mm2_calc` | exact section only (arcs integrated to sagitta < 0.0001 mm) |
| `mass_kg_m_calc` | area × density (6061: 2.70, 6063/6060: 2.69, 6082: 2.70, other: 2.70 g/cm³) |
| `Ix_mm4_calc`, `Iy_mm4_calc`, `Wx_mm3_calc`, `Wy_mm3_calc` | from the same section about its centroid |
| `EI_x_Nm2` | E × I, E = 69 GPa for 6xxx alloys (68.9 for 6063, 68.9 for 6061 per MMPDS; 69 used) |
| `EI_per_kg_m` | EI_x / mass per metre |
| `sourceability` | 3 card + price, 2 price via distributor, 1 RFQ, 0 none |

## Notes added at the first build

- 2026-12-13: idealised sections (outer rectangle − bore − corner circles) removed on the owner's rule; see above.
- Spot-check findings are flags (`spotcheck:missed|unsupported|differs|doubtful:<field>`), never edits to the drops.
- Records of one supplier table read by several drops merge on supplier + series + outer size + bore.
