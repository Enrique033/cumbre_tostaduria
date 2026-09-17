import type { CartLine } from '@/types/cart';

export type CartAction =
  | { type: 'ADD_LINE'; line: CartLine }
  | { type: 'REMOVE_LINE'; productId: string; variantId: string }
  | {
      type: 'UPDATE_QUANTITY';
      productId: string;
      variantId: string;
      quantity: number;
    }
  | { type: 'CLEAR' };

export const cartActions = {
  addLine: (line: CartLine): CartAction => ({ type: 'ADD_LINE', line }),

  removeLine: (productId: string, variantId: string): CartAction => ({
    type: 'REMOVE_LINE',
    productId,
    variantId,
  }),

  updateQuantity: (
    productId: string,
    variantId: string,
    quantity: number,
  ): CartAction => ({
    type: 'UPDATE_QUANTITY',
    productId,
    variantId,
    quantity,
  }),

  clear: (): CartAction => ({ type: 'CLEAR' }),
} as const;
