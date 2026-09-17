import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { UILayer } from '@/types/ui';

interface UIContextValue {
  /** Capa superior abierta, o null si ninguna. */
  openLayer: UILayer;
  openCart: () => void;
  openSearch: () => void;
  openMobileMenu: () => void;
  openWishlist: () => void;
  /** Abre el modal de inicio de sesión / registro. */
  openAuth: () => void;
  /** Cierra cualquier capa abierta. */
  close: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [openLayer, setOpenLayer] = useState<UILayer>(null);

  const openCart = useCallback(() => setOpenLayer('cart'), []);
  const openSearch = useCallback(() => setOpenLayer('search'), []);
  const openMobileMenu = useCallback(() => setOpenLayer('mobileMenu'), []);
  const openWishlist = useCallback(() => setOpenLayer('wishlist'), []);
  const openAuth = useCallback(() => setOpenLayer('auth'), []);
  const close = useCallback(() => setOpenLayer(null), []);

  const value = useMemo<UIContextValue>(
    () => ({ openLayer, openCart, openSearch, openMobileMenu, openWishlist, openAuth, close }),
    [openLayer, openCart, openSearch, openMobileMenu, openWishlist, openAuth, close],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI debe usarse dentro de <UIProvider>.');
  }
  return ctx;
}