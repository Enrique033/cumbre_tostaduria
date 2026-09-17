import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

const STORAGE_KEY = 'cumbre.announcement.dismissedAt';
const DISMISS_DAYS = 7;

const MESSAGES = {
  primary: 'Envío gratis desde S/ 120',
  secondary: 'Tostamos martes y viernes en Lima',
} as const;

function isDismissed(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const when = Number(raw);
    if (!Number.isFinite(when)) return false;
    const days = (Date.now() - when) / (1000 * 60 * 60 * 24);
    return days < DISMISS_DAYS;
  } catch {
    return false;
  }
}

export function AnnouncementBar() {
  // Render inicial: invisible hasta comprobar localStorage (evita parpadeo)
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDismissed()) setVisible(true);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignorar */
    }
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de la tienda"
      className="relative overflow-hidden bg-coffee-900 text-gold-soft"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/25 via-transparent to-gold/25" />
      <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-4 px-10 py-2 text-center">
        <p className="font-sans text-caption font-semibold tracking-wide">
          {MESSAGES.primary} · 32 productos en catálogo
        </p>
        <span aria-hidden="true" className="hidden text-gold/60 sm:inline">
          ·
        </span>
        <p className="hidden font-sans text-caption text-white/75 sm:block">
          {MESSAGES.secondary}
        </p>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Cerrar aviso"
        className={cn(
          'absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-sm',
          'text-brand-fg/70 hover:bg-white/10 hover:text-brand-fg',
          'transition-colors duration-[var(--ease-fast)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-fg',
        )}
      >
        <X size={14} />
      </button>
    </div>
  );
}