import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useFilters } from '@/hooks/useFilters';
import { formatPrice } from '@/lib/format';
import { CONFIG } from '@/lib/config';
import { categories } from '@/data/categories';
import type { Process, Roast } from '@/types/product';

const PROCESS_LABELS: Record<Process, string> = {
  lavado: 'Lavado',
  natural: 'Natural',
  honey: 'Honey',
  anaerobico: 'Anaeróbico',
};

const ROAST_LABELS: Record<Roast, string> = {
  claro: 'Claro',
  medio: 'Medio',
  oscuro: 'Oscuro',
};

export function ActiveFilterChips() {
  const { filters, setFilters, clearFilters } = useFilters();

  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.q) {
    chips.push({
      key: 'q',
      label: `«${filters.q}»`,
      onRemove: () => setFilters({ ...filters, q: '' }),
    });
  }

  for (const id of filters.categories) {
    const cat = categories.find((c) => c.id === id);
    if (!cat) continue;
    chips.push({
      key: `cat-${id}`,
      label: cat.name,
      onRemove: () =>
        setFilters({
          ...filters,
          categories: filters.categories.filter((c) => c !== id),
        }),
    });
  }

  for (const region of filters.regions) {
    chips.push({
      key: `region-${region}`,
      label: region,
      onRemove: () =>
        setFilters({
          ...filters,
          regions: filters.regions.filter((r) => r !== region),
        }),
    });
  }

  for (const process of filters.processes) {
    chips.push({
      key: `process-${process}`,
      label: PROCESS_LABELS[process],
      onRemove: () =>
        setFilters({
          ...filters,
          processes: filters.processes.filter((p) => p !== process),
        }),
    });
  }

  for (const roast of filters.roasts) {
    chips.push({
      key: `roast-${roast}`,
      label: ROAST_LABELS[roast],
      onRemove: () =>
        setFilters({
          ...filters,
          roasts: filters.roasts.filter((r) => r !== roast),
        }),
    });
  }

  if (
    filters.priceMin > CONFIG.priceRange.min ||
    filters.priceMax < CONFIG.priceRange.max
  ) {
    chips.push({
      key: 'price',
      label: `${formatPrice(filters.priceMin)} – ${formatPrice(filters.priceMax)}`,
      onRemove: () =>
        setFilters({
          ...filters,
          priceMin: CONFIG.priceRange.min,
          priceMax: CONFIG.priceRange.max,
        }),
    });
  }

  if (filters.inStockOnly) {
    chips.push({
      key: 'stock',
      label: 'Solo con stock',
      onRemove: () => setFilters({ ...filters, inStockOnly: false }),
    });
  }

  if (filters.minRating > 0) {
    chips.push({
      key: 'rating',
      label: `${filters.minRating}+ estrellas`,
      onRemove: () => setFilters({ ...filters, minRating: 0 }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Filtros activos"
      className="flex flex-wrap items-center gap-2"
    >
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          aria-label={`Quitar filtro: ${chip.label}`}
          className={cn(
            'inline-flex h-7 items-center gap-1.5 rounded-full',
            'bg-brand text-brand-fg px-2.5',
            'font-sans text-caption font-medium',
            'transition-opacity duration-[var(--ease-fast)] hover:opacity-90',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          )}
        >
          <span>{chip.label}</span>
          <X size={12} aria-hidden="true" />
        </button>
      ))}

      {chips.length >= 2 && (
        <button
          type="button"
          onClick={clearFilters}
          className="font-sans text-caption text-muted underline-offset-2 hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
        >
          Limpiar todo
        </button>
      )}
    </div>
  );
}
