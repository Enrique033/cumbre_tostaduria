import { Check, Truck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CONFIG } from '@/lib/config';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/app/providers/CartProvider';

export function FreeShippingProgress() {
  const { totals } = useCart();
  const threshold = CONFIG.freeShippingThreshold;
  const remaining = totals.freeShippingRemaining;

  // Envío gratis ya alcanzado
  if (remaining <= 0) {
    return (
      <div
        role="status"
        className={cn(
          'flex items-center gap-2 rounded-md px-3 py-2',
          'bg-success/10 text-success',
        )}
      >
        <Check size={16} aria-hidden="true" />
        <p className="font-sans text-body-sm font-medium">
          Tienes envío gratis
        </p>
      </div>
    );
  }

  const progress = Math.min(
    100,
    Math.round((totals.subtotal / threshold) * 100),
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-text">
        <Truck size={16} aria-hidden="true" className="shrink-0" />
        <p className="font-sans text-body-sm">
          Te faltan{' '}
          <span className="font-semibold tabular-nums">
            {formatPrice(remaining)}
          </span>{' '}
          para envío gratis
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso hacia envío gratis"
        className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-[var(--ease-base)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}