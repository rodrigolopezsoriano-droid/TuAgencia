// Logo de TuAgencia «disfrazado» según la temporada: gorros (los mismos en la cabecera, la pantalla de carga y la
// pestaña del navegador) y el icono de la pestaña. Se generan al compilar: sin imágenes ni peticiones extra.
import type { Temporada } from './temporadas';

export const GORRO_PAPA_NOEL =
  '<svg viewBox="0 0 44 36" aria-hidden="true"><path d="M5 27C8 14 17 5 30 4c5 0 9 4 8 9-3-3-8-3-10 1-1 5 0 9 1 13Z" fill="#dc2626"/>' +
  '<path d="M12 25C14 16 20 10 28 8" stroke="#b91c1c" stroke-width="2" fill="none" opacity=".5"/>' +
  '<rect x="2" y="24" width="30" height="9" rx="4.5" fill="#fff" stroke="#e5e7eb"/><circle cx="38" cy="14" r="5" fill="#fff" stroke="#e5e7eb"/></svg>';

export const GORRO_FIESTA =
  '<svg viewBox="0 0 36 40" aria-hidden="true"><path d="M18 2 32 34H4Z" fill="#f59e0b"/><path d="M11 18l14-4M8 26l20-6" stroke="#fff" stroke-width="3"/>' +
  '<circle cx="18" cy="3" r="4" fill="#ec4899"/><circle cx="12" cy="30" r="2" fill="#6366f1"/><circle cx="24" cy="24" r="2" fill="#22c55e"/></svg>';

// Colores del logo en cada temporada con gorro (el resto usa los de siempre)
const COLORES: Record<string, { trazo: string; punto: string }> = {
  navidad: { trazo: '#dc2626', punto: '#16a34a' },
  enero: { trazo: '#6366F1', punto: '#f59e0b' },
};

/** SVG del icono de la pestaña: el logo con su gorro, o el emoji de la temporada si no lleva gorro. */
export function iconoPestana(t: Temporada): string {
  if (t.accesorio === 'emoji') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${t.icono}</text></svg>`;
  }
  const c = COLORES[t.id] ?? { trazo: '#6366F1', punto: '#6366F1' };
  const noel = t.accesorio === 'gorro-papa-noel';
  // El gorro se coloca sobre el vértice de la «A» (32, 22 en esta caja de 64 × 64), un poco ladeado.
  const gorro = (noel ? GORRO_PAPA_NOEL : GORRO_FIESTA)
    .replace(' aria-hidden="true"', '')
    .replace('<svg ', noel ? '<svg x="16" y="-1" width="36" height="29.5" ' : '<svg x="23" y="-2" width="18" height="20" ');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">' +
    '<g transform="translate(7 16) scale(.78)">' +
    `<path d="M32 8 L56 52 H44 L32 28 L20 52 H8 Z" stroke="${c.trazo}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M18 40 H46" stroke="${c.trazo}" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="32" cy="28" r="5" fill="${c.punto}"/></g>` +
    `<g transform="rotate(${noel ? -14 : -10} 32 22)">${gorro}</g></svg>`
  );
}

/** Lo mismo como dirección data: lista para <link rel="icon">. */
export const iconoPestanaUrl = (t: Temporada) => 'data:image/svg+xml,' + encodeURIComponent(iconoPestana(t));
