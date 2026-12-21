// The site's sidebar as JSON, for the lab (its sync-shell step), which draws the same sections above its own.
// Run from site/: node scripts/dump-nav.mts <out.json>. Hrefs are from the root; pages and their groups as in nav.ts.
import { writeFileSync } from 'node:fs';
import { SECTIONS, groupHref } from '../src/nav.ts';
const out = SECTIONS.map((s) => ({ slug: s.slug, title: s.title, icon: s.icon, href: `/${s.slug}/`,
  kids: s.slug === 'blog' ? [{ href: '/blog/', title: 'All posts' }] : s.pages.map((p) => ({ href: `/${s.slug}/${p.slug}/`, title: p.title, ...(p.group ? { group: p.group } : {}), ...(groupHref(p.group) ? { groupHref: groupHref(p.group) } : {}) })) }));
writeFileSync(process.argv[2] || 'nav.json', JSON.stringify(out, null, 1));
console.log(`nav: ${out.length} sections`);
