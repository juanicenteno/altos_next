'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Lightbox from 'yet-another-react-lightbox';
import Download from 'yet-another-react-lightbox/plugins/download';
import Share from 'yet-another-react-lightbox/plugins/share';
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow';
import 'yet-another-react-lightbox/styles.css';

export type GalleryImage = { src: string; alt: string; category?: string };

// Mismo patrón que la galería de Ayres: filtros por categoría, grilla con "ver más" y
// yet-another-react-lightbox (descargar, compartir, presentación). Sin filtros se usa en las fichas de habitación.
export default function Gallery({ images, categories, pageSize = 12 }: { images: GalleryImage[]; categories?: { key: string; label: string }[]; pageSize?: number }) {
  const t = useTranslations('gallery');
  const [active, setActive] = useState('all');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(pageSize);

  const filtered = images.filter((i) => active === 'all' || i.category === active);
  useEffect(() => setVisible(pageSize), [active, pageSize]);
  const shown = filtered.slice(0, visible);

  return (
    <div className="gal">
      {categories && (
        <nav className="gal-filters" aria-label={t('filterLabel')}>
          {categories.map((c) => (
            <button key={c.key} onClick={() => setActive(c.key)} className={active === c.key ? 'active' : ''} aria-pressed={active === c.key}>{c.label}</button>
          ))}
        </nav>
      )}

      <ul className="gal-grid">
        {shown.map((img, i) => (
          <li key={img.src}>
            <button onClick={() => { setIndex(i); setOpen(true); }} aria-label={img.alt}>
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 700px) 50vw, (max-width: 1240px) 33vw, 400px" />
              <span className="gal-zoom" aria-hidden>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {filtered.length > visible && (
        <p className="gal-more"><button className="btn btn-ghost btn-lg" onClick={() => setVisible((v) => Math.min(v + pageSize, filtered.length))}>{t('more')}</button></p>
      )}

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={filtered.map((i) => ({ src: i.src, alt: i.alt }))}
          plugins={[Download, Share, Slideshow]}
          labels={{ Previous: t('lightbox.previous'), Next: t('lightbox.next'), Close: t('lightbox.close'), Download: t('lightbox.download'), Share: t('lightbox.share'), Play: t('lightbox.play'), Pause: t('lightbox.pause') }}
        />
      )}
    </div>
  );
}
