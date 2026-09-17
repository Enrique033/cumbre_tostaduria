export type CheckoutStep = 1 | 2 | 3 | 4;
export type ShippingMethod = 'standard' | 'express';
export type PaymentMethod = 'card' | 'transfer' | 'yape';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  district: string;
  city: string;
  reference: string;
}

export interface CheckoutState {
  step: CheckoutStep;
  customer: CustomerInfo;
  shippingMethod: ShippingMethod | null;
  paymentMethod: PaymentMethod | null;
  errors: Record<string, string>;
  isSubmitting: boolean;
}
