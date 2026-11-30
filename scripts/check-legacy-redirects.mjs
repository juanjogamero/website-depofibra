/**
 * Regresión de la migración de URL comerciales antiguas en GitHub Pages.
 *
 * Se ejecuta después de `npm run build` (que normaliza alias a archivos
 * .html directos). Solo lee dist, sin red, cookies, contactos ni formularios.
 * No modifica DNS, canonicales de producción o el servidor.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { legacyRedirects } from './legacy-redirect-map.mjs';

const output = path.resolve('dist');
const failures = [];
const allowedOrigin = 'https://depofibra.com';
const entries = new Map(legacyRedirects);

if (!existsSync(output)) {
  console.error('SEO legacy: falta dist/. Ejecuta npm run build.');
  process.exit(1);
}
if (entries.size !== legacyRedirects.length) {
  failures.push('Mapa de alias comerciales duplicado');
}
const explicitlyProtected = /^(?:contacto\.html|accesibilidad\.html|aviso-legal\.html|cookies\.html|politica-privacidad\.html)$/;
if (legacyRedirects.some(([from]) => explicitlyProtected.test(from))) {
  failures.push('No modificar rutas legales/de privacidad/contacto T-015 desde el mapa SEO');
}

function targetHtml(route) {
  const target = route === '/' ? path.join(output, 'index.html') : path.join(output, route.replace(/^\//, ''), 'index.html');
  return existsSync(target) && statSync(target).isFile() ? target : null;
}
function recursivelyList(folder) {
  return readdirSync(folder).flatMap(name => {
    const p = path.join(folder, name);
    return statSync(p).isDirectory() ? recursivelyList(p) : [p];
  });
}

for (const [alias, destination] of legacyRedirects) {
  if (!alias.endsWith('.html') || alias.startsWith('/') || alias.includes('..')) {
    failures.push('Alias fuera del patrón seguro: ' + alias);
    continue;
  }
  if (!destination.startsWith('/') || destination.includes('?') || destination.includes('#')) {
    failures.push('Destino no canónico: ' + destination);
    continue;
  }
  if (!targetHtml(destination)) {
    failures.push(alias + ': falta el destino real ' + destination);
    continue;
  }
  const oldPath = path.join(output, alias);
  if (!existsSync(oldPath) || !statSync(oldPath).isFile()) {
    failures.push(alias + ': falta archivo .html directo (hay carpeta o no se generó)');
    continue;
  }
  const html = readFileSync(oldPath, 'utf8');
  const canonical = allowedOrigin + destination;
  const canonicals = [...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/gi)].map(x => x[1]);
  if (canonicals.length !== 1 || canonicals[0] !== canonical) {
    failures.push(alias + ': canonical incorrecta o repetida; esperada ' + canonical);
  }
  if (!/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["']0;\s*url=([^"']+)["']/i.test(html)) {
    failures.push(alias + ': falta redirección HTML inmediata');
  } else if (!html.includes('0; url=' + destination)) {
    failures.push(alias + ': meta refresh no lleva a ' + destination);
  }
  if (!html.includes('location.replace') || !html.includes('window.location.search') || !html.includes('window.location.hash')) {
    failures.push(alias + ': pérdida de parámetros o fragmentos en redirección JS');
  }
  if (!html.includes('href="' + destination + '"')) {
    failures.push(alias + ': falta enlace accesible de continuidad');
  }
  if (html.includes('product:price:amount')) {
    failures.push(alias + ': no insertar precio ficticio en la página de redirección');
  }
}
const sitemapPath = path.join(output, 'sitemap.xml');
if (!existsSync(sitemapPath)) failures.push('No se encuentra sitemap.xml');
else {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  for (const [alias] of legacyRedirects) {
    if (sitemap.includes('<loc>' + allowedOrigin + '/' + alias + '</loc>')) {
      failures.push('Alias antigua incluida en sitemap: ' + alias);
    }
  }
}

// Tras la migración, los enlaces HTML de contenido deben ir a los destinos
// limpios, no volver a depender de las rutas de compatibilidad.
const aliasNames = new Set(legacyRedirects.map(([alias]) => '/' + alias));
let contentPages = 0, checkedInternalLinks = 0;
for (const htmlFile of recursivelyList(output).filter(p => p.endsWith('.html'))) {
  const relative = '/' + path.relative(output, htmlFile).replaceAll(path.sep, '/');
  if (aliasNames.has(relative)) continue; // estos son redirects, no contenido
  contentPages += 1;
  const html = readFileSync(htmlFile, 'utf8');
  for (const [,rawHref] of html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
    let link;
    try { link = new URL(rawHref.replace(/&amp;/g,'&'), allowedOrigin + relative); } catch { continue; }
    if (link.origin !== allowedOrigin) continue;
    checkedInternalLinks += 1;
    if (aliasNames.has(link.pathname)) {
      failures.push(relative + ': enlace interior apunta a alias antigua ' + link.pathname);
    }
  }
}

if (failures.length) {
  console.error('SEO LEGACY FALLA (' + failures.length + ' incidencias):\n' + failures.map(x=>' - '+x).join('\n'));
  process.exit(1);
}
console.log('SEO LEGACY OK: ' + entries.size + ' alias comerciales .html directos con destino/canonical/refresh/JS y sitemap verificados; ' + contentPages + ' HTML de contenido, ' + checkedInternalLinks + ' enlaces internos.');
