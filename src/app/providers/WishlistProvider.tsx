import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';

import { useLocalStorage } from '@/hooks/useLocalStorage';

const STORAGE_KEY = 'cumbre.wishlist';
const MAX_ITEMS = 60;

interface WishlistContextValue {
  /** IDs de producto guardados, en orden de guardado. */
  ids: string[];
  count: number;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

/**
 * Favoritos persistidos en localStorage.
 * Solo se guardan IDs: los datos del producto siempre salen del catálogo,
 * así nunca quedan precios o imágenes obsoletas en el almacenamiento.
 */
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>(STORAGE_KEY, []);

  const has = useCallback((productId: string) => ids.includes(productId), [ids]);

  const toggle = useCallback(
    (productId: string) => {
      setIds((prev) => {
        if (prev.includes(productId)) {
          return prev.filter((id) => id !== productId);
        }
        return [...prev, productId].slice(-MAX_ITEMS);
      });
    },
    [setIds],
  );

  const remove = useCallback(
    (productId: string) => {
      setIds((prev) => prev.filter((id) => id !== productId));
    },
    [setIds],
  );

  const clear = useCallback(() => setIds([]), [setIds]);

  const value = useMemo<WishlistContextValue>(
    () => ({ ids, count: ids.length, has, toggle, remove, clear }),
    [ids, has, toggle, remove, clear],
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist debe usarse dentro de <WishlistProvider>.');
  }
  return ctx;
}