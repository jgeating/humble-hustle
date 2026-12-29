---
owner: gears
status: draft
last_reviewed: 2026-12-29
sources:
  - owner, 2026-12-23 to 2026-12-25 (scope, steel, safety factor, contact peaks, friction)
  - our own tooth-contact, planet-sharing and carrier runs, 2026-12-23 and 2026-12-24, all simulated
  - "measured references: Munro, Palmer, Morrish 2001; Steward 1989; Boguski 2010; Ligata 2007; Dobler 2016; NASA/TM-2011-217121, NASA/TM-2007-214914, NASA TM X-73590, NASA TM 105678"
---

# Gears and transmissions

Small metal gears for actuators: where the teeth touch under load, what misaligns them, how long they last. Spur, helical and planetary so far. Cycloid and strain wave come next, in that order. Noise and vibration are out for now.

## The owner's calls

| Call | Date |
|---|---|
| Small teeth: module 1 and below matters most, above 2 matters little | 2026-12-23 |
| Check the tools on public test data first | 2026-12-23 |
| Steel is **AISI 9310** unless told otherwise | 2026-12-24 |
| Safety factors in the ISO style, **stated on torque**, 1.5 as the usual value. Whether 1.5 also covers surface wear (pitting) has not been said; we show both | 2026-12-24 |
| **3,000 MPa** contact peak is fine for occasional loads. A load that comes back every cycle is judged on life instead | 2026-12-23 |
| Friction: assume the value that is worse for you. Greased and working against you: 0.05 hopeful, 0.1 to 0.2 pessimistic. For joints that must not slip, see [bolt margins](../structures/methods/bolt-margins.md) | 2026-12-25 |

## Order of work

1. **Draw the stage to scale before believing any number.** A five-planet stage passed the tooth-count rule and gave believable load shares while its planets overlapped each other. Only the picture showed it.
2. **Get the misalignment from the parts, not from a guess.** Work out how far the planet pins, carrier, ring, bearings and shafts give, then feed that into the tooth contact.
3. **Add the small gear's own twist.** Driven from one end, a small sun or pinion winds up along its face and loads the driven end ([how](methods/tooth-contact.md#twist)).
4. **Solve the tooth contact** with that misalignment, with and without crown ([method](methods/tooth-contact.md)).
5. **Pick the crown that is good over the whole range** of misalignment, not the best one at the nominal value.
6. **Rate it on torque,** through the real load history, root breakage and pitting apart ([below](#rating)).
7. **Report** play and wind-up at the output, one line per part ([what drives it](../process/methods/what-drives-it.md)).

## What we found

One small planetary sketch, module 0.5, unless it says otherwise.

| Finding | Number | How sure |
|---|---|---|
| Planet pins held at one end only tilt and crowd the load to one edge | teeth out of line by 4 to 5 µm, 42 % more tooth pressure; held at both ends, 0.3 µm | Simulated, one design. No measured tilt to compare |
| A little crown covers that | 2 µm on the planets was the most forgiving | Simulated, one design |
| With a free-floating sun, three planets always share equally | | Follows from the force balance |
| Four or five planets help only with accurate pins | position scatter (one standard deviation) under about 3 µm with stiff pins (50 N/µm), 9 µm with soft ones (15 N/µm) | Simulated. The model overstates pin error, so the true limit is looser |
| The pins, not the teeth, decide how planets share | 80 to 95 % of the give, in the two measured sets we rebuilt (modules 1.2 and 1.8) | Worked out with the stiffness from those papers |

So for load sharing, better bearing and carrier stiffness is worth more than a finer tooth model.

<a id="rating"></a>
## Rating, without the usual slips

- **Contact stress grows with the square root of load.** Square a contact-stress factor to get the torque factor: 1.5 on torque is 1.22 on contact stress. Root stress grows in step with torque, so its factor needs no change.
- **With a load history,** scale the whole history until a weak tooth (1 % strength) just uses up its life. That scale is the factor.
- **9310 root strength:** 1,928 MPa average limit for one-way load, scatter 4.65 % (measured, NASA/TM-2011-217121). A second NASA test set came out 8 % stronger on average.
- **9310 pitting:** life falls with about the 10th power of contact stress (our fit to NASA TM X-73590, oil-lubricated, measured from 4 to 60 million contacts). Fewer contacts than that, or grease, is a stretch.
- **How the steel is melted matters for pitting:** vacuum melted twice and shot-peened lasted about 10 times longer than standard, at the one load tested (NASA TM 105678).
- **Check on small teeth:** strength predicted from single-tooth tests at module 0.6 came out 6 % above the published running-gear value, 1,442 against 1,360 MPa (Dobler 2016). It uses assumed values for scatter and for running against pulsing.

## Still missing

- **No public measurement of tooth stiffness, or of transmission error under real load, at module 1 or below** (four searches, 2026-12-23). Elastic contact scales with size, so tests on larger teeth cover the physics. They do not cover surface finish, or tolerances that are large beside a small tooth.
- Not in our models yet: the housing as a real part, heat growth, tolerance scatter, sliding friction.
