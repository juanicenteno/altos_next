'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { type PanelField, useBooking } from './BookingContext';
import DateRangeField from './DateRangeField';
import GuestsField from './GuestsField';

type Picker = 'dates' | 'guests' | null;

// Buscador: manda al huésped al motor de PxSol con sus datos cargados, a ver precios y disponibilidad.
// El estado es compartido (BookingContext): hero, panel de la barra, hoja del celular y /reservar muestran lo mismo.
// Sin fechas (o sin la edad de algún niño) no busca: abre el selector que falta y muestra un mensaje propio debajo.
// autoOpen: el panel lo usa para abrir directo el calendario, los huéspedes o enfocar el código.
export default function BookingForm({ id = 'reservar', className = '', autoOpen }: { id?: string; className?: string; autoOpen?: PanelField }) {
  const t = useTranslations('booking');
  const b = useBooking();
  const [picker, setPicker] = useState<Picker>(null);
  const [tried, setTried] = useState(false);
  const promo = useRef<HTMLInputElement>(null);

  // se abre después del primer render para que el panel termine de montar (y de mover el foco) antes
  useEffect(() => {
    if (autoOpen === 'arrival') setPicker('dates');
    else if (autoOpen === 'guests') setPicker('guests');
    else if (autoOpen === 'promo') promo.current?.focus();
  }, [autoOpen]);

  // el error se muestra solo después de intentar buscar, y desaparece en cuanto se completa lo que faltaba
  const error = tried ? b.missing : null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (b.missing === 'ages') { setPicker('guests'); return; }
    if (b.missing) { setPicker('dates'); return; }
    b.go();
  }

  const msg = (key: string, text: string) => <span className="book-err" id={`${id}-err-${key}`} role="alert">{text}</span>;

  return (
    <form id={id} className={`book ${className}`} onSubmit={submit} noValidate>
      <DateRangeField id={`${id}-dates`} open={picker === 'dates'} onOpenChange={(o) => setPicker(o ? 'dates' : null)}
        errorId={`${id}-err-dates`}
        error={(error === 'arrival' || error === 'departure') && msg('dates', t(error === 'arrival' ? 'errArrival' : 'errDeparture'))} />
      <GuestsField id={`${id}-guests`} open={picker === 'guests'} onOpenChange={(o) => setPicker(o ? 'guests' : null)}
        showAgeErrors={tried} errorId={`${id}-err-guests`} error={error === 'ages' && msg('guests', t('errAge'))} />
      <button type="submit" className="btn btn-lg">{t('submit')}</button>
      <label className="book-promo">{t('promo')}
        <input ref={promo} type="text" data-field="promo" value={b.promo} onChange={(e) => b.setPromo(e.target.value)} />
      </label>
      <p className="book-note">{t('note')}</p>
    </form>
  );
}
