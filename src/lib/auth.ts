import type { Address, OrderRecord, PaymentMethod, StoredUser, SubscriptionRecord } from '../types/auth';

export const sessionKeys = {
  session: 'cumbre.session.userId',
  users: 'cumbre.users',
  account: (userId: string, kind: 'addresses' | 'payments' | 'orders' | 'subscription') =>
    `cumbre.account.${userId}.${kind}`,
} as const;

export function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {

  }
}

export function randomSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function listUsers(): StoredUser[] {
  return readJSON<StoredUser[]>(sessionKeys.users) ?? [];
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const target = email.trim().toLowerCase();
  return listUsers().find((u) => u.email === target);
}

export function getUserById(id: string): StoredUser | undefined {
  return listUsers().find((u) => u.id === id);
}

export function saveUser(user: StoredUser): void {
  const users = listUsers().filter((u) => u.id !== user.id);
  users.push(user);
  writeJSON(sessionKeys.users, users);
}

export function updateUser(id: string, patch: Partial<StoredUser>): StoredUser | undefined {
  const users = listUsers();
  const index = users.findIndex((u) => u.id === id);
  const existing = users[index];
  if (index === -1 || !existing) return undefined;
  const next: StoredUser = { ...existing, ...patch, id };
  users[index] = next;
  writeJSON(sessionKeys.users, users);
  return next;
}

export function getSessionUserId(): string | null {
  return readJSON<string>(sessionKeys.session);
}

export function setSessionUserId(id: string): void {
  writeJSON(sessionKeys.session, id);
}

export function clearSession(): void {
  try {
    localStorage.removeItem(sessionKeys.session);
  } catch {

  }
}

export function listAddresses(userId: string): Address[] {
  return readJSON<Address[]>(sessionKeys.account(userId, 'addresses')) ?? [];
}

export function writeAddresses(userId: string, addresses: Address[]): void {
  writeJSON(sessionKeys.account(userId, 'addresses'), addresses);
}

export function listPaymentMethods(userId: string): PaymentMethod[] {
  return readJSON<PaymentMethod[]>(sessionKeys.account(userId, 'payments')) ?? [];
}

export function writePaymentMethods(userId: string, methods: PaymentMethod[]): void {
  writeJSON(sessionKeys.account(userId, 'payments'), methods);
}

export function listOrders(userId: string): OrderRecord[] {
  return readJSON<OrderRecord[]>(sessionKeys.account(userId, 'orders')) ?? [];
}

export function writeOrders(userId: string, orders: OrderRecord[]): void {
  writeJSON(sessionKeys.account(userId, 'orders'), orders);
}

export function readSubscription(userId: string): SubscriptionRecord | null {
  return readJSON<SubscriptionRecord>(sessionKeys.account(userId, 'subscription'));
}

export function writeSubscription(userId: string, value: SubscriptionRecord | null): void {
  const key = sessionKeys.account(userId, 'subscription');
  try {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {

  }
}
