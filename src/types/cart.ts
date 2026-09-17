export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
  /** Precio en céntimos en el momento de añadir. */
  priceAtAdd: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  /** Porción del total que corresponde a IGV (informativo). */
  taxIncluded: number;
  total: number;
  freeShippingRemaining: number;
}