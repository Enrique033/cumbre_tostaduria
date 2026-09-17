import type { ShippingMethod } from '@/types/checkout';

export interface ShippingOption {
  id: ShippingMethod;
  label: string;
  eta: string;
  price: number; // céntimos
  description: string;
}

export const shippingOptions: ShippingOption[] = [
  {
    id: 'standard',
    label: 'Envío estándar',
    eta: '3 – 5 días hábiles',
    price: 1200,
    description: 'Gratis en pedidos desde S/ 120',
  },
  {
    id: 'express',
    label: 'Envío express',
    eta: '24 – 48 horas (Lima)',
    price: 2200,
    description: 'Solo Lima Metropolitana',
  },
];