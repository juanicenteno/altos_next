# Altos del Iguazú Hotel — rediseño en Next.js

Contexto heredado de una conversación previa (diciembre 2026). Este archivo reemplaza ese chat: acá están las decisiones, los hallazgos y lo pendiente.

## Objetivo
Migrar la web del hotel a **Next.js (App Router)** con un **diseño completamente distinto** al de Ayres de Calafate, e integrar un **motor de reservas** real. Todavía no se escribió código en esta carpeta.

## Proyectos relacionados (rutas locales)
- `C:\Users\juani\Desktop\cww-projects\altos_evolved\altos_evolved` — versión actual en Vite + React (SPA). Fuente de textos, datos de habitaciones e imágenes.
- `C:\Users\juani\Desktop\cww-projects\ayres_next` — Ayres de Calafate, ya en Next 15 + React 19 + `next-intl` + Embla + `yet-another-react-lightbox` + CSS Modules. **Reutilizable como base técnica** (ruteo con idiomas, galería, carruseles), **pero no su CSS ni su diseño**.
- Web en producción: https://www.altosdeliguazuhotel.com/ — hecha por **PxSol** (software hotelero). Ya está en Next.js, con SSR, `/en` y `/pt`, sitemap de 21 URLs, hreflang y motor de reservas en `/app/`.

## Qué se hizo en altos_evolved (ya terminado)
- Se reemplazaron todas las imágenes rotas (`altosdeliguazuhotel.com/imagenes/*` daba 404) por fotos del Drive del hotel (carpeta "Hotel Altos de Iguazu": subcarpetas CAMARA/FOTOS y Drone/Fotos).
- Imágenes optimizadas en `altos_evolved/public/imagenes/` (72 archivos WebP, ~7,5 MB): `thumbnails/1..25.webp` (galería, 1920 px), `gallerythumbnail/1..25.webp`, `thumbnails/hab-doble|triple|cuadruple-N.webp`, `slider1`, `rooms-slider-1..3`, `comodidades`, `logo-altos.webp`, `promo.webp`, `sni.webp`.
- Logo del hotel: `altos_evolved/logo (3).png` (2000x2000, fondo transparente). Se generaron `public/logo.png` (favicon) y `public/og-image.jpg`.
- Se quitaron los logos de otros hoteles (ayresdorados.com, ayresdecalafate.com) que estaban usados por error.
- Selección de fotos: habitaciones asignadas por cantidad de camas (doble = 1 cama; triple = cama doble + 1 individual; cuádruple = cama doble + 2 individuales). **Confirmar con el hotel.** Dos fotos de la galería (24 y 25) muestran jóvenes modelos: confirmar autorización. Se excluyeron las de huéspedes mayores en el desayuno.
- No hay fotos de las Cataratas en el Drive.

## Diagnóstico: web actual (PxSol) vs. versión local
- **Visual:** la versión local es claramente mejor (identidad, fotos reales, galería, detalle de habitaciones). La de PxSol es una plantilla genérica (Poppins, verde) con la sección de promociones vacía.
- **Funcional:** la de PxSol gana en reservas (buscador con fechas, huéspedes y código de promo), SEO (metadatos por página, canonical, hreflang, sitemap, JSON-LD de WebSite), SSR e idiomas reales (`/en`, `/pt`).
- **Versión local (Vite):** SPA sin SSR, un solo título/descripción para todo, sin sitemap ni canonical ni datos estructurados, JS principal de 527 kB (174 kB gzip), traducción por widget gtranslate (no indexable), "reservas" que terminan en WhatsApp, precio fijo `$75.990` en `Rooms.json`, EmailJS con claves en el cliente.
- **Riesgo principal:** el motor `/app/` vive en el dominio actual y lo sirve PxSol. Si el dominio pasa a este Next.js sin resolver eso, **se rompen las reservas**.
- **Inconsistencias de contenido por resolver:** WhatsApp en producción `+54 9 3757 52-5707` vs. local `+54 9 376 423-9352` (enlaces) y `+54 9 3757 45-2591` (pie); la web de PxSol dice "ApartHotel con cocina equipada" y la local "hotel 3 estrellas" con doble/triple/cuádruple; la triple dice "4 personas" en el texto pero `cantidadPersonas: 3`; las promos locales (taller 19/09, "Agosto y Septiembre") están vencidas.
- **URLs:** la local usa barra final (`/habitaciones/`), la de PxSol no; hay que redirigir (301). La de PxSol además tiene `/servicios`, `/promociones` y `/en`, `/pt`.

