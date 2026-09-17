import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

type StepperSize = 'sm' | 'md' | 'lg';

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: StepperSize;
  /** Etiqueta accesible. Por defecto: "Cantidad". */
  label?: string;
  disabled?: boolean;
  className?: string;
}

const sizeMap: Record<StepperSize, { wrap: string; btn: string; value: string }> = {
  sm: { wrap: 'h-8', btn: 'w-8', value: 'w-7 text-body-sm' },
  md: { wrap: 'h-10', btn: 'w-10', value: 'w-9 text-body' },
  lg: { wrap: 'h-12', btn: 'w-12', value: 'w-10 text-body' },
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = Number.POSITIVE_INFINITY,
  size = 'md',
  label = 'Cantidad',
  disabled = false,
  className,
}: QuantityStepperProps) {
  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  const increment = () => {
    if (value < max) onChange(value + 1);
  };

  const atMin = value <= min;
  const atMax = value >= max;
  const { wrap, btn, value: valueCls } = sizeMap[size];

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-surface',
        wrap,
        disabled && 'opacity-60',
        className,
      )}
    >
      <button
        type="button"
        onClick={decrement}
        disabled={disabled || atMin}
        aria-label="Reducir cantidad"
        className={cn(
          'inline-flex h-full items-center justify-center rounded-l-md',
          'text-text transition-colors duration-[var(--ease-fast)]',
          'hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent',
          'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
          btn,
        )}
      >
        <Minus size={size === 'lg' ? 16 : 12} />
      </button>

      <span
        aria-live="polite"
        className={cn(
          'text-center font-sans font-medium text-text tabular-nums',
          valueCls,
        )}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={increment}
        disabled={disabled || atMax}
        aria-label="Aumentar cantidad"
        className={cn(
          'inline-flex h-full items-center justify-center rounded-r-md',
          'text-text transition-colors duration-[var(--ease-fast)]',
          'hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent',
          'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
          btn,
        )}
      >
        <Plus size={size === 'lg' ? 16 : 12} />
      </button>
    </div>
  );
}