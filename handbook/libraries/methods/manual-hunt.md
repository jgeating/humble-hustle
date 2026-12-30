---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-09]
---

# Manual hunt

**Use it when:** a library record lacks motor constants (R, Kt, Ke, pole pairs, currents) or inertia, or you are shown a spec image without its source.
**Result you get:** the maker's user manual, cited, with Km and inertia filled for a whole family (one manual usually covers it).

## Steps

1. Search before asking anyone: the document title or a table header + "user manual pdf".
2. Native-language queries (e.g. 用户手册, 产品手册, 规格书 for Chinese makers).
3. Shop CDNs (`/cdn/shop/files/` on Shopify stores reselling the part) often host maker manuals, and answer even when the store page is rate-limited.
4. Trade-show exhibitor PDFs and makers' GitHub datasheet repos.
5. If the maker's site is down, a Wayback snapshot of its documents page can reveal the storage-bucket URLs.
6. Read the motor table and the module table; tables as images are rendered (~220 dpi) and read by eye.
7. Sanity-check, flag, never fix: Kt against Ke (Kt ≈ √3 · Ke[V/krpm] · 60 / (2π · 1000)) and against Tmax / Imax. Inertia side unstated: decide by magnitude and flag.
8. File a drop that cites the manual URL and access date for every value.

## Check it worked

Km (from published Kt and R) and inertia now plot for the family; the spot-check finds every number on the cited page.

## Known limits

- One worked example took two searches for a 78-page manual; others are behind logins: those go to the login queue for the owner.

## What makes a motor constant count

`libraries/actuators/merit.py` is the one place Km, inertia and the figures of merit are worked out, and says how for each record. It needs one of:

- torque constant with its current stated (A rms or A peak) and resistance (read as phase to phase when the sheet does not say; per phase only when it says so; owner, 2026-12-26);
- flux linkage with pole pairs and that resistance;
- line-to-line back-EMF in V rms per krpm and that resistance;
- speed constant and that resistance; on a geared joint also voltage and no-load speed, which prove the side it was measured on;
- the Km the maker prints.
- the speed/torque gradient (`speed_torque_gradient`, rpm/mN·m), or the mechanical time constant (`mechanical_time_constant`, ms) with the rotor inertia; CubeMars' and DJI's time constants scatter and are not used;
- a table of torque held at standstill with the heat it makes (maxon HEJ, ENCOS): filed point by point as `point_N_system_loss` with volts, speed and torque in the basis. Not for strain-wave gears, whose friction holds part of the load.
- a chart of winding loss with the torque constant and rated current: filed as `motor_constant_Km` with a basis that starts "worked out", so the page never calls it the maker's own figure.

**No winding data at all?** File stall torque and supply current at one voltage (`stall_torque_7_4V`, `stall_current_7_4V`) or efficiency
points in `ts_curve`. `test_km.py` makes a marked estimate of the whole product from them; it is never counted as a published Km.

**How many ways, and do they agree** (`km_methods.py`, owner 2026-12-26). Each way is worked out on its own and compared at 10 %. Three traps:
all ways that use the resistance agree whether it is line to line or one phase, so agreement proves the rest of the sheet, not that
reading; a printed torque constant is often the speed constant rescaled, so equal numbers count once (`ind`); peak or rated torque over
current holds gear loss and saturation, so it should land 5 to 30 % below the others, and above them means the current is on another basis.

One statement of basis in a manual often unlocks a whole family, so look for that before single values. Check with the maker's own numbers: torque constant times speed constant over 9.549 is 1.00 per A peak or DC and 1.22 per A rms. Km²/J is the same on both sides of an ideal gear; outside about 30 to 4,000 per second one of the two is on another shaft or in another unit.
