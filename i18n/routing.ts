import { defineRouting } from 'next-intl/routing';

// Español sin prefijo (igual que la web actual), /en y /pt con rutas traducidas.
export const routing = defineRouting({
  locales: ['es', 'en', 'pt'],
  defaultLocale: 'es',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/habitaciones': { es: '/habitaciones', en: '/rooms', pt: '/quartos' },
    '/habitaciones/[slug]': { es: '/habitaciones/[slug]', en: '/rooms/[slug]', pt: '/quartos/[slug]' },
    '/servicios': { es: '/servicios', en: '/services', pt: '/servicos' },
    '/galeria': { es: '/galeria', en: '/gallery', pt: '/galeria' },
    '/como-llegar': { es: '/como-llegar', en: '/how-to-get-here', pt: '/como-chegar' },
    '/contacto': { es: '/contacto', en: '/contact', pt: '/contato' },
    '/reservar': { es: '/reservar', en: '/book', pt: '/reservar' },
  },
});
export type Locale = (typeof routing.locales)[number];
