// The site map: sections (sidebar) → pages (sidebar children) → tabs (top of the page).
// Every page on the site comes from here.
//
// A tab shows one of:
//   doc:   a Markdown file of this repository, path from the repo root (rendered in the site)
//   embed: a finished page copied into the site (a library explorer, the PCBA site), shown full-height
//   md:    a Markdown file in site/src/content/projects/
//   tool:  the 3-D viewer with an index of models (an address under site/public), full height under the page's own tabs (owner, 2026-12-25)
//
// RULE (owner, 2026-12-15): an embedded page IS the page. It has its own header and navigation, so the
// site adds nothing around it: no title, no tab bar, no Comments tab. A page with an embed has exactly
// that one tab; the build fails otherwise. Do not wrap a finished page in tabs for the files behind it
// (its process doc, starter kit, schema): the page already links to them. Add tabs only for a page made
// of several Markdown docs, and only when the owner asks for them.
import { existsSync, readdirSync } from 'node:fs';

export type Tab = { slug: string; title: string; doc?: string; embed?: string; tool?: string; from?: string; md?: string; soon?: boolean; under?: string; note?: string; menuGroup?: string }; // from: repo file an embed is copied from; soon: placeholder
// under: slug of the tab whose dropdown this page sits in (it gets no tab of its own); note: small text beside it there, menuGroup: a heading in the dropdown.
export type Page = { slug: string; title: string; blurb: string; tabs: Tab[]; group?: string; bare?: boolean; heading?: string };
// heading: the name an embedded page shows in its own bar (default: title). The gate checks the page says exactly this.
// group: sidebar subheading (Libraries). bare: set by the build for an embed page (see RULE above).
export type Section = { slug: string; title: string; icon: string; blurb: string; pages: Page[]; help?: { path: string; title: string; card: string; blurb: string } }; // help: a page that explains the section, linked by the ? after its name and from its overview

