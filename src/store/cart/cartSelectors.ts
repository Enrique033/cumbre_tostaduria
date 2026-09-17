import type { CartLine } from '@/types/cart';

/* ─────────────────────────────────────────────
   Consultas sobre líneas
   ───────────────────────────────────────────── */

/** Cantidad total de ítems (suma de cantidades, no de líneas). */
export function selectItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

/** Número de líneas distintas. */
export function selectLineCount(lines: CartLine[]): number {
  return lines.length;
}

/** ¿Está vacío el carrito? */
export function selectIsEmpty(lines: CartLine[]): boolean {
  return lines.length === 0;
}

/** ¿Contiene un producto/variante concreto? */
export function selectHasLine(
  lines: CartLine[],
  productId: string,
  variantId: string,
): boolean {
  return lines.some(
    (l) => l.productId === productId && l.variantId === variantId,
  );
}

/** Cantidad en la que está un producto/variante. 0 si no está. */
export function selectQuantityOf(
  lines: CartLine[],
  productId: string,
  variantId: string,
): number {
  const line = lines.find(
    (l) => l.productId === productId && l.variantId === variantId,
  );
  return line?.quantity ?? 0;
}

/** Devuelve la línea o `undefined`. */
export function selectLine(
  lines: CartLine[],
  productId: string,
  variantId: string,
): CartLine | undefined {
  return lines.find(
    (l) => l.productId === productId && l.variantId === variantId,
  );
}

/** IDs de producto presentes, sin duplicados. */
export function selectProductIds(lines: CartLine[]): string[] {
  return Array.from(new Set(lines.map((l) => l.productId)));
}

/** Clave estable de línea para keys de React. */
export function lineKey(line: Pick<CartLine, 'productId' | 'variantId'>): string {
  return `${line.productId}::${line.variantId}`;
}