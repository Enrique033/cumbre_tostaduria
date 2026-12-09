import { PaymentBrandBadges } from '@/components/legal/PaymentBrandBadges';
import { useState, type FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { listPaymentMethods } from '@/lib/auth';
import { AlertTriangle, CreditCard, Building2, Smartphone } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import type { PaymentMethod } from '@/types/checkout';

const METHODS: {
  id: PaymentMethod;
  label: string;
  description: string;
  Icon: typeof CreditCard;
}[] = [
  {
    id: 'card',
    label: 'Tarjeta',
    description: 'Coordina por WhatsApp',
    Icon: CreditCard,
  },
  {
    id: 'transfer',
    label: 'Transferencia bancaria',
    description: 'Te enviamos los datos por correo',
    Icon: Building2,
  },
  {
    id: 'yape',
    label: 'Yape',
    description: 'Escanea el código al confirmar',
    Icon: Smartphone,
  },
];

export function PaymentForm() {
  const { state, setPayment, setStep } = useCheckout();
  const { user } = useAuth();
  const [savedCardId, setSavedCardId] = useState('');
  const selected = state.paymentMethod;
  const savedCards = user
    ? listPaymentMethods(user.id).filter((method) => /^\d{4}$/.test(method.last4))
    : [];

  const handleSavedCard = (id: string) => {
    setSavedCardId(id);
    if (id) setPayment('card');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected) return;
    setStep(4);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-display text-heading-md text-text">Método de pago</h2>
      <PaymentBrandBadges />

      <div className="flex items-start gap-2 rounded-md border border-warning/30 bg-warning/10 px-3 py-2.5">
        <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-warning" />
        <p className="font-sans text-body-sm text-text">
          <strong className="font-semibold">Coordina el pago por WhatsApp.</strong> No ingreses datos financieros en esta página.
        </p>
      </div>

      <fieldset className="space-y-3">
        <legend className="sr-only">Selecciona el método de pago</legend>

        {METHODS.map(({ id, label, description, Icon }) => {
          const isSelected = selected === id;

          return (
            <label
              key={id}
              className={cn(
                'flex cursor-pointer items-center gap-3',
                'rounded-md border bg-surface px-4 py-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent',
                'transition-colors duration-[var(--ease-fast)]',
                isSelected
                  ? 'border-brand ring-1 ring-brand'
                  : 'border-border hover:border-border-2',
              )}
            >
              <input
                type="radio"
                name="payment"
                value={id}
                checked={isSelected}
                onChange={() => setPayment(id)}
                className="sr-only"
                required
              />

              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                  isSelected ? 'border-brand' : 'border-border-2',
                )}
              >
                {isSelected && <span className="h-2 w-2 rounded-full bg-brand" />}
              </span>

              <Icon size={18} aria-hidden="true" className="shrink-0 text-muted" />

              <div className="min-w-0">
                <p className="font-sans text-body font-medium text-text">
                  {label}
                </p>
                <p className="font-sans text-caption text-muted">
                  {description}
                </p>
                <div aria-hidden="true" className="mt-2">
                  <PaymentBrandBadges brands={id === 'card' ? ['visa', 'mastercard', 'amex'] : id === 'yape' ? ['yape'] : ['transferencia']} />
                </div>
              </div>
            </label>
          );
        })}
      </fieldset>

      {selected === 'card' && (
        <section
          aria-label="Datos de tarjeta de demostración"
          className="space-y-4 rounded-md border border-border bg-surface-2/50 p-4"
        >
          <p className="font-sans text-caption uppercase tracking-wide text-muted">
            Datos de prueba
          </p>

          {savedCards.length > 0 && (
            <fieldset className="space-y-3">
              <legend className="text-body-sm font-medium">Referencias guardadas de tu cuenta</legend>
              {savedCards.map((method) => (
                <label key={method.id} className="flex cursor-pointer items-center gap-2 text-body-sm">
                  <input
                    type="radio"
                    name="savedCard"
                    value={method.id}
                    checked={savedCardId === method.id}
                    onChange={() => handleSavedCard(method.id)}
                  />
                  {method.brand} ···· {method.last4}
                </label>
              ))}
              <label className="flex cursor-pointer items-center gap-2 text-body-sm">
                <input
                  type="radio"
                  name="savedCard"
                  value=""
                  checked={savedCardId === ''}
                  onChange={() => handleSavedCard('')}
                />
                Usar la tarjeta de prueba genérica
              </label>
              <p className="text-caption text-muted">
                Solo etiquetas de demostración: no permiten cobros reales.
              </p>
            </fieldset>
          )}

          {savedCardId === '' && (
            <>
              <Input
                name="cardNumber"
                label="Número de tarjeta"
                inputMode="numeric"
                defaultValue="4242 4242 4242 4242"
                readOnly
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  name="cardExpiry"
                  label="Vencimiento"
                  inputMode="numeric"
                  defaultValue="12 / 30"
                  readOnly
                />
                <Input
                  name="cardCvc"
                  label="CVC"
                  inputMode="numeric"
                  defaultValue="123"
                  readOnly
                />
              </div>
            </>
          )}
        </section>
      )}

      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" onClick={() => setStep(2)}>
          ← Volver
        </Button>
        <Button type="submit" size="lg" disabled={!selected}>
          Revisar pedido
        </Button>
      </div>
    </form>
  );
}
