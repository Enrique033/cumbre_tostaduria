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

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Header />

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <AuthModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <MobileMenu />
      <CookieBanner />
    </div>
  );
}
