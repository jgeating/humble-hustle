// The data a site hands the shell. Footer order (owner, 2026-12-15): theme, support, lab, GitHub, RSS;
// support and lab appear once they exist.
export type NavKid = { href: string; title: string; on: boolean; group?: string; groupHref?: string; groupOn?: boolean }; // groupHref: the group heading links there (a group dashboard) // group: a small heading above the first kid of each group
export type NavSection = { slug: string; title: string; icon: string; href: string; on: boolean; kids: NavKid[] };
export type Nav = {
  brand: { title: string; href: string; mark: string };
  sections: NavSection[];
  footer: { href: string; title: string; icon?: string }[];
  /** "About me" row above the footer; the support heart sits on it (inactive until it has a link). */
  about?: { href: string; on: boolean; support?: { href?: string; title: string } };
  themeJs: string;
  /** The lab's own section, drawn below the site's sections under its title (the lab only). */
  extra?: { title: string; sections: NavSection[] };
  /** "View as public": the same page on the public site (the lab only). */
  asPublic?: string;
};
export type TabLink = { href: string; title: string; on: boolean };
