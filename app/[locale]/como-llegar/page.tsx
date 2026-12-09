import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { SITE, DAY_KEYS, PLACE_KEYS } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'location', '/como-llegar');
}

export default async function ComoLlegar({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('location');
  const h = await getTranslations('home.facts');
  return (
    <>
      <PageHead title={t('title')} intro={t('intro')} img="/img/1.webp" alt={t('headAlt')} />
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/como-llegar' }])} />
      <section className="section">
        <div className="facts facts-flat">{(['cataratas', 'aripuca'] as const).map((k) => <div key={k}><strong>{h(`${k}.big`)}</strong><span>{h(`${k}.text`)}</span></div>)}</div>
        <p className="center"><a className="btn btn-lg" href={SITE.maps} target="_blank" rel="noopener">{t('openMaps')}</a></p>
      </section>
      <section className="section">
        <div className="section-head"><h2>{t('dayTitle')}</h2><p>{t('dayText')}</p></div>
        <ol className="timeline">{DAY_KEYS.map(([time, k]) => <li key={k}><time>{time}</time><div><h3>{t(`day.${k}.t`)}</h3><p>{t(`day.${k}.d`)}</p></div></li>)}</ol>
      </section>
      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
        <div className="section-head"><h2>{t('placesTitle')}</h2></div>
        <div className="services">{PLACE_KEYS.map((k) => <div key={k}><h3>{t(`places.${k}.t`)}</h3><p>{t(`places.${k}.d`)}</p></div>)}</div>
      </section>
    </>
  );
}
