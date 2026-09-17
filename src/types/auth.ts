export type AuthProviderKind = 'local' | 'google';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  provider: AuthProviderKind;
  avatar?: string;
  createdAt: string;
}

export interface StoredCredential {
  salt: string;
  hash: string;
}

export interface StoredUser extends AuthUser {
  credential?: StoredCredential;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
   
  district?: string;
  city: string;
  region: string;
  postalCode: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  holder: string;
  expiry: string;
  isDefault: boolean;
}

export interface OrderItemRecord {
  productId: string;
  name: string;
  variant?: string;
  grind?: string;
  qty: number;
  unitPrice: number;
  image?: string;
}

export interface OrderRecord {
  id: string;
  code: string;
  createdAt: string;
  total: number;
  items: OrderItemRecord[];
  address?: Address;
}

export type SubscriptionFrequency = 'quincenal' | 'mensual';

export type SubscriptionStatus = 'activa' | 'pausada' | 'cancelada';

export interface SubscriptionRecord {
  id: string;
  planId: string;
  frequency: SubscriptionFrequency;
   
  coffeeSlug: string;
  status: SubscriptionStatus;
   
  nextDeliveryAt?: string;
   
  addressId?: string;
   
  paymentId?: string;
   
  skippedCount?: number;
  createdAt: string;
  updatedAt: string;
}
