import { products } from '@/data/products';
import type { ShippingMethod } from '@/types/checkout';

/* ─────────────────────────────────────────────
   Lectura de variables de entorno
   Las variables de Vite llegan siempre como string (o undefined),
   así que se validan una a una antes de usarlas. Si falta o es
   inválida, se usa el valor por defecto de la demo.
   ───────────────────────────────────────────── */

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

export const CONFIG = {
  /** Código ISO 4217. */
  currency,
  /** Locale para Intl. */
  locale,
  /** Símbolo literal que se usa en algunos lugares (microcopy, emails). */
  currencySymbol: 'S/',

  /**
   * Tasa de IGV (`VITE_TAX_RATE`). Configurable; no hardcodear 18 % en componentes.
   * Los precios mostrados la incluyen.
   */
  taxRate,
  pricesIncludeTax: true,

  /** Umbral de envío gratis en céntimos (`VITE_FREE_SHIPPING_THRESHOLD`, S/ 120). */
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

  /** Rangos del filtro de precio, en céntimos. */
  priceRange: {
    min: 0,
    // Conserva S/ 350 como mínimo y crece si se añaden productos más caros.
    max: Math.ceil(Math.max(35000, ...products.flatMap((p) =>
      p.variants.map((v) => v.price).filter(Number.isFinite),
    )) / 100) * 100,
  },

  /** Límite para mostrar "quedan N" en stock. */
  lowStockThreshold: 5,

  /** Días desde el tueste para mostrar el badge de frescura. */
  freshnessDays: 7,

  /** Entorno declarado en `VITE_APP_ENV`. */
  appEnv: readString(env.VITE_APP_ENV, 'development'),
} as const;

export const DEFAULT_SHIPPING_METHOD: ShippingMethod = 'standard';

/** Formatea un precio en céntimos sin depender de `lib/format` (evita ciclos). */
export function formatCents(cents: number): string {
  return new Intl.NumberFormat(CONFIG.locale, {
    style: 'currency',
    currency: CONFIG.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}