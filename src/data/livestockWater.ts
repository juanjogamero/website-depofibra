/**
 * Agua de bebida del ganado y reserva orientativa. Sin precios ni disponibilidad.
 *
 * Fuentes (litros por animal y día):
 * - Ontario, Water requirements of livestock (2023): ovejas, vacuno de carne y caballos.
 *   https://www.ontario.ca/page/water-requirements-livestock
 * - Callejo (UPM), Frisona Española 199: vaca de leche según temperatura y reserva de 48 horas.
 *   https://core.ac.uk/download/148672424.pdf
 * - Universidad de Puerto Rico, SARE Caprinos 1(3), 2022: cabra adulta de unos 50 kg.
 * Para dimensionar se usa el valor alto de cada intervalo. No incluye agua de limpieza.
 */
import { MARGIN, firstTank, fmt } from './oliveTank';
export interface Animal { id: string; label: string; plural: string; low: number; high: number }
export const ANIMALS: Animal[] = [
  { id: 'oveja', label: 'Oveja gestante o carnero', plural: 'ovejas gestantes', low: 4, high: 6.5 },
  { id: 'oveja-cria', label: 'Oveja con cordero', plural: 'ovejas con cordero', low: 9, high: 10.5 },
  { id: 'cabra', label: 'Cabra adulta', plural: 'cabras', low: 4, high: 11 },
  { id: 'nodriza', label: 'Vaca nodriza con ternero', plural: 'vacas nodrizas con ternero', low: 43, high: 67 },
  { id: 'seca', label: 'Vaca de carne seca, novilla o toro', plural: 'vacas secas, novillas o toros', low: 22, high: 54 },
  { id: 'cebo', label: 'Ternero de cebo, 360 a 640 kg', plural: 'terneros de cebo', low: 27, high: 55 },
  { id: 'leche', label: 'Vaca de leche, 30 litros al día', plural: 'vacas de leche', low: 90, high: 114 },
  { id: 'caballo', label: 'Caballo de unos 450 kg', plural: 'caballos', low: 26, high: 39 },
];
export const RESERVE_DAYS = 2;
export const herdReserve = (count: number, liters: number, days: number): number =>
  Math.ceil(Math.round(count * liters * days * (1 + MARGIN) * 100) / 100);

const table = (caption: string, head: string[], rows: string[][]) =>
  `<div class="article-table article-table--fit" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([f, ...r]) => `<tr><th scope="row">${f}</th>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const examples: [string, number[]][] = [['oveja-cria', [100, 300, 500]], ['cabra', [100, 300]], ['nodriza', [50, 100]], ['cebo', [100]], ['leche', [50, 100]]];
export const livestockTables: Record<string, string> = {
  '<!--TABLA_ANIMALES-->': table('Litros de agua que bebe cada animal al día', ['Animal', 'Litros al día'],
    ANIMALS.map(a => [a.label, `${fmt(a.low)} a ${fmt(a.high)}`])),
  '<!--TABLA_REBANO-->': table('Depósito para dos días de agua de bebida, en litros', ['Animales', 'Gasto al día', 'Depósito'],
    examples.flatMap(([id, counts]) => {
      const a = ANIMALS.find(x => x.id === id) as Animal;
      return counts.map(n => [`${n} ${a.plural}`, fmt(n * a.high), fmt(firstTank(herdReserve(n, a.high, RESERVE_DAYS)) as number)]);
    })),
};
