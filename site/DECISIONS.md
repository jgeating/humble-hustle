# Site decisions

What the owner has decided about humblehustle.dev, newest first. One line each, with the date. The site
manager adds a line whenever the owner settles something that should hold for later pages.

- 2026-12-22 **The actuator page shows every size and torque** (owner asked where the ones over 200 N·m were): the 40–130 mm, 1–200 N·m filter starts off and says what it hides.
- 2026-12-22 **Robot arm: a Bake-offs dropdown, one page per bake-off and per round.** Owner: "The bake-off section should have a hover over drop down to show each bake-off. The most recent one should have a different section for each round. So this recent bake-off round 2 should be completely separate from round 1." And: "The HA0 story should also have a section about CAM." These words release the pages under `projects/robot-arm/bake-off/`.
- 2026-12-22 **Gearboxes are now "Rotary transmissions"** (owner, in chat), the sibling of Linear transmissions; the old address leads to the new one.
- 2026-12-22 **Encoders join Component libraries** (owner, in chat): a public library of position sensors.
- 2026-12-22 **Libraries open on the best known makers, and the reader's role changes the order** (owner, in chat): Exploring = famous first, Buying = easiest to get first, Designing = most data first. Never alphabetical by default; a Sort menu offers it. Robots, grippers, arms and collection devices open by picture, as actuators do. On Components, Systems fame is weighed with relevance to robotics, so Seeed Studio and RobotShop stay near the top (2026-12-16).
- 2026-12-22 **Robot systems joins Product libraries** (owner, in chat): humanoids, wheeled bases with arms and other complete mobile manipulators. No product is in both it and Robot arms.
- 2026-12-22 **Early dates** (owner, in chat): the arm story's first step, the motor library, shows no date. Every other date on the site stays as it is, including Penny's years, the library dates and the older board reviews; don't remove more.
- 2026-12-22 **The mocap suit is a public project of its own** (owner, in chat), linked to Penny as its first use; no prices, and nothing described as built until it is.
- 2026-12-22 **Desktop only for now** (owner, in chat): no work on phone layouts; the site is made for the desktop. Phone faults are not fixed, reviewed or reported until he says otherwise.
- 2026-12-22 **The lab and the public site are one site** (owner, in chat): private pages appear as extra pages, or extra parts of pages, inside the section they belong to, for him only, in one consistent colour (red, with a lock). Replaces the separate Lab section of 2026-12-20.
- 2026-12-21 **Public pages may show the owner extras, marked as his alone** (owner, in chat): when he is signed in to the lab, a page can show more, in a red-edged panel that says only he sees it. The proof is his lab sign-in (site/public/owner.js asks the lab's /owner/ files, behind Access); readers never receive the extra. First use: spare-compute shares and spend on the library group dashboards. The Agent searches column stays public.
- 2026-12-21 **Each library group has a dashboard** (owner, in chat): Vendor lists, Product libraries and Component libraries open /libraries/vendor-lists/, /product-libraries/ and /component-libraries/ from their menu headings, with size and growth, maturity and gaps, and recent changes (libraries/dashboard/groups.json). Spare-compute shares and spend show only in the lab build, not on the public site.
- 2026-12-21 **Actuators move to Product libraries** (owner's queued list, 2026-12-18): Product libraries are now robot arms, grippers, data collection devices and actuators; Component libraries are motors, fans, extrusions, gearboxes and linear transmissions. Replaces the grouping of actuators in the 2026-12-17 line below.
- 2026-12-20 **The lab is the public site plus a lab section** (owner, voice call): the same sidebar and pages as humblehustle.dev, then a "Lab" section below it: Chief of staff, Room, P620 utilization, Live tools (Penny and its ride-log viewer), Purchases, and More (everything else the lab had). An eye button opens the same page as the public sees it. The Room and the P620 dashboard open inside the lab once each has a tunnel address behind the lab's sign-in.
- 2026-12-19 **The sidebar is always the thin rail where there is a pointer (no show/hide toggle).** Hovering opens it with only the current section's pages shown; hovering another section flies its pages out to the right, so a page can be picked without opening the parent first. Choosing one makes that section the open one. Phones keep the drawer. Cards on index pages are all one size (owner, voice call, replaces the 2026-12-16 line that kept a collapse toggle).
- 2026-12-18 **Every library chart uses one marker grammar:** a dot when the record has a picture, a diamond when it has none yet; filled or hollow by the library's own completeness rule; a ring for linked parts. Never squares or triangles (owner). A Key button on the chart explains each part.
- 2026-12-17 **The top bar is split: the site owns the far-left corner, each app owns the rest** (owner, on a call). One row, 52 px, the same type on every page and app; the site sets the bar's size and look, the app fills it; the gate's `bar` rule stops a page that drifts.
- 2026-12-17 **Libraries has three groups:** Vendor lists (Manufacturing; Components, Systems), Product libraries (robot arms, then grippers and data collection devices) and Component libraries (actuators, motors, fans, extrusions, then gearboxes and linear transmissions). Replaces the 2026-12-15 two groups.
- 2026-12-16 **Manufacturing opens on every kind of shop, with every filter group folded** (owner, replacing the open basic groups on this page).
- 2026-12-16 **Manufacturing has a Machines view:** every machine the shops list, searchable, with an estimated price, its reason and how good the estimate is.
- 2026-12-16 **Components ranks by relevance: names a robotics engineer already knows and resellers of the big robot and actuator brands come first** (Seeed Studio and RobotShop near the top), weighed with fit for professional and research use; school-competition suppliers stay listed, lower down. (Owner, later the same day, replacing research fit alone.)
- 2026-12-16 **The folded sidebar always opens on hover,** so nobody has to click to navigate.
- 2026-12-16 **Each library record shows how far it has got,** step by step, and for every open step what blocks it and who can move it on (an agent or the owner). The owner asked for this; it is the one place the site talks about its own work.
- 2026-12-16 **The detail pane starts open in the libraries;** the owner finds it useful. A folded pane takes no room: a small button floats over the chart's corner to open it again. This replaces the 12-15 rule below for the detail pane.
- 2026-12-15 **Side panes start folded unless essential.** The filter pane stays open with only its basic groups open; a detail pane opens with a record.
- 2026-12-15 **A page opens on a view that is not overwhelmingly populated.** Motors and Actuators open on picks shown by photo, with every record one click away.
- 2026-12-15 **Fans and Robot arms open on the chart;** their gallery is the second tab. Extrusions open on the gallery.
- 2026-12-15 **Every page with a view has one small "Reset view" button** that puts it back to its default.
- 2026-12-15 **Any agent can publish quickly, without waiting for the site manager.** Pushing to main publishes nothing; `npm run release` does: data goes live after the gate, page changes after a fresh reviewer passes them, and only the owner adds or releases a page.
- 2026-12-15 **The site is Humble Hustle at humblehustle.dev; the repository is humble-hustle.** The old name is used nowhere; the old domain forwards for a year.
- 2026-12-15 **The site manager owns implementation.** Page agents supply data and say what views a page needs; they ping the site manager for anything else. Reason: consistency and reuse.
- 2026-12-15 **A publishing gate checks every page before it goes live** (`qa/RULES.md`).
- 2026-12-15 **An embedded page is the whole page.** No site title, tabs or comments around it; no tabs for the files behind it.
- 2026-12-15 **The sidebar is the only navigation between pages.** A page's own bar holds its name and its views.
- 2026-12-15 **Sidebar group headings must not look clickable** (small caps, rule, pages indented under them). Replaced 2026-12-21: the library group headings now open their dashboards (see that line); they keep the same look and only change colour on hover.
- 2026-12-16 **Components became "Components, Systems"** in the sidebar and on the page, at the owner's word; the address stays /libraries/components/.
- 2026-12-15 **Library pages are named "<Thing> Library"** (owner chose "Actuator Library"; the rest follow). Not "Benchmark".
- 2026-12-15 **Workflows holds Agentic MCAD and Agentic ECAD only.** No Tools section. Projects: Penny, Knob, Robot arm. Private projects are not shown anywhere.
- 2026-12-15 **Only what the owner releases is public** (`nav.ts` `RELEASED`); the rest shows "Coming soon".
- 2026-12-15 **Every page that takes more than a moment shows a loading indicator.**
- 2026-12-15 **Extrusions lead with pictures:** a gallery, Family (one card per cross-section type) or All.
- 2026-12-15 **Comments post at once** unless a word-and-link filter holds them; the owner is emailed each time. The site never says "moderated".
- 2026-12-15 **Light and dark on everything.**
