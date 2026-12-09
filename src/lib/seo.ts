import { CONFIG } from './config';
import { brand } from '@/data/content';

interface RouteMetadata {
  title: string;
  description: string;
}

const BASE_DESCRIPTION = `Microlotes peruanos tostados en ${brand.city.split(',')[0]} dos veces por semana. Envío gratis desde ${CONFIG.currencySymbol} ${CONFIG.freeShippingThreshold / 100}.`;

export function getHomeMetadata(): RouteMetadata {
  return {
    title: 'Café de especialidad peruano',
    description: BASE_DESCRIPTION,
  };
}

export function getCatalogMetadata(params: {
  categoryName?: string;
  region?: string;
  query?: string;
  resultCount: number;
}): RouteMetadata {
  const { categoryName, region, query, resultCount } = params;

  let title = 'Tienda';
  if (query) title = `Resultados para «${query}»`;
  else if (categoryName && region) title = `${categoryName} de ${region}`;
  else if (categoryName) title = categoryName;

  const parts = [`${resultCount} ${resultCount === 1 ? 'producto' : 'productos'}`];
  if (region) parts.push(`de ${region}`);
  if (query) parts.push(`que coinciden con tu búsqueda`);

  return {
    title,
    description: `${parts.join(' ')} en la tienda de CUMBRE.`,
  };
}

export function getProductMetadata(product: {
  name: string;
  shortDescription: string;
}): RouteMetadata {
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export function getAboutMetadata(): RouteMetadata {
  return {
    title: 'Nosotros',
    description:
      'Compramos café verde directamente a productores de Cajamarca, Cusco, Amazonas, San Martín y Junín.',
  };
}

export function getHelpMetadata(): RouteMetadata {
  return {
    title: 'Ayuda',
    description: `Envíos, devoluciones y preguntas frecuentes. Escríbenos a ${brand.email}.`,
  };
}

export function getCheckoutMetadata(): RouteMetadata {
  return {
    title: 'Checkout',
    description: 'Completa tus datos y envía tu solicitud de pedido por WhatsApp.',
  };
}

export function getConfirmationMetadata(orderId: string): RouteMetadata {
  return {
    title: `Pedido ${orderId}`,
    description: `Tu pedido ${orderId} fue confirmado.`,
  };
}

export function getNotFoundMetadata(): RouteMetadata {
  return {
    title: 'Página no encontrada',
    description: 'La página que buscas no existe.',
  };
}
