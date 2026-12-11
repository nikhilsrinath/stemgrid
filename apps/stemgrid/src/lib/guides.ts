/* The guide pages on stemgrid.in/guides: plain HTML in public/guides, one file per page (see next.config.ts).
   Add a page here when you add its file, so the sitemap lists it. Keep public/llms.txt in step too. */
export type Guide = { path: string; title: string; updated: string; priority: number };

export const GUIDES: Guide[] = [
  { path: '/guides', title: 'StemGrid guides', updated: '2026-12-11', priority: 0.8 },
  { path: '/guides/resistors', title: 'Resistors', updated: '2026-12-11', priority: 0.7 },
  { path: '/guides/what-is-a-resistor', title: 'What is a resistor?', updated: '2026-12-11', priority: 0.9 },
];
