import type { MetadataRoute } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { ROOMS, SITE } from '@/lib/site';

type Href = Parameters<typeof getPathname>[0]['href'];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { href: Href; priority: number }[] = [
    { href: '/', priority: 1 },
    ...(['/habitaciones', '/servicios', '/galeria', '/como-llegar', '/contacto', '/reservar'] as const).map((href) => ({ href, priority: 0.7 })),
    ...ROOMS.map((r) => ({ href: { pathname: '/habitaciones/[slug]', params: { slug: r.slug } } as Href, priority: 0.8 })),
  ];
  return pages.flatMap(({ href, priority }) => {
    const languages = Object.fromEntries(routing.locales.map((l) => [l, SITE.url + getPathname({ locale: l, href })]));
    return routing.locales.map((l) => ({ url: languages[l], changeFrequency: 'monthly' as const, priority, alternates: { languages } }));
  });
}
