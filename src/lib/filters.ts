import { CONFIG } from './config';
import { PROCESS_LABELS, ROAST_LABELS } from './constants';
import type {
  FilterState,
  Product,
  SortOption,
} from '@/types/product';

/* ─────────────────────────────────────────────
   Defaults
   ───────────────────────────────────────────── */

export const DEFAULT_FILTERS: FilterState = {
  q: '',
  categories: [],
  regions: [],
  processes: [],
  roasts: [],
  priceMin: CONFIG.priceRange.min,
  priceMax: CONFIG.priceRange.max,
  inStockOnly: false,
  minRating: 0,
  sort: 'relevance',
};

/* ─────────────────────────────────────────────
   URL ↔ FilterState
   ───────────────────────────────────────────── */

const CATEGORY_IDS = ['cafe', 'equipos', 'accesorios', 'kits'] as const;
const PROCESS_IDS = ['lavado', 'natural', 'honey', 'anaerobico'] as const;
const ROAST_IDS = ['claro', 'medio', 'oscuro'] as const;
const SORT_IDS = [
  'relevance',
  'price-asc',
  'price-desc',
  'newest',
  'bestseller',
  'rating',
] as const;

function splitCsv(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function isOneOf<T extends readonly string[]>(
  value: string,
  allowed: T,
): value is T[number] {
  return (allowed as readonly string[]).includes(value);
}

export function parseFiltersFromParams(params: URLSearchParams): FilterState {
  const next: FilterState = { ...DEFAULT_FILTERS };

  const q = params.get('q');
  if (q) next.q = q;

  const categories = splitCsv(params.get('categoria')).filter((c) =>
    isOneOf(c, CATEGORY_IDS),
  );
  if (categories.length) next.categories = categories as FilterState['categories'];

  const regions = splitCsv(params.get('region'));
  if (regions.length) next.regions = regions;

  const processes = splitCsv(params.get('proceso')).filter((p) =>
    isOneOf(p, PROCESS_IDS),
  );
  if (processes.length) next.processes = processes as FilterState['processes'];

  const roasts = splitCsv(params.get('tueste')).filter((r) =>
    isOneOf(r, ROAST_IDS),
  );
  if (roasts.length) next.roasts = roasts as FilterState['roasts'];

  const precio = params.get('precio');
  if (precio) {
    const match = /^(\d+(?:\.\d{1,2})?)-(\d+(?:\.\d{1,2})?)$/.exec(precio);
    if (match) {
      const lo = Math.round(Number(match[1]) * 100);
      const hi = Math.round(Number(match[2]) * 100);
      if (Number.isSafeInteger(lo) && Number.isSafeInteger(hi) && lo <= hi) {
        next.priceMin = Math.min(CONFIG.priceRange.max, Math.max(CONFIG.priceRange.min, lo));
        next.priceMax = Math.min(CONFIG.priceRange.max, Math.max(CONFIG.priceRange.min, hi));
      }
    }
  }

  if (params.get('stock') === '1') next.inStockOnly = true;

  const rating = Number(params.get('rating'));
  if (Number.isFinite(rating) && rating > 0) next.minRating = rating;

  const orden = params.get('orden');
  if (orden && isOneOf(orden, SORT_IDS)) {
    next.sort = orden as SortOption;
  }

  return next;
}

export function serializeFiltersToParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q) params.set('q', filters.q);
  if (filters.categories.length) {
    params.set('categoria', filters.categories.join(','));
  }
  if (filters.regions.length) params.set('region', filters.regions.join(','));
  if (filters.processes.length) {
    params.set('proceso', filters.processes.join(','));
  }
  if (filters.roasts.length) params.set('tueste', filters.roasts.join(','));
  if (
    filters.priceMin > CONFIG.priceRange.min ||
    filters.priceMax < CONFIG.priceRange.max
  ) {
    params.set(
      'precio',
      `${filters.priceMin / 100}-${filters.priceMax / 100}`,
    );
  }
  if (filters.inStockOnly) params.set('stock', '1');
  if (filters.minRating > 0) params.set('rating', String(filters.minRating));
  if (filters.sort !== 'relevance') params.set('orden', filters.sort);

  return params;
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.q) count += 1;
  count += filters.categories.length;
  count += filters.regions.length;
  count += filters.processes.length;
  count += filters.roasts.length;
  if (
    filters.priceMin > CONFIG.priceRange.min ||
    filters.priceMax < CONFIG.priceRange.max
  ) {
    count += 1;
  }
  if (filters.inStockOnly) count += 1;
  if (filters.minRating > 0) count += 1;
  return count;
}

