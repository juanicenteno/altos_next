import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

// Motor de reservas de PxSol en su propio dominio (ver lib/pxsol.ts).
const ENGINE = 'https://altosdeliguazuhotel.reservadirecto.com/lp.html';

// 301 desde las URLs de la web actual (PxSol) y de la versión anterior (Vite) para no perder posicionamiento.
// Las URLs en español que no cambian (/habitaciones, /servicios, /galeria, /contacto) no necesitan redirección.
const moved = [
  // PxSol usaba las rutas en español también en /en y /pt
  ['/en/habitaciones', '/en/rooms'], ['/en/servicios', '/en/services'], ['/en/galeria', '/en/gallery'], ['/en/contacto', '/en/contact'],
  ['/pt/habitaciones', '/pt/quartos'], ['/pt/servicios', '/pt/servicos'], ['/pt/contacto', '/pt/contato'],
  // Promociones: no hay página propia; el motor muestra las promos vigentes
  ['/promociones', '/reservar'], ['/promos', '/reservar'],
  ['/en/promociones', '/en/book'], ['/en/promos', '/en/book'],
  ['/pt/promociones', '/pt/reservar'], ['/pt/promos', '/pt/reservar'],
  // Versión anterior (Vite)
  ['/booking-rooms', '/reservar'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
  async redirects() {
    return [
      ...moved.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      // Motor viejo servido en el dominio del hotel: mantiene los parámetros (fechas, SearchID) de links guardados o enviados por mail
      { source: '/lp.html', destination: ENGINE, statusCode: 301 },
      { source: '/app', destination: `${ENGINE}?pos=AltosdelIguazuHotel&Pid=24426&ProductID=24426`, statusCode: 301 },
      { source: '/app/:path*', destination: `${ENGINE}?pos=AltosdelIguazuHotel&Pid=24426&ProductID=24426`, statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
export default withNextIntl(nextConfig);
