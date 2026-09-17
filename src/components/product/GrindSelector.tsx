import { cn } from '@/lib/cn';
import type { Grind, ProductVariant } from '@/types/product';

const GRIND_LABELS: Record<Grind, string> = {
  grano: 'Grano entero',
  v60: 'V60',
  prensa: 'Prensa francesa',
  espresso: 'Espresso',
  moka: 'Moka',
};

const RECOMMENDED: Grind = 'v60';

interface GrindSelectorProps {
  variants: ProductVariant[];
  selectedId: string;
  /** Peso actualmente seleccionado. Filtra las variantes disponibles. */
  currentWeight?: number;
  onChange: (variantId: string) => void;
  className?: string;
}

export function GrindSelector({
  variants,
  selectedId,
  currentWeight,
  onChange,
  className,
}: GrindSelectorProps) {
  const pool = currentWeight
    ? variants.filter((v) => v.weight === currentWeight)
    : variants;

  const withGrind = pool.filter((v) => v.grind !== undefined);
  if (withGrind.length <= 1) return null;

  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <p className="font-sans text-caption uppercase tracking-wide text-muted">
          Molienda
        </p>
        <p className="font-sans text-caption text-muted">
          Recomendado: <span className="text-text">{GRIND_LABELS[RECOMMENDED]}</span>
        </p>
      </div>

      <div role="radiogroup" aria-label="Molienda" className="flex flex-wrap gap-2">
        {withGrind.map((v) => {
          const isSelected = v.id === selectedId;
          const isRecommended = v.grind === RECOMMENDED;
          const out = v.stock === 0;

          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={out}
              onClick={() => onChange(v.id)}
              className={cn(
                'relative inline-flex h-9 items-center rounded-md border px-3',
                'font-sans text-body-sm font-medium',
                'transition-colors duration-[var(--ease-fast)]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isSelected
                  ? 'border-brand bg-brand text-brand-fg'
                  : 'border-border bg-surface text-text hover:border-border-2',
                out && 'cursor-not-allowed opacity-40 hover:border-border',
              )}
            >
              {GRIND_LABELS[v.grind!]}

              {isRecommended && !isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}