## Motor de reservas (PxSol) — pendiente
- Documentación: https://developers.pxsol.com/ (API pública v2: Booking Engine V2, Search, Rateplans, Hotels, Booking, Webhooks, Website Management).
- Habilitar la API cuesta **USD 50/mes por empresa** (según su documentación); la clave debe usarse **solo en el servidor**.
- Opciones a evaluar con PxSol: (a) enlace al motor con fechas/huéspedes precargados (la más barata y segura), (b) widget embebible, (c) integración por API para mostrar disponibilidad y precio reales.
- Decidir antes del cambio de dominio qué pasa con `/app/`.

## Dirección de diseño elegida: "Basecamp Tropical"
**Por qué distinto de Ayres** (beige `#f3eee7`, serif Lora/EB Garamond, dorado `#BF9766`, verde oscuro, hero enmarcado con franja de beneficios, bloque negro con tarjetas blancas, tono Aman de lujo callado): Altos es un hotel de paso, a 20 min de las Cataratas; el cliente llega, descansa, usa la pileta y sale. Evitar: serif clásica, beige con dorado, tarjetas simétricas con sombra suave, versalitas con tracking, lujo contemplativo.

- **Tono:** orgánico + utilitario (cálido, directo, orientado al viajero).
- **Idea:** el sitio se organiza alrededor del viaje (llegada → Cataratas → vuelta a la pileta). La información práctica (distancias, precio, qué incluye) es protagonista.
- **Anclas reconocibles:** (1) motivo de **ticket de viaje**: el buscador de fechas como pasaje con borde perforado y cada habitación como ticket con talón y precio por noche; (2) contraste **rojo tierra de Misiones sobre turquesa de pileta**.
- **Tipografía:** Bricolage Grotesque (títulos) + Figtree (texto), vía `next/font`. Hoy la web local usa Montserrat.
- **Paleta (variables CSS):** base `#FAFAF7`, tinta `#14211C`, rojo tierra `#C8452B` (acción), turquesa `#12A4B4` (agua/disponibilidad), amarillo `#F5B921` (detalles), verde selva `#1F5D3B` (solo secciones oscuras). El verde lima del logo queda en el logo.
- **Composición:** asimétrica, números grandes ("20 min a las Cataratas"), mosaico de fotos con tamaños distintos.
- **Movimiento:** sobrio. Títulos palabra por palabra + ticket que sube en el hero; contadores y elevación al hover; nada más.
- **Celular primero:** barra fija inferior "Reservar · desde $X" que abre el ticket de fechas.
- **Estructura del inicio:** 1 hero con ticket de reserva · 2 franja de distancias (Cataratas, Aripuca a pie, Tres Fronteras, aeropuerto) · 3 habitaciones con precio visible · 4 qué incluye tu noche (desayuno, pileta, estacionamiento, wifi, aire) · 5 mosaico de fotos · 6 "Tu día en Iguazú" (recorrido con horarios, útil para SEO) · 7 reseñas, mapa, preguntas frecuentes y WhatsApp.
- **Fotos más fuertes para apoyar el diseño:** pileta aérea con sombrillas amarillas, pileta nocturna azul, fachada nocturna con cartel, pasillo de ladrillo con césped. Muchas fotos de interiores están oscuras o planas.
- **DFII estimado:** impacto 4, encaje 5, factibilidad 4, rendimiento 4, riesgo 2 → 15.
- **Alternativas descartadas por ahora:** "Selva nocturna" (oscura, cinematográfica; se parece al bloque negro de Ayres) y "Postal de viaje" (collage polaroid; difícil de mantener coherente).

