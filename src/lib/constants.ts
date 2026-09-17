import type { BadgeType, Grind, Process, Roast, SortOption } from '@/types/product';
import type { PaymentMethod } from '@/types/checkout';

export const GRIND_LABELS: Record<Grind, string> = {
  grano: 'Grano entero',
  v60: 'V60',
  prensa: 'Prensa francesa',
  espresso: 'Espresso',
  moka: 'Moka',
};

export const PROCESS_LABELS: Record<Process, string> = {
  lavado: 'Lavado',
  natural: 'Natural',
  honey: 'Honey',
  anaerobico: 'Anaeróbico',
};

export const ROAST_LABELS: Record<Roast, string> = {
  claro: 'Claro',
  medio: 'Medio',
  oscuro: 'Oscuro',
};

export const BADGE_LABELS: Record<BadgeType, string> = {
  nuevo: 'Nuevo',
  destacado: 'Destacado',
  'mas-vendido': 'Más vendido',
  oferta: 'Oferta',
  agotado: 'Agotado',
};

export const SORT_LABELS: Record<SortOption, string> = {
  relevance: 'Relevancia',
  'price-asc': 'Precio: menor a mayor',
  'price-desc': 'Precio: mayor a menor',
  newest: 'Más recientes',
  'bestseller': 'Más vendidos',
  rating: 'Mejor valorados',
};

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  card: 'Tarjeta',
  transfer: 'Transferencia bancaria',
  yape: 'Yape',
};

export const REGIONS = [
  'Cajamarca',
  'Cusco',
  'Amazonas',
  'San Martín',
  'Junín',
] as const;

export const SEARCH_SUGGESTIONS = [
  'Geisha',
  'Cajamarca',
  'V60',
  'Espresso',
  'Tueste claro',
] as const;
