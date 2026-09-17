import { describe, it, expect } from 'vitest';
import {
  loadCart,
  saveCart,
  clearCartStorage,
  saveOrderSnapshot,
  loadOrderSnapshot,
  clearOrderSnapshot,
} from '@/lib/storage';
import type { CartLine } from '@/types/cart';

const line: CartLine = {
  productId: 'cum-001',
  variantId: 'cum-001-250g-grano',
  quantity: 2,
  priceAtAdd: 7800,
};

describe('persistencia del carrito', () => {
  it('guarda y carga el carrito con línea válida', () => {
    saveCart([line]);
    const loaded = loadCart();
    expect(loaded).not.toBeNull();
    expect(loaded!.lines).toHaveLength(1);
    expect(loaded!.lines[0]!.quantity).toBe(2);
  });

  it('rechaza esquema con versión incorrecta', () => {
    localStorage.setItem(
      'cumbre.cart',
      JSON.stringify({ version: 999, lines: [line] }),
    );
    expect(loadCart()).toBeNull();
  });

  it('descarta líneas huérfanas (producto inexistente)', () => {
    saveCart([{ ...line, productId: 'no-existe' }]);
    const loaded = loadCart();
    expect(loaded!.lines).toHaveLength(0);
  });

  it('clampea cantidades al stock disponible', () => {
    saveCart([{ ...line, quantity: 99999 }]);
    const loaded = loadCart();
    expect(loaded!.lines[0]!.quantity).toBeLessThanOrEqual(24);
  });

  it('devuelve null con JSON corrupto', () => {
    localStorage.setItem('cumbre.cart', '{no-json');
    expect(loadCart()).toBeNull();
  });

  it('clearCartStorage elimina la clave', () => {
    saveCart([line]);
    clearCartStorage();
    expect(loadCart()).toBeNull();
  });
});

describe('snapshot del pedido', () => {
  it('guarda y carga el snapshot', () => {
    const snapshot = {
      orderId: 'CUM-2026-12345',
      placedAt: new Date().toISOString(),
      customerName: 'Ana Test',
      shippingMethod: 'standard' as const,
      district: 'Miraflores',
      city: 'Lima',
      lines: [line],
      subtotal: 15600,
      shipping: 0,
      taxIncluded: 2379,
      total: 15600,
    };
    saveOrderSnapshot(snapshot);
    expect(loadOrderSnapshot()).toEqual(snapshot);
  });

  it('devuelve null sin snapshot', () => {
    expect(loadOrderSnapshot()).toBeNull();
  });

  it('clearOrderSnapshot lo elimina', () => {
    saveOrderSnapshot({
      orderId: 'x',
      placedAt: '',
      customerName: '',
      shippingMethod: 'express',
      district: '',
      city: '',
      lines: [],
      subtotal: 0,
      shipping: 0,
      taxIncluded: 0,
      total: 0,
    });
    clearOrderSnapshot();
    expect(loadOrderSnapshot()).toBeNull();
  });
});
