// The owner's private pages, placed among the public ones (owner, 2026-12-22). They come from the lab, never from this repo:
// in the lab's build as nav.extra, on the public site through public/owner.js, only for the signed-in owner.
import type { NavKid, NavSection, Private, PrivateKid } from './types';

/** Private pages join the section they belong to, after the last page of their group; private sections follow the public ones. */
export function withPrivate(sections: NavSection[], extra?: Private): NavSection[] {
  if (!extra) return sections;
  const out = sections.map((s) => {
    const mine = (extra.kids ?? []).filter((k) => k.into === s.slug);
    if (!mine.length) return s;
    const kids: NavKid[] = [...s.kids];
    for (const k of mine) {
      const last = kids.map((x) => x.group).lastIndexOf(k.group), peer = last < 0 ? undefined : kids[last];
      kids.splice(last < 0 ? kids.length : last + 1, 0, { ...k, private: true, groupHref: peer?.groupHref, groupOn: peer?.groupOn });
    }
    return { ...s, kids, on: s.on || mine.some((k) => k.on) };
  });
  return [...out, ...extra.sections.map((s) => ({ ...s, private: true, kids: s.kids.map((k) => ({ ...k, private: true })) }))];
}
/** The private pages of one section, as [group, pages], for its cards. */
export const privateGroups = (into: string, extra?: Private | null): [string | undefined, PrivateKid[]][] => {
  const mine = (extra?.kids ?? []).filter((k) => k.into === into);
  return [...new Set(mine.map((k) => k.group))].map((g) => [g, mine.filter((k) => k.group === g)]);
};
