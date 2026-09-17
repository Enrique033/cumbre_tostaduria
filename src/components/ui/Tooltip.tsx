import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type TooltipSide = 'top' | 'bottom';

interface TooltipProps {
  label: string;
  side?: TooltipSide;
  children: ReactNode;
  className?: string;
}

export function Tooltip({ label, side = 'top', children, className }: TooltipProps) {
  const id = useId();

  return (
    <span
      className={cn('group relative inline-flex', className)}
    >
      <span aria-describedby={id} className="inline-flex">
        {children}
      </span>

      <span
        id={id}
        role="tooltip"
        className={cn(
          'pointer-events-none absolute left-1/2 z-40 -translate-x-1/2',
          'whitespace-nowrap rounded-md bg-text px-2 py-1',
          'font-sans text-caption text-brand-fg',
          'opacity-0 transition-opacity duration-[var(--ease-fast)]',
          'group-hover:opacity-100 group-focus-within:opacity-100',
          side === 'top' && 'bottom-full mb-1.5',
          side === 'bottom' && 'top-full mt-1.5',
        )}
      >
        {label}
      </span>
    </span>
  );
}
