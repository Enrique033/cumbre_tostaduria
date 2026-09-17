import { useRef, useState } from 'react';
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useFilters } from '@/hooks/useFilters';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import type { SortOption } from '@/types/product';

const OPTIONS: { value: SortOption; label: string; hint: string }[] = [
  { value: 'relevance', label: 'Relevancia', hint: 'Orden destacado de la tienda' },
  { value: 'price-asc', label: 'Precio: menor a mayor', hint: 'Los más accesibles primero' },
  { value: 'price-desc', label: 'Precio: mayor a menor', hint: 'Los premium primero' },
  { value: 'newest', label: 'Más recientes', hint: 'Novedades del catálogo' },
  { value: 'bestseller', label: 'Más vendidos', hint: 'Los favoritos de la casa' },
  { value: 'rating', label: 'Mejor valorados', hint: 'Con mejor calificación' },
];

interface SortSelectProps {
  className?: string;
}

/**
 * Selector de ordenamiento con el diseño de la web: botón tipo pill
 * con menú propio (no el <select> nativo del navegador).
 */
export function SortSelect({ className }: SortSelectProps) {
  const { filters, setSort } = useFilters();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(rootRef, () => setOpen(false), open);

  const current =
    OPTIONS.find((opt) => opt.value === filters.sort) ?? OPTIONS[0]!;

  const choose = (value: SortOption) => {
    setSort(value);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        role="combobox"
        aria-label="Ordenar productos por"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="sort-options"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className={cn(
          'inline-flex h-10 max-w-full items-center gap-2 rounded-full border px-3.5',
          'bg-surface font-sans text-body-sm text-text',
          'transition-colors duration-[var(--ease-fast)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          open
            ? 'border-brand ring-2 ring-brand/20'
            : 'border-border hover:border-brand/60 hover:bg-surface-2/60',
        )}
      >
        <ArrowUpDown size={14} aria-hidden="true" className="shrink-0 text-brand" />
        <span className="truncate font-medium">{current.label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={cn(
            'shrink-0 text-muted transition-transform duration-[var(--ease-fast)]',
            open && 'rotate-180 text-brand',
          )}
        />
      </button>

      {open && (
        <div
          id="sort-options"
          role="listbox"
          aria-label="Ordenar productos por"
          className={cn(
            'absolute right-0 z-30 mt-2 w-64 origin-top-right',
            'rounded-xl border border-border bg-surface p-1.5 shadow-lg',
            'animate-fade-in',
          )}
        >
          {OPTIONS.map((opt) => {
            const selected = opt.value === filters.sort;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => choose(opt.value)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left',
                  'transition-colors duration-[var(--ease-fast)]',
                  'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent',
                  selected ? 'bg-brand/10' : 'hover:bg-surface-2',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2',
                    selected ? 'border-brand' : 'border-border-2',
                  )}
                >
                  {selected && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      'block font-sans text-body-sm',
                      selected ? 'font-semibold text-brand' : 'text-text',
                    )}
                  >
                    {opt.label}
                  </span>
                  <span className="block truncate font-sans text-caption text-muted">
                    {opt.hint}
                  </span>
                </span>
                {selected && (
                  <Check size={15} aria-hidden="true" className="shrink-0 text-brand" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}