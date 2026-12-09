import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Gallery from '@/components/Gallery';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { buildMeta } from '@/lib/meta';
import { breadcrumbLd } from '@/lib/jsonld';
import JsonLd from '@/components/JsonLd';
import ReserveLink from '@/components/ReserveLink';
import Icon from '@/components/Icon';
import { ROOMS, ROOM_COMMON_FEATURES, SITE } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => ROOMS.map((r) => ({ locale, slug: r.slug })));
}

type P = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) return {};
  const t = await getTranslations({ locale, namespace: 'rooms' });
  const name = t(`items.${slug}.name`);
  return buildMeta({
    locale, href: { pathname: '/habitaciones/[slug]', params: { slug } }, image: room.img,
    title: t('pageTitle', { name }), description: t(`items.${slug}.short`) + ' ' + (await getTranslations({ locale, namespace: 'home' }))('lead'),
  });
}

export default async function Room({ params }: P) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) notFound();
  const t = await getTranslations('rooms');
  const c = await getTranslations('common');
  const b = await getTranslations('booking');
  const name = t(`items.${slug}.name`);
  const features = [t(`items.${slug}.bedFeature`), t('capacity', { n: room.guests }), ...ROOM_COMMON_FEATURES.map((k) => t(`features.${k}`))];
  return (
    <article className="section roomdetail">
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/habitaciones' }, { name, href: { pathname: '/habitaciones/[slug]', params: { slug } } }])} />
      <p className="crumbs"><Link href="/habitaciones">{t('back')}</Link></p>
      <h1>{name}</h1>
      <Gallery images={room.images.map((src, i) => ({ src, alt: t('photoAlt', { name, n: i + 1 }) }))} pageSize={12} />
      <div className="roomdetail-grid">
        <div>
          <p className="lead-dark">{t(`items.${slug}.long`)}</p>
          <h2>{t('whatHas')}</h2>
          <ul className="checklist">{features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        {/* Sin precio: depende de la tarifa del día en el motor. Se ve al elegir fechas. */}
        <aside className="reserve-card">
          <h2>{t('bookTitle')}</h2>
          <ul className="reserve-facts">
            <li><Icon name="users" />{t('upTo', { n: room.guests })}</li>
            <li><Icon name="bed" />{t(`items.${slug}.beds`)}</li>
            <li><Icon name="coffee" />{t('breakfast')}</li>
            <li><Icon name="clock" />{t('schedule', { in: SITE.checkIn, out: SITE.checkOut })}</li>
          </ul>
          <p className="reserve-note"><Icon name="tag" size={18} />{t('priceNote')}</p>
          <ReserveLink className="btn btn-lg" guests={room.guests}>{b('submit')}</ReserveLink>
          <a href={`https://wa.me/${SITE.whatsapp}`} className="btn btn-ghost btn-lg" target="_blank" rel="noopener">{c('askWhatsapp')}</a>
        </aside>
      </div>
    </article>
  );
}
