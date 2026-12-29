---
owner: electrical
status: working
last_reviewed: 2026-12-29
sources:
  - wiring study of a seven-joint arm with hollow actuators, 2026-12-16 to 2026-12-28 (calculated and measured on CAD; no cable built or cycled yet)
  - igus torsion ratings for CFROBOT8.PLUS and the CFROBOT range, read 2026-12-16
---

# Wiring through hollow joints

**Use it when:** power, data and fan wires have to pass through the bore of a joint that turns.
**Result you get:** one cable per joint that fits its bore, twists only where you planned, and can be swapped.

## Steps

1. **Measure every bore, and what stands in front of both ends.** On our arm all seven bores were wide enough, but the elbow's mouth was blocked by the next motor, 1.5 mm away (measured on CAD).
2. **Read the maker's manual for the plugs and voltage before searching the web,** and list what it leaves out. Ours said nothing about how much current the power-out plug may pass on.
3. **Count amps joint by joint.** Each bore carries only what lies beyond it. Which side of the joint the motor's body sits on decides whether its own current passes its bore.
4. **Pack the bundle as circles, and draw it.** A twisted pair counts as one round wire of 1.65 (likely) to 2 (worst case) wire diameters. Counted as loose wires, two Ethernet pairs seemed to fit our wrist; drawn as pairs, they did not.
5. **Check the twist as surface strain:** wire radius × angle ÷ twisting length. Compare it with the strain a torsion-rated cable is allowed (igus: about 1.6 % for 5 million cycles, 2.4 % for 10 million, worked out from its degrees per metre and diameter). Thin wire wins: at ±100° over 62 mm, 18 AWG sees 2.1 %, 24 AWG 1.1 %, 28 AWG 0.8 %.
6. **Thin the signal wires too.** After the power wires went to 24 AWG, the 26 AWG signal wires were just as thick over their insulation, so they would have broken as soon.
7. **Let only the bore twist.** Clamp at both motor faces with soft plugs that grip the wires, leave about 0.5 mm of slack, and put a thin PTFE sleeve in the bore, fixed at one end only. No common jacket: the wires have to slide past each other.
8. **Look for plug room in every space, from every side it opens to.** Our first check looked in only from the cable's side and found no room for the big plugs. The owner sent it back; pockets that open toward the split between the link's halves held four pairs.
9. **Recheck the wiring file against the drawn machine at every version:** which way each motor faces, cable lengths, wire counts.

## The owner's choices (2026-12-16 to 2026-12-28)

- **Point to point.** Every motor uses its power-in and power-out plugs, and the same for data. No splices, Y-cables, junction boards or soldering inside the arm.
- **Identical cables.** Short joint cables are the same within each plug size, so any can be swapped. The short runs set their length; a long tube gets an extension.
- **The maker's leads may be cut short,** if every motor of one type is cut the same.
- **Plug size follows the motor size,** on both ends of an inline joint.
- **Size the bundle to the space the design gives it,** and let a test decide. Do not ask for a longer joint to make the cable estimate comfortable.

## One data bus or two

Work out the update rate from worst-case frame lengths, one command and one reply per node, at 70 % bus load. Eight nodes (calculated):

| | One bus | Two buses (3 + 5 nodes) |
|---|---|---|
| CAN, 1 Mbit/s | 316 Hz | 498 Hz |
| CAN FD, 2 Mbit/s data | 467 Hz | 733 Hz |
| CAN FD, 5 Mbit/s data | 740 Hz | 1,154 Hz |

The second pair only has to pass the larger bores near the base.

## Check it worked

- The drawn cross-section holds as many wires of each kind as the wiring file says.
- Voltage loss is listed per cable, plug and motor, at one stated load. Unmeasured items are named and the total reads "at least". Ours: at least 1.4 V of 48 V (estimated).
- A real bundle passes the sleeve before wire is ordered in quantity.

## Known limits

- **Twist life is not proven.** We found no published life for loose wires twisted in a short bore. The igus figures are for finished cables, so the comparison only ranks the options. Cycle a real bundle and log its resistance.
- Thin 28 AWG pairs in FEP come out near 85 to 90 Ω (estimate), below the 100 Ω Ethernet expects. Test data while the bundle turns.
- Many thin wires mean many to strip: 32 per power cable in our widest bore.
