'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import Flag from './Flag';

const LABELS: Record<string, { short: string; full: string }> = {
  es: { short: 'ES', full: 'Español' }, en: { short: 'EN', full: 'English' }, pt: { short: 'PT', full: 'Português' },
};

// Desplegable con bandera + sigla. Mantiene la misma página al cambiar de idioma (incluida la habitación abierta).
export default function LanguageSwitcher({ label }: { label: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : undefined;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', down); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
  }, [open]);

  return (
    <div className="lang" ref={box}>
      <button type="button" className="lang-btn" aria-expanded={open} aria-haspopup="true" aria-label={`${label}: ${LABELS[locale].full}`} onClick={() => setOpen(!open)}>
        <Flag code={locale} /><span>{LABELS[locale].short}</span>
        <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="lang-menu">
          {routing.locales.map((l) => (
            <li key={l}>
              <Link
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={(slug ? { pathname, params: { slug } } : pathname) as any}
                locale={l} lang={l} hrefLang={l}
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => setOpen(false)}
              ><Flag code={l} /><b>{LABELS[l].short}</b><span>{LABELS[l].full}</span></Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
