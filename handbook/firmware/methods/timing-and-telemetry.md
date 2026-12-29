---
owner: firmware
status: working
last_reviewed: 2026-12-29
sources:
  - control-loop, link and logging work on a ride-on robot, 2026-12-09 to 2026-12-29
  - bus protocol for a set of sensor nodes, 2026-12-22 (designed, not yet run on hardware)
---

# Timing and telemetry

**Use it when:** adding a message, a log, a bus or a node, or chasing lag, jitter or a dead link.
**Result you get:** a control loop that keeps its period whatever the links do, and data whose time stamps can be trusted.

## The control loop

1. **Never block.** A full send buffer drops the frame; a late motor command is dropped, not queued.
2. **Gate control on elapsed time, not on tick count.**
3. **No prints in the control path.** Publish loop timing as telemetry instead.
4. **Time a call before it goes in the loop,** however harmless it looks ([gotcha](../gotchas.md#a-usb-connected-check-sleeps-10-ms)).

## Links and buffers

5. **Every buffer is larger than its largest packet,** checked, not assumed ([gotcha](../gotchas.md#default-serial-buffers-are-smaller-than-a-packet)).
6. **Build telemetry only on the pass that sends it,** and split big blocks over several passes. Rebuilding a 77-field packet on every 2 ms pass cost 0.55 ms; building it only when sent took the pass from 0.60 to 0.04 ms.
7. **Size text buffers with margin** ([gotcha](../gotchas.md#a-full-json-buffer-loses-every-field)).
8. **Keep datagrams small** ([gotcha](../gotchas.md#the-wi-fi-library-splits-large-udp-payloads)).
9. **Send telemetry to one address.** A full-rate broadcast filled the Wi-Fi channel: 80 % of pings to the board were lost.
10. **A command port on a network is open to everyone on that network** unless it has authentication. Keep raw bus frames and flashing wired-only.

## Time

11. **Stamp data at its source.** A stamp applied on receipt read 0 ms of lag while the real lag was about 5 s.
12. **Compare unsigned times with care** ([gotcha](../gotchas.md#unsigned-time-subtraction-underflows)).

## Logging on the board

13. Create the log file at full size at start-up, then write only raw sectors through a ring buffer; never wait on the card inside the loop, and count what a full ring drops. With the file system untouched while the machine runs, a power cut cannot corrupt it.

14. **Replay needs more than the sensors.** Log settings, calibration, build hash and reset cause at boot and at every change.
15. **Mark a partial download as partial.** A tool that fetched only the driving stretches first reported the rest as lost.

## CAN

16. **Pick a data rate every node's clock divides to exactly.** A 25 MHz clock cannot make 2 Mbit/s; it makes 2.5 (signal quality at 2.5 is simulated, not yet measured on hardware).
17. **Many sensor nodes on one bus** (designed, not yet run on hardware): one master sends a tick, all nodes sample on it together, and each sends in its own time slot. Without the master a node keeps sampling on its own clock and says so in its status.
18. **Strain-relieve adapter cables** that move with the machine ([moteus notes](../../electrical/methods/moteus-notes.md)).

## Check it worked

- Loop period and its worst case are in the telemetry, and do not move when a link is unplugged.
- A stamp made at the source and the same event seen at the far end differ by the lag you expect.

## Known limits

- Numbers here come from one STM32 board with a Wi-Fi bridge; measure your own before relying on them.