## Plan de migración sugerido
1. Confirmar con PxSol la estrategia del motor y qué pasa con el dominio.
2. Proyecto Next 15 (App Router, React 19): rutas, metadatos por página (`generateMetadata`), `sitemap.ts`, `robots.ts`, JSON-LD de Hotel/LodgingBusiness, textos alt distintos por foto.
3. Idiomas ES/EN/PT con rutas reales (`next-intl`), reemplazando gtranslate.
4. Portar componentes: server por defecto; cliente solo para menú con scroll, galería (lightbox), carruseles y reserva; `next/image`, `next/font`, `next/script` con carga diferida para reseñas/terceros; `react-responsive` → CSS; `react-router` → `next/navigation`; Chakra UI (solo acordeón y toast) → reemplazo liviano.
5. Formulario de contacto: pasar EmailJS a acción de servidor.
6. Integrar el motor de reservas, redirecciones 301 desde las URLs viejas y recién ahí cambiar el dominio.

## Pendientes de decisión (preguntarle a Juan)
- ¿Este proyecto reemplaza a la web de PxSol en el dominio o convive con ella?
- ¿"Hotel 3 estrellas" o "apart-hotel"? Cambia el texto principal.
- WhatsApp y teléfono correctos.
- Confirmar asignación de fotos a tipos de habitación y la autorización de las fotos con modelos.
- Elegir si se arma primero un prototipo visual (hero con ticket + habitaciones + distancias) antes de crear el proyecto Next.

---
## Estado del código (actualizado 2026-12-01)
Proyecto Next 15 + React 19 + `next-intl` + `yet-another-react-lightbox` (TypeScript 6; Next 15 no soporta TS 7). Dev: `npx next dev -p 3100`.

- **Rediseño hecho y aprobado por Juan:** hero a pantalla completa con foto, buscador de fechas claro, textos grandes y simples, rutas reales. Se descartó la metáfora de "pasaje/ticket" y los títulos ingeniosos: tiene que entenderlo cualquiera, de un joven a un adulto de 80.
- **Idiomas:** `es` sin prefijo (como producción), `/en` y `/pt` con rutas traducidas (`/en/rooms`, `/pt/quartos`, ver `i18n/routing.ts`). Textos en `messages/{es,en,pt}.json` (EN y PT los tradujo Claude: **falta revisión de una persona nativa/el hotel**). Datos sin texto en `lib/site.ts`. hreflang + canonical por página en `lib/meta.ts`; `app/sitemap.ts` con alternates.
- **Galería:** `components/Gallery.tsx`, mismo patrón que Ayres (filtros, "ver más", lightbox con Download/Share/Slideshow). Se usa también en cada habitación.
- **Pendientes en el código (marcados `TODO` en `lib/site.ts`):** WhatsApp correcto, asignación de fotos por habitación, fotos 24 y 25 excluidas (modelos sin autorización confirmada).
- **Aún no hecho:** formulario de contacto (server action), reseñas, mapa embebido, redirecciones 301 desde URLs viejas, `/promociones`.

### Motor de reservas (2026-12-08)
- `lib/pxsol.ts` + `components/BookingForm.tsx`: el buscador arma un enlace (como los sitios Ayres con todoalojamiento) a `https://altosdeliguazuhotel.reservadirecto.com/lp.html` con `pos=AltosdelIguazuHotel`, `ProductID=24426`, `checkin`, `checkout`, `adults`, `lng`, `cur`, `promo_code`. Sin API key ni backend.
- **El cambio de dominio ya no rompe el buscador:** `reservadirecto.com` es de PxSol y no depende de `altosdeliguazuhotel.com`. No hace falta subdominio `reservas.` para buscar.
- Parámetros de fecha/adultos verificados probando el motor (no documentados; el formato `lp.html?pos=` sí está en ayuda.pxsol.com).
- Antes de cambiar el DNS: hacer una reserva de prueba completa (tarjeta en garantía) en reservadirecto y revisar a qué dominio apuntan los links de los mails de PxSol. Copiar a la zona nueva los registros de Zoho (MX, SPF, DKIM, verificaciones). El dominio es de Juan (registrado en OVH).
- Sin precios en la web (2026-12-09): la tarifa depende del día en el motor y no hay API. Se sacaron `SITE.fromPrice`, los textos "desde/por noche" y `priceRange` del JSON-LD. Tarjetas y ficha muestran capacidad, camas, desayuno y horarios; el precio se ve al elegir fechas. Los "Reservar" de cada habitación precargan su capacidad en el buscador.
- Verificado (2026-12-08) con `altosdeliguazuhotel.com` bloqueado en el navegador: resultados, tarifas y checkout (datos del huésped) cargan en reservadirecto.com sin pedir nada al dominio del hotel. Falta verificar la pantalla de la tarjeta (requiere cargar datos) y los links de los mails.

