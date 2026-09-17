import { useMemo } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { FilterGroup } from './FilterGroup';
import { Button } from '@/components/ui/Button';
import { useFilters } from '@/hooks/useFilters';
import { formatPrice } from '@/lib/format';
import { CONFIG } from '@/lib/config';
import { filterProducts } from '@/lib/filters';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import type { CategoryId, Process, Roast } from '@/types/product';

const REGIONS = ['Cajamarca', 'Cusco', 'Amazonas', 'San Martín', 'Junín'];

const PROCESSES: { value: Process; label: string }[] = [
  { value: 'lavado', label: 'Lavado' },
  { value: 'natural', label: 'Natural' },
  { value: 'honey', label: 'Honey' },
  { value: 'anaerobico', label: 'Anaeróbico' },
];

const ROASTS: { value: Roast; label: string }[] = [
  { value: 'claro', label: 'Claro' },
  { value: 'medio', label: 'Medio' },
  { value: 'oscuro', label: 'Oscuro' },
];

const PRICE_MIN = CONFIG.priceRange.min;
const PRICE_MAX = CONFIG.priceRange.max;

interface FilterPanelProps {
  variant: 'sidebar' | 'sheet';
  /** Sólo en variant='sheet': se llama al pulsar "Ver resultados". */
  onApply?: () => void;
}

export function FilterPanel({ variant, onApply }: FilterPanelProps) {
  const { filters, setFilters, clearFilters } = useFilters();

  // Conteo reactivo para el botón del sheet
  const resultCount = useMemo(
    () => filterProducts(products, filters).length,
    [filters],
  );

  const toggleCategory = (id: CategoryId) => {
    const has = filters.categories.includes(id);
    setFilters({
      ...filters,
      categories: has
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    });
  };

  const toggleRegion = (region: string) => {
    const has = filters.regions.includes(region);
    setFilters({
      ...filters,
      regions: has
        ? filters.regions.filter((r) => r !== region)
        : [...filters.regions, region],
    });
  };

  const toggleProcess = (process: Process) => {
    const has = filters.processes.includes(process);
    setFilters({
      ...filters,
      processes: has
        ? filters.processes.filter((p) => p !== process)
        : [...filters.processes, process],
    });
  };

  const toggleRoast = (roast: Roast) => {
    const has = filters.roasts.includes(roast);
    setFilters({
      ...filters,
      roasts: has ? filters.roasts.filter((r) => r !== roast) : [...filters.roasts, roast],
    });
  };

  return (
    <div
      className={cn(
        'flex flex-col',
        variant === 'sidebar' && 'gap-1',
        variant === 'sheet' && 'h-full',
      )}
    >
      {/* Cabecera del sheet */}
      {variant === 'sheet' && (
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-heading-md text-text">Filtrar</h2>
          <button
            type="button"
            onClick={clearFilters}
            className="font-sans text-caption text-muted underline-offset-2 hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            Limpiar
          </button>
        </header>
      )}

      {/* Contenido desplazable */}
      <div
        className={cn(
          'flex-1',
          variant === 'sheet' && 'overflow-y-auto px-5',
        )}
      >
        {/* Categoría */}
        <FilterGroup
          title="Categoría"
          count={filters.categories.length}
          defaultOpen
        >
          <ul className="space-y-2.5">
            {categories.map((cat) => (
              <li key={cat.id}>
                <FilterCheckbox
                  id={`cat-${cat.id}`}
                  label={cat.name}
                  checked={filters.categories.includes(cat.id)}
                  onChange={() => toggleCategory(cat.id)}
                />
              </li>
            ))}
          </ul>
        </FilterGroup>

        {/* Región */}
        <FilterGroup
          title="Región"
          count={filters.regions.length}
          defaultOpen={false}
        >
          <ul className="space-y-2.5">
            {REGIONS.map((region) => (
              <li key={region}>
                <FilterCheckbox
                  id={`region-${region}`}
                  label={region}
                  checked={filters.regions.includes(region)}
                  onChange={() => toggleRegion(region)}
                />
              </li>
            ))}
          </ul>
        </FilterGroup>

        {/* Precio */}
        <FilterGroup
          title="Precio"
          count={
            filters.priceMin > PRICE_MIN || filters.priceMax < PRICE_MAX ? 1 : 0
          }
        >
          <PriceRange
            min={PRICE_MIN}
            max={PRICE_MAX}
            value={[
              Math.max(PRICE_MIN, filters.priceMin),
              Math.min(PRICE_MAX, filters.priceMax),
            ]}
            onChange={([lo, hi]) =>
              setFilters({ ...filters, priceMin: lo, priceMax: hi })
            }
          />
        </FilterGroup>

        {/* Proceso */}
        <FilterGroup
          title="Proceso"
          count={filters.processes.length}
          defaultOpen={false}
        >
          <ul className="space-y-2.5">
            {PROCESSES.map((p) => (
              <li key={p.value}>
                <FilterCheckbox
                  id={`process-${p.value}`}
                  label={p.label}
                  checked={filters.processes.includes(p.value)}
                  onChange={() => toggleProcess(p.value)}
                />
              </li>
            ))}
          </ul>
        </FilterGroup>

        {/* Tueste */}
        <FilterGroup
          title="Tueste"
          count={filters.roasts.length}
          defaultOpen={false}
        >
          <ul className="space-y-2.5">
            {ROASTS.map((r) => (
              <li key={r.value}>
                <FilterCheckbox
                  id={`roast-${r.value}`}
                  label={r.label}
                  checked={filters.roasts.includes(r.value)}
                  onChange={() => toggleRoast(r.value)}
                />
              </li>
            ))}
          </ul>
        </FilterGroup>

        {/* Disponibilidad */}
        <FilterGroup title="Disponibilidad" defaultOpen={false}>
          <ul className="space-y-2.5">
            <li>
              <FilterCheckbox
                id="in-stock"
                label="Solo con stock"
                checked={filters.inStockOnly}
                onChange={() =>
                  setFilters({ ...filters, inStockOnly: !filters.inStockOnly })
                }
              />
            </li>
          </ul>
        </FilterGroup>

        {/* Rating */}
        <FilterGroup title="Valoración" defaultOpen={false}>
          <ul className="space-y-2.5">
            {[4, 4.5].map((value) => (
              <li key={value}>
                <FilterCheckbox
                  id={`rating-${value}`}
                  label={`${value}+ estrellas`}
                  checked={filters.minRating === value}
                  onChange={() =>
                    setFilters({
                      ...filters,
                      minRating: filters.minRating === value ? 0 : value,
                    })
                  }
                />
              </li>
            ))}
          </ul>
        </FilterGroup>
      </div>

      {/* Footer del sheet */}
      {variant === 'sheet' && (
        <footer className="border-t border-border bg-surface px-5 py-4">
          <Button fullWidth size="lg" onClick={onApply}>
            Ver {resultCount} {resultCount === 1 ? 'resultado' : 'resultados'}
          </Button>
        </footer>
      )}
    </div>
  );
}

