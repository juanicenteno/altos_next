// Buscador → motor de reservas de PxSol, con un simple enlace (sin API key, sin backend).
//
// El motor se abre en reservadirecto.com, un dominio de PxSol: NO depende de a dónde apunte
// altosdeliguazuhotel.com, así que cambiar la web de lugar no rompe las reservas.
// El formato del enlace sale de https://ayuda.pxsol.com (link con código promocional);
// los parámetros de fechas y adultos se verificaron probando el motor (diciembre 2026).
import type { Locale } from '@/i18n/routing';

export const ENGINE = {
  url: 'https://altosdeliguazuhotel.reservadirecto.com/lp.html',
  pos: 'AltosdelIguazuHotel',
  productId: '24426',
  currency: 'ARS',
};

export type SearchInput = { checkIn: string; checkOut: string; adults: number; childAges?: number[]; promo?: string; locale: Locale };

/** URL del motor con fechas, huéspedes, idioma y promo ya cargados. Fechas en formato AAAA-MM-DD.
 *  Menores: minors=N y child_ages=edad1,edad2 (probado en el motor: "childages" o "childrenages" se ignoran y toma 3 años).
 *  El motor separa solo a los bebés (0 a 2 años), que no cuentan en el máximo de la habitación. */
export function bookingUrl({ checkIn, checkOut, adults, childAges = [], promo, locale }: SearchInput): string {
  const params = new URLSearchParams({
    pos: ENGINE.pos, Pid: ENGINE.productId, ProductID: ENGINE.productId, lng: locale, cur: ENGINE.currency,
    search: 'OK', checkin: checkIn, checkout: checkOut, adults: String(adults),
  });
  if (childAges.length) { params.set('minors', String(childAges.length)); params.set('child_ages', childAges.join(',')); }
  if (promo?.trim()) params.set('promo_code', promo.trim());
  return `${ENGINE.url}?${params}`;
}
