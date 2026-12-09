import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { NAV, SITE } from '@/lib/site';

export default function Footer() {
  const t = useTranslations('common');
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <span className="footer-logo"><Image src="/img/logo-altos.webp" alt={t('logoAlt')} width={160} height={95} /></span>
          <p className="footer-name">{SITE.name}</p>
          <p>{t('footer.address')}</p>
        </div>
        <nav aria-label={t('footerNav')}><h2>{t('footer.sections')}</h2>{NAV.map((n) => <Link key={n.href} href={n.href}>{t(`nav.${n.key}`)}</Link>)}</nav>
        <div><h2>{t('footer.contact')}</h2>
          <a href={`https://wa.me/${SITE.whatsapp}`}>WhatsApp {SITE.whatsappLabel}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.maps}>{t('footer.maps')}</a>
          <a href={SITE.instagram}>Instagram</a><a href={SITE.facebook}>Facebook</a><a href={SITE.tripadvisor}>{t('footer.tripadvisor')}</a>
        </div>
      </div>
      <div className="footer-copy">
        <p>© {new Date().getFullYear()} {SITE.name}. {t('footer.rights')}</p>
        <p>{t('footer.madeBy')} <a href="https://simplicitysoftware.site" target="_blank" rel="noopener">Simplicity Software</a></p>
      </div>
    </footer>
  );
}
