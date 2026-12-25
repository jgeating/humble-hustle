// The lab build (the private repo's lab) builds these same pages for lab.humblehustle.dev with HH_LAB_NAV set to its list of
// private pages: they are placed among the public ones, the footer offers "View as public", and nothing is counted or indexed.
import { readFileSync } from 'node:fs';
import type { Private } from '../../shell/types';
export const LAB: Private | null = process.env.HH_LAB_NAV ? JSON.parse(readFileSync(process.env.HH_LAB_NAV, 'utf8')) : null;
// In that build a 3-D tab may read the owner's own index instead of the public one, with everything he has: HH_LAB_TOOLS is
// { "/projects/x/models.json": "address of his" } as JSON.
export const TOOLS: Record<string, string> = LAB && process.env.HH_LAB_TOOLS ? JSON.parse(process.env.HH_LAB_TOOLS) : {};
