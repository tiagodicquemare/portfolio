// sitemap.xml of the studio site. Add new pages to PAGES.
import type { APIRoute } from 'astro';
import { STUDIO_SITE } from '../data/studio';
import { cases } from '../data/cases';

const PAGES: { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/realisations/', priority: 0.8, changefreq: 'monthly' },
  ...cases.map((c) => ({ path: `/realisations/${c.slug}/`, priority: 0.7, changefreq: 'monthly' })),
  { path: '/mentions-legales/', priority: 0.2, changefreq: 'yearly' },
  { path: '/llms.txt', priority: 0.3, changefreq: 'monthly' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = PAGES.map((p) => `  <url><loc>${STUDIO_SITE}${p.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
