---
owner: thermals
status: working
last_reviewed: 2026-12-25
sources:
  - whole-arm airflow runs with heat, and their corrections, 2026-12-22 to 2026-12-24
  - viewer Thermals module, 2026-12-25
---

# From joint heat to capability

**Use it when:** you have watts and airflow for a motor joint and someone asks "how much can it hold, and for how long?"
**Result you get:** two numbers with a range: minutes at the wanted load, and the load it can hold for good.

## The model

Two lumps are enough: the winding (small, heats in minutes) inside the housing with its clamp (large, heats in tens of minutes).

```text
torque ──▶ copper heat ──▶ [winding] ── r (K/W) ──▶ [housing + clamp] ── cool (W/K) ──▶ air
              ∝ torque²      100 J/K                     800 J/K
```

It stops at whichever reaches its limit first. Code: `tools/viewer/cadview/thermals.py` (`copper`, `hold`, `for_good`).

## Steps

1. **Torque in the pose.** Sum weight times lever for every part past the joint, then the load. Get it empty too: on a long arm the arm itself can be two thirds of it.
2. **Heat.** Watts = 1.5 × current² × resistance between two terminals, plus 0.39 % per degree of winding. Torque as a share of the rating tells you nothing about time; heat goes as its square.
3. **Cooling from the airflow run:** watts divided by degrees above the room. Fix the watts, solve, divide. Average over the flow's swing.
4. **Correct the run** for what it got wrong (contact area, metal, shape changes) and write each correction down.
5. **March from cold** to the first limit. Then search for the torque that never gets there.
6. **Do it three times:** best, likely, worst. Never one number.
7. **Change one thing at a time** (load, air, contact, inside path) and show the minutes side by side. That picks the next job.

## Which limit bites

| | What fills up | What helps |
|---|---|---|
| Well above rating, minutes | the winding | less torque (lighter far links first); a better path from winding to housing |
| Near rating, an hour or for good | the housing | more air, more fins, better contact |

Example, a joint at 1.5 times its rating: it makes about 125 W, the air takes about 60, the rest stays in the motor. 20 % more air added
half a minute to eleven. Half the payload more than doubled the time, and half a kilogram off the far link added about four: when the
arm is two thirds of its own load, its weight is the strongest lever the designer has.

## The contact-area mistake

The airflow mesh joined clamp and motor wherever they were closer than about 0.4 mm. The motor's waist stood 0.3 mm off the
clamp, so the run had about twice the real contact and read 3 to 6 °C too cool. It looked fine: heat balanced, temperatures settled.

Catch it:

- Print the contact area the solver used, per joint. Compare it with the CAD area whose gap is under 0.03 mm.
- A relieved face must appear in the run as an air gap (0.3 mm of air passes about 90 W/m²K, bolted metal thousands).
- Give the contact its own line in the range. When the true area halves, a guessed contact value matters twice as much.

By hand: extra degrees = heat through the seat × (1 / true contact − 1 / contact in the run), each contact as W/K.

## Honest ranges

- **Winding to housing** is usually the widest, about 0.7 to 1.4 times the estimate, and makers seldom publish it.
- **Winding limit**: often not published. Say that it is assumed.
- **Contact**: 1,000 to 5,000 W/m²K between bolted dry aluminium faces until measured.
- **"For good" means heat only.** Put the maker's rated torque beside it: a joint can stay cool above its rating.
- **Other poses**: torque changes exactly, cooling is only assumed to be the same. Say so.
- Whole minutes; past about an hour say "an hour or more": near the for-good load a tenth of a kilogram swings the time from an hour to never.
- A joint with no worked-out load gets its assumed heat and no minutes.

## Measure first

1. **Winding resistance against time at a fixed current, from cold, fan on.** The first minutes give the winding's heat capacity and path, the plateau gives the cooling. One afternoon settles the two widest guesses.
2. **Housing temperature either side of the clamp seat**, for the contact.
3. **Air temperature into and out of each fan.** Degrees gained × flow must match the watts.

## Check it worked

- Made = taken by the air + stored, at every moment.
- The settled answer equals the hand sum: room + watts / cooling + watts × path.
- Heat leaving all surfaces in the run adds up to what went in, within a few percent.
- Any page that repeats the numbers is tested against the file they came from.

## Known limits

- Standing still, one phase can carry most of the current, and its hot spot runs above the average winding.
- Neighbours warm each other's air. One cooling number per joint holds only near the heats it was solved at.
- Two lumps miss the first seconds of a very high overload.
