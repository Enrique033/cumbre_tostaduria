import { describe, it, expect } from 'vitest';
import { products, findProduct, findProductBySlug, findVariant } from '@/data/products';
import { categories } from '@/data/categories';
import { reviews } from '@/data/reviews';
import { faqs } from '@/data/faqs';
import { subscriptionPlans } from '@/data/subscription';
import { shippingOptions } from '@/data/shipping';

describe('integridad del catálogo', () => {
  it('todos los productos tienen id, slug, nombre y variantes', () => {
    for (const p of products) {
      expect(p.id).toBeTruthy();
      expect(p.slug).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.variants.length).toBeGreaterThan(0);
      expect(p.images.length).toBeGreaterThan(0);
    }
  });

  it('slugs e ids son únicos', () => {
    const ids = new Set(products.map((p) => p.id));
    const slugs = new Set(products.map((p) => p.slug));
    expect(ids.size).toBe(products.length);
    expect(slugs.size).toBe(products.length);
  });

  it('las variantes tienen precio entero positivo y stock >= 0', () => {
    for (const p of products) {
      for (const v of p.variants) {
        expect(v.price).toBeGreaterThan(0);
        expect(Number.isInteger(v.price)).toBe(true);
        expect(v.stock).toBeGreaterThanOrEqual(0);
        expect(v.sku).toBeTruthy();
      }
    }
  });

  it('los precios de variantes del mismo peso coinciden', () => {
    for (const p of products) {
      const byWeight = new Map<number, number>();
      for (const v of p.variants) {
        if (v.weight === undefined) continue;
        const known = byWeight.get(v.weight);
        if (known !== undefined) {
          expect(v.price).toBe(known);
        } else {
          byWeight.set(v.weight, v.price);
        }
      }
    }
  });

  it('los ratings están entre 0 y 5', () => {
    for (const p of products) {
      expect(p.rating).toBeGreaterThanOrEqual(0);
      expect(p.rating).toBeLessThanOrEqual(5);
    }
  });
});

describe('helpers de búsqueda de productos', () => {
  it('findProduct encuentra por id', () => {
    expect(findProduct('cum-001')?.slug).toBe('cajamarca-finca-la-esperanza');
  });

  it('findProductBySlug encuentra por slug', () => {
    expect(findProductBySlug('cajamarca-finca-la-esperanza')?.id).toBe('cum-001');
  });

  it('findVariant devuelve undefined para combinaciones inválidas', () => {
    expect(findVariant('cum-001', 'no-existe')).toBeUndefined();
    expect(findVariant('no-existe', 'no-existe')).toBeUndefined();
  });
});

describe('integridad de datos de apoyo', () => {
  it('las categorías cubren las 4 del tipo', () => {
    expect(categories.map((c) => c.id).sort()).toEqual([
      'accesorios',
      'cafe',
      'equipos',
      'kits',
    ]);
  });

  it('las reseñas referencian productos existentes', () => {
    for (const r of reviews) {
      expect(findProduct(r.productId)).toBeDefined();
      expect(r.rating).toBeGreaterThanOrEqual(1);
      expect(r.rating).toBeLessThanOrEqual(5);
    }
  });

  it('los FAQs tienen grupos con items', () => {
    expect(faqs.length).toBeGreaterThan(0);
    for (const g of faqs) {
      expect(g.items.length).toBeGreaterThan(0);
    }
  });

  it('los planes de suscripción tienen precio válido', () => {
    for (const plan of subscriptionPlans) {
      expect(plan.price).toBeGreaterThan(0);
      expect(Number.isInteger(plan.price)).toBe(true);
    }
  });

  it('las opciones de envío cubren standard y express', () => {
    expect(shippingOptions.map((o) => o.id).sort()).toEqual(['express', 'standard']);
  });
});
