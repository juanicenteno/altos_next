'use client';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { countedPax } from '@/lib/guests';
import { useBooking } from './BookingContext';

// "Reservar": abre el panel con el buscador y el calendario de llegada.
// Sigue siendo un link a /reservar: funciona sin JavaScript, en pestaña nueva (Ctrl/Cmd/clic del medio) y para buscadores.
// guests (desde una habitación): si el huésped todavía no eligió huéspedes, precarga esa capacidad como adultos.
// Si ya eligió y son más de los que entran en la habitación, abre el selector de huéspedes con el aviso.
type Props = { className?: string; children: React.ReactNode; tabIndex?: number; guests?: number; onOpen?: () => void };
export default function ReserveLink({ className, children, tabIndex, guests, onOpen }: Props) {
  const t = useTranslations('booking');
  const b = useBooking();
  return (
    <Link href="/reservar" className={className} tabIndex={tabIndex} onClick={(e) => {
      const over = Boolean(guests && b.guestsChosen && countedPax(b.adults, b.childAges) > guests);
      if (guests) b.presetAdults(guests);
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      onOpen?.();
      if (over) b.setGuestNotice(t('roomFor', { count: guests! }));
      if (b.openPanel(over ? 'guests' : 'arrival')) e.preventDefault();
    }}>{children}</Link>
  );
}