/* ---------- Subcomponentes locales ---------- */

interface FilterCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}

function FilterCheckbox({ id, label, checked, onChange }: FilterCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2.5 select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />

      <span
        aria-hidden="true"
        className={cn(
          'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border',
          'transition-colors duration-[var(--ease-fast)]',
          checked
            ? 'border-brand bg-brand text-brand-fg'
            : 'border-border-2 bg-surface',
        )}
      >
        {checked && <Check size={11} strokeWidth={3} />}
      </span>

      <span className="font-sans text-body-sm text-text">{label}</span>
    </label>
  );
}

interface PriceRangeProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

function PriceRange({ min, max, value, onChange }: PriceRangeProps) {
  const [lo, hi] = value;
  const range = max - min;
  const loPct = ((lo - min) / range) * 100;
  const hiPct = ((hi - min) / range) * 100;

  return (
    <div>
      <div className="relative h-5">
        {/* Track base */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-surface-2"
        />

        {/* Rango activo */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-brand"
          style={{ left: `${loPct}%`, right: `${100 - hiPct}%` }}
        />

        {/* Slider min */}
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={lo}
          aria-label="Precio mínimo"
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), hi);
            onChange([next, hi]);
          }}
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent',
            '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4',
            '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full',
            '[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-white',
            '[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-sm',
            '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4',
            '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2',
            '[&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer',
          )}
        />

        {/* Slider max */}
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={hi}
          aria-label="Precio máximo"
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), lo);
            onChange([lo, next]);
          }}
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent',
            '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4',
            '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full',
            '[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-white',
            '[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-sm',
            '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4',
            '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2',
            '[&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer',
          )}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="font-sans text-caption text-muted tabular-nums">
          {formatPrice(lo)}
        </span>
        <span className="font-sans text-caption text-muted tabular-nums">
          {formatPrice(hi)}
        </span>
      </div>
    </div>
  );
}