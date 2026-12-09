import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { SITE } from '@/lib/site';

type Href = Parameters<typeof getPathname>[0]['href'];
export const OG_LOCALE: Record<Locale, string> = { es: 'es_AR', en: 'en_US', pt: 'pt_BR' };

export function alternatesFor(locale: Locale, href: Href): Metadata['alternates'] {
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, getPathname({ locale: l, href })]));
  languages['x-default'] = languages[routing.defaultLocale];
  return { canonical: getPathname({ locale, href }), languages };
}

/** Metadatos completos de una página: título, descripción, canonical, hreflang, Open Graph y Twitter. */
export function buildMeta({ locale, href, title, description, image = '/og-image.jpg', absoluteTitle = false }:
  { locale: Locale; href: Href; title: string; description: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const url = SITE.url + getPathname({ locale, href });
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(locale, href),
    openGraph: {
      type: 'website', siteName: SITE.name, url, title, description,
      locale: OG_LOCALE[locale], alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: image, alt: SITE.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export async function pageMeta(locale: Locale, ns: 'home' | 'rooms' | 'services' | 'gallery' | 'location' | 'contact' | 'reserve', href: Href): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${ns}` });
  // El título del inicio ya incluye la marca: no se le agrega el "| Altos del Iguazú Hotel" de la plantilla.
  return buildMeta({ locale, href, title: t('title'), description: t('description'), absoluteTitle: ns === 'home' });
}
