import { products } from '@/data/products';
import type { ShippingMethod } from '@/types/checkout';

function readString(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function readNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

const env = import.meta.env ?? {};

const taxRate = readNumber(env.VITE_TAX_RATE, 0.18);
const freeShippingThreshold = readNumber(env.VITE_FREE_SHIPPING_THRESHOLD, 12000);
const currency = readString(env.VITE_CURRENCY, 'PEN');
const locale = readString(env.VITE_LOCALE, 'es-PE');
const whatsappNumber = readString(env.VITE_WHATSAPP_NUMBER, '');
const newsletterEndpoint = readString(env.VITE_NEWSLETTER_ENDPOINT, '');

export const CONFIG = {
   
  currency,
   
  locale,
   
  currencySymbol: 'S/',

  taxRate,
  pricesIncludeTax: true,

  freeShippingThreshold,

  shippingRates: {
    standard: {
      label: 'Envío estándar',
      eta: '3 – 5 días hábiles',
      price: 1200,
    },
    express: {
      label: 'Envío express',
      eta: '24 – 48 horas (Lima)',
      price: 2200,
    },
  } satisfies Record<ShippingMethod, { label: string; eta: string; price: number }>,

  priceRange: {
    min: 0,

    max: Math.ceil(Math.max(35000, ...products.flatMap((p) =>
      p.variants.map((v) => v.price).filter(Number.isFinite),
    )) / 100) * 100,
  },

  lowStockThreshold: 5,

  freshnessDays: 7,

  appEnv: readString(env.VITE_APP_ENV, 'development'),
  whatsappNumber,
  newsletterEndpoint,
} as const;

export const DEFAULT_SHIPPING_METHOD: ShippingMethod = 'standard';

export function formatCents(cents: number): string {
  return new Intl.NumberFormat(CONFIG.locale, {
    style: 'currency',
    currency: CONFIG.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
