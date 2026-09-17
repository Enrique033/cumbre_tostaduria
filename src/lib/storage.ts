import { findProduct, findVariant } from '@/data/products';
import type { CartLine } from '@/types/cart';

const CART_KEY = 'cumbre.cart';
const SCHEMA_VERSION = 1;

interface PersistedCart {
  version: number;
  lines: CartLine[];
}

/**
 * Carga el carrito desde localStorage.
 * Devuelve `null` si no hay nada guardado o si el esquema no es válido.
 * Valida cada línea contra el catálogo actual: descarta líneas huérfanas
 * y clampea cantidades al stock disponible.
 */
export function loadCart(): { lines: CartLine[] } | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as PersistedCart;

    if (!parsed || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.lines)) {
      return null;
    }

    const validated: CartLine[] = [];

    for (const line of parsed.lines) {
      const product = findProduct(line.productId);
      if (!product) continue;

      const variant = findVariant(line.productId, line.variantId);
      if (!variant) continue;

      if (variant.stock <= 0) continue;

      const quantity = Math.max(1, Math.min(line.quantity, variant.stock));

      validated.push({
        productId: line.productId,
        variantId: line.variantId,
        quantity,
        // Actualiza el precio cacheado al actual.
        priceAtAdd: variant.price,
      });
    }

    return { lines: validated };
  } catch {
    return null;
  }
}

/** Persiste el carrito. Silencioso ante errores (modo privado, cuota). */
export function saveCart(lines: CartLine[]): void {
  if (typeof window === 'undefined') return;

  try {
    const payload: PersistedCart = {
      version: SCHEMA_VERSION,
      lines,
    };
    window.localStorage.setItem(CART_KEY, JSON.stringify(payload));
  } catch {
    /* ignorar */
  }
}

export function clearCartStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CART_KEY);
  } catch {
    /* ignorar */
  }
}

/* ─────────────────────────────────────────────
   Snapshot efímero del pedido (sessionStorage)
   ───────────────────────────────────────────── */

const ORDER_SNAPSHOT_KEY = 'cumbre.order.snapshot';

export interface OrderSnapshot {
  orderId: string;
  placedAt: string;
  customerName: string;
  shippingMethod: 'standard' | 'express';
  district: string;
  city: string;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  taxIncluded: number;
  total: number;
}

export function saveOrderSnapshot(snapshot: OrderSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(ORDER_SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
    /* ignorar */
  }
}

export function loadOrderSnapshot(): OrderSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(ORDER_SNAPSHOT_KEY);
    return raw ? (JSON.parse(raw) as OrderSnapshot) : null;
  } catch {
    return null;
  }
}

export function clearOrderSnapshot(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(ORDER_SNAPSHOT_KEY);
  } catch {
    /* ignorar */
  }
}