import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

type DrawerSide = 'left' | 'right';
type DrawerWidth = 'default' | 'wide' | 'full';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: DrawerSide;
  width?: DrawerWidth;
  children: ReactNode;
  /** Etiqueta accesible obligatoria. */
  'aria-label': string;
  /** id del elemento que titula el drawer, si existe. */
  'aria-labelledby'?: string;
  /** Deshabilita el cierre al hacer click en el backdrop. */
  disableBackdropClose?: boolean;
}

const widthMap: Record<DrawerWidth, string> = {
  default: 'w-full sm:max-w-md',
  wide: 'w-full sm:max-w-lg',
  full: 'w-full',
};

export function Drawer({
  open,
  onClose,
  side = 'right',
  width = 'default',
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  disableBackdropClose = false,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap({ active: open, containerRef: panelRef });
  useLockBodyScroll(open);

  // ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabelledBy ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onMouseDown={(e) => {
        if (disableBackdropClose) return;
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 bg-black/40 animate-fade-in',
        )}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={cn(
          'relative flex h-full flex-col bg-bg shadow-lg',
          widthMap[width],
          side === 'right' ? 'ml-auto animate-slide-in-right' : 'mr-auto',
          side === 'left' && 'animate-fade-in',
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}