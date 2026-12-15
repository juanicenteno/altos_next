// Datos del hotel que no dependen del idioma. Los textos viven en /messages/*.json.
// TODO marcados: esperan confirmación del hotel / Juan.
export const SITE = {
  name: 'Altos del Iguazú Hotel',
  url: 'https://www.altosdeliguazuhotel.com',
  // Mismo número que publica la web actual de PxSol (telephone del JSON-LD de producción).
  whatsapp: '5491176848037',
  whatsappLabel: '+54 9 11 7684-8037',
  phone: '+5491176848037',
  // Dirección y coordenadas tal como las publica hoy la web de producción (Google ya las tiene).
  address: { street: 'Av. de los Trabajadores 100', postalCode: 'N3370', city: 'Puerto Iguazú', region: 'Misiones', country: 'AR' },
  geo: { lat: -25.6157945, lng: -54.5613996 },
  checkIn: '13:00',
  checkOut: '10:00',
  email: 'reservas@altosdeliguazuhotel.com',
  maps: 'https://maps.app.goo.gl/WxL1Jux8rV67GM6R6',
  instagram: 'https://www.instagram.com/altosdeliguazuhotel/',
  facebook: 'https://www.facebook.com/AltosdelIguazuHotel',
  tripadvisor: 'https://www.tripadvisor.com.ar/Hotel_Review-g312806-d9730556-Reviews-Altos_del_Iguazu-Puerto_Iguazu_Province_of_Misiones_Litoral.html',
};

export const NAV = [
  { href: '/', key: 'home' },
  { href: '/habitaciones', key: 'rooms' },
  { href: '/servicios', key: 'services' },
  { href: '/galeria', key: 'photos' },
  { href: '/como-llegar', key: 'location' },
  { href: '/contacto', key: 'contact' },
] as const;

export type RoomSlug = 'doble' | 'triple' | 'cuadruple';
// TODO: confirmar con el hotel qué foto corresponde a cada tipo de habitación (asignadas por cantidad de camas).
export const ROOMS: { slug: RoomSlug; guests: number; img: string; images: string[]; bedKeys: string[] }[] = [
  { slug: 'doble', guests: 2, img: '/img/hab-doble-1.webp', images: [1, 2, 3, 4, 5].map((n) => `/img/hab-doble-${n}.webp`), bedKeys: ['bedDouble'] },
  { slug: 'triple', guests: 3, img: '/img/hab-triple-1.webp', images: [1, 2, 3, 4].map((n) => `/img/hab-triple-${n}.webp`), bedKeys: ['bedDouble', 'bedSingle1'] },
  { slug: 'cuadruple', guests: 4, img: '/img/hab-cuadruple-1.webp', images: [1, 2, 3, 4, 5].map((n) => `/img/hab-cuadruple-${n}.webp`), bedKeys: ['bedDouble', 'bedSingle2'] },
];

export const FACT_KEYS = ['cataratas', 'aripuca', 'included', 'parking'] as const;
export const INCLUDE_KEYS = ['breakfast', 'pool', 'bar', 'parking', 'wifi', 'rooms'] as const;
export const DAY_KEYS = [['7:00', 'd1'], ['9:00', 'd2'], ['15:00', 'd3'], ['18:00', 'd4'], ['20:00', 'd5']] as const;
export const PLACE_KEYS = ['aripuca', 'dutyfree', 'cultura', 'fly', 'guira'] as const;
export const FAQ_KEYS = ['hours', 'kids', 'cleaning', 'near', 'book'] as const;
export const ROOM_COMMON_FEATURES = ['ac', 'tv', 'bath', 'wifi', 'safe', 'hair', 'breakfast', 'pool', 'parking'] as const;

// Fotos de la galería. Se excluyen la 24 y la 25 hasta confirmar autorización de las personas que aparecen.
export type GalleryCategory = 'pool' | 'rooms' | 'breakfast' | 'hotel';
const CAT: Record<number, GalleryCategory> = {
  1: 'hotel', 11: 'hotel', 12: 'pool',
  13: 'rooms', 14: 'rooms', 15: 'rooms', 16: 'rooms', 17: 'rooms', 18: 'rooms', 19: 'rooms', 20: 'rooms',
  21: 'breakfast', 22: 'breakfast', 23: 'breakfast',
};
export const GALLERY = Array.from({ length: 23 }, (_, i) => ({ n: i + 1, src: `/img/${i + 1}.webp`, category: CAT[i + 1] ?? ('pool' as GalleryCategory) }));
export const HOME_PHOTOS = [2, 7, 11, 8, 22, 1];
