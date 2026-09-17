export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number; // céntimos por envío
  cadence: string;
  includes: string[];
  highlight?: boolean;
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'sub-250',
    name: 'Mensual · 250 g',
    price: 5200,
    cadence: 'Un envío al mes',
    includes: [
      '250 g de café recién tostado',
      'Elección de origen o sorpresa del tostador',
      'Envío estándar incluido',
      '10 % de descuento en accesorios',
    ],
  },
  {
    id: 'sub-500',
    name: 'Quincenal · 500 g',
    price: 9400,
    cadence: 'Dos envíos al mes',
    includes: [
      '500 g de café cada dos semanas',
      'Elección de origen o sorpresa del tostador',
      'Envío express incluido',
      '15 % de descuento en accesorios',
      'Acceso anticipado a microlotes',
    ],
    highlight: true,
  },
];