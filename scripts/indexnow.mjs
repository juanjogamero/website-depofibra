/**
 * IndexNow para depofibra.com.
 *
 * Dos órdenes, pensadas para el workflow de publicación:
 *   node scripts/indexnow.mjs detectar dist https://depofibra.com indexnow-urls.json
 *     Antes de publicar: compara el texto visible de cada página del sitemap
 *     compilado con la versión que hoy está en producción y guarda las URL
 *     nuevas, cambiadas o retiradas.
 *   node scripts/indexnow.mjs enviar indexnow-urls.json https://depofibra.com
 *     Después de publicar: envía esas URL a IndexNow (Bing y buscadores
 *     asociados). No envía nada si la lista está vacía.
 *
 * Solo se envían URL que cambian, como pide https://www.indexnow.org/documentation.
 * Un fallo de red nunca bloquea la publicación: se avisa y se sale con código 0.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const TIMEOUT_MS = 15000;

/** Texto visible normalizado: sin scripts, estilos, etiquetas ni espacios repetidos. */
export function visibleText(html) {
  return html
    .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<title>([\s\S]*?)<\/title>/i, ' $1 ')
    .replace(/<meta\s+name="description"\s+content="([^"]*)"[^>]*>/i, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());
}

/** Ruta del HTML compilado para una URL del sitemap. */
export function localFileFor(distDir, url) {
  const { pathname } = new URL(url);
  const relative = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  return path.join(distDir, decodeURIComponent(relative));
}

async function fetchText(fetchImpl, url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetchImpl(url, { signal: controller.signal, redirect: 'manual' });
    return { status: response.status, body: response.status === 200 ? await response.text() : '' };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Devuelve las URL que conviene notificar: nuevas o con texto distinto al
 * publicado, y las que salen del sitemap (retiradas).
 */
export async function detectChangedUrls({ distDir, origin, fetchImpl = fetch }) {
  const localSitemap = readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  const urls = sitemapUrls(localSitemap).filter(url => url.startsWith(origin));
  const changed = [];

  for (const url of urls) {
    const file = localFileFor(distDir, url);
    if (!existsSync(file)) continue;
    const live = await fetchText(fetchImpl, url);
    if (live.status !== 200 || visibleText(live.body) !== visibleText(readFileSync(file, 'utf8'))) {
      changed.push(url);
    }
  }

  const liveSitemap = await fetchText(fetchImpl, new URL('/sitemap.xml', origin).href);
  if (liveSitemap.status === 200) {
    const current = new Set(urls);
    for (const url of sitemapUrls(liveSitemap.body)) {
      if (url.startsWith(origin) && !current.has(url)) changed.push(url);
    }
  }
  return [...new Set(changed)];
}

/** Clave pública: archivo <clave>.txt en public/ cuyo contenido es la propia clave. */
export function findKey(publicDir) {
  for (const name of readdirSync(publicDir)) {
    const match = name.match(/^([a-f0-9]{8,128})\.txt$/i);
    if (match && readFileSync(path.join(publicDir, name), 'utf8').trim() === match[1]) return match[1];
  }
  return null;
}

export async function submitUrls({ urls, origin, key, fetchImpl = fetch }) {
  if (!urls.length) return { sent: 0, status: null };
  const host = new URL(origin).hostname;
  const response = await fetchImpl(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList: urls.slice(0, 10000) }),
  });
  return { sent: Math.min(urls.length, 10000), status: response.status };
}

async function main([command, ...args]) {
  if (command === 'detectar') {
    const [distDir = 'dist', origin = 'https://depofibra.com', output = 'indexnow-urls.json'] = args;
    try {
      const urls = await detectChangedUrls({ distDir, origin });
      writeFileSync(output, `${JSON.stringify(urls, null, 2)}\n`);
      console.log(`IndexNow: ${urls.length} URL nuevas, cambiadas o retiradas.`);
      urls.forEach(url => console.log(`  ${url}`));
    } catch (error) {
      writeFileSync(output, '[]\n');
      console.log(`::warning::IndexNow: no se pudo comparar con producción (${error.message}). No se notificará nada.`);
    }
    return;
  }
  if (command === 'enviar') {
    const [input = 'indexnow-urls.json', origin = 'https://depofibra.com'] = args;
    const urls = existsSync(input) ? JSON.parse(readFileSync(input, 'utf8')) : [];
    const key = findKey('public');
    if (!key) {
      console.log('::warning::IndexNow: no hay archivo de clave en public/. No se envía nada.');
      return;
    }
    try {
      const { sent, status } = await submitUrls({ urls, origin, key });
      if (!sent) console.log('IndexNow: no hay cambios que notificar.');
      else if (status === 200 || status === 202) console.log(`IndexNow: ${sent} URL enviadas (HTTP ${status}).`);
      else console.log(`::warning::IndexNow respondió HTTP ${status} al enviar ${sent} URL.`);
    } catch (error) {
      console.log(`::warning::IndexNow: envío fallido (${error.message}).`);
    }
    return;
  }
  console.error('Uso: node scripts/indexnow.mjs detectar|enviar ...');
  process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  await main(process.argv.slice(2));
}
