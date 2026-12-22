/**
 * Pruebas de IndexNow sin red: fetch simulado sobre un dist mínimo.
 * Ejecutar con: node --test scripts/test-indexnow.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { detectChangedUrls, findKey, submitUrls, visibleText } from './indexnow.mjs';

const origin = 'https://depofibra.com';
const page = (text, extra = '') => `<html><head><title>${text}</title><script>var t=${Math.random()}</script></head><body>${extra}<p>${text}</p></body></html>`;

function makeDist(pages, sitemapPaths) {
  const dir = mkdtempSync(path.join(tmpdir(), 'indexnow-'));
  for (const [route, html] of Object.entries(pages)) {
    const file = path.join(dir, route, 'index.html');
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
  const locs = sitemapPaths.map(route => `<url><loc>${origin}${route}</loc></url>`).join('');
  writeFileSync(path.join(dir, 'sitemap.xml'), `<urlset>${locs}</urlset>`);
  return dir;
}

function fakeFetch(live) {
  return async url => {
    const body = live[url];
    return { status: body === undefined ? 404 : 200, text: async () => body };
  };
}

test('el texto visible ignora scripts, estilos y espacios', () => {
  assert.equal(visibleText(page('Depósitos')), visibleText(page('Depósitos', '\n   ')));
  assert.notEqual(visibleText(page('Depósitos')), visibleText(page('Fosas')));
});

test('detecta páginas cambiadas, nuevas y retiradas; ignora las iguales', async () => {
  const dist = makeDist(
    { '/': page('Inicio'), '/depositos/': page('Depósitos v2'), '/blog/nueva/': page('Nueva guía') },
    ['/', '/depositos/', '/blog/nueva/'],
  );
  const live = {
    [`${origin}/`]: page('Inicio'),
    [`${origin}/depositos/`]: page('Depósitos v1'),
    [`${origin}/sitemap.xml`]: `<urlset><url><loc>${origin}/</loc></url><url><loc>${origin}/antigua/</loc></url></urlset>`,
  };
  const urls = await detectChangedUrls({ distDir: dist, origin, fetchImpl: fakeFetch(live) });
  assert.deepEqual(urls.sort(), [`${origin}/antigua/`, `${origin}/blog/nueva/`, `${origin}/depositos/`].sort());
});

test('la clave pública del repositorio es válida', () => {
  const key = findKey('public');
  assert.ok(key, 'falta public/<clave>.txt con la clave como contenido');
  assert.match(key, /^[a-f0-9]{32}$/);
});

test('no envía nada si no hay cambios y envía el formato documentado si los hay', async () => {
  let calls = 0;
  const empty = await submitUrls({ urls: [], origin, key: 'abc12345', fetchImpl: async () => { calls += 1; } });
  assert.equal(empty.sent, 0);
  assert.equal(calls, 0);

  let request;
  const result = await submitUrls({
    urls: [`${origin}/depositos/`], origin, key: 'abc12345',
    fetchImpl: async (url, options) => { request = { url, options }; return { status: 202 }; },
  });
  assert.equal(result.status, 202);
  assert.equal(request.url, 'https://api.indexnow.org/indexnow');
  assert.equal(request.options.method, 'POST');
  assert.deepEqual(JSON.parse(request.options.body), {
    host: 'depofibra.com', key: 'abc12345', keyLocation: `${origin}/abc12345.txt`, urlList: [`${origin}/depositos/`],
  });
});