const ALL: Section[] = [
  { slug: 'blog', title: 'Blog', icon: 'blog', blurb: 'Engineering notes, builds and whatever I am chewing on.', pages: [] }, // pages filled from posts
  {
    slug: 'libraries', title: 'Libraries', icon: 'libraries', blurb: 'Vendor lists for making and buying parts, and open libraries of bought robot parts.',
    help: { path: 'libraries/how-to-use/', title: 'How to use the libraries', card: 'Every feature, step by step', blurb: 'With pictures and a link to try each one: find, filter, compare, read the numbers, share.' },
    pages: [
      { slug: 'manufacturing', heading: 'Manufacturing', title: 'Manufacturing', group: 'Vendor lists', blurb: 'Machine shops, online networks and fabricators, best known first.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/shops/' } ] },
      { slug: 'components', heading: 'Components, Systems', title: 'Components, Systems', group: 'Vendor lists', blurb: 'Makers and sellers of robot parts and systems, by category.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/vendors/' } ] },
      { slug: 'actuator-companies', heading: 'Actuator companies', title: 'Actuator companies', group: 'Vendor lists', blurb: 'Who makes actuators, what they really sell, who buys from them, who supplies them, and their factories.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/actuators/companies/' } ] },
      { slug: 'robots', heading: 'Robot Systems Library', title: 'Robot systems', group: 'Product libraries', blurb: 'Humanoids and mobile robots with arms: size, payload, runtime, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/robots/explorer/' } ] },
      { slug: 'arms', heading: 'Robot Arm Library', title: 'Robot arms', group: 'Product libraries', blurb: 'Cobots, industrial, research and hobby arms.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/arms/explorer/' } ] },
      { slug: 'grippers', heading: 'Gripper Library', title: 'Grippers', group: 'Product libraries', blurb: 'Parallel, vacuum, adaptive and soft grippers: stroke, force, mass, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/grippers/explorer/' } ] },
      { slug: 'collectors', heading: 'Data Collection Device Library', title: 'Data collection devices', group: 'Product libraries', blurb: 'Leader arms, handheld grippers, gloves and mocap rigs for collecting robot demonstrations.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/collectors/explorer/' } ] },
      { slug: 'actuators', heading: 'Actuator Library', title: 'Actuators', group: 'Product libraries', blurb: 'Geared and direct-drive robot joints, with figures of merit.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/explorer/' } ] },
      { slug: '3d-printers', heading: '3D Printer Library', title: '3D printers', group: 'Product libraries', blurb: 'Filament, resin, powder and metal machines: build volume, speed, price, the best known first.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/printers/explorer/' } ] },
      { slug: 'flying-machines', heading: 'Flying Machine Library', title: 'Flying machines', group: 'Product libraries', blurb: 'Light machines that carry one person, from hang gliders to multirotors and jet suits, and ornithopters of all sizes: size, weight, speed, time in the air, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/flying/explorer/' } ] },
      { slug: 'motors', heading: 'Motor Library', title: 'Motors', group: 'Component libraries', blurb: 'Frameless and housed motors for robot joints: size, torque, Km, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/motors/explorer/' } ] },
      { slug: 'hub-motors', heading: 'Hub Motor Library', title: 'Hub motors', group: 'Component libraries', blurb: 'Motors inside the wheel, up to 10 inches: torque, heat, weight, size, price, air tires first.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/hub_motors/explorer/' } ] },
      { slug: 'tires', heading: 'Scooter Tire Library', title: 'Scooter tires', group: 'Component libraries', blurb: 'Tires up to 10 inches, fast tubeless ones first: size, weight, load, rubber, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/tires/explorer/' } ] },
      { slug: 'encoders', heading: 'Encoder Library', title: 'Encoders', group: 'Component libraries', blurb: 'Position sensors for motors and joints: resolution, accuracy, size, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/encoders/explorer/' } ] },
      { slug: 'fans', heading: 'Fan Library', title: 'Fans', group: 'Component libraries', blurb: 'Axial fans and blowers: airflow, pressure, noise and P-Q curves.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/fans/explorer/' } ] },
      { slug: 'extrusions', heading: 'Extrusion Library', title: 'Extrusions', group: 'Component libraries', blurb: 'Closed aluminium profiles.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/extrusions/explorer/' } ] },
      { slug: 'rotary-transmissions', heading: 'Rotary Transmission Library', title: 'Rotary transmissions', group: 'Component libraries', blurb: 'Gearboxes: planetary, strain-wave and cycloidal. Ratio, torque, efficiency, backlash.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/gearboxes/explorer/' } ] },
      { slug: 'bearings', heading: 'Bearing Library', title: 'Bearings', group: 'Component libraries', blurb: 'Bearings for robot joints: crossed roller, thin section, four-point and matched sets. Size, load, moment, weight, and who else makes the same size.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/bearings/explorer/' } ] },
      { slug: 'gears', heading: 'Gear Library', title: 'Gears', group: 'Component libraries', blurb: 'Bare gears without a housing: miter, bevel, differential, planetary and spur. Strength, size, weight, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/gears/explorer/' } ] },
      { slug: 'linear-transmissions', heading: 'Linear Transmission Library', title: 'Linear transmissions', group: 'Component libraries', blurb: 'Ball screws, roller screws and efficient lead screws: lead, load rating, efficiency.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/linear_transmissions/explorer/' } ] },
      { slug: 'motor-controllers', heading: 'Motor Controller Library', title: 'Motor controllers', group: 'Component libraries', blurb: 'Drives for robot joints, wheels and hands: current, voltage, size, data bus, encoders, price.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/controllers/explorer/' } ] },
      // owner, 2026-12-30: "publish this as a new library type on humblehustle. Call it 'Test Data'"
      { slug: 'test-data', heading: 'Test Data', title: 'Test Data', group: 'Measured here', blurb: 'Parts we bought and measured, beside what the data sheet promises.', tabs: [ { slug: '', title: 'Explorer', embed: 'libraries/test_data/explorer/' } ] },
      // The library dashboard (records per agent, gaps) is an operations page: it is not on the public site.
      // Its old entry framed this site inside itself, because libraries/dashboard/ is also the page's own address.
    ],
  },
  {
    slug: 'workflows', title: 'Workflows', icon: 'workflows', blurb: 'How one person and a few AI agents build hardware together.',
    pages: [
      { slug: 'mcad', title: 'Agentic MCAD', blurb: 'Skeleton-first mechanical CAD, drawn by an agent and finished by hand.', tabs: [ { slug: '', title: 'Interactive', embed: 'embed/cad-workflows.html', from: 'cad/workflows.html' } ] },
      { slug: 'ecad', title: 'Agentic ECAD', blurb: 'Circuit boards from brief to order: a hub for the owner, and review that gets more rigorous each phase.', tabs: [ { slug: '', title: 'Interactive', embed: 'embed/pcba/index.html', from: 'pcba/index.html' } ] },
      // owner, 2026-12-31: "begin a new list of onshape custom features etc. and put it under workflows on humblehustle"
      { slug: 'onshape', title: 'Onshape tools', blurb: 'Custom features and add-ons for Onshape, free to use.', tabs: [ { slug: '', title: 'Overview', doc: 'cad/onshape/CUSTOM_FEATURES.md' },
        // one tutorial per tool (owner, 2026-12-31: "a tutorial for things on the web page, kept up to date"); cad/onshape/tutorial_shots.py --check holds the build when one falls behind
        { slug: 'view-sets', title: 'View sets', doc: 'cad/onshape/view-sets/README.md' },
        { slug: 'crossed-roller-bearing', title: 'Crossed roller bearing', doc: 'cad/onshape/crossed-roller-bearing.md' } ] },
    ],
  },
  {
    slug: 'projects', title: 'Projects', icon: 'projects', blurb: 'Hardware in progress.',
    pages: [
      { slug: 'penny', title: 'Penny', blurb: 'An electric platform you stand on and steer by shifting your weight.', tabs: [
        { slug: '', title: 'Overview', md: 'penny' },
        { slug: '3d', title: '3D', tool: '/projects/penny3d/models.json' },
        { slug: 'hardware', title: 'Hardware', md: 'penny-v4' },
        { slug: 'controls', title: 'Controls', md: 'penny-controls' },
        { slug: 'pcbas', title: 'Electronics', md: 'penny-pcbas' },
        { slug: 'v3', title: 'v3', md: 'penny-v3' },
        { slug: 'v2', title: 'v2', md: 'penny-v2' },
        { slug: 'v1', title: 'v1', md: 'penny-v1' },
        { slug: 'v4-twisted-belt', title: 'Twisted belt', md: 'penny-v4-twisted-belt' } ] },
      { slug: 'mocap', title: 'Mocap suit', blurb: 'A suit of small motion sensors that records how a body moves, without cameras.', tabs: [
        { slug: '', title: 'Overview', md: 'mocap' } ] },
      { slug: 'knob', title: 'Knob', blurb: 'A lamp dimmer meant to turn like the focus ring on an old camera lens.', tabs: [
        { slug: '', title: 'Overview', md: 'knob' } ] },
      { slug: 'mr1', title: 'MR-1 upgrade', blurb: 'A Langmuir MR-1 metal-cutting mill gets servos, a new controller and a tool changer.', tabs: [
        { slug: '', title: 'Overview', md: 'mr1' },
        { slug: '3d', title: '3D', tool: '/projects/mill/models.json' } ] },
      { slug: 'robot-arm', title: 'Robot arm', blurb: 'A seven-joint arm, designed by Josh with a team of AI agents: the story so far.', tabs: [
        { slug: '', title: 'Story', doc: 'projects/robot-arm/STORY.md' },
        { slug: '3d', title: '3D', tool: '/projects/arm/models.json' },
        { slug: 'bake-off', title: 'Bake-offs', doc: 'projects/robot-arm/bakeoffs/index.md' },
        // each bake-off is its own page, and so is each round of one (owner, 2026-12-22); newest first
        { slug: 'bake-off/whole-arm-round-2', title: 'Round 2', under: 'bake-off', menuGroup: 'The whole arm', note: 'Dec 22', doc: 'projects/robot-arm/bakeoffs/whole-arm-round-2.md' },
        { slug: 'bake-off/whole-arm-round-1', title: 'Round 1', under: 'bake-off', menuGroup: 'The whole arm', note: 'Dec 22', doc: 'projects/robot-arm/BAKEOFF.md' },
        { slug: 'bake-off/shoulder-clamp', title: 'The shoulder clamp', under: 'bake-off', note: 'Dec 20', doc: 'projects/robot-arm/bakeoffs/shoulder-clamp.md' },
        { slug: 'bake-off/sidestepping-arm', title: 'The sidestepping arm', under: 'bake-off', note: 'Dec 17', doc: 'projects/robot-arm/bakeoffs/sidestepping-arm.md' },
        { slug: 'bake-off/tubes-and-elbow', title: 'Tubes, elbow and wrist', under: 'bake-off', note: 'Dec 17', doc: 'projects/robot-arm/bakeoffs/tubes-and-elbow.md' } ] },
    ],
  },
];

