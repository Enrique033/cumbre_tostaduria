export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqs: FaqGroup[] = [
  {
    id: 'envios',
    title: 'Envíos',
    items: [
      {
        id: 'faq-env-01',
        question: '¿A dónde envían?',
        answer:
          'Enviamos a todo el Perú. En Lima Metropolitana entregamos en 24–48 h con envío express, o en 3–5 días hábiles con envío estándar. A provincias el tiempo depende de la empresa de transporte, normalmente entre 3 y 7 días hábiles.',
      },
      {
        id: 'faq-env-02',
        question: '¿Cuánto cuesta el envío?',
        answer:
          'El envío estándar cuesta S/ 12 y el express S/ 22. Los pedidos desde S/ 120 tienen envío estándar gratis. Si eliges express en un pedido que ya califica para envío gratis, se descuenta el valor del estándar.',
      },
      {
        id: 'faq-env-03',
        question: '¿Puedo hacer seguimiento de mi pedido?',
        answer:
          'Sí. Cuando despachamos tu pedido recibirás un correo con el número de guía. En esta demo no se envían correos reales ni se generan guías, pero el flujo está simulado.',
      },
    ],
  },
  {
    id: 'devoluciones',
    title: 'Devoluciones',
    items: [
      {
        id: 'faq-dev-01',
        question: '¿Cuál es la política de devoluciones?',
        answer:
          'Tienes 30 días desde la recepción del pedido para solicitar una devolución. El café debe estar sin abrir y en su empaque original. Los equipos y accesorios deben estar sin uso.',
      },
      {
        id: 'faq-dev-02',
        question: '¿Cómo inicio una devolución?',
        answer:
          'Escríbenos a hola@cumbre.demo con tu número de pedido y el motivo. Te respondemos con las instrucciones y coordinamos la recolección.',
      },
    ],
  },
  {
    id: 'pagos',
    title: 'Pagos',
    items: [
      {
        id: 'faq-pag-01',
        question: '¿Qué métodos de pago aceptan?',
        answer:
          'Aceptamos tarjeta de crédito y débito, transferencia bancaria y Yape. Todos los pagos de esta demo son simulados: no se procesa ningún cobro real.',
      },
      {
        id: 'faq-pag-02',
        question: '¿Emiten boleta o factura?',
        answer:
          'Sí. Al finalizar el checkout puedes indicar si necesitas boleta o factura. En la demo esa opción está simplificada y no se genera ningún documento.',
      },
    ],
  },
  {
    id: 'cafe',
    title: 'Sobre el café',
    items: [
      {
        id: 'faq-caf-01',
        question: '¿Cuándo se tostó mi café?',
        answer:
          'Cada bolsa indica la fecha de tueste. Tostamos los martes y los viernes, y despachamos dentro de las 48 h posteriores al tueste. Recomendamos consumir el café entre los 7 y 30 días posteriores al tueste.',
      },
      {
        id: 'faq-caf-02',
        question: '¿Cómo debo guardarlo?',
        answer:
          'En un lugar fresco, seco y protegido de la luz. La bolsa tiene válvula unidireccional y cierre hermético, así que puedes dejarlo dentro de ella. No lo guardes en la refrigeradora: la humedad afecta el sabor.',
      },
      {
        id: 'faq-caf-03',
        question: '¿Pido el café en grano o molido?',
        answer:
          'Recomendamos grano entero para preservar mejor el aroma. Si no tienes molinillo, ofrecemos molienda al momento en cinco opciones: grano, V60, prensa francesa, espresso y moka.',
      },
    ],
  },
  {
    id: 'equipos',
    title: 'Equipos',
    items: [
      {
        id: 'faq-eq-01',
        question: '¿Los equipos tienen garantía?',
        answer:
          'Sí, todos nuestros equipos tienen 12 meses de garantía contra defectos de fabricación. La garantía no cubre daños por mal uso.',
      },
      {
        id: 'faq-eq-02',
        question: '¿Venden repuestos?',
        answer:
          'Sí. Para la prensa francesa ofrecemos filtros de repuesto. Para el molinillo, si necesitas una muela nueva, escríbenos y coordinamos.',
      },
    ],
  },
  {
    id: 'suscripcion',
    title: 'Suscripción',
    items: [
      {
        id: 'faq-sub-01',
        question: '¿Cómo funciona la suscripción?',
        answer:
          'Eliges frecuencia (mensual, quincenal) y tipo de café (origen específico o "sorpresa del tostador"). Recibes tu café recién tostado dentro de los 5 días siguientes a cada despacho.',
      },
      {
        id: 'faq-sub-02',
        question: '¿Puedo cancelar en cualquier momento?',
        answer:
          'Sí. Puedes pausar o cancelar la suscripción desde tu cuenta antes del siguiente despacho. No hay penalidades ni contratos.',
      },
    ],
  },
];
