'use client';
import { useSyncExternalStore } from 'react';
import * as Popover from '@radix-ui/react-popover';
import * as Dialog from '@radix-ui/react-dialog';
import { useTranslations } from 'next-intl';

const MOBILE = '(max-width: 767px)';
const subscribe = (cb: () => void) => { const m = window.matchMedia(MOBILE); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
/** true en celular (<768px). En el servidor asume tablet/escritorio. */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE).matches, () => false);
}

type Props = {
  open: boolean; onOpenChange: (o: boolean) => void;
  /** el botón que abre (se usa con asChild: recibe aria-expanded, aria-controls y el foco al cerrar) */
  trigger: React.ReactElement;
  title: string;
  footer?: React.ReactNode;
  className?: string;
  /** no mover el foco al primer botón al abrir (el contenido enfoca lo suyo, ej. el día elegido del calendario) */
  ownFocus?: boolean;
  children: React.ReactNode;
};

// Contenedor de los selectores (fechas y huéspedes):
// - tablet y escritorio: popover debajo del campo (Radix: Escape y clic afuera cierran, el foco vuelve al campo)
// - celular: hoja a pantalla completa desde abajo, con título, contenido con scroll y pie fijo
export default function PickerShell({ open, onOpenChange, trigger, title, footer, className = '', ownFocus, children }: Props) {
  const mobile = useIsMobile();
  const c = useTranslations('common');
  const autoFocus = ownFocus ? { onOpenAutoFocus: (e: Event) => e.preventDefault() } : {};

  if (mobile) {
    return (
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="psheet-back" />
          <Dialog.Content className={`psheet ${className}`} aria-describedby={undefined} {...autoFocus}>
            <div className="psheet-head">
              <Dialog.Title className="psheet-title">{title}</Dialog.Title>
              <Dialog.Close className="drawer-close" aria-label={c('close')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
              </Dialog.Close>
            </div>
            <div className="psheet-body">{children}</div>
            {footer && <div className="pick-foot">{footer}</div>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    );
  }

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className={`ppop ${className}`} aria-label={title} align="start" side="bottom" sideOffset={8} collisionPadding={12} {...autoFocus}>
          {children}
          {footer && <div className="pick-foot">{footer}</div>}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
