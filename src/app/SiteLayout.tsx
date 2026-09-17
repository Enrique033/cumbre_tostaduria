import { AuthModal } from '@/components/auth/AuthModal';

import { Outlet } from 'react-router-dom';

import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WishlistDrawer } from '@/components/wishlist/WishlistDrawer';
import { SearchOverlay } from '@/components/discovery/SearchOverlay';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { CookieBanner } from '@/components/layout/CookieBanner';

/**
 * Layout del sitio: barra de anuncios, header con navegación,
 * contenido y footer. Incluye las capas globales (carrito,
 * favoritos, búsqueda, menú móvil) que necesitan contexto de router.
 */
export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Header />

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Capas globales */}
      <AuthModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <MobileMenu />
      <CookieBanner />
    </div>
  );
}