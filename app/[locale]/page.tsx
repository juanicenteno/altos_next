import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import HeroBooking from '@/components/HeroBooking';
import ReserveLink from '@/components/ReserveLink';
import RoomCard from '@/components/RoomCard';
import Faq from '@/components/Faq';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pageMeta } from '@/lib/meta';
import { hotelLd } from '@/lib/jsonld';
import JsonLd from '@/components/JsonLd';
import { SITE, ROOMS, FACT_KEYS, INCLUDE_KEYS, HOME_PHOTOS } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'home', '/');
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const c = await getTranslations('common');
  const s = await getTranslations('services.items');
  const g = await getTranslations('gallery.alt');

  const jsonLd = await hotelLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero">
        <Image className="hero-img" src="/img/3.webp" alt={t('heroAlt')} fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-in">
          <p className="hero-tag">{t('tag')}</p>
          <h1>{t('title')}</h1>
          <p className="hero-lead">{t('lead')}</p>
          <div className="hero-actions">
            {/* En tablet y escritorio el formulario de abajo cumple esta función: solo se ve en celular */}
            <ReserveLink className="btn btn-lg hero-reserve">{c('reserveNow')}</ReserveLink>
            <Link href="/habitaciones" className="btn btn-lg btn-light hero-rooms">{c('viewRooms')}</Link>
          </div>
        </div>
        <HeroBooking />
      </section>

      <section className="facts" aria-label={t('factsLabel')}>
        {FACT_KEYS.map((k) => <div key={k}><strong>{t(`facts.${k}.big`)}</strong><span>{t(`facts.${k}.text`)}</span></div>)}
      </section>

      <section className="section">
        <div className="section-head"><h2>{t('roomsTitle')}</h2><p>{t('roomsText')}</p></div>
        <div className="rooms">{ROOMS.map((r) => <RoomCard key={r.slug} room={r} />)}</div>
      </section>

      <section className="includes">
        <div className="includes-in">
          <div className="section-head">
            <h2>{t('includesTitle')}</h2>
            <p>{t('includesText')}</p>
            <Link href="/servicios" className="btn btn-light">{t('allServices')}</Link>
          </div>
          <ul>{INCLUDE_KEYS.map((k) => <li key={k}><h3>{s(`${k}.t`)}</h3><p>{s(`${k}.d`)}</p></li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>{t('photosTitle')}</h2><p>{t('photosText')}</p></div>
        <ul className="mosaic">
          {HOME_PHOTOS.map((n, i) => (
            <li key={n} className={`m${i + 1}`}><Image src={`/img/${n}.webp`} alt={g(String(n))} fill sizes="(max-width: 700px) 50vw, 33vw" /></li>
          ))}
        </ul>
        <p className="center"><Link href="/galeria" className="btn btn-ghost btn-lg">{t('allPhotos')}</Link></p>
      </section>

      <section className="section split">
        <div className="section-head">
          <h2>{t('locationTitle')}</h2>
          <p>{t('locationText')}</p>
          <Link href="/como-llegar" className="btn btn-lg">{t('locationBtn')}</Link>
        </div>
        <div className="wa-card">
          <h3>{t('doubtTitle')}</h3>
          <p>{t('doubtText')}</p>
          <a className="btn btn-dark btn-lg" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">{c('writeWhatsapp')}</a>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 'clamp(4rem, 8vw, 6rem)' }}>
        <div className="section-head"><h2>{t('faqTitle')}</h2></div>
        <Faq />
      </section>
    </>
  );
}
