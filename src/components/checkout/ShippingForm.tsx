import { type FormEvent } from 'react';
import { Check, Truck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/format';
import { CONFIG } from '@/lib/config';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import { useCart } from '@/app/providers/CartProvider';
import type { ShippingMethod } from '@/types/checkout';

const OPTIONS: {
  id: ShippingMethod;
  label: string;
  eta: string;
  basePrice: number;
}[] = [
  {
    id: 'standard',
    label: CONFIG.shippingRates.standard.label,
    eta: CONFIG.shippingRates.standard.eta,
    basePrice: CONFIG.shippingRates.standard.price,
  },
  {
    id: 'express',
    label: CONFIG.shippingRates.express.label,
    eta: CONFIG.shippingRates.express.eta,
    basePrice: CONFIG.shippingRates.express.price,
  },
];

export function ShippingForm() {
  const { state, setShipping, setStep } = useCheckout();
  const { totals } = useCart();
  const selected = state.shippingMethod;

  const hasFreeShipping = totals.freeShippingRemaining <= 0;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected) return;
    setStep(3);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-display text-heading-md text-text">
        Método de envío
      </h2>

      {hasFreeShipping && (
        <div className="flex items-center gap-2 rounded-md bg-success/10 px-3 py-2 text-success">
          <Check size={16} aria-hidden="true" />
          <p className="font-sans text-body-sm font-medium">
            Tienes envío estándar gratis
          </p>
        </div>
      )}

      <fieldset className="space-y-3">
        <legend className="sr-only">Selecciona el método de envío</legend>

        {OPTIONS.map((option) => {
          const isSelected = selected === option.id;
          const price =
            option.id === 'standard' && hasFreeShipping ? 0 : option.basePrice;

          return (
            <label
              key={option.id}
              className={cn(
                'flex cursor-pointer items-center justify-between gap-4',
                'rounded-md border bg-surface px-4 py-3',
                'transition-colors duration-[var(--ease-fast)]',
                isSelected
                  ? 'border-brand ring-1 ring-brand'
                  : 'border-border hover:border-border-2',
              )}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value={option.id}
                  checked={isSelected}
                  onChange={() => setShipping(option.id)}
                  className="sr-only"
                  required
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-4 w-4 items-center justify-center rounded-full border',
                    isSelected ? 'border-brand' : 'border-border-2',
                  )}
                >
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-brand" />
                  )}
                </span>

                <div>
                  <p className="font-sans text-body font-medium text-text">
                    {option.label}
                  </p>
                  <p className="font-sans text-caption text-muted">
                    {option.eta}
                  </p>
                </div>
              </div>

              <p className="font-sans text-body font-semibold text-text tabular-nums">
                {price === 0 ? 'Gratis' : formatPrice(price)}
              </p>
            </label>
          );
        })}
      </fieldset>

      {!hasFreeShipping && (
        <p className="inline-flex items-center gap-1.5 font-sans text-body-sm text-muted">
          <Truck size={14} aria-hidden="true" />
          Te faltan {formatPrice(totals.freeShippingRemaining)} para envío gratis.
        </p>
      )}

      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" onClick={() => setStep(1)}>
          ← Volver
        </Button>
        <Button type="submit" size="lg" disabled={!selected}>
          Continuar al pago
        </Button>
      </div>
    </form>
  );
}
