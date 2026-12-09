import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import Gallery from '@/components/Gallery';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { GALLERY } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'gallery', '/galeria');
}

export default async function Galeria({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('gallery');
  const images = GALLERY.map((g) => ({ src: g.src, alt: t(`alt.${g.n}`), category: g.category }));
  const categories = (['all', 'pool', 'rooms', 'breakfast', 'hotel'] as const).map((key) => ({ key, label: t(`categories.${key}`) }));
  return (
    <>
      <PageHead title={t('title')} intro={t('intro')} img="/img/12.webp" alt={t('headAlt')} />
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/galeria' }])} />
      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}><Gallery images={images} categories={categories} pageSize={12} /></section>
    </>
  );
}
