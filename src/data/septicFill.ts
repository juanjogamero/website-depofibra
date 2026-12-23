/**
 * Ritmo orientativo de llenado de fosas. Sin precios ni modelos propios.
 *
 * Fosa con salida (séptica): años hasta que conviene retirar los lodos, para uso
 * permanente. Tabla de Karen Mancl (1984, J. Environ. Eng. ASCE 110(1):283-285),
 * reproducida por Ohio State University Extension (AEX-740) y Oregon State
 * University (EC 1343). Volumen original en galones estadounidenses.
 * Fosa estanca: capacidad / (personas × 200 L al día), sin retirada intermedia.
 */
export const LITERS_PER_GALLON = 3.785411784;
export const LITERS_PER_PERSON_DAY = 200;
export const sludgeTable: { gallons: number; years: number[] }[] = [
  { gallons: 500, years: [5.8, 2.6, 1.5, 1.0, 0.7, 0.4] },
  { gallons: 750, years: [9.1, 4.2, 2.6, 1.8, 1.3, 1.0] },
  { gallons: 1000, years: [12.4, 5.9, 3.7, 2.6, 2.0, 1.5] },
  { gallons: 1250, years: [15.6, 7.5, 4.8, 3.4, 2.6, 2.0] },
];
export const toLiters = (gallons: number): number => gallons * LITERS_PER_GALLON;
export const MIN_SEPTIC_LITERS = Math.ceil(toLiters(sludgeTable[0].gallons));
export const MAX_SEPTIC_LITERS = Math.floor(toLiters(sludgeTable[sludgeTable.length - 1].gallons));

/** Interpolación lineal entre filas. null = fuera del rango de la tabla (no se extrapola). */
export function sludgeYears(liters: number, people: number): number | null {
  if (!Number.isInteger(people) || people < 1 || people > 6) return null;
  if (!(liters >= MIN_SEPTIC_LITERS && liters <= MAX_SEPTIC_LITERS)) return null;
  for (let i = 1; i < sludgeTable.length; i++) {
    const a = sludgeTable[i - 1], b = sludgeTable[i];
    const la = toLiters(a.gallons), lb = toLiters(b.gallons);
    if (liters <= lb) {
      const t = Math.max(0, (liters - la) / (lb - la));
      return a.years[people - 1] + t * (b.years[people - 1] - a.years[people - 1]);
    }
  }
  return null;
}

/** Días naturales que tarda en llenarse una fosa estanca. */
export function sealedTankDays(liters: number, people: number, daysPerWeek = 7): number | null {
  if (!(liters > 0) || !(people > 0) || !(daysPerWeek >= 1 && daysPerWeek <= 7)) return null;
  return Math.floor((liters / (people * LITERS_PER_PERSON_DAY)) * (7 / daysPerWeek));
}

const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' } as Intl.NumberFormatOptions);
export const formatLiters = (liters: number): string => nf.format(liters);
/** «alrededor de 1 año», «unos 8 meses», «unos 2,8 años». */
export function formatYears(years: number): string {
  if (years < 0.95) return `unos ${Math.round(years * 12)} meses`;
  const rounded = Math.round(years * 10) / 10;
  return rounded === 1 ? 'alrededor de 1 año' : `unos ${nf.format(rounded)} años`;
}
const cell = (text: string) => `<td>${text}</td>`;
const table = (caption: string, head: string[], rows: string[][]) =>
  `<div class="article-table" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
const short = (text: string) => text.replace(/^unos |^alrededor de /, '');

/** Tablas del artículo: salen de los mismos cálculos que la calculadora. */
export const articleTables: Record<string, string> = {
  '<!--TABLA_LODOS-->': table('Tiempo orientativo entre vaciados de una fosa séptica con salida, en vivienda habitual',
    ['Capacidad', '2 personas', '3 personas', '4 personas', '5 personas', '6 personas'],
    [2000, 2500, 3000, 4000].map(l => [`${formatLiters(l)} L`, ...[2, 3, 4, 5, 6].map(p => short(formatYears(sludgeYears(l, p) as number)))])),
  '<!--TABLA_ESTANCA-->': table('Días que tarda en llenarse una fosa estanca',
    ['Capacidad', '2 personas', '4 personas', '6 personas', '4 personas, solo 2 días por semana'],
    [3000, 5000, 10000, 15000, 20000].map(l => [`${formatLiters(l)} L`, ...[2, 4, 6].map(p => `${sealedTankDays(l, p)} días`), `${sealedTankDays(l, 4, 2)} días`])),
};