/* ─────────────────────────────────────────────
   Filtrado
   ───────────────────────────────────────────── */

function productMatchesQuery(product: Product, query: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;

  const haystack = [
    product.name,
    product.subtitle,
    product.shortDescription,
    product.origin?.region ?? '',
    product.origin?.farm ?? '',
    product.origin?.variety ?? '',
    ...product.tags,
    ...product.tastingNotes,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

export function filterProducts(
  products: Product[],
  filters: FilterState,
): Product[] {
  return products.filter((p) => {
    if (filters.q && !productMatchesQuery(p, filters.q)) return false;

    if (filters.categories.length > 0 && !filters.categories.includes(p.category)) {
      return false;
    }

    if (filters.regions.length > 0) {
      const region = p.origin?.region;
      // Los blends tienen región combinada tipo "Cajamarca · Cusco · Amazonas".
      const regionMatches = region
        ? filters.regions.some((r) => region.includes(r))
        : false;
      if (!regionMatches) return false;
    }

    if (filters.processes.length > 0) {
      const process = p.origin?.process;
      if (!process || !filters.processes.includes(process)) return false;
    }

    if (filters.roasts.length > 0) {
      if (!p.roast || !filters.roasts.includes(p.roast)) return false;
    }

    // Precio y disponibilidad deben coincidir en una misma variante real.
    const matchingVariant = p.variants.some((v) =>
      v.price >= filters.priceMin &&
      v.price <= filters.priceMax &&
      (!filters.inStockOnly || v.stock > 0),
    );
    if (!matchingVariant || (filters.inStockOnly && p.badges.includes('agotado'))) return false;

    if (filters.minRating > 0 && p.rating < filters.minRating) return false;

    return true;
  });
}

/* ─────────────────────────────────────────────
   Ordenamiento
   ───────────────────────────────────────────── */

function minPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}

export function sortProducts(
  products: Product[],
  sort: SortOption,
): Product[] {
  const out = [...products];

  switch (sort) {
    case 'price-asc':
      return out.sort((a, b) => minPrice(a) - minPrice(b));

    case 'price-desc':
      return out.sort((a, b) => minPrice(b) - minPrice(a));

    case 'newest':
      return out.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

    case 'bestseller':
      return out.sort((a, b) => b.reviewCount - a.reviewCount);

    case 'rating':
      return out.sort((a, b) => b.rating - a.rating);

    case 'relevance':
    default:
      // Orden estable: destacados primero, luego nuevos, luego el resto.
      return out.sort((a, b) => {
        const score = (p: Product) => {
          let s = 0;
          if (p.badges.includes('destacado')) s -= 2;
          if (p.badges.includes('nuevo')) s -= 1;
          if (p.badges.includes('agotado')) s += 1;
          return s;
        };
        return score(a) - score(b);
      });
  }
}

/* ─────────────────────────────────────────────
   Búsqueda libre (usada por SearchOverlay)
   ───────────────────────────────────────────── */

export function searchProducts(
  products: Product[],
  query: string,
): Product[] {
  if (!query.trim()) return [];
  return products
    .filter((p) => productMatchesQuery(p, query))
    .sort((a, b) => b.rating - a.rating);
}

/* ─────────────────────────────────────────────
   Re-export para componentes
   ───────────────────────────────────────────── */

export { PROCESS_LABELS, ROAST_LABELS };