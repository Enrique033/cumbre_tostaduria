export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
   
  priceAtAdd: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
   
  taxIncluded: number;
  total: number;
  freeShippingRemaining: number;
}
