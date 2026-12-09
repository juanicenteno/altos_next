import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ROOMS } from '@/lib/site';
import Icon from './Icon';
import ReserveLink from './ReserveLink';

// Sin precio: depende de la tarifa del día en el motor de reservas. La tarjeta muestra capacidad, camas y qué incluye.
export default function RoomCard({ room }: { room: (typeof ROOMS)[number] }) {
  const t = useTranslations('rooms');
  const c = useTranslations('common');
  const href = { pathname: '/habitaciones/[slug]', params: { slug: room.slug } } as const;
  const name = t(`items.${room.slug}.name`);
  return (
    <article className="room">
      <Link href={href} className="room-photo" tabIndex={-1} aria-hidden>
        <Image src={room.img} alt={`${name} · ${t(`items.${room.slug}.beds`)}`} fill sizes="(max-width: 1000px) 100vw, 33vw" />
        <span className="room-badge"><Icon name="users" size={18} />{t('upTo', { n: room.guests })}</span>
      </Link>
      <div className="room-body">
        <h3><Link href={href}>{name}</Link></h3>
        <p>{t(`items.${room.slug}.short`)}</p>
        <ul className="room-tags">
          <li><Icon name="bed" />{t(`items.${room.slug}.beds`)}</li>
          <li><Icon name="coffee" />{t('breakfast')}</li>
        </ul>
        <div className="room-actions">
          <Link href={href} className="btn btn-ghost">{c('viewRoom')}</Link>
          <ReserveLink className="btn" guests={room.guests}>{c('reserve')}</ReserveLink>
        </div>
      </div>
    </article>
  );
}
