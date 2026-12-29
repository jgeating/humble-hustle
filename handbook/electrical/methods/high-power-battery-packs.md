---
owner: electrical
status: working
last_reviewed: 2026-12-25
sources:
  - first 12S3P 21700 pack design and its independent review, 2026-12-25 (calculated, nothing built or measured)
  - Tenpower INR21700-50XG datasheet V0.1, 2025-05-07
  - Enepaq TinyBMS datasheet revision D, 2025-07-04
---

# High-power battery packs

**Use it when:** you design a lithium-ion pack for a robot that draws hard bursts, brakes back into the pack, or carries a person.
**Result you get:** a pack that a builder can quote, with its real weak link named.

## Steps

1. **Log the load first.** Peak, the hottest minute as RMS, and braking current. On our first case the hottest logged minute was 19 A rms under a 59 A peak, so heat and peak current were separate problems.
2. **Read the cell maker's datasheet, not shop titles.** Shops sell one cell as "40 A" and "90 A". The datasheet says 40 A without a temperature cut-off, 90 A only with a cut at 75 °C, and 140 A for 3 s. Design to the first number.
3. **Rank every part in the current path:** cells, joints, fuse, BMS switches, leads, plug. The lowest is the pack's rating. After a cell upgrade it is usually the plug: an XT90 is rated 45 A continuous.
4. **Size heat for a full discharge.** Over minutes a pack stores almost all its heat: `ΔT ≈ (I/p)² · R_dc · t / (m · cp)` per cell. Use DC resistance (7 to 10 mΩ), not the 1 kHz figure on the datasheet (4 mΩ or less).
   Then solve it in 3D once. Heat goes with current squared, so one solved warm-up gives every steady current. In our first pack it showed what the cell formula cannot: an 8 AWG lead warms about 1 °C a second at 120 A, and the plastic at the discharge port passes 70 °C before the cells do. Put a sensor there.
   Adding up several heat sources works at a point, not for maxima: sum the fields first, then take the hottest point. We first added two maxima from different places and read 5 to 10 °C too hot.
   A sealed plastic box does not cool a pack during a discharge. It only decides how long the pack takes to cool afterwards, which is hours.
5. **Lay cells out by search, not by hand.** Hex-pack at the datasheet's largest diameter plus a gap, drop sites that miss the walls, then search for a series order in which every joint has as many cell-to-cell paths as there are cells in parallel.
   Rising sense wires need gaps the top copper does not cover: keep the bridges between cells narrower than the triangle between three cells, give the lower strip a small tab that reaches the wire, and check by measurement that each wire touches its own strip and no other. An overlap check cannot find a wire that touches nothing.
6. **Choose the BMS by braking current and trip delay, not only by discharge.** Many boards have a lower charge rating than discharge rating, and braking uses it.
7. **Set limits in layers.** The robot slows down first, the BMS cuts well above that and with a delay, the fuse clears hard shorts.
8. **Check drop-in against the machine, not only against the old pack.** Look for holes in the plates above it: a button moved by 6 mm would have ended up under ours.

9. **Draw it the way the builder builds.** Read their product pages first. Small custom shops make a wrapped brick: staggered holders, nickel-copper tabs, fish paper, heat-shrink, leads. Hand them that brick as one part, and put sealing, mounting and wire guides in a printed box of your own.

## Safety

- **For someone riding, a power cut is a fault, not a safe state.** Every BMS we compared opens its switches on low cell, over-current, short or hot switches. The machine must see the limit coming and slow down.
- **Do not put a second high-current switch in the pack when the machine already has one** with precharge, an e-stop and an over-current cut. One less thing can open under a rider. Keep a small button only to put the BMS to sleep: awake it draws milliamps, which empties a stored pack in a few months.
- **A low cell under load is the likely surprise trip.** A 40 A per-cell burst sags a cell by 0.3 to 0.4 V.
- **Braking into a full or cold pack:** the BMS refuses the current and the bus voltage spikes. Leave room at the top (about 4.1 V per cell) and reduce braking there.
- **A fuse needs a DC voltage rating above full charge, and a breaking current above the pack's dead short** (full voltage over pack resistance).
- **Do not claim that fire cannot spread between cells without a test.** One published 21700 study recommends at least 2 mm between cells. Closer packs depend on the barrier, and the builder has to show evidence.
- **Match charger to series count.** A 13S charger gives 54.6 V, which overcharges a 12S pack to 4.55 V per cell.

