import type { Address, OrderItemRecord, OrderRecord, PaymentMethod, SubscriptionFrequency } from '../types/auth';
import {
  listAddresses,
  listOrders,
  listPaymentMethods,
  readSubscription,
  uid,
  writeAddresses,
  writeOrders,
  writePaymentMethods,
  writeSubscription,
} from './auth';
import { subscriptionPlans } from '@/data/subscription';
import { products } from '@/data/products';

/** Datos de cuenta del usuario autenticado. */
export interface AccountData {
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  orders: OrderRecord[];
  subscription: ReturnType<typeof readSubscription>;
}

export function fetchAccount(userId: string): AccountData {
  return {
    addresses: listAddresses(userId),
    paymentMethods: listPaymentMethods(userId),
    orders: listOrders(userId),
    subscription: readSubscription(userId),
  };
}

/* ------------------------- Direcciones ------------------------- */

export interface AddressDraft {
  id?: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  district?: string;
  city: string;
  region: string;
  postalCode: string;
  isDefault?: boolean;
}

export function upsertAddress(userId: string, draft: AddressDraft): Address[] {
  const current = listAddresses(userId);
  const isDefault = draft.isDefault ?? current.length === 0;
  let saved: Address;
  let next: Address[];

  if (draft.id) {
    const existing = current.find((a) => a.id === draft.id);
    saved = { ...existing, ...draft, id: draft.id, isDefault };
    next = current.map((a) => (a.id === draft.id ? saved : a));
  } else {
    saved = { ...draft, id: uid('adr'), isDefault };
    next = [...current, saved];
  }

  if (saved.isDefault) {
    next = next.map((a) => ({ ...a, isDefault: a.id === saved.id }));
  }

  writeAddresses(userId, next);
  return next;
}

export function removeAddress(userId: string, id: string): Address[] {
  const next = listAddresses(userId).filter((a) => a.id !== id);
  const first = next[0];
  if (first && !next.some((a) => a.isDefault)) {
    next[0] = { ...first, isDefault: true };
  }
  writeAddresses(userId, next);
  return next;
}

export function makeDefaultAddress(userId: string, id: string): Address[] {
  const next = listAddresses(userId).map((a) => ({ ...a, isDefault: a.id === id }));
  writeAddresses(userId, next);
  return next;
}

/* ----------------------- Métodos de pago ----------------------- */

export interface PaymentDraft {
  id?: string;
  number?: string;
  brand?: string;
  last4?: string;
  holder: string;
  expiry: string;
  isDefault?: boolean;
}

function detectBrand(digits: string): string {
  if (digits.startsWith('4')) return 'Visa';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Tarjeta';
}

export function upsertPaymentMethod(userId: string, draft: PaymentDraft): PaymentMethod[] {
  const current = listPaymentMethods(userId);
  const digits = (draft.number ?? '').replace(/\D/g, '');
  const brand = draft.brand ?? (digits ? detectBrand(digits) : 'Tarjeta');
  const last4 = draft.last4 ?? digits.slice(-4);
  const isDefault = draft.isDefault ?? current.length === 0;
  let saved: PaymentMethod;
  let next: PaymentMethod[];

  if (draft.id) {
    saved = { id: draft.id, brand, last4, holder: draft.holder, expiry: draft.expiry, isDefault };
    next = current.map((m) => (m.id === draft.id ? saved : m));
  } else {
    saved = { id: uid('pay'), brand, last4, holder: draft.holder, expiry: draft.expiry, isDefault };
    next = [...current, saved];
  }

  if (saved.isDefault) {
    next = next.map((m) => ({ ...m, isDefault: m.id === saved.id }));
  }

  writePaymentMethods(userId, next);
  return next;
}

export function removePaymentMethod(userId: string, id: string): PaymentMethod[] {
  const next = listPaymentMethods(userId).filter((m) => m.id !== id);
  const first = next[0];
  if (first && !next.some((m) => m.isDefault)) {
    next[0] = { ...first, isDefault: true };
  }
  writePaymentMethods(userId, next);
  return next;
}

export function makeDefaultPaymentMethod(userId: string, id: string): PaymentMethod[] {
  const next = listPaymentMethods(userId).map((m) => ({ ...m, isDefault: m.id === id }));
  writePaymentMethods(userId, next);
  return next;
}

/* ------------------------ Suscripción (demo) ------------------------- */

/** Opciones de café disponibles para la suscripción de demostración. */
export function subscriptionCoffeeOptions(): { value: string; label: string }[] {
  const coffees = products.filter((p) => p.category === 'cafe');
  return [
    { value: 'sorpresa', label: 'Sorpresa del tostador' },
    ...coffees.map((coffee) => ({ value: coffee.slug, label: coffee.name })),
  ];
}

/** Frecuencias válidas de la suscripción de demostración. */
export const SUBSCRIPTION_FREQUENCIES: SubscriptionFrequency[] = ['mensual', 'quincenal'];

