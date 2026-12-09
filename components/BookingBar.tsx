'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useTranslations } from 'next-intl';
import { type PanelField, useBooking } from './BookingContext';
import BookingForm from './BookingForm';
import { CalendarIcon, useDatesSummary } from './DateRangeField';
import { UsersIcon, useGuestsSummary } from './GuestsField';

const TagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 12V4a1 1 0 011-1h8l9 9-9 9zM8 8h.01" /></svg>
);

// Barra de búsqueda bajo el header (tablet y escritorio, cuando el buscador del hero ya pasó) + panel con el buscador completo.
// Cada "campo" de la barra abre el panel con ese selector abierto; "Ver precios" busca directo si no falta nada.
// El panel es un Dialog de Radix: foco atrapado, Escape y clic afuera cierran, el foco vuelve a donde estaba.
// También lo abren los "Reservar" (ReserveLink), en cualquier tamaño de pantalla.
export default function BookingBar() {
  const t = useTranslations('booking');
  const c = useTranslations('common');
  const b = useBooking();
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<PanelField>('arrival');

  // El panel se abre desde varios lugares (barra, "Reservar", fichas): Radix solo devuelve el foco a su propio Trigger,
  // así que guardamos quién lo abrió y lo devolvemos ahí al cerrar.
  const returnTo = useRef<HTMLElement | null>(null);
  const openWith = useCallback((f: PanelField = 'arrival') => {
    returnTo.current = document.activeElement as HTMLElement | null;
    setFocus(f); setOpen(true);
  }, []);
  const { registerPanel } = b;
  useEffect(() => { registerPanel(openWith); return () => registerPanel(null); }, [registerPanel, openWith]);

  const dates = useDatesSummary();
  const persons = useGuestsSummary();
  const code = b.promo.trim();

  const field = (f: PanelField, icon: React.ReactNode, title: string, value: string, extra = '', empty = false) => (
    <button type="button" className={`bbar-field ${extra}`} aria-haspopup="dialog" onClick={() => openWith(f)}>
      {icon}
      <span className="bbar-text"><span className="bbar-title">{title}</span><span className={`bbar-value${empty ? ' empty' : ''}`}>{value}</span></span>
    </button>
  );

  return (
    <>
      <div className={`bbar${b.heroOut ? ' show' : ''}`} inert={!b.heroOut}>
        <div className="bbar-in" role="group" aria-label={t('panelTitle')}>
          {field('arrival', <CalendarIcon />, t('datesTitle'), dates || t('chooseDates'), 'bbar-dates', !dates)}
          {field('guests', <UsersIcon />, t('guestsTitle'), persons, 'bbar-guests')}
          {field('promo', <TagIcon />, t('codeTitle'), code || t('promoShort'), 'bbar-promo', !code)}
          <button type="button" className="btn btn-sm bbar-go"
            onClick={() => (b.missing ? openWith(b.missing === 'ages' ? 'guests' : 'arrival') : b.go())}>{t('seePrices')}</button>
        </div>
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="panel-back" />
          <Dialog.Content className="panel" aria-describedby={undefined} id="panel-reserva"
            onOpenAutoFocus={(e) => { if (focus !== 'arrival' && focus !== 'guests') return; e.preventDefault(); }}
            onCloseAutoFocus={(e) => { e.preventDefault(); returnTo.current?.focus({ preventScroll: true }); }}>
            <div className="panel-in">
              <div className="panel-head">
                <Dialog.Title>{t('panelTitle')}</Dialog.Title>
                <Dialog.Close className="drawer-close" aria-label={c('close')}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
                </Dialog.Close>
              </div>
              <BookingForm id="reservar-panel" className="in-panel" autoOpen={focus} />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
