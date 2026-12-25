---
owner: thermals
status: draft
last_reviewed: 2026-12-25
sources:
  - "FEMis thermal contact reference (Apache-2.0)"
  - "Chalmers thesis with RUAG Space, M3 screws in vacuum: https://odr.chalmers.se/items/a5aac5b6-e6f3-4542-9e7f-4bfa3bff6607/full"
  - "NASA OCHMO-TB-009, touch temperature (equation and constants on its page 10)"
  - "Electronics Cooling, September 2015, fan curve beside a wall"
---

# Heat numbers to carry as a range

**Use it when:** a heat model needs a joint, a touch limit or a fan curve and nothing has been measured.
**Result you get:** a low and a high value. Run both; if the answer changes the design, say so in the report.

## Heat across a dry joint

| Joint | Low | High | Note |
|---|---|---|---|
| Bolted aluminium, dry, in air | 1,000 W/m²K | 5,000 W/m²K | Only within about one head width of the screws. Little crosses midway between them |
| One dry M3 screw at 1.1 N·m | 1 W/K for the whole screw | | Measured in vacuum on nickel-plated plates: a safe low end in air |
| Thermal grease | 3,000 W/m²K | 15,000 W/m²K | Not on a face that holds load by friction |

- **A thick or stiff pad can be worse than bare metal** when the screws can't squeeze it evenly.
- Formulas for bolted joints read up to six times too high in that M3 test. Prefer the range.

## How hot may it be to touch?

Skin starts to be damaged at 49 °C. This is how hot the *surface* may be before skin gets there:

| Touch lasts | Bare aluminium | Low-conducting plastic (Teflon) |
|---|---|---|
| 1 s, brushed by accident | 69 °C | 102 °C |
| 10 s | 56 °C | 89 °C |
| Held for good | 51 °C | 84 °C |

So 55 °C on bare metal is right for a touch of up to 10 seconds, not for a part someone holds. A plastic cover may run much hotter. Discomfort starts sooner, at 43 °C skin.

## A fan near a wall is a different fan

The maker's curve is taken in open air. With a plate 40 mm in front of one small fan's inlet, its peak pressure fell from about 50 to 20 Pa; at 10 mm almost nothing was left. Trusting the maker's curve in a tight box put the airflow 55 % out. Keep the inlet clear first, then derate, and say by how much.

## Known limits

- None of these were measured on our parts. A measurement replaces the row.
- Touch values are for healthy adult skin, from NASA's equation; they are not a product safety standard.