export interface SubscriptionDraft {
  planId: string;
  frequency: SubscriptionFrequency;
  coffeeSlug: string;
  /** Dirección de entrega elegida (opcional, demo). */
  addressId?: string;
  /** Referencia de pago elegida (opcional, demo). */
  paymentId?: string;
}

/**
 * Activa o reemplaza la suscripción de demostración del usuario.
 * Valida plan, frecuencia, café, dirección y pago; no genera cobros ni envíos.
 */
export function activateSubscription(userId: string, draft: SubscriptionDraft) {
  if (!draft.planId.trim()) throw new Error('Elige un plan para continuar.');
  if (!subscriptionPlans.some((plan) => plan.id === draft.planId)) {
    throw new Error('El plan elegido no existe.');
  }
  if (!SUBSCRIPTION_FREQUENCIES.includes(draft.frequency)) {
    throw new Error('Elige una frecuencia válida.');
  }
  if (!draft.coffeeSlug.trim()) throw new Error('Elige un café para tu suscripción.');
  const options = subscriptionCoffeeOptions().map((option) => option.value);
  if (!options.includes(draft.coffeeSlug)) {
    throw new Error('El café elegido no está disponible.');
  }
  if (draft.addressId) {
    const known = listAddresses(userId).some((address) => address.id === draft.addressId);
    if (!known) throw new Error('La dirección de entrega ya no existe.');
  }
  if (draft.paymentId) {
    const known = listPaymentMethods(userId).some((method) => method.id === draft.paymentId);
    if (!known) throw new Error('El método de pago elegido ya no existe.');
  }
  const now = new Date().toISOString();
  const previous = readSubscription(userId);
  const frequencyChanged = previous?.frequency !== draft.frequency;
  const subscription = {
    id: previous?.id ?? uid('sub'),
    planId: draft.planId,
    frequency: draft.frequency,
    coffeeSlug: draft.coffeeSlug,
    addressId: draft.addressId || undefined,
    paymentId: draft.paymentId || undefined,
    status: 'activa' as const,
    nextDeliveryAt: nextDeliveryDate(draft.frequency, frequencyChanged ? 0 : (previous?.skippedCount ?? 0)),
    skippedCount: frequencyChanged ? 0 : (previous?.skippedCount ?? 0),
    createdAt: previous?.createdAt ?? now,
    updatedAt: now,
  };
  writeSubscription(userId, subscription);
  return subscription;
}

/** Calcula la próxima entrega sumando la frecuencia más las entregas omitidas. */
export function nextDeliveryDate(frequency: SubscriptionFrequency, skippedCount = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + (frequency === 'quincenal' ? 14 : 30) * (skippedCount + 1));
  return date.toISOString();
}

/** Omite la próxima entrega prevista (solo demostración, sin cobros). */
export function skipNextDelivery(userId: string) {
  const current = readSubscription(userId);
  if (!current) throw new Error('No tienes una suscripción activa.');
  if (current.status !== 'activa') throw new Error('Solo puedes omitir entregas de una suscripción activa.');
  const skippedCount = (current.skippedCount ?? 0) + 1;
  const subscription = {
    ...current,
    skippedCount,
    nextDeliveryAt: nextDeliveryDate(current.frequency, skippedCount),
    updatedAt: new Date().toISOString(),
  };
  writeSubscription(userId, subscription);
  return subscription;
}

/** Pausa o reanuda la suscripción de demostración. */
export function setSubscriptionPaused(userId: string, paused: boolean) {
  const current = readSubscription(userId);
  if (!current) throw new Error('No tienes una suscripción activa.');
  if (current.status === 'cancelada') throw new Error('La suscripción ya fue cancelada.');
  const subscription = {
    ...current,
    status: (paused ? 'pausada' : 'activa') as 'pausada' | 'activa',
    updatedAt: new Date().toISOString(),
  };
  writeSubscription(userId, subscription);
  return subscription;
}

/** Cancela la suscripción de demostración. */
export function cancelSubscription(userId: string) {
  const current = readSubscription(userId);
  if (!current) throw new Error('No tienes una suscripción activa.');
  const subscription = {
    ...current,
    status: 'cancelada' as const,
    updatedAt: new Date().toISOString(),
  };
  writeSubscription(userId, subscription);
  return subscription;
}

/* ---------------------------- Pedidos --------------------------- */

export interface OrderDraft {
  code: string;
  total: number;
  items: OrderItemRecord[];
  address?: Address;
}

/** Registra un pedido evitando duplicados por código de orden. */
export function saveOrder(userId: string, draft: OrderDraft): OrderRecord[] {
  const existing = listOrders(userId);
  if (existing.some((o) => o.code === draft.code)) {
    return existing;
  }
  const order: OrderRecord = {
    id: uid('ord'),
    code: draft.code,
    createdAt: new Date().toISOString(),
    total: draft.total,
    items: draft.items,
    address: draft.address,
  };
  const next = [order, ...existing];
  writeOrders(userId, next);
  return next;
}
