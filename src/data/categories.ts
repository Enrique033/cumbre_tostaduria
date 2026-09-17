import type { Category } from '@/types/product';

export const categories: Category[] = [
  {
    id: 'cafe',
    name: 'Café',
    descriptor: 'Microlotes tostados en Lima',
    image: {
      src: '/img/editorial/categorias/cafe.jpg',
      alt: 'Granos de café tostado en un cuenco blanco',
    },
  },
  {
    id: 'equipos',
    name: 'Equipos',
    descriptor: 'Métodos para preparar en casa',
    image: {
      src: '/img/editorial/categorias/equipos.jpg',
      alt: 'Cafetera Chemex con filtro de papel',
    },
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    descriptor: 'Balanza, tazas y más',
    image: {
      src: '/img/editorial/categorias/accesorios.jpg',
      alt: 'Taza de café sobre la mesa',
    },
  },
  {
    id: 'kits',
    name: 'Kits',
    descriptor: 'Todo para empezar',
    image: {
      src: '/img/editorial/categorias/kits.jpg',
      alt: 'Café preparado con Chemex, jarra y taza',
    },
  },
];