### SEO y lanzamiento (2026-12-09)
- Web actual (PxSol): 21 URLs en sitemap, sin hreflang, JSON-LD WebSite+Hotel+Organization+BreadcrumbList, GTM `GTM-TPTNCNX`, `altosdeliguazuhotel.com` → 301 a `www`, barra final → sin barra.
- Hecho: 301 en `next.config.mjs` (EN/PT con slugs en español → traducidos, `/promociones` y `/promos` → reservar, `/booking-rooms`, `/lp.html` y `/app/*` → reservadirecto con la query); metadatos completos con OG/Twitter en `lib/meta.ts`; JSON-LD Hotel completo (dirección, geo, teléfono, horarios, habitaciones) y BreadcrumbList en `lib/jsonld.ts`; dirección completa en el pie; GTM opcional por `NEXT_PUBLIC_GTM_ID`; cabeceras de seguridad; `.env.example`.
- Verificado con `next build` + `next start`: las 21 URLs viejas dan 200 o 301 → 200; 30 URLs nuevas con título, descripción, canonical, hreflang y OG.
- No se copió `aggregateRating` (4,2 / 667): reseñas propias no son elegibles para estrellas en Google.
- Dirección confirmada por Juan (2026-12-09): "Av. de los Trabajadores 100, N3370 Puerto Iguazú, Misiones" (algunas OTAs dicen "Av. Papá Francisco 100": están mal).
- Breakpoints: menú completo desde 901px (letra y espacios reducidos entre 901 y 1240px); celular <768px con botón fijo "Ver tarifas" (StickyBar) que abre la hoja con el buscador. Pie con "Desarrollado por Simplicity Software".
- Buscador (2026-12-09, patrón Meliá): estado único en `components/BookingContext.tsx` (hero, panel, hoja del celular y /reservar sincronizados). Fechas vacías al inicio. El del hero no es fijo; `HeroBooking.tsx` usa IntersectionObserver y, al salir de pantalla, `BookingBar.tsx` muestra bajo el header (≥768px, sin tocar la fila del menú) una barra de 60px con tres "campos" (Llegada – Salida, Huéspedes, Código; cada uno abre un `<dialog>` con el formulario completo y el foco en ese campo) y "Ver precios" (con fechas busca directo; sin fechas abre el panel). Mientras está visible, el "Reservar" del header se desvanece. Hero ≥768px: `min-height: calc(100svh - var(--header-h))` con el buscador adentro, apoyado abajo; `--header-h` (globals.css) es la única fuente del alto del header. Sin fechas, `BookingForm` enfoca/abre la fecha que falta con mensaje propio (no usa `required`). Todos los "Reservar" usan `ReserveLink`: abren el panel con el calendario de llegada (href /reservar de respaldo).
- Selectores propios (2026-12-09): `DateRangeField` (react-day-picker, rango, locales es/enUS/pt de `react-day-picker/locale`) y `GuestsField` (adultos, niños y edad de cada niño), ambos dentro de `PickerShell` (Radix Popover ≥768px; Radix Dialog a pantalla completa <768px). El panel de la barra es un Radix Dialog que devuelve el foco a quien lo abrió. Reglas en `lib/guests.ts`. `ReserveLink` precarga la capacidad solo si el huésped no eligió huéspedes; si eligió más, abre el selector con "Esta habitación es para hasta N personas". /contacto usa el mismo campo de fechas (inputs ocultos check_in/check_out).
- Menores en el motor (probado): `minors=N&child_ages=1,8`. `childages`/`childrenages` se ignoran y el motor asume 3 años. Bebés = 0 a 2 años, no cuentan en Paxs. MaxAdult 4, MaxChild 2, 1 bebé por habitación, niños hasta 15 años.
