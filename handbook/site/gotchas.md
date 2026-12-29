---
owner: hh-site
status: working
last_reviewed: 2026-12-29
sources: [site/qa/gate.mjs, site/scripts/copy-libraries.mjs, release log 2026-12-15 to 2026-12-29]
---

# Site: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## A new address answers "not found" on one machine only

**Symptom:** a new subdomain works through public DNS (`dig @1.1.1.1 <name>`) but not on the machine that set it up.
**Cause:** that machine looked the name up before it existed, and its resolver remembers the "no". Seen once (2026-12-29): it cleared within about an hour.
**Workaround:** never probe a name before it is created. If you did, test with `curl --resolve <name>:443:<ip>` or Chrome's `--host-resolver-rules`, and wait.

## Files answer 404 just after a Cloudflare upload

**Symptom:** a few files per upload are missing: 1 to 8 per library in 11 of 16 uploads (2026-12-29). Minutes later every byte is right.
**Cause:** the upload reaches Cloudflare's machines over some seconds.
**Workaround:** wait about 20 s and check the failed ones again before calling it a fault. `libraries/common/tools/photos_host.py` does.

## An upload replaces everything that was there

**Symptom:** none, until pictures vanish from the live site.
**Cause:** a Worker's file upload is the whole set, so one from an old or partial checkout removes what that checkout lacks. Found in review, before it happened.
**Workaround:** keep a list at the address and carry over what is on it; taking files down is a separate, named step (`--prune`).

## Wrangler takes a Pages command for a Worker

**Symptom:** `wrangler pages ...` run in a folder with a `wrangler.toml` deployed that folder's Worker under the Pages project's name (once, 2026-12-15).
**Workaround:** run Pages commands from an empty folder.

## The gate passes on a Mac and fails on GitHub

**Symptom:** the release is on `live`, then the deploy stops on overflow or page weight and the owner gets a failure e-mail. Four publishes from 24 to 29 December.
**Cause:** GitHub's Linux machines draw wider letters, and their Chrome fetches lazy pictures from further below the screen.
**Workaround:** the gate now repeats both checks that way on a Mac (wider letters, 3,000 px). It reproduced the refused releases' pages. Don't fix a near miss by a few pixels: leave room.

## A page looks broken for ten minutes after a release

**Symptom:** the old behaviour, or old code reading new data, right after a page went live.
**Cause:** GitHub Pages lets a browser keep a file for 10 minutes, each file on its own clock.
**Workaround:** reload once. When code and data change together, make the new code read both shapes and release it first or in the same release, never after.

## A framed page is blank on a phone

**Symptom:** a page framed from another address with its own sign-in shows white on a phone and works on the desktop (2026-12-22).
**Cause:** a phone won't show another address's sign-in inside a frame.
**Workaround:** if the frame has not reported in after about 5 s, show a Sign in button that opens the address itself and comes straight back. Tested at phone size on a Mac, not on every phone.

## Two-level names have no certificate

**Symptom:** `a.b.<domain>` fails to connect securely behind Cloudflare.
**Cause:** the free certificate covers one level (`a.<domain>`).
**Workaround:** one level: `b-a.<domain>`.

## Cloudflare's file limits

Free plan, as met here: 20,000 files in one Pages project or Worker, 25 MB a file. One Worker per library keeps the photos clear of the first; the full record files are too big for the second.

## Two builds at once in the same install

**Symptom:** a build fails for no visible reason while another one runs from the same `node_modules` (once, 2026-12-29).
**Workaround:** build one at a time, or give each worktree its own install. A `node_modules` link must go before you switch branch, and is never committed.

## Before and after pictures differ and nothing changed

**Symptom:** a review shows half-empty charts on libraries nobody touched.
**Cause:** the picture was taken while the chart's round photos were still loading.
**Workaround:** open the page and wait 5 s before calling it a fault.
