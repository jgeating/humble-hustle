---
owner: hh-site
status: working
last_reviewed: 2026-12-29
sources: [site/DECISIONS.md, site/qa/RULES.md, traffic/README.md, release log 2026-12-15 to 2026-12-29]
---

# Site: lessons

Newest first. One line each: date, what happened, the fix, source link. Traps with a workaround are in [gotchas](gotchas.md).

- 2026-12-29 **The site reached 879 MB of the 900 MB where our build stops (the host's limit is 1 GB)** → the 14,804 library photos (345 MB) moved to an address of their own and the site is 536 MB (measured). Move one library, prove it, then the rest ([how](../libraries/methods/publishing.md)).
- 2026-12-29 **A list of what is confirmed at the new address beats trusting the upload** → a photo not on `photos_hosted.txt` still ships with the site, so a forgotten upload costs room, not a picture. Use the same pattern for any files moved off the site.
- 2026-12-29 **A release tool that calls a change "data only" skips the reviewer, however big it is** (14,233 files that day) → after a large data release, open one record in every library on the live site.
- 2026-12-29 **Failed deploys reached the owner as e-mails before any agent noticed** → when a check fails on the host and passed here, make the local check as strict as the host's, and prove it on the releases that were refused.
- 2026-12-28 **A reviewer stopped its test server by name and hit the owner's open programs** → every reviewer's brief says: stop programs by process id, only your own.
- 2026-12-27 **A page of raw data took four review rounds**: wrong units, working notes in the files, a filter that dropped honest warnings, a false peak current on 4 records → public files need the same reading as a page. A new worked-out number must say how it was worked out, or the build stops (`libraries/common/open_data.py`).
- 2026-12-22 **Desktop first, the phone a bonus** (owner) → a phone fix sits inside a phone-width rule; after one, check that the desktop is unchanged.
- 2026-12-21 **Owner-only extras can sit on a public page without readers carrying any of it** → only a browser the private site has marked asks for them, and the private site's sign-in is the proof; the page itself holds no private data (`site/public/owner.js`).
- 2026-12-18 **Opening the Fans table built 220,000 page elements and the page stayed slow** → 250 rows, more as you scroll: 8,000 (measured).
- 2026-12-17 **Traffic counts without telling the owner's visits apart say little on a small site** → his browser is marked when he opens the private site; earlier visits can't be split, so do it on day one ([`traffic/README.md`](../../traffic/README.md)).
- 2026-12-17 **Every embedded app drew its own top bar** → one row, split once: the site owns the left corner, the app the rest, and the gate measures it ([the top bar](methods/top-bar.md)).
- 2026-12-16 **One click on a dot froze the Fans page: it built 15,001 cards, up to the one picked** → build only the 120 around it. Click 2.1 s → 0.2 s on the live page. When a page stays slow after a click, count its elements before reading the code.
- 2026-12-16 **The first fix for that freeze cured another fault (a strip that changed height) and was reported as the cure** → repeat the owner's exact action on the live page, before and after.
- 2026-12-16 **Pages edited in a checkout 99 commits behind would have undone live work** → a worktree from `origin/main` for every change, however small.
- 2026-12-15 **Ten embedded pages had been built five ways, and titles and tabs stacked up around them. The site's own README had called tabs the default** → when agents keep repeating a mistake, look for the page that tells them to. Then let the gate enforce the rule.
