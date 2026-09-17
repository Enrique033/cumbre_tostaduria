import { CONFIG } from './config';

const priceFormatter = new Intl.NumberFormat(CONFIG.locale, {
  style: 'currency',
  currency: CONFIG.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const shortDateFormatter = new Intl.DateTimeFormat(CONFIG.locale, {
  day: 'numeric',
  month: 'short',
});

const longDateFormatter = new Intl.DateTimeFormat(CONFIG.locale, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/**
 * Formatea un precio en céntimos a string localizado.
 * `7800` → `"S/ 78.00"`
 */
export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

/** Fecha corta: "12 sep". */
export function formatDate(input: string | number | Date): string {
  return shortDateFormatter.format(new Date(input));
}

/** Fecha larga: "12 de septiembre de 2026". */
export function formatLongDate(input: string | number | Date): string {
  return longDateFormatter.format(new Date(input));
}

/**
 * Días transcurridos desde una fecha hasta hoy.
 * Devuelve 0 si es hoy.
 */
export function relativeDays(input: string | number | Date): number {
  const date = new Date(input);
  const today = new Date();

  // Normaliza a medianoche local para evitar off-by-one.
  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const ms = today.getTime() - date.getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

/** "hace 3 días" · "hoy" · "ayer". */
export function relativeDaysLabel(input: string | number | Date): string {
  const days = relativeDays(input);
  if (days === 0) return 'hoy';
  if (days === 1) return 'ayer';
  return `hace ${days} días`;
}

/** Rango corto de fechas para estimación de entrega: "12 – 15 sep". */
export function formatDateRange(from: Date, to: Date): string {
  return `${shortDateFormatter.format(from)} – ${shortDateFormatter.format(to)}`;
}

/** Padding numérico para contadores: 7 → "07". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}