// sitemap.xml built from the pages of the site (no dependency). Add new pages to PAGES.
import type { APIRoute } from 'astro';
import { SITE } from '../data/business';
import { projects } from '../data/projects';
import { pages } from '../data/pages';

const PAGES: { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/en/', priority: 0.8, changefreq: 'monthly' },
  ...pages.map((p) => ({ path: p.path, priority: p.kind === 'guide' ? 0.7 : 0.9, changefreq: 'monthly' })),
  { path: '/guides/', priority: 0.6, changefreq: 'monthly' },
  ...projects.map((p) => ({ path: `/realisations/${p.slug}/`, priority: 0.8, changefreq: 'monthly' })),
  ...projects.map((p) => ({ path: `/en/work/${p.slug}/`, priority: 0.6, changefreq: 'monthly' })),
  { path: '/mentions-legales/', priority: 0.2, changefreq: 'yearly' },
  { path: '/en/legal-notice/', priority: 0.1, changefreq: 'yearly' },
  { path: '/llms.txt', priority: 0.3, changefreq: 'monthly' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = PAGES.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
