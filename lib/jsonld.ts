// Datos estructurados (schema.org). Replican y amplían lo que hoy publica la web de producción.
import { getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { INCLUDE_KEYS, ROOMS, SITE } from '@/lib/site';

type Href = Parameters<typeof getPathname>[0]['href'];
const abs = (locale: Locale, href: Href) => SITE.url + getPathname({ locale, href });

export async function hotelLd(locale: Locale) {
  const c = await getTranslations({ locale, namespace: 'common' });
  const s = await getTranslations({ locale, namespace: 'services.items' });
  const r = await getTranslations({ locale, namespace: 'rooms.items' });
  const m = await getTranslations({ locale, namespace: 'meta.home' });
  const a = SITE.address;
  return [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: locale },
    {
      '@context': 'https://schema.org', '@type': 'Hotel', '@id': `${SITE.url}/#hotel`,
      name: SITE.name, url: abs(locale, '/'), description: m('description'),
      image: [`${SITE.url}/og-image.jpg`, `${SITE.url}/img/3.webp`], logo: `${SITE.url}/logo.png`,
      telephone: SITE.phone, email: SITE.email, currenciesAccepted: 'ARS',
      starRating: { '@type': 'Rating', ratingValue: 3 },
      address: { '@type': 'PostalAddress', streetAddress: a.street, postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country },
      geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: SITE.maps, checkinTime: SITE.checkIn, checkoutTime: SITE.checkOut, petsAllowed: false,
      amenityFeature: INCLUDE_KEYS.map((k) => ({ '@type': 'LocationFeatureSpecification', name: s(`${k}.t`), value: true })),
      containsPlace: ROOMS.map((room) => ({
        '@type': 'HotelRoom', name: r(`${room.slug}.name`), url: abs(locale, { pathname: '/habitaciones/[slug]', params: { slug: room.slug } }),
        image: SITE.url + room.img, occupancy: { '@type': 'QuantitativeValue', maxValue: room.guests },
      })),
      sameAs: [SITE.instagram, SITE.facebook, SITE.tripadvisor],
    },
  ];
}

export async function breadcrumbLd(locale: Locale, trail: { name: string; href: Href }[]) {
  const c = await getTranslations({ locale, namespace: 'common.nav' });
  const items = [{ name: c('home'), href: '/' as Href }, ...trail];
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(locale, it.href) })),
  };
}
