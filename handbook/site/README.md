---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [site/README.md, site/qa/RULES.md, site/DECISIONS.md]
---

# Site

humblehustle.dev and the lab: build, release, rollback, upkeep.

## Best current method

1. **One site, one owner of the look.** The site manager owns frame, navigation, names, palette, type and shared parts; a page agent owns its data, sources and which views it needs, and asks the site manager for anything new instead of building a one-off ([`qa/RULES.md`](../../site/qa/RULES.md)).
2. **Pages come from one map.** Every page is a section → page → tabs entry in `site/src/nav.ts`: a rendered repo doc, an embedded finished page, or a project write-up. An embedded page is the whole page: one tab, no site title or tabs around it ([`site/README.md`](../../site/README.md)).
3. **Pushing to `main` publishes nothing.** `npm run release` builds, runs the gate and diffs against live. Data-only changes go live once the gate passes; anything else a reader sees needs a PASS from a fresh reviewer subagent; adding, removing, renaming or releasing a page needs the owner's own words.
4. **The gate is the rulebook.** `npm run build && npm run qa` opens every page in a real browser: one bar per page, same style and theme, nothing from other hosts, no private links, load budget (≤ 1,500 kB before usable), no errors, deep links, reset button, no overflow at 1280 and 390 px, basic a11y. The violation baseline may only shrink.
5. **Keep releases small;** don't add work to a release in review. Anyone may `npm run release -- rollback` a broken live site (about 2 minutes).
6. **Owner decisions are recorded once,** one dated line each in [`site/DECISIONS.md`](../../site/DECISIONS.md); a newer line names the rule it replaces.
7. **Only what the owner releases is public;** the rest shows "Coming soon".
8. **The lab is the public site plus the lab's own section** (owner, 2026-12-20). The lab's deploy (the private repo's lab publish script) builds this site from the `live` branch with `HH_LAB_NAV` set: the lab's section (served by the lab as `lab-nav.json`) is drawn below the site's sections, the footer gets "View as public" (the eye), and nothing is counted or indexed. The lab's own pages draw the site's sections from `site/scripts/dump-nav.mts`. So a shell or nav change reaches the lab only once it is released here; the lab watches the `live` branch and rebuilds itself within about 30 minutes. The public site owns `/`, `/projects/` and every public path; lab pages must use other paths (its home is `/lab/`, its project boards `/lab/projects/`).

## Methods

- [The top bar](methods/top-bar.md): the site owns the far-left corner, each app owns the rest of the row; what an app writes, what it must never put there, and the gate rule that checks it.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`site/README.md`](../../site/README.md): stack (Astro, static, GitHub Pages from the `live` branch), dev commands, layout, adding pages through `nav.ts`, writing posts, light/dark, domain and DNS. Read before changing the site or adding a page.
- [`site/qa/RULES.md`](../../site/qa/RULES.md): who owns what, the publishing gate rule by rule, the release flow (data vs reviewed vs owner-approved), rollback, how page agents work. Read before every release.
- [`site/DECISIONS.md`](../../site/DECISIONS.md): every owner decision about the site, newest first. Read before designing a page or view; add a line when the owner settles something.
- [`libraries/common/README.md`](../../libraries/common/README.md): the shared explorer page code (scatter, phone layer) that library pages embed. Read before changing a library page's look.
