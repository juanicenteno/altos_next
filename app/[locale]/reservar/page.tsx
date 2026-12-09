import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import BookingForm from '@/components/BookingForm';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { SITE } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'reserve', '/reservar');
}

export default async function Reservar({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('reserve');
  return (
    <section className="section reserve" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/reservar' }])} />
      <h1>{t('title')}</h1>
      <p className="lead-dark">{t('text')}</p>
      <BookingForm className="book-page" />
      <p className="reserve-alt">{t('alt')} <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">{t('altLink')}</a>.</p>
    </section>
  );
}
