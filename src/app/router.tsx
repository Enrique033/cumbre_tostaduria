import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from 'react-router-dom';

import { AccountPage } from '@/pages/AccountPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { CookiesPage } from '@/pages/CookiesPage';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { ProductPage } from '@/pages/ProductPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ConfirmationPage } from '@/pages/ConfirmationPage';
import { AboutPage } from '@/pages/AboutPage';
import { HelpPage } from '@/pages/HelpPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SiteLayout } from '@/app/SiteLayout';

/**
 * Rutas de la aplicación.
 * `/checkout` y su confirmación viven fuera del layout del sitio
 * (usan su propio header minimalista).
 */
export const appRoutes: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/tienda', element: <CatalogPage /> },
      { path: '/producto/:slug', element: <ProductPage /> },
      { path: '/nosotros', element: <AboutPage /> },
      { path: '/cuenta', element: <AccountPage /> },
      { path: '/privacidad', element: <PrivacyPage /> },
      { path: '/terminos', element: <TermsPage /> },
      { path: '/cookies', element: <CookiesPage /> },
      { path: '/ayuda', element: <HelpPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/checkout', element: <CheckoutPage /> },
  { path: '/checkout/confirmacion/:orderId', element: <ConfirmationPage /> },
];

export function createAppRouter() {
  return createBrowserRouter(appRoutes);
}

const router = createAppRouter();

export function Router() {
  return <RouterProvider router={router} />;
}