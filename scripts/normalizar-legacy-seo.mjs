/**
 * GitHub Pages sirve los archivos HTML antiguos mejor si existen como ficheros
 * /cisternas.html y no como carpetas /cisternas.html/index.html.
 *
 * Normalizamos rutas legadas con señales GSC o resultados antiguos públicos; no cambia
 * el destino, el contenido del redirect ni las páginas nuevas. No toca legal.
 * Este paso corre después de "astro build" en PR CI y deploy.
 */
import { existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { legacyRedirects } from './legacy-redirect-map.mjs';

const output = path.resolve('dist');
const oldToNew = new Map(legacyRedirects);
if (oldToNew.size !== legacyRedirects.length) {
  throw new Error('Redirecciones duplicadas en mapa comercial antiguo');
}

for (const [oldPath, destination] of oldToNew) {
  const folder = path.join(output, oldPath);
  const generated = path.join(folder, 'index.html');

  if (!existsSync(generated) || !statSync(generated).isFile()) {
    throw new Error(`No existe el redirect Astro esperado: ${oldPath}/index.html`);
  }
  const members = readdirSync(folder);
  if (members.length !== 1 || members[0] !== 'index.html') {
    throw new Error(`La carpeta ${oldPath} contiene otros archivos: no se transforma`);
  }

  const html = readFileSync(generated, 'utf8');
  const canonical = `https://depofibra.com${destination}`;
  if (!html.includes(`url=${destination}`) || !html.includes(canonical) ||
      !/http-equiv=["']refresh["']/i.test(html)) {
    throw new Error(`Redirect/canonical inesperado para ${oldPath}`);
  }

  rmSync(folder, { recursive: true, force: false });
  writeFileSync(folder, html, 'utf8');
  if (!statSync(folder).isFile()) throw new Error(`No se pudo publicar ${oldPath} como archivo`);
  console.log(`Legacy directo: /${oldPath} -> ${destination} (meta refresh)`);
}
