'use client';
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import { bookingUrl } from '@/lib/pxsol';
import type { Ages } from '@/lib/guests';

export const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const day = (s: string) => new Date(s + 'T12:00:00');
export const nightsBetween = (a: string, b: string) => Math.round((day(b).getTime() - day(a).getTime()) / 86400000);

export type PanelField = 'arrival' | 'guests' | 'promo';

type Booking = {
  today: string; inDate: string; outDate: string; nights: number;
  adults: number; childAges: Ages; promo: string;
  /** true cuando el huésped tocó el selector de huéspedes (desde ahí las habitaciones no lo pisan) */
  guestsChosen: boolean;
  setDates: (inDate: string, outDate: string) => void;
  setAdults: (n: number) => void; setChildAges: (a: Ages) => void; setPromo: (v: string) => void;
  /** precarga adultos (desde una habitación) solo si el huésped todavía no eligió */
  presetAdults: (n: number) => void;
  /** aviso que muestra el selector de huéspedes al abrirse (ej.: "Esta habitación es para hasta 2 personas") */
  guestNotice: string | null; setGuestNotice: (v: string | null) => void;
  /** listo para buscar: fechas elegidas y edad de cada niño */
  missing: 'arrival' | 'departure' | 'ages' | null;
  /** manda al motor de PxSol (solo si no falta nada) */
  go: () => void;
  /** true cuando el buscador del hero quedó fuera de pantalla (arriba): aparece la barra bajo el header */
  heroOut: boolean; setHeroOut: (v: boolean) => void;
  /** abre el panel con el buscador completo y enfoca un campo (lo registra BookingBar) */
  openPanel: (focus?: PanelField) => boolean;
  registerPanel: (fn: ((focus?: PanelField) => void) | null) => void;
};

const Ctx = createContext<Booking | null>(null);

// Un solo estado para todos los buscadores: hero, barra + panel, hoja del celular, /reservar y /contacto.
// Las fechas arrancan vacías: el huésped las elige.
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale() as Locale;
  const today = iso(new Date());
  const [inDate, setInDate] = useState('');
  const [outDate, setOutDate] = useState('');
  const [adults, setAdultsState] = useState(2);
  const [childAges, setAgesState] = useState<Ages>([]);
  const [guestsChosen, setChosen] = useState(false);
  const [guestNotice, setGuestNotice] = useState<string | null>(null);
  const [promo, setPromo] = useState('');
  const [heroOut, setHeroOut] = useState(false);
  const panel = useRef<((focus?: PanelField) => void) | null>(null);

  const registerPanel = useCallback((fn: typeof panel.current) => { panel.current = fn; }, []);
  const openPanel = useCallback((focus?: PanelField) => {
    if (!panel.current) return false;
    panel.current(focus);
    return true;
  }, []);

  const value = useMemo<Booking>(() => {
    const missing = !inDate ? 'arrival' : !outDate ? 'departure' : childAges.some((a) => a === null) ? 'ages' : null;
    return {
      today, inDate, outDate, nights: inDate && outDate ? nightsBetween(inDate, outDate) : 0,
      adults, childAges, promo, guestsChosen, guestNotice, missing, heroOut,
      setPromo, setHeroOut, setGuestNotice, openPanel, registerPanel,
      setDates: (a, b) => { setInDate(a); setOutDate(b); },
      setAdults: (n) => { setAdultsState(n); setChosen(true); },
      setChildAges: (a) => { setAgesState(a); setChosen(true); },
      presetAdults: (n) => { if (!guestsChosen) setAdultsState(n); },
      go: () => {
        if (missing) return;
        window.location.href = bookingUrl({ checkIn: inDate, checkOut: outDate, adults, childAges: childAges as number[], promo, locale });
      },
    };
  }, [today, inDate, outDate, adults, childAges, promo, guestsChosen, guestNotice, heroOut, locale, openPanel, registerPanel]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBooking() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useBooking debe usarse dentro de <BookingProvider>');
  return v;
}
