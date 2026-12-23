/**
 * Reserva de agua orientativa para olivar tradicional. Sin precios ni disponibilidad.
 *
 * Dosis por defecto: 80 L por olivo y día (marzo-octubre), del ensayo de Pastor et al.,
 * CIFA Alameda del Obispo, Junta de Andalucía, en Santisteban del Puerto (Jaén),
 * 80 olivos/ha: https://core.ac.uk/download/60860495.pdf
 * No es una recomendación de riego para otra finca; el visitante puede cambiarla.
 */
export const LITERS_PER_OLIVE_DAY = 80;
export const MARGIN = 0.1;
/** Capacidades con ficha. CalculadoraOlivos.astro falla al compilar si dejan de coincidir con capacityLandings. */
export const TANK_SIZES = [5000, 8000, 10000, 12000, 15000, 20000, 30000, 50000];

const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' } as Intl.NumberFormatOptions);
export const fmt = (n: number): string => nf.format(n);
export const reserveLiters = (olives: number, dose: number, days: number): number =>
  Math.ceil(Math.round(olives * dose * days * (1 + MARGIN) * 100) / 100);
/** Primera capacidad con ficha igual o superior a la reserva. null = mayor que todas. */
export const firstTank = (liters: number): number | null => TANK_SIZES.find(s => s >= liters) ?? null;
/** Ficha publicada de esa capacidad. */
export const tankUrl = (liters: number): string => `/depositos/vertical-base-plana/${liters}-litros/`;

const caption = 'Capacidad del depósito, en litros, según los olivos y los días sin que entre agua';
const rows = [25, 50, 100, 150, 200].map(n => {
  const cells = [1, 2, 3].map(d => {
    const t = firstTank(reserveLiters(n, LITERS_PER_OLIVE_DAY, d));
    return `<td>${t ? fmt(t) : `Más de<br>${fmt(TANK_SIZES[TANK_SIZES.length - 1])}`}</td>`;
  }).join('');
  return `<tr><th scope="row">${n}</th><td>${fmt(n * LITERS_PER_OLIVE_DAY)}</td>${cells}</tr>`;
}).join('');
export const oliveTables: Record<string, string> = {
  '<!--TABLA_OLIVOS-->': `<div class="article-table article-table--fit" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr><th scope="col">Olivos</th><th scope="col">Gasto al día</th><th scope="col">1 día</th><th scope="col">2 días</th><th scope="col">3 días</th></tr></thead><tbody>${rows}</tbody></table></div>`,
};
