export const brand = {
  name: 'CUMBRE',
  tagline: 'Tostaduría de café de especialidad',
  email: 'hola@cumbre.demo',
  city: 'Lima, Perú',
} as const;

export const homeContent = {
  hero: {
    eyebrow: 'Microlotes peruanos · Tostado en Lima',
    title: 'Cosechado en altura.',
    titleAccent: 'Tostado esta semana.',
    subtitle:
      'Compramos directo a productores de Cajamarca, Cusco y Amazonas. Tostamos en lotes pequeños dos veces por semana y enviamos a todo el Perú.',
    primaryCta: 'Ver el café',
    secondaryCta: 'Cómo lo tostamos',
  },

  trust: {
    title: 'Por qué CUMBRE',
  },

  coffee: {
    eyebrow: 'Recién tostado',
    title: 'Café de origen',
    cta: 'Ver todo el café',
  },

  categories: {
    eyebrow: 'Explorar',
    title: 'Categorías',
  },

  traceability: {
    eyebrow: 'Transparencia',
    title: 'De la finca a la taza',
    body: 'Cada bolsa indica finca, altitud, variedad, proceso y puntaje SCA. Si no lo sabemos, no lo vendemos.',
    cta: 'Conocer el origen',
  },

  promo: {
    eyebrow: 'Lote de la semana',
    countdownLabel: 'Cierra el domingo a medianoche',
    cta: 'Aprovechar el lote',
  },

  bestsellers: {
    eyebrow: 'Lo más pedido',
    title: 'Más vendidos',
    cta: 'Ver más vendidos',
  },

  subscription: {
    eyebrow: 'Suscripción',
    title: 'Recibe tu café cada mes',
    body: 'Elige origen o déjanos elegir por ti. Pausa o cancela cuando quieras.',
    cta: 'Suscribirme',
  },

  reviews: {
    eyebrow: 'Lo que dicen',
    title: 'Quienes ya compraron',
  },

  newsletter: {
    title: 'Avisos de nuevos lotes',
    body: 'Te avisamos cuando entra un microlote nuevo al catálogo. Sin spam.',
    placeholder: 'tu@correo.com',
    cta: 'Avisarme',
    success: 'Listo. Te avisaremos cuando llegue un lote nuevo.',
  },
} as const;

export const aboutContent = {
  hero: {
    eyebrow: 'Nosotros',
    title: 'Trabajamos con quien cultiva.',
    body: 'Comparamos café verde directamente a productores de Cajamarca, Cusco, Amazonas, San Martín y Junín. Sin intermediarios, sin mezclas opacas.',
  },
  method: {
    title: 'Cómo lo hacemos',
    steps: [
      {
        title: 'Selección',
        body: 'Catamos muestras de cada finca antes de comprar. Solo pasan los lotes con puntaje SCA igual o mayor a 83.',
      },
      {
        title: 'Tueste',
        body: 'Tostamos en cargas de 12 kg, dos veces por semana. Cada perfil se ajusta al lote, no al revés.',
      },
      {
        title: 'Despacho',
        body: 'Enviamos dentro de las 48 h posteriores al tueste. Cada bolsa lleva impresa su fecha.',
      },
    ],
  },
  farm: {
    eyebrow: 'Una finca',
    title: 'Finca La Esperanza · Cajamarca',
    body: 'A 1 950 msnm, la familia Quispe trabaja Geisha en parcelas pequeñas. Fermentación de 36 horas, secado en camas elevadas por 14 días. Puntaje: 88 SCA.',
  },
  roast: {
    eyebrow: 'El tueste',
    title: 'Dos veces por semana',
    body: 'Tostamos los martes y los viernes. Todo lo que se vende esa semana salió del tostador en los días previos.',
  },
} as const;

export const helpContent = {
  hero: {
    eyebrow: 'Ayuda',
    title: '¿En qué podemos ayudarte?',
    body: 'Escribimos respuestas honestas. Si no encuentras lo que buscas, escríbenos a hola@cumbre.demo.',
  },
  contact: {
    title: 'Contacto directo',
    email: 'hola@cumbre.demo',
    hours: 'Lunes a viernes, 9:00 – 18:00 (PET)',
  },
} as const;

export const notFoundContent = {
  eyebrow: 'Error 404',
  title: 'No encontramos esta página',
  body: 'Puede que el enlace esté roto o que el producto ya no exista.',
  cta: 'Volver al inicio',
} as const;
