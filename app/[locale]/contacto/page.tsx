import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import Faq from '@/components/Faq';
import ContactForm from '@/components/ContactForm';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { SITE } from '@/lib/site';

// Mapa embebido de Google (sin API key): busca el hotel por nombre y dirección, en el idioma de la página.
const mapEmbed = (locale: Locale) => {
  const q = `${SITE.name}, ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=${locale}&z=16&output=embed`;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  return pageMeta((await params).locale, 'contact', '/contacto');
}

export default async function Contacto({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  return (
    <>
      <PageHead title={t('title')} intro={t('intro')} img="/img/11.webp" alt={t('headAlt')} />
      <JsonLd data={await breadcrumbLd(locale, [{ name: t('title'), href: '/contacto' }])} />
      <section className="section">
        <div className="contact-cards">
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener"><span>{t('whatsapp')}</span><strong>{SITE.whatsappLabel}</strong></a>
          <a href={`mailto:${SITE.email}`}><span>{t('email')}</span><strong>{SITE.email}</strong></a>
          <a href={SITE.maps} target="_blank" rel="noopener"><span>{t('location')}</span><strong>{t('openMaps')}</strong></a>
        </div>
      </section>
      <section className="section">
        <div className="contact-duo">
          <ContactForm />
          <div className="contact-map">
            <iframe title={`${t('location')} · ${SITE.name}`} src={mapEmbed(locale)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
        <div className="section-head"><h2>{t('faqTitle')}</h2></div>
        <Faq />
      </section>
    </>
  );
}