// RELEASED: the pages the public may read (owner, 2026-12-15: "The libraries are fine and the PCBA
// design process ... Everything else should be placeholders I let out one by one when I say so").
// Later that day: Workflows = Agentic MCAD (coming soon) and Agentic ECAD only; no Tools section;
// Projects = Penny, Knob, Robot arm (private projects are not shown).
// Any other page keeps its name in the sidebar but shows only a placeholder, and none of its files
// are rendered or copied. Release a page by adding "section/page" here, only on the owner's word.
// 2026-12-17: the owner released the robot arm's picture story under Projects.
// 2026-12-22: the owner released the mocap suit as a project of its own.
// 2026-12-31: the owner asked for a list of Onshape custom features and add-ons under Workflows.
// 2026-12-28: the owner released the MR-1 mill upgrade ("Make it public").
export const RELEASED = new Set(['libraries/*', 'workflows/ecad', 'workflows/onshape', 'projects/penny', 'projects/mocap', 'projects/knob', 'projects/robot-arm', 'projects/mr1']);
const released = (s: string, p: string) => RELEASED.has(`${s}/*`) || RELEASED.has(`${s}/${p}`);
const SOON: Tab[] = [{ slug: '', title: 'Overview', soon: true }];

// A tab is listed only if its source file is in this checkout (builds run from site/); a page with
// none left shows the 'Coming soon' placeholder, so work not yet pushed never shows up as an empty page.
const present = (t: Tab) =>
  t.tool ? existsSync(`public${t.tool}`) :
  t.doc ? existsSync(`../${t.doc}`) : t.from ? existsSync(`../${t.from}`)
  : t.embed?.startsWith('libraries/') ? existsSync(`../${t.embed}index.html`) : true;
