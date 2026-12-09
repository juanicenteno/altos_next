'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { usePathname } from '@/i18n/navigation';
import BookingForm from './BookingForm';

// Solo en celular: botón flotante "Ver tarifas" que despliega el buscador de fechas
// como una hoja desde abajo (mismo comportamiento que el buscador de Ayres).
export default function StickyBar() {
  const t = useTranslations('common');
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    // si el Escape ya lo usó un selector abierto encima (calendario o huéspedes), la hoja queda abierta
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) setOpen(false); };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
  }, [open]);
  return (
    <div className="dock">
      <button type="button" className="dock-btn" aria-expanded={open} aria-controls="dock-sheet" onClick={() => setOpen(true)}>
        <span>{t('seeRates')}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 15l6-6 6 6" /></svg>
      </button>
      <div className={`dock-wrap${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="dock-back" onClick={() => setOpen(false)} />
        <div id="dock-sheet" className="dock-sheet" role="dialog" aria-modal="true" aria-label={t('reserve')}>
          <div className="dock-head">
            <strong>{t('reserve')}</strong>
            <button type="button" className="drawer-close" aria-label={t('close')} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <BookingForm id="reservar-movil" className="in-sheet" />
        </div>
      </div>
    </div>
  );
}
