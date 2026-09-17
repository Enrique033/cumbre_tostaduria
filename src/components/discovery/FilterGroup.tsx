import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface FilterGroupProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Contador opcional para mostrar junto al título (ej. "2"). */
  count?: number;
  className?: string;
}

/**
 * Grupo colapsable del panel de filtros con el diseño de la web:
 * botón propio (no <details> nativo), chevron animado y apertura
 * con transición de altura.
 */
export function FilterGroup({
  title,
  children,
  defaultOpen = true,
  count,
  className,
}: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `filter-group-${title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}`;

  return (
    <div className={cn('border-b border-border last:border-b-0', className)}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'flex w-full items-center justify-between gap-3 py-3.5 text-left',
            'rounded-sm font-sans text-body-sm font-semibold text-text',
            'transition-colors duration-[var(--ease-fast)] hover:text-brand',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          )}
        >
          <span className="inline-flex items-center gap-2">
            {title}
            {typeof count === 'number' && count > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 font-sans text-[10px] font-semibold text-brand-fg tabular-nums">
                {count}
              </span>
            )}
          </span>

          <span
            aria-hidden="true"
            className={cn(
              'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
              'bg-surface-2 text-muted transition-colors duration-[var(--ease-fast)]',
              open && 'bg-brand/10 text-brand',
            )}
          >
            <ChevronDown
              size={14}
              className={cn(
                'transition-transform duration-[var(--ease-base)]',
                open && 'rotate-180',
              )}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-[var(--ease-base)]',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-5 pt-0.5">{children}</div>
        </div>
      </div>
    </div>
  );
}