// Site config. SITE_ORIGIN and SITE_BASE come from actions/configure-pages in CI.
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRepoLinks from './src/lib/rehype-repo-links.mjs';
import { docRoutes } from './src/nav.ts';

const base = process.env.SITE_BASE || '/';
const at = (path) => base.replace(/\/$/, '') + path; // Astro does not prefix redirect targets with base
const root = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? 'https://humblehustle.dev',
  base,
  trailingSlash: 'ignore',
  redirects: {
    // the site was Humble Bots until 2026-12-15
    '/blog/2026-12-15-hello-humble-bots': at('/blog/2026-12-15-hello-humble-hustle/'),
    // links from before the sidebar redesign
    '/explorer': at('/libraries/actuators/'),
    '/arms/explorer': at('/libraries/arms/'),
    '/extrusions/explorer': at('/libraries/extrusions/'),
    '/categories': at('/blog/'),
    '/categories/[tag]': at('/blog/category/[tag]'),
    // pages renamed or withdrawn on 2026-12-15, and the tabs that used to wrap embedded pages
    '/workflows/pcba': at('/workflows/ecad/'),
    '/workflows/agentic-cad': at('/workflows/mcad/'),
    '/projects/a0': at('/projects/'),
    '/workflows/pcba/process': at('/workflows/ecad/'),
    '/workflows/ecad/process': at('/workflows/ecad/'),
    '/workflows/pcba/starter': at('/workflows/ecad/'),
    '/workflows/ecad/starter': at('/workflows/ecad/'),
    '/workflows/pcba/agent-guide': at('/workflows/ecad/'),
    '/workflows/ecad/agent-guide': at('/workflows/ecad/'),
    '/workflows/pcba/comments': at('/workflows/ecad/'),
    '/workflows/ecad/comments': at('/workflows/ecad/'),
    '/workflows/pcba/interactive': at('/workflows/ecad/'),
    '/workflows/ecad/interactive': at('/workflows/ecad/'),
    '/libraries/gearboxes': at('/libraries/rotary-transmissions/'), // renamed 2026-12-22
    '/libraries/actuators/notes': at('/libraries/actuators/'),
    '/libraries/actuators/schema': at('/libraries/actuators/'),
    '/libraries/actuators/comments': at('/libraries/actuators/'),
    '/libraries/motors/notes': at('/libraries/motors/'),
    '/libraries/motors/schema': at('/libraries/motors/'),
    '/libraries/motors/comments': at('/libraries/motors/'),
    '/libraries/arms/notes': at('/libraries/arms/'),
    '/libraries/arms/schema': at('/libraries/arms/'),
    '/libraries/arms/comments': at('/libraries/arms/'),
    '/libraries/extrusions/notes': at('/libraries/extrusions/'),
    '/libraries/extrusions/schema': at('/libraries/extrusions/'),
    '/libraries/extrusions/comments': at('/libraries/extrusions/'),
    '/libraries/fans/notes': at('/libraries/fans/'),
    '/libraries/fans/schema': at('/libraries/fans/'),
    '/libraries/fans/comments': at('/libraries/fans/'),
    '/libraries/components/notes': at('/libraries/components/'),
    '/libraries/components/schema': at('/libraries/components/'),
    '/libraries/components/comments': at('/libraries/components/'),
  },
  integrations: [mdx(), sitemap({ filter: (page) => !/\/(p620|penny-battery(\/design)?)\/?$/.test(page) /* unlisted (owner, 2026-12-23 and 2026-12-25) */ })],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [rehypeRepoLinks, { root, routes: docRoutes(base) }]],
    }),
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
