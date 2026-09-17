import { describe, it, expect } from 'vitest';
import { cartReducer, initialCartState } from '@/store/cart/cartReducer';
import { calculateTotals } from '@/lib/pricing';
import type { CartLine } from '@/types/cart';

const lineA: CartLine = {
  productId: 'cum-001',
  variantId: 'cum-001-250g-grano',
  quantity: 1,
  priceAtAdd: 7800,
};

const lineB: CartLine = {
  productId: 'cum-002',
  variantId: 'cum-002-250g-grano',
  quantity: 2,
  priceAtAdd: 5200,
};

describe('cartReducer', () => {
  it('añade una línea nueva', () => {
    const next = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    expect(next.lines).toHaveLength(1);
    expect(next.lines[0]!.productId).toBe('cum-001');
  });

  it('incrementa cantidad si la línea ya existe', () => {
    const withA = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    const next = cartReducer(withA, { type: 'ADD_LINE', line: lineA });
    expect(next.lines).toHaveLength(1);
    expect(next.lines[0]!.quantity).toBe(2);
  });

  it('elimina una línea', () => {
    const withA = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    const next = cartReducer(withA, {
      type: 'REMOVE_LINE',
      productId: 'cum-001',
      variantId: 'cum-001-250g-grano',
    });
    expect(next.lines).toHaveLength(0);
  });

  it('elimina la línea si la cantidad llega a 0', () => {
    const withA = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    const next = cartReducer(withA, {
      type: 'UPDATE_QUANTITY',
      productId: 'cum-001',
      variantId: 'cum-001-250g-grano',
      quantity: 0,
    });
    expect(next.lines).toHaveLength(0);
  });

  it('actualiza la cantidad', () => {
    const withB = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineB });
    const next = cartReducer(withB, {
      type: 'UPDATE_QUANTITY',
      productId: 'cum-002',
      variantId: 'cum-002-250g-grano',
      quantity: 5,
    });
    expect(next.lines[0]!.quantity).toBe(5);
  });

  it('ignora cantidades no finitas', () => {
    const withA = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    const next = cartReducer(withA, {
      type: 'UPDATE_QUANTITY',
      productId: 'cum-001',
      variantId: 'cum-001-250g-grano',
      quantity: Number.NaN,
    });
    expect(next).toBe(withA);
  });

  it('CLEAR vacía el carrito', () => {
    const withA = cartReducer(initialCartState, { type: 'ADD_LINE', line: lineA });
    const next = cartReducer(withA, { type: 'CLEAR' });
    expect(next.lines).toHaveLength(0);
  });
});

describe('calculateTotals', () => {
  it('calcula subtotal, cantidad y total', () => {
    const totals = calculateTotals([lineA, lineB]);
    // 7800 + 2*5200 = 18200
    expect(totals.subtotal).toBe(18200);
    expect(totals.itemCount).toBe(3);
    // Sin envío gratis (18200 >= 12000 → gratis)
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(18200);
    expect(totals.freeShippingRemaining).toBe(0);
  });

  it('cobra envío estándar bajo el umbral', () => {
    const small: CartLine = { ...lineA, quantity: 1, priceAtAdd: 7800 };
    const totals = calculateTotals([small]);
    expect(totals.shipping).toBe(1200);
    expect(totals.total).toBe(9000);
  });

  it('cobra envío express aunque califique para gratis', () => {
    const totals = calculateTotals([lineA, lineB], { shippingMethod: 'express' });
    expect(totals.shipping).toBe(2200);
    expect(totals.total).toBe(20400);
  });

  it('no cobra envío con carrito vacío', () => {
    const totals = calculateTotals([]);
    expect(totals.subtotal).toBe(0);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(0);
  });
});
