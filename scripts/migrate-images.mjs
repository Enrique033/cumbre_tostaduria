// =============================================================
//  Migración (Node): galerías propias para cum-014..cum-032
//  Reescribe el array `images` de cada producto con sus fotos
//  propias (-01/-02/-03) y alts fieles a lo descargado.
//  Idempotente: ejecutar 2 veces produce el mismo resultado.
//  Uso: node scripts/migrate-images.mjs
// =============================================================
import { readFileSync, writeFileSync } from 'node:fs';

const alts = {
  'cum-014': ['Granos de café Huánuco Honey', 'Taza de café con libro en mesa de madera', 'Café molido listo para preparar'],
  'cum-015': ['Granos tostados Puno Sandia', 'Cerezas de café en la mano', 'Capuchino con chocolate · Puno Sandia'],
  'cum-016': ['Granos tostados de Huancabamba', 'Taza de café al amanecer', 'Taza de café Piura Huancabamba'],
  'cum-017': ['Granos con cuchara de madera · Pasco', 'Prensa francesa con Pasco Honey', 'Macro de granos Villa Rica'],
  'cum-018': ['Granos de café Jaén Reserva', 'Café de goteo · Jaén Reserva', 'Tazas con Cajamarca Jaén'],
  'cum-019': ['Grupo de erogación de máquina espresso', 'Espresso en taza con fondo desenfocado', 'Granos de tueste oscuro Quillabamba'],
  'cum-020': ['Granos en tazón · Descafeinado Amazonas', 'Latte con arte · Descafeinado', 'Bolsa de Descafeinado Amazonas'],
  'cum-021': ['Granos San Martín Moyobamba', 'Taza con plato · Moyobamba Honey', 'Camino entre cafetales'],
  'cum-022': ['Diseño original de Peter Schlumbohm (1941)', 'Chemex clásica en la barra', 'Chemex preparada junto a un libro'],
  'cum-023': ['AeroPress en preparación', 'AeroPress en método invertido', 'Piezas de la AeroPress'],
  'cum-024': ['Moka italiana · detalle', 'Moka italiana en la cocina', 'Café de moka recién hecho'],
  'cum-025': ['Molino eléctrico en la barra', 'Mecanismo de molienda cónico', 'Molinillo de café con muelas'],
  'cum-026': ['Graduaciones de la jarra servidora', 'Jarra servidora en la cafetería', 'Molienda tradicional del café'],
  'cum-027': ['Filtros de papel V60 02', 'Goteo tras verter el agua', 'Pila de filtros de papel'],
  'cum-028': ['Tetera de hierro fundido', 'Tetera dorada de acero', 'Vertiendo agua a 92 °C'],
  'cum-029': ['Máquina espresso doméstica', 'Tamper de acero para espresso', 'Shot de espresso recién extraído'],
  'cum-030': ['Prensa francesa con café recién hecho', 'Prensa francesa servida en taza', 'Prensa francesa lista para servir'],
  'cum-031': ['Mesa de cata en la tostaduría', 'Sala de cata y tostado', 'Catas en paralelo de 4 orígenes'],
  'cum-032': ['Caja de regalo del plan de suscripción', 'Flat white incluido en el plan', 'Paquete de café del plan'],
};

const path = new URL('../src/data/products.ts', import.meta.url);
let text = readFileSync(path, 'utf8');

const IMAGES_RE = /images: \[[\s\S]*?\],/;

let changed = 0;
for (const [id, [a1, a2, a3]] of Object.entries(alts)) {
  const marker = `id: '${id}',`;
  const start = text.indexOf(marker);
  if (start < 0) {
    console.warn(`no encontrado: ${id}`);
    continue;
  }
  const next = text.indexOf("id: 'cum-", start + marker.length);
  const end = next < 0 ? text.length : next;
  const chunk = text.slice(start, end);
  const matches = chunk.match(new RegExp(IMAGES_RE.source, 'g'));
  if (!matches || matches.length !== 1) {
    console.warn(`bloque ambiguo en ${id} (${matches?.length ?? 0} coincidencias) — se omite`);
    continue;
  }
  const num = Number(id.slice(4));
  const pad = String(num).padStart(3, '0');
  const block = [
    'images: [',
    `      { src: '/img/products/${id}-01.jpg', alt: '${a1}' },`,
    `      { src: '/img/products/${id}-02.jpg', alt: '${a2}' },`,
    `      { src: '/img/products/${id}-03.jpg', alt: '${a3}' },`,
    '    ],',
  ].join('\n');
  text = text.slice(0, start) + chunk.replace(IMAGES_RE, block) + text.slice(end);
  changed++;
}

writeFileSync(path, text, 'utf8');
console.log(`productos migrados: ${changed}`);
