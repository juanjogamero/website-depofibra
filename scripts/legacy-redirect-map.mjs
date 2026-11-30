/**
 * Fuente única de redirecciones comerciales antiguas en la web Astro.
 * La normalización en GitHub Pages y la prueba de regresión leen este mapa.
 * NO cambiar destinos sin comprobar intención histórica y autorizar su publicación.
 * Evitar tocar las redirecciones de contacto, privacidad, cookies o legal (T-015).
 * GitHub Pages no interpreta reglas HTTP 301 por ruta: este mapa es para HTML
 * meta-refresh inmediato + canonical + fallback, sin tocar DNS ni servidores.
 * Fuente original: scripts/normalizar-legacy-seo.mjs (18 rutas ya normalizadas)
 * y cuatro alias comerciales ya definidos en los componentes Astro de src/pages y src/pages/blog.
 */
export const legacyRedirects = Object.freeze([
  ['productos.html', '/'],
  ['depositos-horizontales.html', '/depositos/'],
  ['fosas.html', '/fosas-septicas/'],
  ['blog/blog.html', '/blog/'],
  ['blog/poliester-vs-hormigon.html', '/blog/que-es-prfv-depositos-fibra-vidrio/'],
  ['blog/poliester-vs-plastico-pehd.html', '/blog/poliester-vs-plastico-pehd/'],
  ['depositos-piscinas-alicante.html', '/'],
  ['depositos-poliester-jaen.html', '/depositos/'],
  ['piscinas.html', '/piscinas/'],
  ['sobre-nosotros.html', '/sobre-depofibra/'],
  ['cisternas.html', '/cubas-cisternas/'],
  ['depositos-agua-murcia.html', '/depositos/murcia/'],
  ['depositos-poliester-valencia.html', '/depositos/valencia/'],
  ['fosas-septicas-sevilla.html', '/fosas-septicas/sevilla/'],
  ['blog/normativa-fosas-septicas-2026.html', '/blog/normativa-fosas-septicas-2026-permisos-documentacion/'],
  ['blog/mantenimiento-piscina-poliester.html', '/blog/mantenimiento-piscina-poliester/'],
  ['blog/guia-tecnica-prfv.html', '/blog/que-es-prfv-depositos-fibra-vidrio/'],
  ['piscinas-poliester-badajoz.html', '/piscinas/'],
  ['depositos-poliester-cordoba.html', '/depositos/'],
  ['depositos-poliester-madrid.html', '/depositos/'],
  ['depositos-verticales.html', '/depositos/vertical-base-plana/'],
  ['blog/precio-fosa-septica-poliester.html', '/fosas-septicas/'],
]);
