import type { Product } from '@/types/product';

/** Devuelve ISO date de hace N días. */
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export const products: Product[] = [
  // ─────────────────────────────────────────────
  // 1 · Cajamarca · Finca La Esperanza
  // ─────────────────────────────────────────────
  {
    id: 'cum-001',
    slug: 'cajamarca-finca-la-esperanza',
    name: 'Cajamarca · Finca La Esperanza',
    subtitle: 'Geisha · Lavado',
    category: 'cafe',
    origin: {
      region: 'Cajamarca',
      zone: 'Jaén',
      farm: 'Finca La Esperanza',
      producer: 'Familia Quispe',
      altitude: 1950,
      variety: 'Geisha',
      process: 'lavado',
      score: 88,
    },
    shortDescription:
      'Un Geisha de altura con la flor y la fruta en primer plano. Tostado claro para preservar su aroma más delicado.',
    longDescription:
      'La Finca La Esperanza está a 1 950 msnm, en la zona alta de Jaén. La familia Quispe trabaja la variedad Geisha en parcelas pequeñas, con fermentación en tanque por 36 horas y secado en camas elevadas durante 14 días. El resultado es una taza luminosa, con acidez cítrica y un final largo a miel.\n\nTostamos este lote en perfil claro, en cargas de 12 kg, para no tapar las notas florales. Recomendamos consumirlo entre los días 7 y 30 posteriores al tueste.',
    tastingNotes: ['Jazmín', 'Durazno', 'Miel', 'Bergamota'],
    roast: 'claro',
    images: [
      {
        src: '/img/products/cum-001-01.jpg',
        alt: 'Bolsa de café CUMBRE Cajamarca Finca La Esperanza',
      },
      {
        src: '/img/products/cum-001-02.jpg',
        alt: 'Café Cajamarca molido en cuenco blanco junto a granos enteros',
      },
      {
        src: '/img/products/cum-001-03.jpg',
        alt: 'Café Cajamarca servido en taza tras prepararlo en V60',
      },
    ],
    rating: 4.9,
    reviewCount: 38,
    tags: ['microlote', 'geisha', 'lavado', 'altura', 'tueste claro', 'filtro'],
    badges: ['nuevo', 'destacado'],
    variants: [
      { id: 'cum-001-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 7800, stock: 24, sku: 'CUM-001-250-G' },
      { id: 'cum-001-250g-v60', label: '250 g · V60', weight: 250, grind: 'v60', price: 7800, stock: 18, sku: 'CUM-001-250-V' },
      { id: 'cum-001-250g-prensa', label: '250 g · Prensa', weight: 250, grind: 'prensa', price: 7800, stock: 12, sku: 'CUM-001-250-P' },
      { id: 'cum-001-250g-espresso', label: '250 g · Espresso', weight: 250, grind: 'espresso', price: 7800, stock: 15, sku: 'CUM-001-250-E' },
      { id: 'cum-001-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 14200, stock: 10, sku: 'CUM-001-500-G' },
      { id: 'cum-001-500g-v60', label: '500 g · V60', weight: 500, grind: 'v60', price: 14200, stock: 7, sku: 'CUM-001-500-V' },
      { id: 'cum-001-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 26500, stock: 4, sku: 'CUM-001-1KG-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Cajamarca · Jaén' },
      { label: 'Finca', value: 'La Esperanza' },
      { label: 'Productor', value: 'Familia Quispe' },
      { label: 'Altitud', value: '1 950 msnm' },
      { label: 'Variedad', value: 'Geisha' },
      { label: 'Proceso', value: 'Lavado · 36 h de fermentación' },
      { label: 'Secado', value: 'Camas elevadas, 14 días' },
      { label: 'Puntaje', value: '88 pts SCA' },
      { label: 'Tueste', value: 'Claro' },
      { label: 'Peso', value: '250 g / 500 g / 1 kg' },
    ],
    roastedAt: daysAgo(3),
    createdAt: '2026-08-15',
  },

  // ─────────────────────────────────────────────
  // 2 · Cusco · Valle de La Convención
  // ─────────────────────────────────────────────
  {
    id: 'cum-002',
    slug: 'cusco-valle-la-convencion',
    name: 'Cusco · Valle de La Convención',
    subtitle: 'Caturra · Lavado',
    category: 'cafe',
    origin: {
      region: 'Cusco',
      zone: 'La Convención',
      producer: 'Cooperativa ficticia',
      altitude: 1700,
      variety: 'Caturra',
      process: 'lavado',
      score: 84,
    },
    shortDescription:
      'Un Caturra clásico de la ceja de selva cusqueña. Cuerpo medio, dulzor a panela y un final a cacao.',
    longDescription:
      'Este lote viene de la zona de La Convención, en la ceja de selva cusqueña. Es un Caturra lavado, secado al sol en patios de cemento. La taza es equilibrada, con un dulzor que recuerda a la panela y un fondo de cacao.\n\nTostamos en perfil medio para que funcione bien tanto en filtro como en espresso. Es nuestro café más versátil.',
    tastingNotes: ['Cacao', 'Naranja', 'Panela'],
    roast: 'medio',
    images: [
      {
        src: '/img/products/cum-002-01.jpg',
        alt: 'Bolsa de café Cusco de la Cooperativa La Convención',
      },
      {
        src: '/img/products/cum-002-02.jpg',
        alt: 'Taza de café Cusco recién preparado',
      },
      {
        src: '/img/products/cum-002-03.jpg',
        alt: 'Taza de café Cusco servida en mesa de madera',
      },
    ],
    rating: 4.8,
    reviewCount: 52,
    tags: ['caturra', 'lavado', 'equilibrado', 'espresso', 'filtro'],
    badges: ['mas-vendido'],
    variants: [
      { id: 'cum-002-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5200, stock: 40, sku: 'CUM-002-250-G' },
      { id: 'cum-002-250g-v60', label: '250 g · V60', weight: 250, grind: 'v60', price: 5200, stock: 32, sku: 'CUM-002-250-V' },
      { id: 'cum-002-250g-prensa', label: '250 g · Prensa', weight: 250, grind: 'prensa', price: 5200, stock: 22, sku: 'CUM-002-250-P' },
      { id: 'cum-002-250g-espresso', label: '250 g · Espresso', weight: 250, grind: 'espresso', price: 5200, stock: 28, sku: 'CUM-002-250-E' },
      { id: 'cum-002-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 9400, stock: 18, sku: 'CUM-002-500-G' },
      { id: 'cum-002-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 17600, stock: 8, sku: 'CUM-002-1KG-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Cusco · La Convención' },
      { label: 'Productor', value: 'Cooperativa La Convención' },
      { label: 'Altitud', value: '1 700 msnm' },
      { label: 'Variedad', value: 'Caturra' },
      { label: 'Proceso', value: 'Lavado · secado al sol' },
      { label: 'Puntaje', value: '84 pts SCA' },
      { label: 'Tueste', value: 'Medio' },
      { label: 'Peso', value: '250 g / 500 g / 1 kg' },
    ],
    roastedAt: daysAgo(5),
    createdAt: '2026-06-10',
  },

  // ─────────────────────────────────────────────
  // 3 · Amazonas · Rodríguez de Mendoza
  // ─────────────────────────────────────────────
  {
    id: 'cum-003',
    slug: 'amazonas-rodriguez-de-mendoza',
    name: 'Amazonas · Rodríguez de Mendoza',
    subtitle: 'Bourbon · Lavado',
    category: 'cafe',
    origin: {
      region: 'Amazonas',
      zone: 'Rodríguez de Mendoza',
      altitude: 1850,
      variety: 'Bourbon',
      process: 'lavado',
      score: 86,
    },
    shortDescription:
      'Un Bourbon del norte peruano. Flor de azahar, mandarina y un caramelo que se queda en el final.',
    longDescription:
      'Rodríguez de Mendoza es una de las zonas más altas del norte peruano. Este Bourbon lavado viene de parcelas entre 1 800 y 1 900 msnm, con sombra de árboles nativos y fermentación tradicional.\n\nLa taza es aromática, con la flor de azahar adelante y una acidez cítrica de mandarina. El final a caramelo lo hace muy fácil de tomar.',
    tastingNotes: ['Flor de azahar', 'Mandarina', 'Caramelo'],
    roast: 'claro',
    images: [
      {
        src: '/img/products/cum-003-01.jpg',
        alt: 'Bolsa de café Amazonas Rodríguez de Mendoza',
      },
      {
        src: '/img/products/cum-003-02.jpg',
        alt: 'Café Amazonas Rodríguez de Mendoza preparado en espresso',
      },
      {
        src: '/img/products/cum-003-03.jpg',
        alt: 'Desayuno con café Amazonas, bollería y jugo',
      },
    ],
    rating: 4.7,
    reviewCount: 24,
    tags: ['bourbon', 'lavado', 'norte', 'filtro', 'aromatico'],
    badges: [],
    variants: [
      { id: 'cum-003-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5800, stock: 18, sku: 'CUM-003-250-G' },
      { id: 'cum-003-250g-v60', label: '250 g · V60', weight: 250, grind: 'v60', price: 5800, stock: 14, sku: 'CUM-003-250-V' },
      { id: 'cum-003-250g-prensa', label: '250 g · Prensa', weight: 250, grind: 'prensa', price: 5800, stock: 9, sku: 'CUM-003-250-P' },
      { id: 'cum-003-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 10500, stock: 6, sku: 'CUM-003-500-G' },
      { id: 'cum-003-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 19600, stock: 3, sku: 'CUM-003-1KG-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Amazonas · Rodríguez de Mendoza' },
      { label: 'Altitud', value: '1 850 msnm' },
      { label: 'Variedad', value: 'Bourbon' },
      { label: 'Proceso', value: 'Lavado' },
      { label: 'Puntaje', value: '86 pts SCA' },
      { label: 'Tueste', value: 'Claro' },
      { label: 'Peso', value: '250 g / 500 g / 1 kg' },
    ],
    roastedAt: daysAgo(4),
    createdAt: '2026-07-05',
  },

  // ─────────────────────────────────────────────
  // 4 · Blend Casa Cumbre
  // ─────────────────────────────────────────────
  {
    id: 'cum-004',
    slug: 'blend-casa-cumbre',
    name: 'Blend Casa Cumbre',
    subtitle: 'Blend · Tueste medio',
    category: 'cafe',
    origin: {
      region: 'Cajamarca · Cusco · Amazonas',
      process: 'lavado',
    },
    shortDescription:
      'Nuestro blend de todos los días. Chocolate, avellana y un final largo. Funciona en cualquier método.',
    longDescription:
      'Mezclamos tres orígenes para construir un café consistente y fácil de tomar. La base es Cusco, con Cajamarca para el dulzor y Amazonas para el aroma.\n\nEs nuestro café más vendido y el que usamos en la barra. Funciona igual de bien en espresso, moka, prensa francesa o V60.',
    tastingNotes: ['Chocolate', 'Avellana', 'Naranja'],
    roast: 'medio',
    images: [
      {
        src: '/img/products/cum-004-01.jpg',
        alt: 'Granos del Blend Casa Cumbre con tueste medio',
      },
      {
        src: '/img/products/cum-004-02.jpg',
        alt: 'Blend Casa Cumbre servido en taza de espresso',
      },
      {
        src: '/img/products/cum-004-03.jpg',
        alt: 'Granos del Blend Casa Cumbre sobre fondo oscuro',
      },
    ],
    rating: 4.8,
    reviewCount: 84,
    tags: ['blend', 'espresso', 'versatil', 'diario'],
    badges: ['mas-vendido'],
    variants: [
      { id: 'cum-004-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 4200, stock: 60, sku: 'CUM-004-250-G' },
      { id: 'cum-004-250g-espresso', label: '250 g · Espresso', weight: 250, grind: 'espresso', price: 4200, stock: 45, sku: 'CUM-004-250-E' },
      { id: 'cum-004-250g-moka', label: '250 g · Moka', weight: 250, grind: 'moka', price: 4200, stock: 30, sku: 'CUM-004-250-M' },
      { id: 'cum-004-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 7600, stock: 25, sku: 'CUM-004-500-G' },
      { id: 'cum-004-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 14200, stock: 12, sku: 'CUM-004-1KG-G' },
    ],
    specifications: [
      { label: 'Composición', value: 'Cusco 50% · Cajamarca 30% · Amazonas 20%' },
      { label: 'Proceso', value: 'Lavado' },
      { label: 'Tueste', value: 'Medio' },
      { label: 'Peso', value: '250 g / 500 g / 1 kg' },
    ],
    roastedAt: daysAgo(2),
    createdAt: '2025-11-01',
  },

  // ─────────────────────────────────────────────
  // 5 · San Martín · Lote Anaeróbico (AGOTADO)
  // ─────────────────────────────────────────────
  {
    id: 'cum-005',
    slug: 'san-martin-lote-anaerobico',
    name: 'San Martín · Lote Anaeróbico',
    subtitle: 'Caturra · Fermentación anaeróbica',
    category: 'cafe',
    origin: {
      region: 'San Martín',
      zone: 'Lamas',
      altitude: 1400,
      variety: 'Caturra',
      process: 'anaerobico',
      score: 87,
    },
    shortDescription:
      'Un experimento de la familia Ruiz. Fermentación anaeróbica de 72 horas. Frutos rojos y ron.',
    longDescription:
      'Este lote es un experimento limitado: fermentación anaeróbica en tanque sellado por 72 horas, seguido de secado lento a la sombra. El resultado es un café intenso, con notas a frutos rojos y un fondo que recuerda al ron.\n\nEs un café polarizante. Si te gustan los procesos experimentales, este es para ti. Producción limitada a 60 kg.',
    tastingNotes: ['Frutos rojos', 'Ron', 'Cacao'],
    roast: 'medio',
    images: [
      {
        src: '/img/products/cum-005-01.jpg',
        alt: 'Cerezas de café maduras en la rama antes de la cosecha',
      },
      {
        src: '/img/products/cum-005-02.jpg',
        alt: 'Cerezas de café en la rama durante la cosecha del lote',
      },
      {
        src: '/img/products/cum-005-03.jpg',
        alt: 'Canasta tejida con café natural secado al sol',
      },
    ],
    rating: 4.9,
    reviewCount: 16,
    tags: ['anaerobico', 'experimental', 'edicion limitada'],
    badges: ['agotado'],
    variants: [
      { id: 'cum-005-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 6800, stock: 0, sku: 'CUM-005-250-G' },
      { id: 'cum-005-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 12400, stock: 0, sku: 'CUM-005-500-G' },
    ],
    specifications: [
      { label: 'Región', value: 'San Martín · Lamas' },
      { label: 'Altitud', value: '1 400 msnm' },
      { label: 'Variedad', value: 'Caturra' },
      { label: 'Proceso', value: 'Anaeróbico · 72 h' },
      { label: 'Puntaje', value: '87 pts SCA' },
      { label: 'Tueste', value: 'Medio' },
      { label: 'Producción', value: '60 kg' },
    ],
    roastedAt: daysAgo(14),
    createdAt: '2026-08-25',
  },

  // ─────────────────────────────────────────────
  // 6 · Junín · Chanchamayo (OFERTA · Lote de la semana)
  // ─────────────────────────────────────────────
  {
    id: 'cum-006',
    slug: 'junin-chanchamayo',
    name: 'Junín · Chanchamayo',
    subtitle: 'Typica · Lavado',
    category: 'cafe',
    origin: {
      region: 'Junín',
      zone: 'Chanchamayo',
      altitude: 1600,
      variety: 'Typica',
      process: 'lavado',
      score: 83,
    },
    shortDescription:
      'Un Typica tradicional de la selva central. Cacao, nuez y azúcar morena. Sin pretensiones, siempre bien.',
    longDescription:
      'Chanchamayo es una de las zonas cafetaleras más antiguas del Perú. Este Typica lavado es un clásico: cuerpo medio, acidez suave, y un perfil que recuerda al cacao y a la nuez.\n\nLo sacamos de nuestro catálogo regular porque estamos rotando el stock. Aprovecha mientras esté disponible.',
    tastingNotes: ['Cacao', 'Nuez', 'Azúcar morena'],
    roast: 'medio',
    images: [
      {
        src: '/img/products/cum-006-01.jpg',
        alt: 'Granos de café Junín Chanchamayo recién tostados',
      },
      {
        src: '/img/products/cum-006-02.jpg',
        alt: 'Café Junín Chanchamayo preparado en prensa francesa',
      },
      {
        src: '/img/products/cum-006-03.jpg',
        alt: 'Preparación del café Junín en dripper cónico',
      },
    ],
    rating: 4.6,
    reviewCount: 31,
    tags: ['typica', 'lavado', 'clasico', 'oferta'],
    badges: ['oferta'],
    variants: [
      { id: 'cum-006-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 3800, compareAtPrice: 4600, stock: 14, sku: 'CUM-006-250-G' },
      { id: 'cum-006-250g-prensa', label: '250 g · Prensa', weight: 250, grind: 'prensa', price: 3800, compareAtPrice: 4600, stock: 8, sku: 'CUM-006-250-P' },
      { id: 'cum-006-250g-moka', label: '250 g · Moka', weight: 250, grind: 'moka', price: 3800, compareAtPrice: 4600, stock: 6, sku: 'CUM-006-250-M' },
      { id: 'cum-006-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 6900, compareAtPrice: 8400, stock: 5, sku: 'CUM-006-500-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Junín · Chanchamayo' },
      { label: 'Altitud', value: '1 600 msnm' },
      { label: 'Variedad', value: 'Typica' },
      { label: 'Proceso', value: 'Lavado' },
      { label: 'Puntaje', value: '83 pts SCA' },
      { label: 'Tueste', value: 'Medio' },
      { label: 'Peso', value: '250 g / 500 g' },
    ],
    roastedAt: daysAgo(6),
    createdAt: '2025-12-01',
  },

  // ─────────────────────────────────────────────
  // 7 · Prensa francesa Cumbre 600 ml
  // ─────────────────────────────────────────────
  {
    id: 'cum-007',
    slug: 'prensa-francesa-cumbre-600',
    name: 'Prensa francesa Cumbre 600 ml',
    subtitle: 'Vidrio borosilicato + acero inoxidable',
    category: 'equipos',
    shortDescription:
      'Prensa francesa de 600 ml. Vidrio borosilicato resistente al choque térmico y filtro de acero de cuatro piezas.',
    longDescription:
      'Una prensa francesa simple y bien hecha. El cuerpo es de vidrio borosilicato, resistente a cambios bruscos de temperatura. El émbolo tiene un filtro de acero inoxidable de cuatro piezas que retiene los sedimentos sin apretar demasiado el café.\n\nCapacidad de 600 ml, suficiente para tres tazas de 200 ml. Se desmonta por completo para limpiar.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-007-01.jpg',
        alt: 'Prensa francesa de acero inoxidable y vidrio',
      },
      {
        src: '/img/products/cum-007-02.jpg',
        alt: 'Prensa francesa con café preparado, lista para servir',
      },
      {
        src: '/img/products/cum-007-03.jpg',
        alt: 'Preparando café en la prensa francesa Cumbre',
      },
    ],
    rating: 4.7,
    reviewCount: 22,
    tags: ['prensa', 'equipos', 'vidrio'],
    badges: ['oferta'],
    variants: [
      { id: 'cum-007-std', label: '600 ml', price: 12900, compareAtPrice: 15900, stock: 12, sku: 'CUM-007-600' },
    ],
    specifications: [
      { label: 'Capacidad', value: '600 ml (3 tazas)' },
      { label: 'Material', value: 'Vidrio borosilicato + acero inoxidable' },
      { label: 'Filtro', value: 'Acero de 4 piezas' },
      { label: 'Desmontable', value: 'Sí, todas las piezas' },
      { label: 'Apto lavavajillas', value: 'Sí' },
    ],
    createdAt: '2026-03-20',
  },

  // ─────────────────────────────────────────────
  // 8 · Dripper V60 cerámica 02
  // ─────────────────────────────────────────────
  {
    id: 'cum-008',
    slug: 'dripper-v60-ceramica-02',
    name: 'Dripper V60 cerámica 02',
    subtitle: 'Cerámica esmaltada · Tamaño 02',
    category: 'equipos',
    shortDescription:
      'Dripper cónico tamaño 02, cerámica esmaltada. Retiene mejor la temperatura que el plástico.',
    longDescription:
      'El V60 de cerámica retiene el calor de forma notablemente mejor que las versiones de plástico, lo que ayuda a mantener una temperatura estable durante toda la extracción.\n\nEl tamaño 02 sirve de 1 a 4 tazas. Compatible con filtros V60 02 estándar. Disponible en blanco hueso y negro mate.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-008-01.jpg',
        alt: 'Dripper V60 de cerámica con filtro de papel',
      },
      {
        src: '/img/products/cum-008-02.jpg',
        alt: 'Preparación manual en V60 sobre la barra',
      },
      {
        src: '/img/products/cum-008-03.jpg',
        alt: 'Vertido de agua sobre el V60 con balanza',
      },
    ],
    rating: 4.9,
    reviewCount: 47,
    tags: ['v60', 'equipos', 'ceramica', 'filtro'],
    badges: ['destacado'],
    variants: [
      { id: 'cum-008-hueso', label: 'Blanco hueso', price: 8900, stock: 20, sku: 'CUM-008-HUESO' },
      { id: 'cum-008-negro', label: 'Negro mate', price: 8900, stock: 15, sku: 'CUM-008-NEGRO' },
    ],
    specifications: [
      { label: 'Tamaño', value: '02 (1–4 tazas)' },
      { label: 'Material', value: 'Cerámica esmaltada' },
      { label: 'Filtros', value: 'V60 02 estándar' },
      { label: 'Colores', value: 'Blanco hueso · Negro mate' },
      { label: 'Apto lavavajillas', value: 'Sí' },
    ],
    createdAt: '2026-04-10',
  },

  // ─────────────────────────────────────────────
  // 9 · Molinillo manual de muelas cónicas
  // ─────────────────────────────────────────────
  {
    id: 'cum-009',
    slug: 'molinillo-manual-muelas-conicas',
    name: 'Molinillo manual de muelas cónicas',
    subtitle: 'Acero inoxidable + cerámica',
    category: 'equipos',
    shortDescription:
      'Molinillo manual con muelas cónicas de cerámica. Ajuste de molienda de espresso a prensa francesa.',
    longDescription:
      'Un molinillo manual bien construido, con muelas cónicas de cerámica que no transmiten calor al café. El ajuste de molienda va desde espresso hasta prensa francesa, con clics perceptibles que permiten volver a un punto conocido.\n\nCapacidad de 30 g de café en grano. Cuerpo de acero inoxidable con agarre texturizado. La manivela se desmonta para guardarlo cómodamente.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-009-01.jpg',
        alt: 'Molinillo manual con muelas cónicas de cerámica',
      },
      {
        src: '/img/products/cum-009-02.jpg',
        alt: 'Detalle de las muelas cónicas del molinillo',
      },
      {
        src: '/img/products/cum-009-03.jpg',
        alt: 'Molinillo manual de muelas sobre la mesa',
      },
    ],
    rating: 4.8,
    reviewCount: 35,
    tags: ['molinillo', 'equipos', 'ceramica'],
    badges: ['destacado'],
    variants: [
      { id: 'cum-009-std', label: 'Único', price: 24900, stock: 8, sku: 'CUM-009-STD' },
    ],
    specifications: [
      { label: 'Capacidad', value: '30 g de café en grano' },
      { label: 'Muelas', value: 'Cónicas de cerámica' },
      { label: 'Ajuste', value: 'De espresso a prensa francesa' },
      { label: 'Cuerpo', value: 'Acero inoxidable' },
      { label: 'Manivela', value: 'Desmontable' },
    ],
    createdAt: '2026-05-02',
  },

  // ─────────────────────────────────────────────
  // 10 · Balanza de precisión 0,1 g
  // ─────────────────────────────────────────────
  {
    id: 'cum-010',
    slug: 'balanza-precision-01g',
    name: 'Balanza de precisión 0,1 g',
    subtitle: 'Hasta 3 kg · Resolución 0,1 g',
    category: 'accesorios',
    shortDescription:
      'Balanza de cocina con resolución de 0,1 g. Imprescindible para pesar café y agua en cada preparación.',
    longDescription:
      'Una balanza precisa y rápida, con resolución de 0,1 g y capacidad de hasta 3 kg. Responde al instante cuando añades agua, lo que la hace ideal para preparar V60 con receta.\n\nIncluye temporizador integrado, función tara y apagado automático. Batería recargable por USB-C. Superficie de silicona resistente al calor.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-010-01.jpg',
        alt: 'Balanza de precisión con granos de café en la taza',
      },
      {
        src: '/img/products/cum-010-02.jpg',
        alt: 'Balanza de precisión sobre la mesa de preparación',
      },
      {
        src: '/img/products/cum-010-03.jpg',
        alt: 'Balanza digital pesando café para V60',
      },
    ],
    rating: 4.7,
    reviewCount: 19,
    tags: ['balanza', 'accesorios', 'precision'],
    badges: [],
    variants: [
      { id: 'cum-010-std', label: 'Única', price: 13900, stock: 18, sku: 'CUM-010-STD' },
    ],
    specifications: [
      { label: 'Resolución', value: '0,1 g' },
      { label: 'Capacidad', value: '3 kg' },
      { label: 'Temporizador', value: 'Integrado' },
      { label: 'Carga', value: 'USB-C' },
      { label: 'Superficie', value: 'Silicona resistente al calor' },
    ],
    createdAt: '2026-04-22',
  },

  // ─────────────────────────────────────────────
  // 11 · Tazas de cata 180 ml (par)
  // ─────────────────────────────────────────────
  {
    id: 'cum-011',
    slug: 'tazas-de-cata-180',
    name: 'Tazas de cata 180 ml (par)',
    subtitle: 'Cerámica · Dos unidades',
    category: 'accesorios',
    shortDescription:
      'Par de tazas de cerámica de 180 ml. Paredes gruesas para mantener la temperatura. Dos colores disponibles.',
    longDescription:
      'Tazas de 180 ml con paredes gruesas que retienen el calor durante toda la toma. El borde ligeramente redondeado permite beber sin que el líquido se derrame.\n\nSe venden en pares. Disponibles en blanco hueso y negro mate. Aptas para lavavajillas y microondas.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-011-01.jpg',
        alt: 'Par de tazas de cerámica blanco hueso',
      },
      {
        src: '/img/products/cum-011-02.jpg',
        alt: 'Tazas de cata servidas en una bandeja',
      },
      {
        src: '/img/products/cum-011-03.jpg',
        alt: 'Mesa de cata con tazas de cerámica alineadas',
      },
    ],
    rating: 4.8,
    reviewCount: 26,
    tags: ['tazas', 'accesorios', 'ceramica', 'regalo'],
    badges: ['nuevo'],
    variants: [
      { id: 'cum-011-hueso', label: 'Blanco hueso', price: 6800, stock: 22, sku: 'CUM-011-HUESO' },
      { id: 'cum-011-negro', label: 'Negro mate', price: 6800, stock: 18, sku: 'CUM-011-NEGRO' },
    ],
    specifications: [
      { label: 'Capacidad', value: '180 ml cada una' },
      { label: 'Material', value: 'Cerámica' },
      { label: 'Unidades', value: 'Par' },
      { label: 'Colores', value: 'Blanco hueso · Negro mate' },
      { label: 'Apto lavavajillas', value: 'Sí' },
    ],
    createdAt: '2026-08-01',
  },

  // ─────────────────────────────────────────────
  // 12 · Kit Inicio V60
  // ─────────────────────────────────────────────
  {
    id: 'cum-012',
    slug: 'kit-inicio-v60',
    name: 'Kit Inicio V60',
    subtitle: 'Dripper + filtros + jarra + cuchara',
    category: 'kits',
    shortDescription:
      'Todo lo necesario para empezar a preparar V60 en casa. Ahorras S/ 51 respecto a comprar por separado.',
    longDescription:
      'El kit que nos hubiera gustado tener cuando empezamos. Incluye un dripper V60 02 de cerámica, 100 filtros de papel, una jarra de vidrio graduada de 400 ml y una cuchara dosificadora de acero inoxidable.\n\nTodo lo que necesitas para preparar tu primer V60. El café se vende por separado para que puedas elegir el que más te guste.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-012-01.jpg',
        alt: 'Kit Inicio V60: dripper, jarra y filtros',
      },
      {
        src: '/img/products/cum-012-02.jpg',
        alt: 'Dripper V60 con filtro de papel antes de verter el agua',
      },
      {
        src: '/img/products/cum-012-03.jpg',
        alt: 'Preparación de V60 en casa con el Kit Inicio',
      },
    ],
    rating: 4.9,
    reviewCount: 41,
    tags: ['kit', 'v60', 'regalo', 'principiantes', 'oferta'],
    badges: ['destacado', 'oferta'],
    variants: [
      { id: 'cum-012-std', label: 'Kit completo', price: 28900, compareAtPrice: 34000, stock: 7, sku: 'CUM-012-KIT' },
    ],
    specifications: [
      { label: 'Incluye', value: 'Dripper V60 02 + 100 filtros + jarra 400 ml + cuchara' },
      { label: 'Material del dripper', value: 'Cerámica esmaltada' },
      { label: 'Jarra', value: 'Vidrio borosilicato graduado' },
      { label: 'Filtros', value: '100 unidades V60 02' },
      { label: 'Ahorro', value: 'S/ 51 vs. compra individual' },
    ],
    createdAt: '2026-07-20',
  },

  // ─────────────────────────────────────────────
  // 13 · Kit Finca · Café + Tazas
  // ─────────────────────────────────────────────
  {
    id: 'cum-013',
    slug: 'kit-finca-cafe-tazas',
    name: 'Kit Finca · Café + Tazas',
    subtitle: 'Café a elección + par de tazas',
    category: 'kits',
    shortDescription:
      'Elige un café de 250 g y llévate un par de tazas de cata. Un regalo fácil de acertar.',
    longDescription:
      'Un kit pensado para regalar. Incluye un café de 250 g a elección (entre los disponibles) y un par de tazas de cata de 180 ml.\n\nPuedes indicar en la nota del pedido qué café quieres. Si no especificas, enviamos el Blend Casa Cumbre.',
    tastingNotes: [],
    images: [
      {
        src: '/img/products/cum-013-01.jpg',
        alt: 'Kit Finca con café y par de tazas de cata',
      },
      {
        src: '/img/products/cum-013-02.jpg',
        alt: 'Tazas de cata durante una sesión de catación',
      },
      {
        src: '/img/products/cum-013-03.jpg',
        alt: 'Dos tazas de café listas para compartir',
      },
    ],
    rating: 4.8,
    reviewCount: 12,
    tags: ['kit', 'regalo', 'cafe', 'tazas'],
    badges: ['nuevo'],
    variants: [
      { id: 'cum-013-std', label: 'Kit completo', price: 15600, stock: 14, sku: 'CUM-013-KIT' },
    ],
    specifications: [
      { label: 'Incluye', value: 'Café 250 g a elección + par de tazas de cata' },
      { label: 'Cafés disponibles', value: 'Cualquiera con stock en el momento del pedido' },
      { label: 'Tazas', value: '180 ml · Cerámica' },
    ],
    createdAt: '2026-08-10',
  },

  // 14 · Huánuco Honey
  {
    id: 'cum-014',
    slug: 'huanuco-tingo-maria-honey',
    name: 'Huánuco · Tingo María Honey',
    subtitle: 'Caturra · Honey rojo',
    category: 'cafe',
    origin: { region: 'Huánuco', zone: 'Tingo María', farm: 'Finca Alto Paujil', producer: 'Familia Rojas', altitude: 1650, variety: 'Caturra', process: 'honey', score: 85 },
    shortDescription: 'Honey rojo de selva alta. Piña madura, panela y cuerpo sedoso.',
    longDescription: 'En Alto Paujil el café se seca con mucílago 18 días. Taza dulce y redonda, ideal para prensa y moka.\n\nTueste medio-claro para cuidar el dulzor.',
    tastingNotes: ['Piña', 'Panela', 'Cacao'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-014-01.jpg', alt: 'Granos de café Huánuco Honey' },
      { src: '/img/products/cum-014-02.jpg', alt: 'Taza de café con libro en mesa de madera' },
      { src: '/img/products/cum-014-03.jpg', alt: 'Café molido listo para preparar' },
    ],
    rating: 4.7,
    reviewCount: 21,
    tags: ['honey', 'huanuco', 'dulce'],
    badges: ['nuevo'],
    variants: [
      { id: 'cum-014-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5600, stock: 26, sku: 'CUM-014-250-G' },
      { id: 'cum-014-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 10200, stock: 10, sku: 'CUM-014-500-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Huánuco · Tingo María' },
      { label: 'Proceso', value: 'Honey rojo · 18 días' },
      { label: 'Puntaje', value: '85 pts SCA' },
      { label: 'Tueste', value: 'Medio' },
    ],
    roastedAt: daysAgo(3),
    createdAt: '2026-08-18',
  },

  // 15 · Puno Natural
  {
    id: 'cum-015',
    slug: 'puno-sandia-typica-natural',
    name: 'Puno · Sandia Natural',
    subtitle: 'Typica · Natural',
    category: 'cafe',
    origin: { region: 'Puno', zone: 'Sandia', farm: 'Finca Tunquimayo', altitude: 1900, variety: 'Typica', process: 'natural', score: 86 },
    shortDescription: 'Natural de altura. Arándanos, vino tinto y chocolate oscuro.',
    longDescription: 'Typica secado entero 22 días en camas elevadas. Natural limpio y memorable.\n\nDéjalo reposar 10 días post-tueste.',
    tastingNotes: ['Arándanos', 'Vino tinto', 'Chocolate oscuro'],
    roast: 'claro',
    images: [
      { src: '/img/products/cum-015-01.jpg', alt: 'Granos tostados Puno Sandia' },
      { src: '/img/products/cum-015-02.jpg', alt: 'Cerezas de café en la mano' },
      { src: '/img/products/cum-015-03.jpg', alt: 'Capuchino con chocolate · Puno Sandia' },
    ],
    rating: 4.8,
    reviewCount: 19,
    tags: ['natural', 'puno', 'afrutado'],
    badges: ['nuevo', 'destacado'],
    variants: [
      { id: 'cum-015-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 6400, stock: 20, sku: 'CUM-015-250-G' },
      { id: 'cum-015-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 11600, stock: 8, sku: 'CUM-015-500-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Puno · Sandia' },
      { label: 'Proceso', value: 'Natural · 22 días' },
      { label: 'Puntaje', value: '86 pts SCA' },
      { label: 'Tueste', value: 'Claro' },
    ],
    roastedAt: daysAgo(4),
    createdAt: '2026-08-20',
  },

  // 16 · Piura Huancabamba
  {
    id: 'cum-016',
    slug: 'piura-huancabamba-caturra',
    name: 'Piura · Huancabamba',
    subtitle: 'Caturra · Lavado',
    category: 'cafe',
    origin: { region: 'Piura', zone: 'Huancabamba', altitude: 1750, variety: 'Caturra', process: 'lavado', score: 84 },
    shortDescription: 'Lavado brillante. Manzana verde, caramelo y té negro.',
    longDescription: 'Huancabamba, joya de Piura. Fermentado 24 h y secado al sol.\n\nFresco y cotidiano, perfecto para el día a día.',
    tastingNotes: ['Manzana verde', 'Caramelo', 'Té negro'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-016-01.jpg', alt: 'Granos tostados de Huancabamba' },
      { src: '/img/products/cum-016-02.jpg', alt: 'Taza de café al amanecer' },
      { src: '/img/products/cum-016-03.jpg', alt: 'Taza de café Piura Huancabamba' },
    ],
    rating: 4.6, reviewCount: 27, tags: ['lavado', 'piura', 'diario'], badges: ['mas-vendido'],
    variants: [
      { id: 'cum-016-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 4800, stock: 34, sku: 'CUM-016-250-G' },
      { id: 'cum-016-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 8800, stock: 14, sku: 'CUM-016-500-G' },
      { id: 'cum-016-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 16500, stock: 6, sku: 'CUM-016-1KG-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Piura · Huancabamba' },
      { label: 'Tueste', value: 'Medio' },
      { label: 'Puntaje', value: '84 pts SCA' },
    ],
    roastedAt: daysAgo(2), createdAt: '2026-05-18',
  },

  // 17 · Pasco Villa Rica Honey
  {
    id: 'cum-017',
    slug: 'pasco-villa-rica-honey',
    name: 'Pasco · Villa Rica Honey',
    subtitle: 'Bourbon · Honey amarillo',
    category: 'cafe',
    origin: { region: 'Pasco', zone: 'Villa Rica', altitude: 1550, variety: 'Bourbon', process: 'honey', score: 85 },
    shortDescription: 'Miel, durazno y vainilla. Dulzor largo sin pesadez.',
    longDescription: 'Bourbon honey secado a la sombra. Ideal para Chemex y V60.',
    tastingNotes: ['Miel', 'Durazno', 'Vainilla'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-017-01.jpg', alt: 'Granos con cuchara de madera · Pasco' },
      { src: '/img/products/cum-017-02.jpg', alt: 'Prensa francesa con Pasco Honey' },
      { src: '/img/products/cum-017-03.jpg', alt: 'Macro de granos Villa Rica' },
    ],
    rating: 4.7, reviewCount: 18, tags: ['honey', 'pasco', 'dulce'], badges: [],
    variants: [
      { id: 'cum-017-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5400, stock: 28, sku: 'CUM-017-250-G' },
      { id: 'cum-017-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 9800, stock: 12, sku: 'CUM-017-500-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Pasco · Villa Rica' },
      { label: 'Proceso', value: 'Honey amarillo' },
      { label: 'Tueste', value: 'Medio' },
    ],
    roastedAt: daysAgo(5), createdAt: '2026-06-22',
  },

  // 18 · Cajamarca Reserva Natural
  {
    id: 'cum-018',
    slug: 'cajamarca-jaen-reserva-natural',
    name: 'Cajamarca · Jaén Reserva',
    subtitle: 'Catuai · Natural',
    category: 'cafe',
    origin: { region: 'Cajamarca', zone: 'Jaén', farm: 'Finca El Cedro', altitude: 1800, variety: 'Catuai', process: 'natural', score: 87 },
    shortDescription: 'Reserva natural. Fresa, chocolate con leche y azúcar rubia.',
    longDescription: 'Cerezas seleccionadas una por una, 20 días en camas africanas. Solo 80 kg.',
    tastingNotes: ['Fresa', 'Chocolate con leche', 'Azúcar rubia'],
    roast: 'claro',
    images: [
      { src: '/img/products/cum-018-01.jpg', alt: 'Granos de café Jaén Reserva' },
      { src: '/img/products/cum-018-02.jpg', alt: 'Café de goteo · Jaén Reserva' },
      { src: '/img/products/cum-018-03.jpg', alt: 'Tazas con Cajamarca Jaén' },
    ],
    rating: 4.9, reviewCount: 15, tags: ['natural', 'cajamarca', 'limitado'], badges: ['nuevo', 'destacado'],
    variants: [
      { id: 'cum-018-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 7200, stock: 16, sku: 'CUM-018-250-G' },
    ],
    specifications: [
      { label: 'Región', value: 'Cajamarca · Jaén' },
      { label: 'Proceso', value: 'Natural · 20 días' },
      { label: 'Producción', value: '80 kg' },
    ],
    roastedAt: daysAgo(1), createdAt: '2026-08-28',
  },

  // 19 · Cusco Espresso Oscuro
  {
    id: 'cum-019',
    slug: 'cusco-quillabamba-espresso',
    name: 'Cusco · Quillabamba Espresso',
    subtitle: 'Blend · Tueste oscuro',
    category: 'cafe',
    origin: { region: 'Cusco', zone: 'Quillabamba', altitude: 1500, variety: 'Caturra · Typica', process: 'lavado', score: 83 },
    shortDescription: 'Tueste oscuro. Crema densa, cacao amargo y panela quemada.',
    longDescription: 'Mezcla para espresso: cuerpo alto y crema persistente. También va en moka.',
    tastingNotes: ['Cacao amargo', 'Panela quemada', 'Especias'],
    roast: 'oscuro',
    images: [
      { src: '/img/products/cum-019-01.jpg', alt: 'Grupo de erogación de máquina espresso' },
      { src: '/img/products/cum-019-02.jpg', alt: 'Espresso en taza con fondo desenfocado' },
      { src: '/img/products/cum-019-03.jpg', alt: 'Granos de tueste oscuro Quillabamba' },
    ],
    rating: 4.6, reviewCount: 33, tags: ['espresso', 'oscuro', 'intenso'], badges: ['mas-vendido'],
    variants: [
      { id: 'cum-019-250g-espresso', label: '250 g · Espresso', weight: 250, grind: 'espresso', price: 4600, stock: 30, sku: 'CUM-019-250-E' },
      { id: 'cum-019-1kg-grano', label: '1 kg · Grano entero', weight: 1000, grind: 'grano', price: 15800, stock: 9, sku: 'CUM-019-1KG-G' },
    ],
    specifications: [{ label: 'Región', value: 'Cusco · Quillabamba' }, { label: 'Tueste', value: 'Oscuro' }],
    roastedAt: daysAgo(6), createdAt: '2026-02-14',
  },

  // 20 · Descafeinado
  {
    id: 'cum-020',
    slug: 'amazonas-descafeinado-suizo',
    name: 'Amazonas · Descafeinado',
    subtitle: 'Bourbon · Swiss Water',
    category: 'cafe',
    origin: { region: 'Amazonas', zone: 'Lonya Grande', altitude: 1700, variety: 'Bourbon', process: 'lavado', score: 83 },
    shortDescription: 'Descafeinado rico. Chocolate, maní y caramelo.',
    longDescription: 'Swiss Water sin químicos. Menos de 0.1% cafeína, ideal para la noche.',
    tastingNotes: ['Chocolate', 'Maní', 'Caramelo'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-020-01.jpg', alt: 'Granos en tazón · Descafeinado Amazonas' },
      { src: '/img/products/cum-020-02.jpg', alt: 'Latte con arte · Descafeinado' },
      { src: '/img/products/cum-020-03.jpg', alt: 'Bolsa de Descafeinado Amazonas' },
    ],
    rating: 4.5, reviewCount: 22, tags: ['descafeinado', 'noche'], badges: ['nuevo'],
    variants: [
      { id: 'cum-020-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5900, stock: 18, sku: 'CUM-020-250-G' },
      { id: 'cum-020-500g-grano', label: '500 g · Grano entero', weight: 500, grind: 'grano', price: 10800, stock: 7, sku: 'CUM-020-500-G' },
    ],
    specifications: [{ label: 'Proceso decafe', value: 'Swiss Water' }, { label: 'Tueste', value: 'Medio' }],
    roastedAt: daysAgo(7), createdAt: '2026-07-30',
  },

  // 21 · San Martín Honey (nuevo café)
  {
    id: 'cum-021',
    slug: 'san-martin-moyobamba-honey',
    name: 'San Martín · Moyobamba Honey',
    subtitle: 'Catimor · Honey negro',
    category: 'cafe',
    origin: { region: 'San Martín', zone: 'Moyobamba', altitude: 1350, variety: 'Catimor', process: 'honey', score: 84 },
    shortDescription: 'Honey negro achocolatado. Fudge, plátano y azúcar morena.',
    longDescription: 'Honey negro de 15 días. Perfil goloso que funciona en leche y en frío.',
    tastingNotes: ['Fudge', 'Plátano', 'Azúcar morena'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-021-01.jpg', alt: 'Granos San Martín Moyobamba' },
      { src: '/img/products/cum-021-02.jpg', alt: 'Taza con plato · Moyobamba Honey' },
      { src: '/img/products/cum-021-03.jpg', alt: 'Camino entre cafetales' },
    ],
    rating: 4.6, reviewCount: 12, tags: ['honey', 'san-martin'], badges: ['nuevo'],
    variants: [
      { id: 'cum-021-250g-grano', label: '250 g · Grano entero', weight: 250, grind: 'grano', price: 5200, stock: 22, sku: 'CUM-021-250-G' },
    ],
    specifications: [{ label: 'Región', value: 'San Martín · Moyobamba' }, { label: 'Tueste', value: 'Medio' }],
    roastedAt: daysAgo(4), createdAt: '2026-08-24',
  },

  // 22 · Chemex 6 tazas
  {
    id: 'cum-022',
    slug: 'chemex-clasica-6-tazas',
    name: 'Chemex clásica · 6 tazas',
    subtitle: 'Vidrio + madera · 900 ml',
    category: 'equipos',
    shortDescription: 'La icónica Chemex. Taza limpia y dulce con filtros gruesos.',
    longDescription: 'Vidrio borosilicato, collar de madera. 900 ml para 2-4 personas. Incluye 3 filtros.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-022-01.jpg', alt: 'Diseño original de Peter Schlumbohm (1941)' },
      { src: '/img/products/cum-022-02.jpg', alt: 'Chemex clásica en la barra' },
      { src: '/img/products/cum-022-03.jpg', alt: 'Chemex preparada junto a un libro' },
    ],
    rating: 4.8, reviewCount: 17, tags: ['chemex', 'filtro'], badges: ['destacado'],
    variants: [{ id: 'cum-022-std', label: '6 tazas · 900 ml', price: 32900, stock: 9, sku: 'CUM-022-CHEMEX' }],
    specifications: [{ label: 'Capacidad', value: '900 ml' }, { label: 'Incluye', value: '3 filtros' }],
    createdAt: '2026-05-25',
  },

  // 23 · AeroPress
  {
    id: 'cum-023',
    slug: 'aeropress-original',
    name: 'AeroPress Original',
    subtitle: 'Inmersión + presión',
    category: 'equipos',
    shortDescription: 'El más versátil. Espresso-like o filtrado en 2 minutos.',
    longDescription: 'Tritan + silicona, 100 filtros incluidos. Irrompible, ideal para viajes.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-023-01.jpg', alt: 'AeroPress en preparación' },
      { src: '/img/products/cum-023-02.jpg', alt: 'AeroPress en método invertido' },
      { src: '/img/products/cum-023-03.jpg', alt: 'Piezas de la AeroPress' },
    ],
    rating: 4.9, reviewCount: 44, tags: ['aeropress', 'viaje'], badges: ['mas-vendido'],
    variants: [{ id: 'cum-023-std', label: 'Original + 100 filtros', price: 21900, stock: 15, sku: 'CUM-023-AERO' }],
    specifications: [{ label: 'Capacidad', value: '250 ml' }, { label: 'Filtros', value: '100 incluidos' }],
    createdAt: '2026-03-12',
  },

  // 24 · Moka 6 tazas
  {
    id: 'cum-024',
    slug: 'moka-italiana-6-tazas',
    name: 'Moka italiana · 6 tazas',
    subtitle: 'Aluminio · 300 ml',
    category: 'equipos',
    shortDescription: 'La clásica bien hecha. Café intenso para mañanas apuradas.',
    longDescription: 'Aluminio fundido, válvula certificada. Usa agua caliente y molienda media-fina.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-024-01.jpg', alt: 'Moka italiana · detalle' },
      { src: '/img/products/cum-024-02.jpg', alt: 'Moka italiana en la cocina' },
      { src: '/img/products/cum-024-03.jpg', alt: 'Café de moka recién hecho' },
    ],
    rating: 4.7, reviewCount: 29, tags: ['moka', 'clasico'], badges: ['oferta'],
    variants: [{ id: 'cum-024-std', label: '6 tazas', price: 14900, compareAtPrice: 17900, stock: 11, sku: 'CUM-024-MOKA' }],
    specifications: [{ label: 'Capacidad', value: '300 ml' }, { label: 'Material', value: 'Aluminio' }],
    createdAt: '2026-01-28',
  },

  // 25 · Molino eléctrico
  {
    id: 'cum-025',
    slug: 'molino-electrico-conico',
    name: 'Molino eléctrico cónico',
    subtitle: '40 ajustes · 200 g',
    category: 'equipos',
    shortDescription: 'Muele fresco cada mañana. 40 niveles, de espresso a prensa.',
    longDescription: 'Muelas cónicas 40 mm, tolva hermética 200 g y temporizador. El upgrade que más cambia tu taza.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-025-01.jpg', alt: 'Molino eléctrico en la barra' },
      { src: '/img/products/cum-025-02.jpg', alt: 'Mecanismo de molienda cónico' },
      { src: '/img/products/cum-025-03.jpg', alt: 'Molinillo de café con muelas' },
    ],
    rating: 4.8, reviewCount: 13, tags: ['molino', 'electrico'], badges: ['nuevo'],
    variants: [{ id: 'cum-025-std', label: 'Negro mate', price: 54900, stock: 6, sku: 'CUM-025-MOLINO' }],
    specifications: [{ label: 'Muelas', value: 'Cónicas 40 mm' }, { label: 'Ajustes', value: '40 niveles' }],
    createdAt: '2026-08-12',
  },

  // 26 · Jarra servidor
  {
    id: 'cum-026',
    slug: 'jarra-servidor-600ml',
    name: 'Jarra servidor · 600 ml',
    subtitle: 'Vidrio graduado',
    category: 'accesorios',
    shortDescription: 'Ve cuánto preparas, sirve sin gotear. Para V60 y Chemex.',
    longDescription: 'Vidrio borosilicato graduado cada 100 ml, pico anti-goteo. Apta lavavajillas.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-026-01.jpg', alt: 'Graduaciones de la jarra servidora' },
      { src: '/img/products/cum-026-02.jpg', alt: 'Jarra servidora en la cafetería' },
      { src: '/img/products/cum-026-03.jpg', alt: 'Molienda tradicional del café' },
    ],
    rating: 4.7, reviewCount: 16, tags: ['jarra', 'vidrio'], badges: [],
    variants: [{ id: 'cum-026-std', label: '600 ml', price: 7900, stock: 19, sku: 'CUM-026-JARRA' }],
    specifications: [{ label: 'Capacidad', value: '600 ml' }, { label: 'Material', value: 'Vidrio' }],
    createdAt: '2026-04-05',
  },

  // 27 · Filtros V60
  {
    id: 'cum-027',
    slug: 'filtros-v60-02-x100',
    name: 'Filtros V60 02 × 100',
    subtitle: 'Papel · 1–4 tazas',
    category: 'accesorios',
    shortDescription: '100 filtros para tu V60 02. Taza limpia, siempre.',
    longDescription: 'Papel blanqueado, enjuaga antes de usar. Rinden 100 preparaciones.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-027-01.jpg', alt: 'Filtros de papel V60 02' },
      { src: '/img/products/cum-027-02.jpg', alt: 'Goteo tras verter el agua' },
      { src: '/img/products/cum-027-03.jpg', alt: 'Pila de filtros de papel' },
    ],
    rating: 4.9, reviewCount: 52, tags: ['filtros', 'v60'], badges: ['mas-vendido'],
    variants: [
      { id: 'cum-027-std', label: 'Pack × 100', price: 4500, stock: 60, sku: 'CUM-027-FILTROS' },
      { id: 'cum-027-x3', label: 'Pack × 300', price: 11900, stock: 25, sku: 'CUM-027-FILTROS3' },
    ],
    specifications: [{ label: 'Compatibilidad', value: 'V60 02' }, { label: 'Unidades', value: '100 / 300' }],
    createdAt: '2025-12-20',
  },

  // 28 · Tetera ganso
  {
    id: 'cum-028',
    slug: 'tetera-cuello-ganso-900',
    name: 'Tetera cuello de ganso · 900 ml',
    subtitle: 'Control total del vertido',
    category: 'accesorios',
    shortDescription: 'Flujo lento y estable. La diferencia en tu V60.',
    longDescription: 'Acero mate, pico ganso equilibrado. 900 ml, apta gas y eléctrica.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-028-01.jpg', alt: 'Tetera de hierro fundido' },
      { src: '/img/products/cum-028-02.jpg', alt: 'Tetera dorada de acero' },
      { src: '/img/products/cum-028-03.jpg', alt: 'Vertiendo agua a 92 °C' },
    ],
    rating: 4.8, reviewCount: 20, tags: ['tetera', 'vertido'], badges: ['destacado'],
    variants: [{ id: 'cum-028-std', label: 'Negra mate', price: 18900, stock: 10, sku: 'CUM-028-TETERA' }],
    specifications: [{ label: 'Capacidad', value: '900 ml' }, { label: 'Material', value: 'Acero' }],
    createdAt: '2026-06-08',
  },

  // 29 · Kit Espresso
  {
    id: 'cum-029',
    slug: 'kit-espresso-en-casa',
    name: 'Kit Espresso en Casa',
    subtitle: 'Café + tazas + cuchara',
    category: 'kits',
    shortDescription: '500 g Quillabamba + 2 tazas + cuchara. Ritual listo.',
    longDescription: 'Incluye 500 g espresso, 2 tazas 90 ml y cuchara. Ahorras S/ 32.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-029-01.jpg', alt: 'Máquina espresso doméstica' },
      { src: '/img/products/cum-029-02.jpg', alt: 'Tamper de acero para espresso' },
      { src: '/img/products/cum-029-03.jpg', alt: 'Shot de espresso recién extraído' },
    ],
    rating: 4.8, reviewCount: 14, tags: ['kit', 'espresso'], badges: ['nuevo', 'oferta'],
    variants: [{ id: 'cum-029-std', label: 'Kit completo', price: 19900, compareAtPrice: 23100, stock: 9, sku: 'CUM-029-KIT' }],
    specifications: [{ label: 'Incluye', value: 'Café 500 g + 2 tazas + cuchara' }],
    createdAt: '2026-08-15',
  },

  // 30 · Kit Prensa
  {
    id: 'cum-030',
    slug: 'kit-prensa-perfecta',
    name: 'Kit Prensa Perfecta',
    subtitle: 'Prensa + café + cuchara',
    category: 'kits',
    shortDescription: 'Prensa 600 ml + 250 g Piura + cuchara. Ideal para empezar.',
    longDescription: 'Con guía de receta Cumbre (30 g · 500 ml · 4 min). Listo al abrir.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-030-01.jpg', alt: 'Prensa francesa con café recién hecho' },
      { src: '/img/products/cum-030-02.jpg', alt: 'Prensa francesa servida en taza' },
      { src: '/img/products/cum-030-03.jpg', alt: 'Prensa francesa lista para servir' },
    ],
    rating: 4.9, reviewCount: 25, tags: ['kit', 'prensa'], badges: ['destacado'],
    variants: [{ id: 'cum-030-std', label: 'Kit completo', price: 21900, stock: 11, sku: 'CUM-030-KIT' }],
    specifications: [{ label: 'Incluye', value: 'Prensa + café + cuchara' }],
    createdAt: '2026-07-10',
  },

  // 31 · Kit Cata 4 orígenes
  {
    id: 'cum-031',
    slug: 'kit-cata-4-origenes',
    name: 'Kit Cata · 4 orígenes',
    subtitle: '4 × 125 g para comparar',
    category: 'kits',
    shortDescription: 'Cajamarca, Cusco, Amazonas y Junín en 125 g para catar.',
    longDescription: '4 bolsas 125 g en grano + mantel y tarjetas de cata. Ideal con amigos.',
    tastingNotes: ['Jazmín', 'Cacao', 'Caramelo'],
    roast: 'medio',
    images: [
      { src: '/img/products/cum-031-01.jpg', alt: 'Mesa de cata en la tostaduría' },
      { src: '/img/products/cum-031-02.jpg', alt: 'Sala de cata y tostado' },
      { src: '/img/products/cum-031-03.jpg', alt: 'Catas en paralelo de 4 orígenes' },
    ],
    rating: 5.0, reviewCount: 11, tags: ['kit', 'cata'], badges: ['nuevo', 'destacado'],
    variants: [{ id: 'cum-031-std', label: '4 × 125 g', price: 8900, stock: 13, sku: 'CUM-031-KIT' }],
    specifications: [{ label: 'Incluye', value: '4 × 125 g + mantel + tarjetas' }],
    createdAt: '2026-08-30',
  },

  // 32 · Suscripción 3 meses
  {
    id: 'cum-032',
    slug: 'suscripcion-descubrimiento-3-meses',
    name: 'Suscripción · 3 meses',
    subtitle: '3 envíos sorpresa 250 g',
    category: 'kits',
    shortDescription: 'Tres orígenes sorpresa elegidos por el tostador. Envío incluido.',
    longDescription: '250 g al mes + ficha de cata. Pausa o cambia molienda cuando quieras.',
    tastingNotes: [],
    images: [
      { src: '/img/products/cum-032-01.jpg', alt: 'Caja de regalo del plan de suscripción' },
      { src: '/img/products/cum-032-02.jpg', alt: 'Flat white incluido en el plan' },
      { src: '/img/products/cum-032-03.jpg', alt: 'Paquete de café del plan' },
    ],
    rating: 4.9, reviewCount: 9, tags: ['suscripcion', 'regalo'], badges: ['nuevo'],
    variants: [{ id: 'cum-032-std', label: '3 meses · Grano', price: 14900, stock: 20, sku: 'CUM-032-SUB' }],
    specifications: [{ label: 'Duración', value: '3 envíos' }, { label: 'Envío', value: 'Incluido' }],
    createdAt: '2026-09-01',
  },
];

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */

export function findProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function findProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function findVariant(
  productId: string,
  variantId: string,
): Product['variants'][number] | undefined {
  return findProduct(productId)?.variants.find((v) => v.id === variantId);
}

export function productsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.category === categoryId);
}