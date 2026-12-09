import { useTranslations } from 'next-intl';
import { FAQ_KEYS } from '@/lib/site';

export default function Faq() {
  const t = useTranslations('faq');
  return <div className="faq-list">{FAQ_KEYS.map((k) => <details key={k}><summary>{t(`${k}.q`)}</summary><p>{t(`${k}.a`)}</p></details>)}</div>;
}
