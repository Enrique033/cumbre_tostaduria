export interface SearchState {
   
  query: string;
   
  recentSearches: string[];
   
  highlightedIndex: number;
}

export const RECENT_LIMIT = 5;

export const initialSearchState: SearchState = {
  query: '',
  recentSearches: [],
  highlightedIndex: -1,
};

export type SearchAction =
  | { type: 'SET_QUERY'; query: string }
  | { type: 'CLEAR_QUERY' }
  | { type: 'COMMIT_QUERY'; query: string }
  | { type: 'ADD_RECENT'; term: string }
  | { type: 'REMOVE_RECENT'; term: string }
  | { type: 'CLEAR_RECENT' }
  | { type: 'HIGHLIGHT_NEXT'; total: number }
  | { type: 'HIGHLIGHT_PREV'; total: number }
  | { type: 'HIGHLIGHT_RESET' }
  | { type: 'RESET' };

export function searchReducer(
  state: SearchState,
  action: SearchAction,
): SearchState {
  switch (action.type) {
    case 'SET_QUERY': {
      if (state.query === action.query) return state;

      return { ...state, query: action.query, highlightedIndex: -1 };
    }

    case 'CLEAR_QUERY': {
      if (state.query === '') return state;
      return { ...state, query: '', highlightedIndex: -1 };
    }

    case 'COMMIT_QUERY': {
      const trimmed = action.query.trim();
      if (!trimmed) return state;
      return {
        ...state,
        recentSearches: pushRecent(state.recentSearches, trimmed),
      };
    }

    case 'ADD_RECENT': {
      const trimmed = action.term.trim();
      if (!trimmed) return state;
      return { ...state, recentSearches: pushRecent(state.recentSearches, trimmed) };
    }

    case 'REMOVE_RECENT': {
      const next = state.recentSearches.filter((t) => t !== action.term);
      if (next.length === state.recentSearches.length) return state;
      return { ...state, recentSearches: next };
    }

    case 'CLEAR_RECENT': {
      if (state.recentSearches.length === 0) return state;
      return { ...state, recentSearches: [] };
    }

    case 'HIGHLIGHT_NEXT': {
      if (action.total <= 0) return state;
      const next = (state.highlightedIndex + 1) % action.total;
      return { ...state, highlightedIndex: next };
    }

    case 'HIGHLIGHT_PREV': {
      if (action.total <= 0) return state;
      const prev =
        state.highlightedIndex <= 0
          ? action.total - 1
          : state.highlightedIndex - 1;
      return { ...state, highlightedIndex: prev };
    }

    case 'HIGHLIGHT_RESET': {
      if (state.highlightedIndex === -1) return state;
      return { ...state, highlightedIndex: -1 };
    }

    case 'RESET': {
      return initialSearchState;
    }

    default: {
      action satisfies never;
      return state;
    }
  }
}

function pushRecent(list: string[], term: string): string[] {

  const filtered = list.filter(
    (t) => t.toLowerCase() !== term.toLowerCase(),
  );
  return [term, ...filtered].slice(0, RECENT_LIMIT);
}
