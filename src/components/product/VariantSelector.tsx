import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import type { ProductVariant } from '@/types/product';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedId: string;
  onChange: (variantId: string) => void;
  className?: string;
}

export function VariantSelector({
  variants,
  selectedId,
  onChange,
  className,
}: VariantSelectorProps) {
  // Agrupa por peso: la primera variante de cada peso define el label
  const byWeight = new Map<number, ProductVariant>();
  for (const v of variants) {
    if (v.weight === undefined) continue;
    if (!byWeight.has(v.weight)) byWeight.set(v.weight, v);
  }

  const weights = Array.from(byWeight.values()).sort(
    (a, b) => (a.weight ?? 0) - (b.weight ?? 0),
  );

  if (weights.length <= 1) return null;

  // Peso actual = peso de la variante seleccionada
  const current = variants.find((v) => v.id === selectedId);
  const currentWeight = current?.weight;

  return (
    <div className={className}>
      <p className="mb-2 font-sans text-caption uppercase tracking-wide text-muted">
        Presentación
      </p>

      <div role="radiogroup" aria-label="Presentación" className="flex flex-wrap gap-2">
        {weights.map((w) => {
          const isSelected = currentWeight === w.weight;
          // Stock agregado entre todas las moliendas del mismo peso
          const totalStock = variants
            .filter((v) => v.weight === w.weight)
            .reduce((sum, v) => sum + v.stock, 0);
          const isSoldOut = totalStock === 0;

          return (
            <button
              key={w.weight}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isSoldOut}
              onClick={() => {
                // Cambia a la primera variante del peso con stock
                const next =
                  variants.find((v) => v.weight === w.weight && v.stock > 0) ??
                  variants.find((v) => v.weight === w.weight);
                if (next) onChange(next.id);
              }}
              className={cn(
                'inline-flex h-11 min-w-24 flex-col items-start justify-center rounded-md border px-3',
                'transition-colors duration-[var(--ease-fast)]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isSelected
                  ? 'border-brand bg-brand text-brand-fg'
                  : 'border-border bg-surface text-text hover:border-border-2',
                isSoldOut && 'cursor-not-allowed opacity-40 hover:border-border',
              )}
            >
              <span className="font-sans text-body-sm font-medium">
                {w.weight === 1000 ? '1 kg' : `${w.weight} g`}
              </span>
              <span
                className={cn(
                  'font-sans text-caption tabular-nums',
                  isSelected ? 'text-brand-fg/80' : 'text-muted',
                )}
              >
                {formatPrice(w.price)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}