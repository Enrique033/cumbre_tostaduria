import type { CartLine } from '@/types/cart';

export function selectItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function selectLineCount(lines: CartLine[]): number {
  return lines.length;
}

export function selectIsEmpty(lines: CartLine[]): boolean {
  return lines.length === 0;
}

export function selectHasLine(
  lines: CartLine[],
  productId: string,
  variantId: string,
): boolean {
  return lines.some(
    (l) => l.productId === productId && l.variantId === variantId,
  );
}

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

export function selectLine(
  lines: CartLine[],
  productId: string,
  variantId: string,
): CartLine | undefined {
  return lines.find(
    (l) => l.productId === productId && l.variantId === variantId,
  );
}

export function selectProductIds(lines: CartLine[]): string[] {
  return Array.from(new Set(lines.map((l) => l.productId)));
}

export function lineKey(line: Pick<CartLine, 'productId' | 'variantId'>): string {
  return `${line.productId}::${line.variantId}`;
}