export const SECTIONS: Section[] = ALL.map((s) => ({
  ...s,
  pages: s.pages.map((p) => {
    if (p.tabs.some((t) => t.embed) && p.tabs.length > 1)
      throw new Error(`nav.ts: ${s.slug}/${p.slug} wraps an embedded page in ${p.tabs.length} tabs. An embed is the whole page (see RULE at the top).`);
    if (p.tabs[0]?.embed) p = { ...p, bare: true };
    const tabs = released(s.slug, p.slug) ? p.tabs.filter(present) : [];
    return tabs.length ? { ...p, tabs } : { ...p, bare: false, blurb: 'Coming soon.', tabs: SOON }; // unreleased, or released but not pushed yet
  })
    .map((p) => (p.tabs[0].slug ? { ...p, tabs: [{ ...p.tabs[0], slug: '' }, ...p.tabs.slice(1)] } : p)), // first tab is the page's own URL
}));

// The three library groups each have a dashboard (owner, 2026-12-21): size and growth, maturity and gaps, recent changes,
// from libraries/dashboard/groups.json. The sidebar's group headings link to them. id = the group's id in groups.json.
export const GROUPS = [
  { id: 'vendors', slug: 'vendor-lists', title: 'Vendor lists' },
  { id: 'products', slug: 'product-libraries', title: 'Product libraries' },
  { id: 'components', slug: 'component-libraries', title: 'Component libraries' },
];
export const groupHref = (title?: string) => { const g = GROUPS.find((x) => x.title === title); return g ? `/libraries/${g.slug}/` : undefined; };

export const SITE_TITLE = 'Humble Hustle';
export const SITE_DESCRIPTION = 'Robot hardware built by one person and a few AI agents: open part libraries, methods and notes.';
export const REPO = 'https://github.com/jgeating/humble-hustle';

/** Prefix a site path with the base, so links work at any base path. */
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export const pageUrl = (s: string, p: string, t = '') => url([s, p, t].filter(Boolean).join('/') + '/');

/** Every doc the site renders, repo path → site URL (used at build time to rewrite links between docs). */
export function docRoutes(base: string) {
  const b = base.replace(/\/$/, '');
  const map: Record<string, string> = {};
  for (const s of SECTIONS) for (const p of s.pages) for (const t of p.tabs)
    for (const f of [t.doc, t.from]) if (f) map[f] = `${b}/${[s.slug, p.slug, t.slug].filter(Boolean).join('/')}/`;
  // pages copied into the site as they are (copy-libraries.mjs EMBED_DIRS)
  if (existsSync('../pcba/hubs')) for (const f of readdirSync('../pcba/hubs')) if (f.endsWith('.html')) map[`pcba/hubs/${f}`] = `${b}/embed/pcba/hubs/${f}`;
  return map;
}
