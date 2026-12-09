import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BookingProvider } from '@/components/BookingContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyBar from '@/components/StickyBar';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { routing } from '@/i18n/routing';
import { SITE } from '@/lib/site';
import '../globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', weight: ['600', '700', '800'] });
// Google Tag Manager: la web actual usa GTM-TPTNCNX. Se activa solo si se define la variable (confirmar de quién es el contenedor).
const GTM = process.env.NEXT_PUBLIC_GTM_ID;

const text = Figtree({ subsets: ['latin'], variable: '--font-text' });

export function generateStaticParams() { return routing.locales.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const ogLocale = { es: 'es_AR', en: 'en_US', pt: 'pt_BR' }[locale];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t('default'), template: t('template') },
    description: t('home.description'),
    icons: { icon: '/logo.png' },
    openGraph: { type: 'website', locale: ogLocale, siteName: SITE.name, images: ['/og-image.jpg'] },
    twitter: { card: 'summary_large_image' },
    formatDetection: { telephone: false },
  };
}
export const viewport: Viewport = { themeColor: '#FAFAF7' };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'common' });
  return (
    <html lang={locale} className={`${display.variable} ${text.variable}`}>
      <body>
        {GTM && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>}
        <NextIntlClientProvider>
          <BookingProvider>
            <a href="#contenido" className="skip">{t('skip')}</a>
            <Header />
            <main id="contenido">{children}</main>
            <Footer />
            <StickyBar />
            <WhatsAppFloat />
          </BookingProvider>
        </NextIntlClientProvider>
        {GTM && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>}
      </body>
    </html>
  );
}
