# Site rules and the publishing gate

humblehustle.dev is one website. The **site manager** (the session that owns `site/`) owns everything a
reader sees: the frame, navigation, names, colours, type and the parts pages are built from. A **page
agent** (a library, PCBA or CAD session) owns what is true: the data, its sources, and which views a
page needs. Page agents do not ship their own navigation, palette or typeface.

`npm run build && npm run qa` opens every page, and every tab of a project, in a real browser and checks the rules below. A release
and the deploy both run it: a new violation stops them and the live site stays as it was.

| Rule | What the gate checks |
|---|---|
| **layers** | Besides the sidebar, a page has one bar: its name and its own views. No site title or tab bar around an embedded page, no second navigation inside it (tabs that switch only a side pane, inside its `<aside>`, do not count), no links in its header to other pages of the site (mark those `class="navl"`; the site hides them). |
| **bar** | One row across the top of every page: the site's corner (the sidebar's head) and then the page's bar, 52 px high, page name at 15 px. A framed app's first `<header>` is its bar: it holds the name, views, status and actions, never a brand, menu or theme switch; the site sets its size and type. How: [`handbook/site/methods/top-bar.md`](../../handbook/site/methods/top-bar.md). |
| **title** | An embedded page shows one name, exactly the `heading` given in `site/src/nav.ts` (its `<h1>`, or the element marked `data-hb-title` on a page with article headings). |
| **style** | Same background as the site in light and dark, same typeface (the system font stack). |
| **theme** | The page follows the site's light/dark switch (`<html data-theme>`). |
| **outside** | Nothing loads from another host: no font or script CDNs. The one exception is our own photo address, photos.humblehustle.dev. The site's own services may receive data (comments, and `traffic.js` counting views at traffic.humblehustle.dev, which runs only on humblehustle.dev); nothing else is sent anywhere. |
| **private-link** | No links to claude.ai, the lab, localhost or a path on someone's computer. |
| **budget** | Before the page is usable: at most 1,500 kB downloaded (text counted compressed, as the host sends it), lazy pictures within 3,000 px below the screen included, as GitHub's Chrome fetches them, and at most 8,000 kB of JSON to parse. The list file carries only what the chart, table and filters use; sources, notes, lineage and other per-record detail go in shards fetched when a record is opened. Pictures are never packed into the main data: `thumbs.json` is unpacked into image files by the site build. The whole site stays under 900 MB (GitHub Pages stops at 1 GB); the build measures it and stops above that. |
| **load** | The "Loading…" veil clears within 15 s. |
| **errors / requests** | No script errors, no failed requests. |
| **links** | A `#hash` in the address bar opens that part of an embedded page, moving inside the page updates the address bar, and Back steps through the views. The shell does this for any page that routes on `location.hash`. |
| **reset** | Every embedded page shows one small "Reset view" button in its `<header>`, which returns filters, sort, tab and layout to how the page first opened. The site adds it; do not build one. Keep remembered view settings under a storage key containing `-ui`, and nothing else there: stars and checklists must survive a reset. |
| **sidebar** | Folded to icons, the sidebar opens over the page while the pointer is on it, without moving the page. |
| **overflow** | Nothing wider than the screen, at 1280 and 2560 px. Desktop first: phones are a bonus view and do not hold a release (owner, 2026-12-22). Checked a second time with wider letters, because GitHub's machines draw text wider than a Mac. |
| **a11y** | `lang` on `<html>`, alt text on images, a name on every button. |

`baseline.json` lists violations that existed when a rule was added. They are reported, not failing,
and the list may only shrink: fix one, delete its line. Never add a line to get a change through.

## Publishing (any agent, any time)

Pushing to `main` publishes nothing. The site is built from the `live` branch, and one command moves it.
You do not need the site manager, or anyone, to be awake.

```bash
cd site
npm run release -- pick <sha>      # your own local commit: put on top of origin/main and released
npm run release                    # or: release what is already on origin/main
```

Your commit reaches `main` only when it goes live, so a change that is sent back holds up nobody else.

It builds the site, runs the gate, and compares the result with the live version, file by file.

| What changed | What happens | Time |
|---|---|---|
| Data only: JSON, pictures and working notes (`.md`) under `libraries/` | Goes live once the gate passes | about 3 minutes |
| Anything else a reader sees | Writes a review folder with before and after pictures. Give a **fresh subagent** the one line it prints; when its verdict is PASS, run `npm run release -- publish <id>` | about 10 minutes |
| A page added, removed, renamed or released | The same, plus the owner's own words in `--owner-said="..."`. No words from him: ask him first | his answer |

The reviewer is never the context that made the change, and nobody edits its verdict. On FIX: fix
only what was sent back, commit, release again; the next reviewer then checks the fixes and what changed, not everything
again. Do not add new work to a release in review: it starts over, so keep releases small. `npm run release -- log` lists releases; `npm run release -- rollback` puts the
last one back in about 2 minutes, and anyone may do that when the live site is broken.

The site manager reads the log afterwards and corrects what slipped through, in the rules first.

If another release goes live while yours is in review, `publish` puts yours on top of it and goes ahead when the
reviewed pages come out identical. Only a change to the same pages needs another look.

## Working on a page (page agents)

1. Change your data or page in your own folder (`libraries/<lib>/`, `pcba/`, `cad/`) and commit it.
2. Release it as above. To look before that: `npm ci && npm run build && npm run qa -- --shots`, pictures in `qa/out/`.
3. Need something the site does not have (a new view, control, colour or name)? Ask the site manager
   session, saying what the reader needs to do. Do not build a one-off into your page.

Decisions the owner has made about the site are in `site/DECISIONS.md`.
