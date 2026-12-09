'use client';
import { useEffect, useRef } from 'react';
import { useBooking } from './BookingContext';
import BookingForm from './BookingForm';

// Alto del header: sale de la variable CSS --header-h (única fuente; ver globals.css).
const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;

// Buscador del hero. Avisa (IntersectionObserver, sin listener de scroll) cuando quedó arriba, fuera de pantalla,
// para que aparezca la fila de resumen bajo el header.
export default function HeroBooking() {
  const ref = useRef<HTMLDivElement>(null);
  const { setHeroOut } = useBooking();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const h = headerH();
    const io = new IntersectionObserver(
      // en celular el buscador del hero está oculto (alto 0): ahí nunca hay barra
      ([e]) => setHeroOut(!e.isIntersecting && e.boundingClientRect.height > 0 && e.boundingClientRect.top < h),
      { rootMargin: `-${h}px 0px 0px 0px`, threshold: 0 },
    );
    io.observe(el);
    return () => { io.disconnect(); setHeroOut(false); };
  }, [setHeroOut]);
  return <div ref={ref} className="hero-book"><BookingForm /></div>;
}
