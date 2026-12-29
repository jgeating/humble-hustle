---
owner: hh-site
status: working
last_reviewed: 2026-12-29
sources: [libraries/*/reviews, site/DECISIONS.md, archive/lessons-to-2026-12-27.md]
---

# Parts libraries: lessons

In the order of the work. Counts are from our own rounds, dated. The full record, one entry per event: [archive](archive/lessons-to-2026-12-27.md).

## Before a round

- **Say what the library is for, not only what counts as the part.** Grippers first filled with factory pick-and-place jaws; the owner wanted hands and research grippers for robot learning (2026-12-21).
- **Famous makers first**, in the brief and on every page (owner, 2026-12-22). Company size and funding: `common/companies.json`.
- **Look at what is on file before sending anyone to search.** 1,040 motors had what a figure of merit needs and 298 showed one (2026-12-25).
- **Read robots.txt before the first request to a host.** 153 records once rested on two sites that ask our reader to stay out (2026-12-25). One page at a time per shop; stop at the first refusal.
- **Give each agent its own search limit and the full names of its files.** Reviews not named `*_spotcheck_flags.json` are ignored: 1,400 confirmations nearly were (2026-12-25).

## Reading a source

- **A neighbour's column is the commonest table slip.** Match merged cells to their edges on the page picture; test by weight against volume and by smooth growth inside a series.
- **What goes wrong most when joints meet their datasheet** (774 of about 4,190 compared, 2026-12-26): the gear's rating filed as the joint's; a one-off peak as the repeated one; the version with brake or an older version mixed in; accuracy filed as backlash; a value at another voltage. For motors (84 of 924): the 1 s peak, stall torque as peak, a sister's column.
- **Motor constant:** an unlabelled resistance is line to line, and marked as assumed (owner, 2026-12-26). Settle one basis per maker from its own numbers. Ways that disagree usually differ in the torque constant. See [manual hunt](methods/manual-hunt.md).
- **"Older edition" needs a date on the document.** Without one, the maker contradicts itself: show both figures (69 notes settled too easily, 2026-12-27).
- **Shops and directories are leads.** A public arm directory was wrong for about 1 arm in 20 (2026-12-25); shops swap static and dynamic load, print 94 g as 94 kg, and list a sister's size (bearings, 2026-12-29).
- **One price rule for a whole library.** The first price found made two equal bearing pairs look 2.6 times apart; it is now the lowest offer on file, with the version named (2026-12-29).

## Merging

- A drop that touches products on file says `"fills": true`; a correction says `supersedes` and its file name sorts last. Terms: [common schema](../../libraries/common/SCHEMA_COMMON.md).
- **After every build, compare counts per field, per kind and per record with the last build.** Merges have blanked 677 marks, reset 249 gear types and thrown away corrections without an error (2026-12-23 to 25).
- Match maker names and model codes whole: "PRO-5" was found inside "PRO-51", and six letters gave 444 records a wrong company.
- One product, one library: the gear ratio alone splits motors (1:1) from actuators (owner, 2026-12-18); a robot that drives or walks by itself is a robot system. Bought products only.
- **Interchangeable is more than size** (bearings, 2026-12-29): group by type, mounting, set arrangement and contact-angle band as well, keep every maker's own record, and say on the page what is still to check, such as the hole pattern.

## Our own numbers

- **An estimate carries ≈, says where it comes from, and is never called the best**, in every view. The bearing page marked worked-out moments in one view and coloured them best in another (2026-12-29).
- **Compare an estimate with printed values, per material or kind, before it is plotted.** Tooth breakage alone ranked soft gears 12 to 24 times too strong (2026-12-27).
- A count that becomes a headline is recomputed by a second agent from the raw records (61 missed, 2026-12-26).
- "Checked" means every number on the record was compared with the maker, not only the new ones.

## Pictures

- Put new pictures on contact sheets and look at them: rounds bring banners, logos, tables and other models. Refused ones go in `<lib>/image_rejects.txt`; `common/tools/photo_names.py` reads names printed on photos.
- No photo published means no photo shown, never a social card. Photos are served from our own host ([publishing](methods/publishing.md)).

## The page

- Nothing hidden by default without saying so: a filter once hid 1,137 actuators over 200 N·m (2026-12-22).
- Readers see sentences, never flags or working notes. A sentence says only what the note says: one matched too widely and was false on 209 joints (2026-12-26).
- Points that coincide need one marker that says how many it holds; otherwise the click opens the hidden one (81 places on the bearing chart, 2026-12-29).
- Check the size of the list file after each big round; details load when a record opens. More: [explorer rules](methods/explorer-rules.md).
- **Two outside testers before the release reviewer pay off:** one engineer of the subject, one who tries to break the page. On bearings they found 19 faults that the maker of the page had not (2026-12-29, one case).
- New library: scaffold with `common/new_library.py`, then register it everywhere the last new library is named (`git grep` its folder), the how-to page's list included.
