/** Proveedor con el que se creó la cuenta. */
export type AuthProviderKind = 'local' | 'google';

/** Usuario autenticado (versión pública, sin credenciales). */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  provider: AuthProviderKind;
  avatar?: string;
  createdAt: string;
}

/** Credencial almacenada localmente (nunca la contraseña en claro). */
export interface StoredCredential {
  salt: string;
  hash: string;
}

/** Usuario tal como se guarda en el almacenamiento local. */
export interface StoredUser extends AuthUser {
  credential?: StoredCredential;
}

/** Dirección de envío guardada en la cuenta. */
export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  /** Ausente en direcciones antiguas, donde city contenía ciudad/distrito. */
  district?: string;
  city: string;
  region: string;
  postalCode: string;
  isDefault: boolean;
}

/** Método de pago guardado (solo metadatos, nunca el número completo). */
export interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  holder: string;
  expiry: string;
  isDefault: boolean;
}

/** Línea de pedido guardado. */
export interface OrderItemRecord {
  productId: string;
  name: string;
  variant?: string;
  grind?: string;
  qty: number;
  unitPrice: number;
  image?: string;
}

/** Pedido registrado en la cuenta. */
export interface OrderRecord {
  id: string;
  code: string;
  createdAt: string;
  total: number;
  items: OrderItemRecord[];
  address?: Address;
}

/** Frecuencia de envío de una suscripción de demostración. */
export type SubscriptionFrequency = 'quincenal' | 'mensual';

/** Estado de una suscripción de demostración. */
export type SubscriptionStatus = 'activa' | 'pausada' | 'cancelada';

/** Suscripción guardada en la cuenta (solo demostración local). */
export interface SubscriptionRecord {
  id: string;
  planId: string;
  frequency: SubscriptionFrequency;
  /** Slug del café elegido, o 'sorpresa' cuando lo elige el tostador. */
  coffeeSlug: string;
  status: SubscriptionStatus;
  /** Fecha ISO de la próxima entrega prevista (solo demo). */
  nextDeliveryAt?: string;
  /** Dirección de entrega preferida para la suscripción. */
  addressId?: string;
  /** Referencia de pago preferida (solo marca + últimos 4, nunca el número). */
  paymentId?: string;
  /** Entregas omitidas con “omitir próxima entrega”. */
  skippedCount?: number;
  createdAt: string;
  updatedAt: string;
}