- **Ring every plus end.** The rim around the plus end is the cell's minus, so copper across it is one nick away from a short with no fuse in the path.
- **Everything before the main fuse is unprotected.** Sleeve the terminal tabs, keep that lead short, and keep bare copper away from a metal BMS plate.
- **Compare a fuse's breaking current with the first instant of a short** (1 kHz resistance), not only the settled value (DC resistance). The first can be almost twice the second.
- **Trip just above the BMS's continuous rating with a long delay.** A 170 A trip on a 125 A board leaves a range that nothing protects, because a 200 A fuse holds 270 A for minutes.
- **Overcharge must act below the cell maker's limit** (often 4.25 V), and 45 A of braking lifts a cell by 0.11 to 0.15 V. Fade braking out before the BMS can trip.
- **Protect the block from the box:** hard board, then heat-shrink, then foam squeezed by a third, about 3 mm on every side. Bond the cells so that vibration does not load the welds.

- **A sealed box needs a way out for gas.** An IP67 breather evens out weather pressure; it cannot pass what a failing cell gives off. Design the blow-out path separately.
- **Search the cell order for few tab shapes.** A first layout of 36 staggered cells needed 8 joint shapes for 11 joints; an exhaustive search over the same sites found one that needs 4, with one terminal plate for both ends. Limit the voltage between touching cells in the same search: the 3-shape answer put cells 43 V apart side by side.
- **Draw a printed box as one even wall, not a double wall with pockets.** Ours went from 337 to 217 cm³: a 2.4 mm wall, thin webs that locate the cell block, and a sealing land on a 45° flare so it prints without support. The price is stiffness: with 1.4 mm deep ribs the base sagged twice as much as the solid one, because rib depth is what counts. Put the ribs where there is height for them. Patching the old double-wall print had left filled blocks and wall stubs that did nothing.
- **Wire size sets how long a hard pull lasts, not how high a burst goes.** In our simulation, going from 6 to 10 AWG on 5 to 15 cm leads barely changed a 5 s burst at 120 A (the port rose 5 °C), but the port then reached 70 °C after 2 minutes at 100 A instead of 5.
- **Panel connectors come in two kinds.** With the flange level with the face, it mounts from outside. With the flange set back, the nose comes through the wall from inside, so the leads can be soldered first. Check which one the CAD shows: for the XT90, the Amass XT90E-F mounts from outside and the XT90NE-F from inside, with M2.5 nuts already in its flange.
- **Check that the block passes the opening.** A sealing ledge that sticks into the box is fine only while the cells stay behind it. When we went from 36 to 48 cells in the same outline, the ledge would have stopped the block going in, so the floor and walls became one print and the lid now seals on the wall's own edge.
- **Choose the cell order by where the two ends come out.** Ending the series string beside the plug cut our three power leads from 27 cm to 14 cm in all. Held at 80 A, the port then takes 4.8 minutes to reach 70 °C instead of 3.9 (simulated).
- **More cells in parallel cool the cells, not the plug.** From three to four in parallel, heat per cell falls to 56 %, but the leads and plug still carry the whole current.
- **Cell holders:** molded ones are flame-retardant PC/ABS (UL94 V-0). The printable match is flame-retardant polycarbonate, which holds to about 108 °C under load. Avoid PLA; plain PETG softens near the BMS's 70 °C cut.
- **No main fuse means the BMS transistors are the only short protection,** and transistors often fail stuck on.
- **A fuse you can reach from outside still has one live stud.** It sits before the BMS, so the off switch does not kill it. Unplug first, and use an insulated socket.

- **Never clamp a high-current joint through plastic.** The lug has to seat on a metal shoulder that passes through the wall. Plastic creeps, the joint loosens and then heats. Key the stud so an outer nut cannot turn it.

## Check it worked

An energy balance by hand for one pulse agrees with the heat model; the CAD overlap check lists only joints that are meant to touch; every rating on the drawing names its source.

## Known limits

- The heat model uses assumed cooling and an assumed heat capacity. It needs one logged discharge to trust it.
- BMS makers often leave out peak duration, trip ranges and switch resistance. Ask before ordering.
