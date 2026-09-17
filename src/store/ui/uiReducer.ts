import type { UILayer } from '@/types/ui';

export interface UIState {
   
  openLayer: UILayer;

  quickViewProductId: string | null;
}

export const initialUIState: UIState = {
  openLayer: null,
  quickViewProductId: null,
};

export type UIAction =
  | { type: 'OPEN_CART' }
  | { type: 'OPEN_SEARCH' }
  | { type: 'OPEN_MOBILE_MENU' }
  | { type: 'CLOSE_LAYER' }
  | { type: 'OPEN_QUICK_VIEW'; productId: string }
  | { type: 'CLOSE_QUICK_VIEW' }
  | { type: 'RESET' };

export function uiReducer(state: UIState, action: UIAction): UIState {
  switch (action.type) {
    case 'OPEN_CART': {
      if (state.openLayer === 'cart') return state;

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
