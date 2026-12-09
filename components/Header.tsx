'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { NAV, SITE } from '@/lib/site';
import LanguageSwitcher from './LanguageSwitcher';
import BookingBar from './BookingBar';
import ReserveLink from './ReserveLink';

const ICONS: Record<string, string> = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
  rooms: 'M3 18V8m0 6h18v4M21 14V11a3 3 0 00-3-3h-7v6M7 11.5h.01',
  services: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  photos: 'M4 6h3l2-2h6l2 2h3v13H4zM12 17a4 4 0 100-8 4 4 0 000 8z',
  location: 'M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  contact: 'M4 5h16v14H4zM4 6l8 7 8-7',
};

export default function Header() {
  const t = useTranslations('common');
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
  }, [open]);
  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));
  return (
    <>
      <header className="nav">
        <Link href="/" className="nav-logo" aria-label={t('homeLink')}>
          <Image src="/img/logo-altos.webp" alt="" width={100} height={52} priority />
          {/* <span>Altos del Iguazú<small>{t('tagline')}</small></span> */}
        </Link>
        <nav className="nav-links" aria-label={t('mainNav')}>
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>{t(`nav.${n.key}`)}</Link>)}
        </nav>
        <LanguageSwitcher label={t('language')} />
        <ReserveLink className="btn btn-sm nav-book">{t('reserve')}</ReserveLink>
        <button type="button" className="nav-toggle" aria-label={t('menu')} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        </button>
        {/* Segunda fila: resumen de la búsqueda cuando el buscador del hero ya pasó (tablet y escritorio) */}
        <BookingBar />
      </header>

      <div className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="drawer-back" onClick={() => setOpen(false)} />
        <aside id="drawer" className="drawer-panel" role="dialog" aria-modal="true" aria-label={t('menu')}>
          <div className="drawer-top">
            <Link href="/" className="drawer-brand" tabIndex={open ? 0 : -1}>
              <Image src="/img/logo-altos.webp" alt="" width={44} height={44} />
              <span>Altos del Iguazú<small>{t('tagline')}</small></span>
            </Link>
            <button ref={closeBtn} type="button" className="drawer-close" aria-label={t('close')} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <nav aria-label={t('mainNav')}>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} tabIndex={open ? 0 : -1} aria-current={isActive(n.href) ? 'page' : undefined}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ICONS[n.key]} /></svg>
                <span>{t(`nav.${n.key}`)}</span>
                <svg className="go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
              </Link>
            ))}
          </nav>
          <div className="drawer-foot">
            <ReserveLink className="btn btn-lg" tabIndex={open ? 0 : -1} onOpen={() => setOpen(false)}>{t('reserveNow')}</ReserveLink>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="btn btn-lg btn-ghost" tabIndex={open ? 0 : -1}>{t('writeWhatsapp')}</a>
            <p>{t('footer.address')}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
