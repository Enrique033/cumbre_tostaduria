import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

type ModalSize = 'sm' | 'md' | 'lg';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  size?: ModalSize;
  children: ReactNode;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Muestra el botón X en la esquina. */
  showCloseButton?: boolean;
  disableBackdropClose?: boolean;
}

const sizeMap: Record<ModalSize, string> = {
  sm: 'w-full sm:max-w-sm',
  md: 'w-full sm:max-w-md',
  lg: 'w-full sm:max-w-2xl',
};

export function Modal({
  open,
  onClose,
  size = 'md',
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  showCloseButton = true,
  disableBackdropClose = false,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap({ active: open, containerRef: panelRef });
  useLockBodyScroll(open);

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
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabelledBy ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onMouseDown={(e) => {
        if (disableBackdropClose) return;
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/40 animate-fade-in"
      />

      <div
        ref={panelRef}
        className={cn(
          'relative max-h-[92vh] overflow-hidden bg-surface shadow-lg',
          'rounded-t-lg sm:rounded-lg',
          sizeMap[size],
          'animate-scale-in',
        )}
      >
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className={cn(
              'absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md',
              'bg-surface/80 text-text backdrop-blur-sm',
              'transition-colors hover:bg-surface-2',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            )}
          >
            <X size={16} />
          </button>
        )}

        {children}
      </div>
    </div>,
    document.body,
  );
}