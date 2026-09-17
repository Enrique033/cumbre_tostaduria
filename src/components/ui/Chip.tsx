import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selección visual. */
  selected?: boolean;
  /** Muestra el botón de cierre. */
  onRemove?: () => void;
  /** Icono opcional a la izquierda. */
  icon?: ReactNode;
  children: ReactNode;
}

const baseClasses = [
  'inline-flex items-center gap-1.5',
  'h-8 px-3 rounded-full',
  'font-sans text-body-sm font-medium',
  'border',
  'transition-colors duration-[var(--ease-fast)]',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  'disabled:cursor-not-allowed disabled:opacity-50',
].join(' ');

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, onRemove, icon, className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cn(
        baseClasses,
        selected
          ? 'bg-brand text-brand-fg border-brand'
          : 'bg-surface text-text border-border hover:border-border-2',
        className,
      )}
      {...rest}
    >
      {icon}
      <span>{children}</span>
      {onRemove && (
        <span
          role="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="-mr-1 ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/10"
        >
          <X size={12} strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
});