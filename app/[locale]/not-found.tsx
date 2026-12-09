import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <section className="section reserve" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
      <h1>{t('title')}</h1>
      <p className="lead-dark">{t('text')}</p>
      <p style={{ marginTop: '1.5rem' }}><Link href="/" className="btn btn-lg">{t('back')}</Link></p>
    </section>
  );
}
