import type { UILayer } from '@/types/ui';

/**
 * Estado de la capa superior de la app.
 *
 * NOTA: `UIProvider` actualmente gestiona esto con `useState` y expone
 * `openCart`, `openSearch`, `openMobileMenu`, `close`. Este reducer
 * está pensado para el caso en que queramos:
 *  - más de una capa abierta simultáneamente (por ejemplo, quick view
 *    sobre el catálogo + carrito abierto detrás)
 *  - apilar modales con una pila ordenada (back stack)
 *  - cerrar "la última capa" genéricamente con una sola acción
 *
 * Si no se adopta, este archivo no tiene consumidor y puede eliminarse.
 */

export interface UIState {
  /**
   * Capa superior abierta. Solo una a la vez.
   * Coincide con lo que hoy expone `UIProvider`.
   */
  openLayer: UILayer;

  /**
   * Producto cuya vista rápida está abierta, si la hay.
   * Vive aquí y no en la página del catálogo porque puede abrirse
   * desde varios sitios (grid, quick view del carrito, relacionados).
   */
  quickViewProductId: string | null;
}

export const initialUIState: UIState = {
  openLayer: null,
  quickViewProductId: null,
};

/* ─────────────────────────────────────────────
   Acciones
   ───────────────────────────────────────────── */

export type UIAction =
  | { type: 'OPEN_CART' }
  | { type: 'OPEN_SEARCH' }
  | { type: 'OPEN_MOBILE_MENU' }
  | { type: 'CLOSE_LAYER' }
  | { type: 'OPEN_QUICK_VIEW'; productId: string }
  | { type: 'CLOSE_QUICK_VIEW' }
  | { type: 'RESET' };

/* ─────────────────────────────────────────────
   Reducer
   ───────────────────────────────────────────── */

export function uiReducer(state: UIState, action: UIAction): UIState {
  switch (action.type) {
    case 'OPEN_CART': {
      if (state.openLayer === 'cart') return state;
      // Abrir una capa cierra cualquier quick view abierta.
      return { openLayer: 'cart', quickViewProductId: null };
    }

    case 'OPEN_SEARCH': {
      if (state.openLayer === 'search') return state;
      return { openLayer: 'search', quickViewProductId: null };
    }

    case 'OPEN_MOBILE_MENU': {
      if (state.openLayer === 'mobileMenu') return state;
      return { openLayer: 'mobileMenu', quickViewProductId: null };
    }

    case 'CLOSE_LAYER': {
      if (state.openLayer === null) return state;
      return { ...state, openLayer: null };
    }

    case 'OPEN_QUICK_VIEW': {
      if (
        state.quickViewProductId === action.productId &&
        state.openLayer === null
      ) {
        return state;
      }
      // Quick view también cierra cualquier drawer abierto.
      return { openLayer: null, quickViewProductId: action.productId };
    }

    case 'CLOSE_QUICK_VIEW': {
      if (state.quickViewProductId === null) return state;
      return { ...state, quickViewProductId: null };
    }

    case 'RESET': {
      return initialUIState;
    }

    default: {
      action satisfies never;
      return state;
    }
  }
}