---
owner: library
status: working
last_reviewed: 2026-12-17
sources: [owner decision 2026-12-17]
---

# Publishing a library change

Owner, 2026-12-17: "library-only changes publish without approval". Nobody asks; the checks are the gate.

```bash
python3 tools/ship_library.py <lib> -m "what changed"      # copy, build, check, release
python3 tools/ship_library.py <lib> --dry-run              # everything but the commit and the release
```

- **Scope:** only `libraries/<lib>/`. A new library, a new page, or a change to `site/`, `handbook/` or `tools/` is not
  library-only: the site manager releases those (a new page needs the owner's words).
- **Checks, all must pass:** the library's `build_<lib>.py`, `tools/handbook/handbook_check.py`, and a scan of every
  added line against the private-terms list (`$HANDBOOK_PRIVATE_TERMS`, else the private
  repo's `handbook/.private-terms`; no list, no ship). The release then runs the site's publishing gate (`site/qa`).
- **Safe copy:** it works on a fresh worktree of origin/main and refuses when origin has newer commits to the
  library than your checkout (a straight copy would undo them). Catch up first.
- **Data vs. pages:** JSON, pictures and `.md` notes under `libraries/` go live once the gate passes (about 3 minutes).
  Anything else a reader sees stops for a fresh reviewer agent's PASS; the release prints the one line to give it.
- **Undo:** `cd site && npm run release -- rollback`.
- **Who runs it:** any session that can commit. Gemini, Codex and on-call stand-ins can't: they finish on disk and
  hand the library to the Liaison or the site manager, who ship it.

## Room for photos (2026-12-23)

- GitHub Pages stops at 1 GB for the whole site. The site build prints the total and fails above 900 MB.
- `<lib>/photos` still on the site: at most `PHOTO_MB` in `libraries/common/pipeline.py` (350 MB). Photos moved off it do not count.
- `<lib>/data/*.json` is not published: pages load the split copy in `explorer/`. Only `shops` and `vendors` load from `data/`. A new
  page that reads `data/` needs its library added to `wholeData` in `site/scripts/copy-libraries.mjs`.
- **Photos live at https://photos.humblehustle.dev/<lib>/** (owner, 2026-12-29), on the free Cloudflare plan. After adding or removing photos:
  `python3 libraries/common/tools/photos_host.py <lib>`, then commit `<lib>/photos_hosted.txt` with them. The build leaves listed photos
  out of the site and writes their full address into the pages' data; a photo not on the list still ships with the site, so a forgotten
  upload costs room, never a broken picture. An upload takes nothing down; `--prune` does, once the release without those photos is live. Keep `photos/` in the repository: it is the master copy.
- In a page, build a photo's address with `photoURL(base, src)` (`common/explorer/mobile.js`): `src` can be a full address.
