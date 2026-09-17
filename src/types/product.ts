export type CategoryId = 'cafe' | 'equipos' | 'accesorios' | 'kits';
export type Roast = 'claro' | 'medio' | 'oscuro';
export type Process = 'lavado' | 'natural' | 'honey' | 'anaerobico';
export type Grind = 'grano' | 'v60' | 'prensa' | 'espresso' | 'moka';
export type BadgeType =
  | 'nuevo'
  | 'destacado'
  | 'mas-vendido'
  | 'oferta'
  | 'agotado';

export type SortOption =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'bestseller'
  | 'rating';

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Origin {
  region: string;
  zone?: string;
  farm?: string;
  producer?: string;
  altitude?: number;
  variety?: string;
  process?: Process;
  score?: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  /** Peso en gramos. Solo en café. */
  weight?: 250 | 500 | 1000;
  /** Tipo de molienda. Solo en café. */
  grind?: Grind;
  /** Precio en céntimos de sol. Entero, nunca float. */
  price: number;
  /** Precio anterior en céntimos. Solo si hay oferta. */
  compareAtPrice?: number;
  stock: number;
  sku: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategoryId;
  origin?: Origin;
  shortDescription: string;
  longDescription: string;
  tastingNotes: string[];
  roast?: Roast;
  images: ProductImage[];
  rating: number;
  reviewCount: number;
  tags: string[];
  badges: BadgeType[];
  variants: ProductVariant[];
  specifications: Specification[];
  /** ISO date del último tueste. Solo en café. */
  roastedAt?: string;
  /** ISO date de alta en catálogo. */
  createdAt: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  descriptor: string;
  image: ProductImage;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title?: string;
  body: string;
  createdAt: string;
  /** Marca internamente que es una reseña ficticia. */
  demo?: boolean;
}

// Añadir al final de src/types/product.ts

export interface FilterState {
  q: string;
  categories: CategoryId[];
  regions: string[];
  processes: Process[];
  roasts: Roast[];
  priceMin: number;
  priceMax: number;
  inStockOnly: boolean;
  minRating: number;
  sort: SortOption;
}