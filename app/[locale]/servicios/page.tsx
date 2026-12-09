import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { INCLUDE_KEYS } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'services', '/servicios');
}

export default async function Servicios({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');
  return (
    <>
      <PageHead title={t('title')} intro={t('intro')} img="/img/7.webp" alt={t('headAlt')} />
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/servicios' }])} />
      <section className="section">
        <div className="services">{INCLUDE_KEYS.map((k) => <div key={k}><h2>{t(`items.${k}.t`)}</h2><p>{t(`items.${k}.d`)}</p></div>)}</div>
      </section>
      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
        <div className="duo">
          <div className="duo-img"><Image src="/img/22.webp" alt={t('breakfastAlt')} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div className="duo-img"><Image src="/img/5.webp" alt={t('gardenAlt')} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        </div>
      </section>
    </>
  );
}
