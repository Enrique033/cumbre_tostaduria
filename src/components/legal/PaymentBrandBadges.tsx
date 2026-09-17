import { Landmark } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Marcas de métodos de pago con sus colores aproximados de marca.
 * SVG/texto inline para no añadir dependencias ni red externa.
 */
export type PaymentBrand = 'visa' | 'mastercard' | 'amex' | 'yape' | 'transferencia';

const LABELS: Record<PaymentBrand, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  yape: 'Yape',
  transferencia: 'Transferencia bancaria',
};

export function PaymentBrandMark({
  brand,
  className,
}: {
  brand: PaymentBrand;
  className?: string;
}) {
  switch (brand) {
    case 'visa':
      return (
        <span
          role="img"
          aria-label={LABELS.visa}
          className={cn(
            'font-sans text-[13px] font-extrabold italic leading-none tracking-tight text-[#1A1F71]',
            className,
          )}
        >
          VISA
        </span>
      );
    case 'mastercard':
      return (
        <svg
          role="img"
          aria-label={LABELS.mastercard}
          viewBox="0 0 32 20"
          className={cn('h-4 w-auto', className)}
        >
          {/* Rojo y naranja oficiales; lente central en el naranja de transición */}
          <circle cx="12" cy="10" r="8" fill="#EB001B" />
          <circle cx="20" cy="10" r="8" fill="#F79E1B" />
          <path d="M16 3.07a8 8 0 0 1 0 13.86 8 8 0 0 1 0-13.86Z" fill="#FF5F00" />
        </svg>
      );
    case 'amex':
      return (
        <span
          role="img"
          aria-label={LABELS.amex}
          className={cn(
            'inline-flex h-4 items-center rounded-[3px] bg-[#006FCF] px-1 font-sans text-[9px] font-bold leading-none tracking-wide text-white',
            className,
          )}
        >
          AMEX
        </span>
      );
    case 'yape':
      return (
        <span
          role="img"
          aria-label={LABELS.yape}
          className={cn(
            'inline-flex h-4 items-center gap-[3px] rounded-[3px] bg-[#742384] px-1.5 font-sans text-[10px] font-bold lowercase leading-none tracking-tight text-white',
            className,
          )}
        >
          yape
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#C7E76C]" />
        </span>
      );
    case 'transferencia':
      return (
        <span
          role="img"
          aria-label={LABELS.transferencia}
          className={cn(
            'inline-flex items-center gap-1.5 font-sans text-[11px] font-medium leading-none text-text',
            className,
          )}
        >
          <Landmark size={13} aria-hidden="true" className="text-muted" />
          Transferencia
        </span>
      );
  }
}

const DEFAULT_BRANDS: PaymentBrand[] = [
  'visa',
  'mastercard',
  'amex',
  'transferencia',
  'yape',
];

/** Insignias blancas tipo "tarjeta aceptada", como en tiendas reales. */
export function PaymentBrandBadges({
  brands = DEFAULT_BRANDS,
  className,
}: {
  brands?: PaymentBrand[];
  className?: string;
}) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-2', className)}>
      {brands.map((brand) => (
        <li
          key={brand}
          title={LABELS[brand]}
          className="inline-flex h-7 min-w-[3.5rem] items-center justify-center rounded-md border border-border bg-surface px-2.5"
        >
          <PaymentBrandMark brand={brand} />
        </li>
      ))}
    </ul>
  );
}
