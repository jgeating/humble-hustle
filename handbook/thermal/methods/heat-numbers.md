---
owner: thermals
status: draft
last_reviewed: 2026-12-25
sources:
  - "FEMis thermal contact reference (Apache-2.0)"
  - "Chalmers thesis with RUAG Space, M3 screws in vacuum: https://odr.chalmers.se/items/a5aac5b6-e6f3-4542-9e7f-4bfa3bff6607/full"
  - "Goddard box test: https://tfaws.nasa.gov/wp-content/uploads/TFAWS23-PT-5-Presentation.pdf (read by the thermal lead)"
  - "Pads under four and six bolts, IAC-13 C2.P.47, Moeini et al. 2013, tables 3 and 4"
  - thermal lead's review at the sources, 2026-12-25
  - "NASA OCHMO-TB-009, touch temperature (equation and constants on its page 10)"
  - "Electronics Cooling, September 2015, fan curve beside a wall"
---

# Heat numbers to carry as a range

**Use it when:** a heat model needs a joint, a touch limit or a fan curve and nothing has been measured.
**Result you get:** a low and a high value. Run both; if the answer changes the design, say so in the report.

## Heat across a dry joint

| Joint | Low | High | Note |
|---|---|---|---|
| Bolted aluminium, dry, in air | 1,000 W/m²K | 5,000 W/m²K | Only on area that really touches, near the screws. Little crosses midway between them; a 0.3 mm relief passes about 90 |
| Friction foil (diamond-coated), dry | 800 W/m²K | 2,000 W/m²K | Our estimate |
| One dry M3 screw, whole screw | 0.2 W/K | 1.1 W/K | Measured 0.55 to 1.15 from 0.8 to 1.4 N·m, in vacuum, on nickel-plated aluminium. Each extra screw adds less than the first. Low end for thin bare plates, recalled from a spacecraft handbook and **not checked** |
| Thermal grease | 3,000 W/m²K | 15,000 W/m²K | Not on a face that holds load by friction |

- **A pad needs enough screws.** In one vacuum test with four bolts, both pads carried less heat than bare metal (0.22 and 0.32 K/W against 0.19). With six bolts the better pad beat bare metal nearly three times. In another box test, the weakest pad gained only about 10 %.
- **Contact formulas are least reliable at low pressure:** up to six times too high at about 2 MPa on a pressed cylinder, but mostly within 15 % at 25 MPa. Away from the screws, prefer the range.

## How hot may it be to touch?

Skin starts to be damaged at 49 °C. This is how hot the *surface* may be before skin gets there:

| Touch lasts | Bare aluminium | Low-conducting plastic (Teflon) |
|---|---|---|
| 1 s, brushed by accident | 69 °C | 102 °C |
| 10 s | 56 °C | 89 °C |
| Held for good | 51 °C | 84 °C |

So 55 °C on bare metal is right for a touch of up to 10 seconds. For a part someone holds, aim for 50 °C. A plastic cover may run much hotter. Discomfort starts sooner, at 43 °C skin.

## A fan near a wall is a different fan

The maker's curve is taken in open air. In one test, a plate 40 mm in front of the **inlet** cut the fan's peak pressure from about 50 to 20 Pa, and at 10 mm almost nothing was left. The loss is at low flow: past about half of full flow, 30 to 40 mm costs little. A wall on the outlet side is milder. The test gives no fan size, so don't scale its distances.

Inside an enclosure, the maker's curve put the airflow 55 % out, and a curve measured with a wall 30 mm away was still 40 % out. Keep the inlet clear first. Then measure the flow in the real housing; until you have, call it an estimate.

## Known limits

- None of these were measured on our parts. A measurement replaces the row.
- Touch values are for healthy adult skin, from NASA's equation; they are not a product safety standard.
