/**
 * URL de la web antigua que Google sigue mostrando con una copia anterior a la
 * redirección (inspección de Search Console, 23/12/2026). Se anuncian en un sitemap
 * aparte para que las vuelva a rastrear y las sustituya por la página nueva.
 * https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
 *
 * Retirar cada URL cuando Search Console la muestre como «Página con redirección».
 * /piscinas-poliester-badajoz.html se añade el 24/12/2026, al tener ya un destino equivalente.
 */
export const legacyRecrawl = [
  { path: '/depositos-poliester-valencia.html', lastmod: '2026-11-20' },
  { path: '/cisternas.html', lastmod: '2026-11-20' },
  { path: '/blog/mantenimiento-piscina-poliester.html', lastmod: '2026-11-24' },
  { path: '/blog/blog.html', lastmod: '2026-11-24' },
  { path: '/piscinas-poliester-badajoz.html', lastmod: '2026-12-24' },
];
