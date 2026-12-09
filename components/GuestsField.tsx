'use client';
import { useTranslations } from 'next-intl';
import { useBooking } from './BookingContext';
import PickerShell from './PickerShell';
import { KID_MAX_AGE, MAX_KIDS, ageAllowed, canAddAdult, canAddKid, type Ages } from '@/lib/guests';

/** "2 adultos" o "2 adultos · 1 niño" (sin edades) para el campo y la barra */
export function useGuestsSummary() {
  const t = useTranslations('booking');
  const { adults, childAges } = useBooking();
  const a = t('adults', { count: adults });
  return childAges.length ? `${a} · ${t('kids', { count: childAges.length })}` : a;
}

export const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M16 20v-1.5a4 4 0 00-4-4H8a4 4 0 00-4 4V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a4 4 0 00-3-3.85M15.5 4.15a3.5 3.5 0 010 6.7" /></svg>
);

type Props = {
  id: string; open: boolean; onOpenChange: (o: boolean) => void;
  /** marcar las edades que faltan (se intentó buscar sin completarlas) */
  showAgeErrors?: boolean;
  errorId?: string; error?: React.ReactNode;
};

// Campo de huéspedes: adultos (mín. 1) y niños (máx. 2) con − y +, y la edad de cada niño (obligatoria, 0 a 15).
// Límites del motor (lib/guests.ts): hasta 4 personas por habitación; los bebés de 0 a 2 años no cuentan (máx. 1).
export default function GuestsField({ id, open, onOpenChange, showAgeErrors, errorId, error }: Props) {
  const t = useTranslations('booking');
  const b = useBooking();
  const summary = useGuestsSummary();
  const { adults, childAges: ages } = b;

  const addAdult = canAddAdult(adults, ages);
  const addKid = canAddKid(adults, ages);
  const limit = ages.length >= MAX_KIDS && !addAdult ? t('maxGuests') : ages.length >= MAX_KIDS ? t('maxKids') : !addAdult || !addKid ? t('maxGuests') : null;

  const setAge = (i: number, v: string) => b.setChildAges(ages.map((a, j) => (j === i ? (v === '' ? null : Number(v)) : a)) as Ages);

  const stepper = (key: 'adults' | 'kids', n: number, min: number, canAdd: boolean, onMinus: () => void, onPlus: () => void) => (
    <div className="gpick-row">
      <div className="gpick-name" id={`${id}-${key}`}>
        <strong>{t(key === 'adults' ? 'adultsLabel' : 'kidsLabel')}</strong>
        <span>{t(key === 'adults' ? 'adultsHint' : 'kidsHint')}</span>
      </div>
      <div className="gpick-step" role="group" aria-labelledby={`${id}-${key}`}>
        <button type="button" aria-label={t(key === 'adults' ? 'removeAdult' : 'removeKid')} aria-disabled={n <= min}
          onClick={() => { if (n > min) onMinus(); }}>−</button>
        <output aria-live="polite" aria-atomic>{n}</output>
        <button type="button" aria-label={t(key === 'adults' ? 'addAdult' : 'addKid')} aria-disabled={!canAdd}
          onClick={() => { if (canAdd) onPlus(); }}>+</button>
      </div>
    </div>
  );

  const labelId = `${id}-l`;
  const valueId = `${id}-v`;
  const trigger = (
    <button type="button" id={id} className={`pick-field${error ? ' invalid' : ''}`} data-field="guests"
      aria-labelledby={`${labelId} ${valueId}`} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined}>
      <UsersIcon />
      <span id={valueId} className="pick-value">{summary}</span>
    </button>
  );

  return (
    <div className="book-field book-guests">
      <span className="book-label" id={labelId}>{t('guestsTitle')}</span>
      <PickerShell open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) b.setGuestNotice(null); }} trigger={trigger} title={t('guestsTitle')}
        className="gpick" footer={<div className="pick-actions"><button type="button" className="btn btn-sm" onClick={() => onOpenChange(false)}>{t('done')}</button></div>}>
        {b.guestNotice && <p className="gpick-notice" role="alert">{b.guestNotice}</p>}
        {stepper('adults', adults, 1, addAdult, () => b.setAdults(adults - 1), () => b.setAdults(adults + 1))}
        {stepper('kids', ages.length, 0, addKid, () => b.setChildAges(ages.slice(0, -1)), () => b.setChildAges([...ages, null]))}
        {ages.length > 0 && (
          <div className="gpick-ages">
            {ages.map((a, i) => {
              const err = showAgeErrors && a === null;
              return (
                // etiqueta explícita (htmlFor + aria-labelledby): con el <label> envolvente el nombre accesible
                // terminaba mezclando el valor elegido ("Elegir") y el mensaje de error
                <div key={i} className="gpick-age">
                  <label htmlFor={`${id}-age-${i}`} id={`${id}-age-${i}-l`}>{t('childAge', { n: i + 1 })}</label>
                  <select id={`${id}-age-${i}`} aria-labelledby={`${id}-age-${i}-l`}
                    value={a ?? ''} onChange={(e) => setAge(i, e.target.value)} aria-invalid={err || undefined}
                    aria-describedby={`${id}-agehint${err ? ` ${id}-ageerr-${i}` : ''}`}>
                    <option value="" disabled>{t('choose')}</option>
                    {Array.from({ length: KID_MAX_AGE + 1 }, (_, age) => (
                      <option key={age} value={age} disabled={!ageAllowed(adults, ages, i, age)}>{t('ageOpt', { count: age })}</option>
                    ))}
                  </select>
                  {err && <span className="gpick-err" id={`${id}-ageerr-${i}`}>{t('errAge')}</span>}
                </div>
              );
            })}
            <p className="gpick-hint" id={`${id}-agehint`}>{t('ageAtTrip')}</p>
          </div>
        )}
        <p className="gpick-limit" role="status">{limit}</p>
        <p className="gpick-note">{t('babyNote')}</p>
      </PickerShell>
      {error}
    </div>
  );
}
