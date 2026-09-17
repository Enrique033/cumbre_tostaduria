import type { Review } from '@/types/product';

/** Reseñas ficticias del universo demo de CUMBRE. */
export const reviews: Review[] = [
  // — Producto 1: Cajamarca · La Esperanza —
  {
    id: 'rev-001-01',
    productId: 'cum-001',
    author: 'Andrea V.',
    rating: 5,
    title: 'El jazmín aparece apenas lo sirves',
    body: 'Llegó tostado hace tres días, se nota en la taza. Lo preparé en V60 y el aroma llena la cocina. Repetiré.',
    createdAt: '2026-09-07',
    demo: true,
  },
  {
    id: 'rev-001-02',
    productId: 'cum-001',
    author: 'Rodrigo M.',
    rating: 5,
    body: 'Mi tercer pedido. Consistente. Ojalá hubiera más stock del de 1 kg.',
    createdAt: '2026-08-28',
    demo: true,
  },
  {
    id: 'rev-001-03',
    productId: 'cum-001',
    author: 'Camila R.',
    rating: 4,
    body: 'Excelente café. Le quito una estrella porque el envío express llegó un día tarde.',
    createdAt: '2026-08-15',
    demo: true,
  },
  {
    id: 'rev-001-04',
    productId: 'cum-001',
    author: 'Lucía T.',
    rating: 5,
    body: 'Es mi primer Geisha y entiendo la fama. Muy aromático, se siente el durazno.',
    createdAt: '2026-08-02',
    demo: true,
  },

  // — Producto 2: Cusco · La Convención —
  {
    id: 'rev-002-01',
    productId: 'cum-002',
    author: 'Diego F.',
    rating: 5,
    body: 'Relación calidad-precio imbatible. Chocolate y naranja, tal como dice la ficha.',
    createdAt: '2026-09-01',
    demo: true,
  },
  {
    id: 'rev-002-02',
    productId: 'cum-002',
    author: 'Sofía L.',
    rating: 4,
    body: 'Muy bueno para el día a día. Tostado medio, funciona en espresso y en prensa.',
    createdAt: '2026-08-20',
    demo: true,
  },

  // — Producto 4: Blend Casa Cumbre —
  {
    id: 'rev-004-01',
    productId: 'cum-004',
    author: 'Marco A.',
    rating: 5,
    body: 'El de todos los días. Buen cuerpo, no amarga. Perfecto para la máquina de casa.',
    createdAt: '2026-09-03',
    demo: true,
  },
  {
    id: 'rev-004-02',
    productId: 'cum-004',
    author: 'Paola N.',
    rating: 5,
    body: 'Lo compro cada mes. Es el que tomo en la oficina.',
    createdAt: '2026-08-22',
    demo: true,
  },

  // — Producto 8: Dripper V60 —
  {
    id: 'rev-008-01',
    productId: 'cum-008',
    author: 'Renzo C.',
    rating: 5,
    body: 'Cerámica sólida, se calienta bien. Mejor que el plástico que tenía antes.',
    createdAt: '2026-08-30',
    demo: true,
  },
  {
    id: 'rev-008-02',
    productId: 'cum-008',
    author: 'Inés B.',
    rating: 4,
    body: 'Buena calidad. El blanco hueso es más cálido que en las fotos, me gustó.',
    createdAt: '2026-08-14',
    demo: true,
  },

  // — Producto 9: Molinillo —
  {
    id: 'rev-009-01',
    productId: 'cum-009',
    author: 'Tomás E.',
    rating: 5,
    body: 'Muele muy uniforme. Para V60 es un cambio total respecto al molinillo de cuchillas.',
    createdAt: '2026-08-25',
    demo: true,
  },

  // — Producto 12: Kit Inicio V60 —
  {
    id: 'rev-012-01',
    productId: 'cum-012',
    author: 'Valeria H.',
    rating: 5,
    body: 'Regalo para mi hermana. Llegó todo impecable, ella ya lo está usando.',
    createdAt: '2026-09-05',
    demo: true,
  },
  {
    id: 'rev-012-02',
    productId: 'cum-012',
    author: 'Pablo G.',
    rating: 5,
    body: 'El kit que necesitaba para empezar. Nada de sobra, nada de menos.',
    createdAt: '2026-08-18',
    demo: true,
  },
];

export function reviewsForProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}
