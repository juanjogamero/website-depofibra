import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { legacyRedirects } from './legacy-redirect-map.mjs';

const guard = fileURLToPath(new URL('./check-legacy-redirects.mjs', import.meta.url));
const build = resolve('dist');
const folder = mkdtempSync(join(tmpdir(), 'depofibra-ag001-'));
const caseAlias = 'fosas.html';
const origin = 'https://depofibra.com';
const expected = new Map(legacyRedirects).get(caseAlias);
const wrong = '/depositos/';
const replace = (value, from, to) => {
  assert.ok(value.includes(from), 'No se encontró el elemento que debía mutarse');
  const next = value.replace(from, to);
  assert.notEqual(next, value, 'La mutación debe cambiar la muestra');
  return next;
};

try {
  cpSync(build, join(folder, 'dist'), { recursive: true });
  const alias = join(folder, 'dist', caseAlias);
  const sitemap = join(folder, 'dist', 'sitemap.xml');
  const cleanAlias = readFileSync(alias, 'utf8');
  const cleanSitemap = readFileSync(sitemap, 'utf8');
  const refresh = '0; url=' + expected;
  const cases = [
    ['control limpio', 0, '22 alias comerciales'],
    ['canonical incorrecta', 1, 'canonical incorrecta', html => replace(html, origin + expected, origin + wrong)],
    ['alias en sitemap', 1, 'Alias antigua incluida en sitemap', html => html, xml => replace(xml, '</urlset>', '<url><loc>' + origin + '/' + caseAlias + '</loc></url></urlset>')],
    ['refresh incorrecto con señuelo', 1, 'meta refresh no coincide', html => replace(html, refresh, '0; url=' + wrong) + '<!-- ' + refresh + ' -->'],
    ['JS con destino literal incorrecto', 1, 'JS no conserva destino', html => replace(html, 'replace(destination +', 'replace("' + wrong + '" +')],
    ['variable JS incorrecta', 1, 'JS no conserva destino', html => replace(html, 'const destination = "' + expected + '"', 'const destination = "' + wrong + '"')],
    ['refresh duplicado', 1, 'meta refresh no coincide', html => replace(html, '</head>', '<meta http-equiv="refresh" content="0; url=' + wrong + '"></head>')],
    ['pérdida de fragmento', 1, 'JS no conserva destino', html => replace(html, ' + window.location.hash', '')],
    ['enlace alternativo incorrecto con señuelo', 1, 'falta enlace accesible', html => replace(html, '<a href="' + expected + '"', '<a href="' + wrong + '"') + '<!-- <a href="' + expected + '">Continuar</a> -->'],
  ];
  for (const [name, status, marker, changeHtml = x => x, changeXml = x => x] of cases) {
    writeFileSync(alias, changeHtml(cleanAlias));
    writeFileSync(sitemap, changeXml(cleanSitemap));
    const result = spawnSync(process.execPath, [guard], { cwd: folder, encoding: 'utf8' });
    if (result.error) throw result.error;
    const output = result.stdout + result.stderr;
    assert.equal(result.status, status, name + ': ' + output);
    assert.ok(output.includes(marker), name + ': no se encontró el motivo esperado en ' + output);
    console.log('OK ' + name);
  }
  for (const [route, destination] of legacyRedirects) {
    const html = readFileSync(join(build, route), 'utf8');
    const redirects = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)]
      .filter(x => x[1].includes('location.replace'));
    assert.equal(redirects.length, 1, route);
    const calls = [];
    runInNewContext(redirects[0][1], {
      window: { location: { search: '?ag001=1', hash: '#prueba', replace: url => calls.push(url) } },
    }, { timeout: 100, codeGeneration: { strings: false, wasm: false } });
    assert.deepEqual(calls, [destination + '?ag001=1#prueba'], route);
  }
  console.log('AG-001: ' + cases.length + '/' + cases.length + ' pruebas de regresión; JS ' + legacyRedirects.length + '/' + legacyRedirects.length + ' destinos con búsqueda y fragmento.');
} finally {
  rmSync(folder, { recursive: true, force: true });
}
