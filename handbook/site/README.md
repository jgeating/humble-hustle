---
owner: hh-site
status: working
last_reviewed: 2026-12-29
sources: [site/README.md, site/qa/RULES.md, site/DECISIONS.md]
---

# Site

humblehustle.dev and the lab: build, release, rollback, upkeep.

## Best current method

1. **One site, one owner of the look.** The site manager owns frame, navigation, names, palette, type and shared parts; a page agent owns its data, sources and which views it needs, and asks the site manager for anything new instead of building a one-off ([`qa/RULES.md`](../../site/qa/RULES.md)).
2. **Pages come from one map.** Every page is a section → page → tabs entry in `site/src/nav.ts`: a rendered repo doc, an embedded finished page, or a project write-up. An embedded page is the whole page: one tab, no site title or tabs around it ([`site/README.md`](../../site/README.md)).
3. **Pushing to `main` publishes nothing.** `npm run release` builds, runs the gate and diffs against live. Data-only changes go live once the gate passes, however large, so look at the live site after a big one; anything else a reader sees needs a PASS from a fresh reviewer subagent; adding, removing, renaming or releasing a page needs the owner's own words.
4. **The gate is the rulebook.** `npm run build && npm run qa` opens every page in a real browser: one bar per page, same style and theme, nothing from other hosts (library photos come from our own photos.humblehustle.dev), no private links, load budget (≤ 1,500 kB before usable), no errors, deep links, reset button, no overflow at 1280 and 2560 px, basic a11y. On a Mac it also measures the way GitHub's machines do. The violation baseline may only shrink. The build stops at 900 MB for the whole site (536 MB on 2026-12-29).
5. **Keep releases small;** don't add work to a release in review. Anyone may `npm run release -- rollback` a broken live site (about 2 minutes).
6. **Owner decisions are recorded once,** one dated line each in [`site/DECISIONS.md`](../../site/DECISIONS.md); a newer line names the rule it replaces.
7. **Only what the owner releases is public;** the rest shows "Coming soon".
8. **One site, with the owner's private pages in it** (owner, 2026-12-22; before, the lab was a section of its own). Every private page sits where it belongs among the public ones, in the one private colour (`--private` in `site/shell/shell.css`, red) with a lock: sidebar entries, cards, and `.owner-only` panels. Nothing else on the site uses that colour. The list of private pages lives only in the private repo and never in this one, not even as a name.
   - **At the lab's address** the whole site is built from the `live` branch with `HH_LAB_NAV` set to the lab's `lab-nav.json`; `site/shell/private.ts` places the private pages, the footer gets "View as public" (the eye), and nothing is counted or indexed. The lab's own pages draw the public sections from `site/scripts/dump-nav.mts`.
   - **On the public site** `site/public/owner.js` asks the lab, only in a browser the lab has marked and with the owner's sign-in, for the same entries already drawn, and puts them in. Readers' pages contain none of it.
   - A shell or nav change reaches the lab only once it is released here; the lab watches the `live` branch and rebuilds itself within about 30 minutes. The public site owns `/`, `/projects/` and every public path; lab pages use other paths.
9. **Desktop first; the phone is a bonus** (owner, 2026-12-22). Design, test and review for a mouse and a 1280–2560 px screen. Pages should also open and read well at about 390 px, but a phone fix lives inside a phone-width rule (`@media (max-width: …)`) or a separate view and never changes, slows or compromises the desktop. A phone fault does not hold a release.

## Methods

- [Types of public pages](methods/page-types.md): what each type of page is for, what goes on it and in what order, and the checks before it is public. Read before writing or refreshing any page.
- [The 3D viewer](methods/3d-viewer.md): order of work for a change, what passes, the owner's choices, and what broke. Read before touching `tools/viewer`.
- [The top bar](methods/top-bar.md): the site owns the far-left corner, each app owns the rest of the row; what an app writes, what it must never put there, and the gate rule that checks it.

Also: [lessons](lessons.md): what went wrong and the fix. [Gotchas](gotchas.md): traps with DNS, Cloudflare, GitHub's checks and phones; read before moving files to a new address.

## Reference docs

- [`site/README.md`](../../site/README.md): stack (Astro, static, GitHub Pages from the `live` branch), dev commands, layout, adding pages through `nav.ts`, writing posts, light/dark, domain and DNS. Read before changing the site or adding a page.
- [`site/qa/RULES.md`](../../site/qa/RULES.md): who owns what, the publishing gate rule by rule, the release flow (data vs reviewed vs owner-approved), rollback, how page agents work. Read before every release.
- [`site/DECISIONS.md`](../../site/DECISIONS.md): every owner decision about the site, newest first. Read before designing a page or view; add a line when the owner settles something.
- [`libraries/common/README.md`](../../libraries/common/README.md): the shared explorer page code (scatter, phone layer) that library pages embed. Read before changing a library page's look.
