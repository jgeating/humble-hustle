---
owner: hh-site
status: working
last_reviewed: 2026-12-17
sources: [site/shell/shell.css, site/public/theme.js, site/qa/gate.mjs, site/DECISIONS.md]
---

# The top bar: the site's corner, the app's bar

**Use it when:** you build or change any page of humblehustle.dev or the lab, above all an app (a library explorer, the PCBA site, a hub) shown in the site's frame.
**Result you get:** one row across the top of every page, the same height and type everywhere: the site's corner on the left, your app's bar filling the rest.

## The split

| Part | Who owns it | What is in it |
|---|---|---|
| **Corner** (far left) | the site | Desktop: the sidebar's head (mark, name, fold button). Phone: the menu button only. |
| **Bar** (everything right of the corner) | the app | Your page's name, its views (tabs), a short status line (counts, build date) and its actions. The site adds one "Reset view" button at the end. |

The bar is 52 px high on desktop (one line), sits at the very top of the page and stays there when the page scrolls. On a phone it leaves the first 52 px to the menu button and may wrap to a second line.

## What an app writes

Make your page's first `<header>` the bar (or a `.bar` inside it):

```html
<header>
  <h1>Robot Arm <span>Library</span></h1>        <!-- the page's name, as nav.ts gives it -->
  <nav id="tabs"><a href="#chart">Chart</a>…</nav> <!-- its views; #addresses -->
  <span id="stamp">2,074 arms · built 2026-12-17</span>
</header>
```

That is all. The site's script (`public/theme.js`, loaded into every framed page) marks it `hb-appbar` and gives it the height, padding, sticky position, bottom rule and the title's size and weight. Your page's own CSS styles what is inside: tab pills, colours from your `--accent`.

## Never

- A brand, logo, home link, menu button or light/dark switch in your bar: those are the corner's (and the sidebar's).
- Links in the bar to other pages of the site (mark any such link `class="navl"`; the site hides it).
- A second bar or a site title above your bar.
- CSS that moves, resizes or hides your `<header>`, or `!important` rules against `.hb-appbar`.

## Check it worked

`cd site && npm run build && npm run qa`. The **bar** rule fails a page whose bar is not at the top, is not 48–56 px high on desktop, has a title not at 15 px, or on a phone starts under the menu button. A release runs the same check, so a drifting bar never reaches the live site.

## Pages with their own Reset view

The site adds a "Reset view" button to the first `<header>` of every framed page. A page that has its own reset opts out with `<meta name="hb-reset" content="off">` (or `<html data-hb-reset="off">`); it keeps the bar styling and loses only the button.

## Apps on another address (lab frames)

The lab frames some apps from their own addresses (the room's Team page, Penny Studio). The site's script can't reach
into those, so the app follows the rules above itself when `window.top !== window.self`:
- one 52 px bar with a 15 px title;
- no brand mark and no light/dark button.

For the theme, the site posts `{hbTheme: 'dark' | 'light'}` to every frame on its load and on every switch. The app
applies it to `<html data-theme>`. The lab adds no title above such a frame: the app's bar is the only one.

## Known limits

- Pages that open on their own (not in the site's frame) keep their own header styling; the rule applies inside the site.
- The lab uses the same shell and script, so its pages follow the same split from its next build.
