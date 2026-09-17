import { describe, it, expect } from 'vitest';
import {
  filterProducts,
  sortProducts,
  searchProducts,
  parseFiltersFromParams,
  serializeFiltersToParams,
  DEFAULT_FILTERS,
} from '@/lib/filters';
import { products } from '@/data/products';

const all = products;

describe('filterProducts', () => {
  it('con filtros por defecto devuelve todo el catálogo', () => {
    expect(filterProducts(all, DEFAULT_FILTERS)).toHaveLength(all.length);
  });

  it('filtra por categoría', () => {
    const result = filterProducts(all, {
      ...DEFAULT_FILTERS,
      categories: ['cafe'],
    });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === 'cafe')).toBe(true);
  });

  it('filtra por búsqueda textual', () => {
    const result = filterProducts(all, { ...DEFAULT_FILTERS, q: 'geisha' });
    expect(result.length).toBeGreaterThan(0);
  });

  it('descarta todo con una búsqueda sin coincidencias', () => {
    const result = filterProducts(all, { ...DEFAULT_FILTERS, q: 'zzz-inexistente' });
    expect(result).toHaveLength(0);
  });

  it('respeta inStockOnly', () => {
    const result = filterProducts(all, { ...DEFAULT_FILTERS, inStockOnly: true });
    expect(result.every((p) => p.variants.some((v) => v.stock > 0))).toBe(true);
  });

  it('filtra por rango de precio', () => {
    const result = filterProducts(all, {
      ...DEFAULT_FILTERS,
      priceMin: 0,
      priceMax: 6000,
    });
    for (const p of result) {
      const min = Math.min(...p.variants.map((v) => v.price));
      expect(min).toBeLessThanOrEqual(6000);
    }
  });
});

describe('sortProducts', () => {
  it('price-asc ordena de menor a mayor', () => {
    const sorted = sortProducts(all, 'price-asc');
    for (let i = 1; i < sorted.length; i++) {
      const a = Math.min(...sorted[i - 1]!.variants.map((v) => v.price));
      const b = Math.min(...sorted[i]!.variants.map((v) => v.price));
      expect(a).toBeLessThanOrEqual(b);
    }
  });

  it('price-desc ordena de mayor a menor', () => {
    const sorted = sortProducts(all, 'price-desc');
    for (let i = 1; i < sorted.length; i++) {
      const a = Math.min(...sorted[i - 1]!.variants.map((v) => v.price));
      const b = Math.min(...sorted[i]!.variants.map((v) => v.price));
      expect(a).toBeGreaterThanOrEqual(b);
    }
  });

  it('no muta el array original', () => {
    const copy = [...all];
    sortProducts(all, 'rating');
    expect(all).toEqual(copy);
  });
});

describe('searchProducts', () => {
  it('encuentra productos por nombre', () => {
    const result = searchProducts(all, 'Cajamarca');
    expect(result.length).toBeGreaterThan(0);
  });

  it('devuelve vacío con query vacía', () => {
    expect(searchProducts(all, '')).toHaveLength(0);
    expect(searchProducts(all, '   ')).toHaveLength(0);
  });
});

describe('URL ↔ FilterState', () => {
  it('parsea y serializa de forma simétrica', () => {
    const filters = {
      ...DEFAULT_FILTERS,
      q: 'v60',
      categories: ['cafe' as const],
      regions: ['Cusco'],
      sort: 'price-asc' as const,
    };
    const params = serializeFiltersToParams(filters);
    const parsed = parseFiltersFromParams(params);
    expect(parsed).toEqual(filters);
  });
});
