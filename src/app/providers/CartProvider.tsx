import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { cartReducer, initialCartState } from '@/store/cart/cartReducer';
import { loadCart, saveCart } from '@/lib/storage';
import { calculateTotals } from '@/lib/pricing';
import type { CartLine, CartTotals } from '@/types/cart';

interface CartContextValue {
  lines: CartLine[];
  totals: CartTotals;
  /** Añade una línea. Si ya existe (mismo productId + variantId), incrementa cantidad. */
  add: (line: Omit<CartLine, 'priceAtAdd'>, price: number) => void;
  remove: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // Hidrata desde localStorage en el primer render.
  // Si no hay nada guardado, usa el estado inicial.
  const [state, dispatch] = useReducer(cartReducer, initialCartState, (init) => {
    const stored = loadCart();
    return stored ?? init;
  });

  // Persiste en cada cambio.
  useEffect(() => {
    saveCart(state.lines);
  }, [state.lines]);

  const add = useCallback<CartContextValue['add']>((line, price) => {
    dispatch({
      type: 'ADD_LINE',
      line: { ...line, priceAtAdd: price },
    });
  }, []);

  const remove = useCallback<CartContextValue['remove']>(
    (productId, variantId) => {
      dispatch({ type: 'REMOVE_LINE', productId, variantId });
    },
    [],
  );

  const updateQuantity = useCallback<CartContextValue['updateQuantity']>(
    (productId, variantId, quantity) => {
      dispatch({ type: 'UPDATE_QUANTITY', productId, variantId, quantity });
    },
    [],
  );

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const totals = useMemo(() => calculateTotals(state.lines), [state.lines]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      totals,
      add,
      remove,
      updateQuantity,
      clear,
    }),
    [state.lines, totals, add, remove, updateQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe usarse dentro de <CartProvider>.');
  }
  return ctx;
}