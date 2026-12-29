// The data a site hands the shell. Footer order (owner, 2026-12-15): theme, support, lab, GitHub, RSS;
// support and lab appear once they exist.
export type NavKid = { href: string; title: string; on: boolean; group?: string; groupHref?: string; groupOn?: boolean; private?: boolean }; // groupHref: the group heading links there (a group dashboard) // group: a small heading above the first kid of each group
export type NavSection = { slug: string; title: string; icon: string; href: string; on: boolean; kids: NavKid[]; private?: boolean; blurb?: string; help?: { href: string; title: string; on?: boolean } }; // help: a question mark right after the section's name
/** The owner's private pages: whole sections, and pages that go into a public section (`into`, its slug). shell/private.ts places them. */
export type PrivateKid = NavKid & { into: string; blurb?: string };
export type Private = { sections: NavSection[]; kids?: PrivateKid[] };
export type Nav = {
  brand: { title: string; href: string; mark: string };
  sections: NavSection[];
  footer: { href: string; title: string; icon?: string }[];
  /** "About me" row above the footer; the support heart sits on it (inactive until it has a link). */
  about?: { href: string; on: boolean; support?: { href?: string; title: string } };
  themeJs: string;
  /** The owner's private pages, placed among the public ones and marked as his alone (the lab only). */
  extra?: Private;
  /** "View as public": the same page on the public site (the lab only). */
  asPublic?: string;
};
/** menu: pages under this tab, shown in a dropdown on hover or keyboard focus. On a touch screen the tab's own page lists them. */
export type TabLink = { href: string; title: string; on: boolean; menu?: { href: string; title: string; note?: string; on: boolean; group?: string }[] };
