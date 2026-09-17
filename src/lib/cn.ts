/**
 * Combina clases condicionales.
 *
 * Uso:
 *   cn('base', isActive && 'active', size === 'lg' && 'text-lg')
 *   cn(['base', 'other'], extra)
 */
export type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  const walk = (value: ClassValue): void => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) {
      for (const item of value) walk(item);
      return;
    }
    out.push(String(value));
  };

  for (const input of inputs) walk(input);

  return out.join(' ');
}