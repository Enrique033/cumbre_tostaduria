import type { CategoryId } from '@/types/product';

export const routes = {
  home: () => '/',
  catalog: () => '/tienda',
  catalogByCategory: (categoryId: CategoryId) =>
    `/tienda?categoria=${categoryId}`,
  catalogByRegion: (region: string) =>
    `/tienda?categoria=cafe&region=${encodeURIComponent(region)}`,
  catalogSearch: (query: string) =>
    `/tienda?q=${encodeURIComponent(query)}`,
  product: (slug: string) => `/producto/${slug}`,
  checkout: () => '/checkout',
  checkoutStep: (step: 1 | 2 | 3 | 4) => `/checkout?paso=${step}`,
  confirmation: (orderId: string) => `/checkout/confirmacion/${orderId}`,
  account: () => '/cuenta',
  accountTab: (tab: 'perfil' | 'pedidos' | 'suscripcion' | 'direcciones' | 'pagos' | 'seguridad') =>
    `/cuenta?tab=${tab}`,
  privacy: () => '/privacidad',
  terms: () => '/terminos',
  cookies: () => '/cookies',
  about: () => '/nosotros',
  help: () => '/ayuda',
  helpAnchor: (anchor: string) => `/ayuda#${anchor}`,
  aboutAnchor: (anchor: string) => `/nosotros#${anchor}`,
} as const;

/** Genera un número de pedido ficticio. */
export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const seq = Math.floor(10000 + Math.random() * 89999);
  return `CUM-${year}-${seq}`;
}