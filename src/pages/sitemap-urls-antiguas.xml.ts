import type { APIRoute } from 'astro';
import { legacyRecrawl } from '../data/legacyRecrawl';

/** Sitemap temporal de migración. Las páginas vigentes siguen solo en /sitemap.xml. */
export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? 'https://demo.depofibra.com';
  const urls = legacyRecrawl
    .map(item => `  <url><loc>${new URL(item.path, origin).href}</loc><lastmod>${item.lastmod}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
