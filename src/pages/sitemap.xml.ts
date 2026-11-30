import type { APIRoute } from 'astro';
import { depositFamilies } from '../data/depositProducts';
import { capacityLandings } from '../data/capacityLandings';
import { poolModels } from '../data/poolModels';
import { secondaryProducts } from '../data/secondaryProducts';
import { blogArticles } from '../data/blogArticles';
import { depositLocalLandings } from '../data/depositLocalLandings';

const fixedRoutes = ['/', '/depositos/', '/depositos/a-medida/', '/depositos/precios/', '/depositos/gran-capacidad/', '/depositos/para-riego/', '/depositos/para-olivar/', '/depositos/para-granjas/', '/depositos/agua-de-lluvia/', '/depositos/agua-de-pozo/', '/piscinas/', '/fosas-septicas/', '/fosas-septicas/sevilla/', '/cubas-cisternas/', '/blog/', '/contacto/', '/sobre-depofibra/', '/depositos/zonas/', '/depositos/navarra/', '/depositos/lugo/', '/depositos/la-rioja/', '/depositos/lleida/', '/depositos/madrid/', '/depositos/cantabria/', '/depositos/bizkaia/', '/depositos/leon/', '/depositos/valladolid/'];
const allPaths = [
  ...fixedRoutes,
  ...depositFamilies.map(item => `/depositos/${item.slug}/`),
  ...capacityLandings.map(item => `/depositos/vertical-base-plana/${item.slug}/`),
  ...poolModels.map(item => `/piscinas/${item.slug}/`),
  ...secondaryProducts.map(item => `/${item.family === 'fosas' ? 'fosas-septicas' : 'cubas-cisternas'}/${item.slug}/`),
  ...blogArticles.map(item => `/blog/${item.slug}/`),
  ...depositLocalLandings.map(item => `/depositos/${item.slug}/`),
];
const escapeXml = (str: string) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? 'https://demo.depofibra.com';
  const routes = [...new Set(allPaths)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(path => `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
