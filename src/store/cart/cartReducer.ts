import type { CartLine } from '@/types/cart';
import type { CartAction } from './cartActions';

export interface CartState {
  lines: CartLine[];
}

export const initialCartState: CartState = {
  lines: [],
};

/**
 * Reducer puro del carrito. Sin efectos secundarios.
 * La persistencia se maneja en el provider con un useEffect.
 *
 * Reglas:
 *  - ADD_LINE con (productId, variantId) ya presente → incrementa cantidad.
 *  - ADD_LINE nueva → añade al final.
 *  - UPDATE_QUANTITY a 0 o menos → elimina la línea.
 *  - UPDATE_QUANTITY con cantidad no finita → ignora.
 */
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_LINE': {
      const incoming = action.line;

      const index = state.lines.findIndex(
        (l) =>
          l.productId === incoming.productId &&
          l.variantId === incoming.variantId,
      );

      if (index === -1) {
        return { lines: [...state.lines, incoming] };
      }

      const existing = state.lines[index]!;
      const merged: CartLine = {
        ...existing,
        quantity: existing.quantity + incoming.quantity,
        // Mantén el precio más reciente.
        priceAtAdd: incoming.priceAtAdd,
      };

      const next = [...state.lines];
      next[index] = merged;
      return { lines: next };
    }

    case 'REMOVE_LINE': {
      const next = state.lines.filter(
        (l) =>
          !(
            l.productId === action.productId &&
            l.variantId === action.variantId
          ),
      );
      if (next.length === state.lines.length) return state;
      return { lines: next };
    }

    case 'UPDATE_QUANTITY': {
      if (!Number.isFinite(action.quantity)) return state;

      if (action.quantity <= 0) {
        const next = state.lines.filter(
          (l) =>
            !(
              l.productId === action.productId &&
              l.variantId === action.variantId
            ),
        );
        if (next.length === state.lines.length) return state;
        return { lines: next };
      }

      let changed = false;
      const next = state.lines.map((l) => {
        if (
          l.productId === action.productId &&
          l.variantId === action.variantId
        ) {
          if (l.quantity === action.quantity) return l;
          changed = true;
          return { ...l, quantity: action.quantity };
        }
        return l;
      });

      return changed ? { lines: next } : state;
    }

    case 'CLEAR': {
      if (state.lines.length === 0) return state;
      return { lines: [] };
    }

    default: {
      // Exhaustividad: si añades una acción nueva sin manejar,
      // TypeScript marcará este `never`.
      action satisfies never;
      return state;
    }
  }
}