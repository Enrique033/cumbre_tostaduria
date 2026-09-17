export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  variant?: ToastVariant;
  title: string;
  description?: string;
   
  duration?: number;
}

export type ToastInput = Omit<Toast, 'id'>;

export type UILayer = 'cart' | 'search' | 'mobileMenu' | 'wishlist' | 'auth' | null;
