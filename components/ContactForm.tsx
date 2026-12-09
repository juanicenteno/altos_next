'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SITE } from '@/lib/site';
import { useBooking } from './BookingContext';
import DateRangeField from './DateRangeField';

// Web3Forms (https://web3forms.com): POST directo, sin backend. La access key vive en .env.local
// (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) y es pública por diseño.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [datesOpen, setDatesOpen] = useState(false);
  const b = useBooking();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, subject: `Consulta web — ${data.nombre}`, from_name: `${SITE.name} (web)`, ...data }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      form.current?.reset();
      setState('ok');
    } catch {
      setState('error');
    }
  }

  return (
    <form className="cform" ref={form} onSubmit={onSubmit}>
      <h2>{t('title')}</h2>
      {/* honeypot antispam de Web3Forms */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <label><span>{t('name')} <b aria-hidden>*</b></span><input type="text" name="nombre" autoComplete="name" required /></label>
      <label><span>{t('email')} <b aria-hidden>*</b></span><input type="email" name="email" autoComplete="email" required /></label>
      <label className="full"><span>{t('phone')} <b aria-hidden>*</b></span><input type="tel" name="telefono" autoComplete="tel" required /></label>
      {/* fechas (opcionales) con el mismo calendario del buscador; se mandan como check_in / check_out */}
      <DateRangeField id="contacto-fechas" open={datesOpen} onOpenChange={setDatesOpen} label={`${t('checkIn')} – ${t('checkOut')}`} />
      <input type="hidden" name="check_in" value={b.inDate} />
      <input type="hidden" name="check_out" value={b.outDate} />
      <label className="full"><span>{t('message')} <b aria-hidden>*</b></span><textarea name="mensaje" placeholder={t('messagePh')} required /></label>
      <p className="cform-note"><b aria-hidden>*</b> {t('required')}</p>
      <button className="btn btn-lg" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t('sending') : t('send')}</button>
      <div role="status" aria-live="polite" style={{ gridColumn: '1 / -1' }}>
        {state === 'ok' && <p className="cform-status ok">{t('ok')}</p>}
        {state === 'error' && <p className="cform-status err">{t('error')}</p>}
      </div>
    </form>
  );
}
