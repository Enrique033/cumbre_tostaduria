import { CONFIG, DEFAULT_SHIPPING_METHOD, formatCents } from './config';
import { findVariant } from '@/data/products';
import type { CartLine, CartTotals } from '@/types/cart';
import type { ShippingMethod } from '@/types/checkout';
interface CalculateOptions {
  shippingMethod?: ShippingMethod;
}

/**
 * Calcula los totales del carrito.
 *
 * Reglas:
 *  - Los precios de las variantes ya incluyen IGV.
 *  - Si el subtotal ≥ `freeShippingThreshold`, el envío estándar es gratis.
 *  - El envío express SIEMPRE se cobra.
 *  - `discount` es 0 en esta demo (no hay cupones).
 *  - `taxIncluded` es la porción de IGV dentro del total (informativo).
 */
export function calculateTotals(
  lines: CartLine[],
  options: CalculateOptions = {},
): CartTotals {
  const shippingMethod = options.shippingMethod ?? DEFAULT_SHIPPING_METHOD;

  let itemCount = 0;
  let subtotal = 0;

  for (const line of lines) {
    // Usa el precio actual del catálogo, no el `priceAtAdd`.
    // Esto evita mostrar precios obsoletos si algo cambió.
    const variant = findVariant(line.productId, line.variantId);
    const unitPrice = variant?.price ?? line.priceAtAdd;
    subtotal += unitPrice * line.quantity;
    itemCount += line.quantity;
  }

  const discount = 0;

  const netAfterDiscount = subtotal - discount;

  const qualifiesFreeShipping = netAfterDiscount >= CONFIG.freeShippingThreshold;

  let shipping: number;
  if (netAfterDiscount === 0) {
    shipping = 0;
  } else if (qualifiesFreeShipping && shippingMethod === 'standard') {
    shipping = 0;
  } else {
    shipping = CONFIG.shippingRates[shippingMethod].price;
  }

  const total = netAfterDiscount + shipping;

  const taxIncluded = CONFIG.pricesIncludeTax
    ? Math.round(total - total / (1 + CONFIG.taxRate))
    : Math.round(total * CONFIG.taxRate);

  const freeShippingRemaining = qualifiesFreeShipping
    ? 0
    : Math.max(0, CONFIG.freeShippingThreshold - netAfterDiscount);

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    taxIncluded,
    total,
    freeShippingRemaining,
  };
}

/** Etiqueta del envío para UI: "Gratis" o "S/ 12.00". */
export function shippingLabel(shipping: number): string {
  return shipping === 0 ? 'Gratis' : formatCents(shipping);
}