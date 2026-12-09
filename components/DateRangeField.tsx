'use client';
import { DayPicker } from 'react-day-picker';
import { es, enUS, pt } from 'react-day-picker/locale';
import 'react-day-picker/style.css';
import { useLocale, useTranslations } from 'next-intl';
import { day, iso, useBooking } from './BookingContext';
import PickerShell, { useIsMobile } from './PickerShell';

const LOCALES = { es, en: enUS, pt } as const;

/** "12 dic – 15 dic · 3 noches" (o "Elegí tus fechas") para el campo y la barra */
export function useDatesSummary() {
  const t = useTranslations('booking');
  const locale = useLocale();
  const b = useBooking();
  const short = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
  if (b.inDate && b.outDate) return `${short.format(day(b.inDate))} – ${short.format(day(b.outDate))} · ${t('nights', { count: b.nights })}`;
  if (b.inDate) return `${short.format(day(b.inDate))} – …`;
  return '';
}

export const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 3v3m10-3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" /></svg>
);

type Props = {
  id: string; open: boolean; onOpenChange: (o: boolean) => void;
  /** id del mensaje de error que describe al campo (si hay error) */
  errorId?: string; error?: React.ReactNode;
  /** texto de la etiqueta visible (por defecto "Llegada – Salida") */
  label?: string;
};

// Campo de fechas con calendario de rango (react-day-picker): un clic para la llegada, el siguiente para la salida.
// Sin días pasados; la salida siempre después de la llegada; "Borrar fechas" vuelve a empezar.
// Escritorio y tablet: 2 meses en un popover. Celular: hoja a pantalla completa con los meses uno debajo del otro.
export default function DateRangeField({ id, open, onOpenChange, errorId, error, label }: Props) {
  const t = useTranslations('booking');
  const locale = useLocale() as keyof typeof LOCALES;
  const b = useBooking();
  const mobile = useIsMobile();
  const summary = useDatesSummary();
  const long = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  const today = day(b.today);
  const from = b.inDate ? day(b.inDate) : undefined;
  const to = b.outDate ? day(b.outDate) : undefined;

  function pick(d: Date) {
    const s = iso(d);
    // sin llegada, rango completo o un día anterior/igual a la llegada: ese día pasa a ser la nueva llegada
    if (!b.inDate || b.outDate || s <= b.inDate) { b.setDates(s, ''); return; }
    b.setDates(b.inDate, s);
    if (!mobile) onOpenChange(false);
  }

  const status = from && to
    ? t('rangeChosen', { from: long.format(from), to: long.format(to), nights: t('nights', { count: b.nights }) })
    : from ? t('pickDeparture', { date: long.format(from) }) : t('pickArrival');

  const labelId = `${id}-l`;
  const valueId = `${id}-v`;
  const trigger = (
    <button type="button" id={id} className={`pick-field${error ? ' invalid' : ''}`} data-field="arrival"
      aria-labelledby={`${labelId} ${valueId}`} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined}>
      <CalendarIcon />
      <span id={valueId} className={`pick-value${summary ? '' : ' empty'}`}>{summary || t('chooseDates')}</span>
    </button>
  );

  const footer = (
    <>
      <p className="pick-status" role="status" aria-live="polite">{status}</p>
      <div className="pick-actions">
        <button type="button" className="pick-clear" disabled={!b.inDate} onClick={() => b.setDates('', '')}>{t('clearDates')}</button>
        <button type="button" className="btn btn-sm" onClick={() => onOpenChange(false)}>{t('done')}</button>
      </div>
    </>
  );

  return (
    <div className="book-field book-dates">
      <span className="book-label" id={labelId}>{label ?? t('datesTitle')}</span>
      <PickerShell open={open} onOpenChange={onOpenChange} trigger={trigger} title={t('calendarTitle')} footer={footer} className="dpick" ownFocus>
        <DayPicker
          mode="range"
          locale={LOCALES[locale] ?? es}
          selected={from ? { from, to } : undefined}
          onSelect={(_r, d) => pick(d)}
          disabled={{ before: today }}
          defaultMonth={mobile ? today : from ?? today}
          startMonth={today}
          endMonth={new Date(today.getFullYear() + 2, today.getMonth())}
          numberOfMonths={mobile ? 12 : 2}
          hideNavigation={mobile}
          pagedNavigation
          showOutsideDays={false}
          autoFocus
        />
      </PickerShell>
      {error}
    </div>
  );
}
