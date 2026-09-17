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

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export function formatDate(input: string | number | Date): string {
  return shortDateFormatter.format(new Date(input));
}

export function formatLongDate(input: string | number | Date): string {
  return longDateFormatter.format(new Date(input));
}

export function relativeDays(input: string | number | Date): number {
  const date = new Date(input);
  const today = new Date();

  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const ms = today.getTime() - date.getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

export function relativeDaysLabel(input: string | number | Date): string {
  const days = relativeDays(input);
  if (days === 0) return 'hoy';
  if (days === 1) return 'ayer';
  return `hace ${days} días`;
}

export function formatDateRange(from: Date, to: Date): string {
  return `${shortDateFormatter.format(from)} – ${shortDateFormatter.format(to)}`;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
