export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  body: string;
  context: string;
  demo: true;
}

/** Reseñas destacadas para la home. Ficticias. */
export const testimonials: Testimonial[] = [
  {
    id: 'tst-01',
    author: 'Andrea V.',
    rating: 5,
    body: 'Llegó tostado hace tres días. Se nota en la taza. Ya no compro café de supermercado.',
    context: 'Cajamarca · Finca La Esperanza',
    demo: true,
  },
  {
    id: 'tst-02',
    author: 'Marco A.',
    rating: 5,
    body: 'El Blend Casa Cumbre es el que tomo todos los días. Buen cuerpo, nunca amarga.',
    context: 'Blend Casa Cumbre',
    demo: true,
  },
  {
    id: 'tst-03',
    author: 'Valeria H.',
    rating: 5,
    body: 'Regalé el Kit Inicio V60 a mi hermana. Llegó impecable y ella ya lo está usando.',
    context: 'Kit Inicio V60',
    demo: true,
  },
];