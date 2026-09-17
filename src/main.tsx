import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@/styles/index.css';
import { ToastProvider } from '@/app/providers/ToastProvider';
import { UIProvider } from '@/app/providers/UIProvider';
import { AuthProvider } from '@/app/providers/AuthProvider';
import { CartProvider } from '@/app/providers/CartProvider';
import { WishlistProvider } from '@/app/providers/WishlistProvider';
import { CheckoutProvider } from '@/app/providers/CheckoutProvider';
import { Router } from '@/app/router';
import { Toaster } from '@/components/ui/Toaster';

const container = document.getElementById('root');

if (!container) {
  throw new Error('No se encontró el elemento #root en el DOM.');
}

createRoot(container).render(
  <StrictMode>
    <ToastProvider>
      <UIProvider>
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <CheckoutProvider>
                <Router />
                <Toaster />
              </CheckoutProvider>
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </UIProvider>
    </ToastProvider>
  </StrictMode>,
);
