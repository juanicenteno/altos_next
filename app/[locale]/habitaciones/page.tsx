import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import RoomCard from '@/components/RoomCard';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { ROOMS } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'rooms', '/habitaciones');
}

export default async function Habitaciones({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('rooms');
  return (
    <>
      <PageHead title={t('title')} intro={t('intro')} img="/img/hab-triple-2.webp" alt={t('headAlt')} />
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/habitaciones' }])} />
      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}><div className="rooms">{ROOMS.map((r) => <RoomCard key={r.slug} room={r} />)}</div></section>
    </>
  );
}
