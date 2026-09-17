import { useState, type FormEvent } from 'react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import { useCart } from '@/app/providers/CartProvider';
import { useToast } from '@/app/providers/ToastProvider';
import { useNavigate } from 'react-router-dom';
import { CONFIG } from '@/lib/config';
import { calculateTotals } from '@/lib/pricing';
import { saveOrderSnapshot } from '@/lib/storage';

const PAYMENT_LABELS: Record<NonNullable<ReturnType<typeof useCheckout>['state']['paymentMethod']>, string> = {
  card: 'Tarjeta (demo)',
  transfer: 'Transferencia bancaria',
  yape: 'Yape (demo)',
};

export function OrderReview() {
  const { state, setStep, startSubmit, finishSubmit } = useCheckout();
  const { lines, clear } = useCart();
  const { push } = useToast();
  const navigate = useNavigate();
  const [localSubmitting, setLocalSubmitting] = useState(false);

  const { customer, shippingMethod, paymentMethod } = state;

  const shippingLabel =
    shippingMethod === 'express'
      ? CONFIG.shippingRates.express.label
      : CONFIG.shippingRates.standard.label;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!shippingMethod || !paymentMethod || lines.length === 0) return;

    setLocalSubmitting(true);
    startSubmit();

    // Simulación: 1.2 s
    await new Promise((r) => setTimeout(r, 1200));

    const orderId = generateOrderId();

    // Snapshot efímero para la página de confirmación.
    const orderTotals = calculateTotals(lines, { shippingMethod });
    saveOrderSnapshot({
      orderId,
      placedAt: new Date().toISOString(),
      customerName: `${customer.firstName} ${customer.lastName}`.trim(),
      shippingMethod,
      district: customer.district,
      city: customer.city,
      lines,
      subtotal: orderTotals.subtotal,
      shipping: orderTotals.shipping,
      taxIncluded: orderTotals.taxIncluded,
      total: orderTotals.total,
    });

    finishSubmit();
    clear();

    push({
      variant: 'success',
      title: 'Pedido confirmado',
      description: `Número ${orderId}`,
    });

    navigate(`/checkout/confirmacion/${orderId}`, { replace: true });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-display text-heading-md text-text">
        Revisa tu pedido
      </h2>

      {/* Información */}
      <section className="rounded-md border border-border bg-surface p-4">
        <header className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-sans text-body font-semibold text-text">
            Información de contacto
          </h3>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1 font-sans text-caption text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            <Pencil size={11} aria-hidden="true" />
            Editar
          </button>
        </header>

        <dl className="grid gap-1 font-sans text-body-sm text-text">
          <p>
            {customer.firstName} {customer.lastName}
          </p>
          <p className="text-muted">{customer.email}</p>
          <p className="text-muted">{customer.phone}</p>
          <p className="mt-2 text-muted">
            {customer.address}
            {customer.reference && ` · ${customer.reference}`}
          </p>
          <p className="text-muted">
            {customer.district}, {customer.city}
          </p>
        </dl>
      </section>

      {/* Envío */}
      <section className="rounded-md border border-border bg-surface p-4">
        <header className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-sans text-body font-semibold text-text">
            Método de envío
          </h3>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="inline-flex items-center gap-1 font-sans text-caption text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            <Pencil size={11} aria-hidden="true" />
            Editar
          </button>
        </header>
        <p className="font-sans text-body-sm text-muted">{shippingLabel}</p>
      </section>

      {/* Pago */}
      <section className="rounded-md border border-border bg-surface p-4">
        <header className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-sans text-body font-semibold text-text">
            Método de pago
          </h3>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="inline-flex items-center gap-1 font-sans text-caption text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            <Pencil size={11} aria-hidden="true" />
            Editar
          </button>
        </header>
        <p className="font-sans text-body-sm text-muted">
          {paymentMethod ? PAYMENT_LABELS[paymentMethod] : '—'}
        </p>
      </section>

      <Divider />

      <div className="flex items-center justify-between pt-2">
        <Button
          variant="ghost"
          type="button"
          onClick={() => setStep(3)}
          disabled={localSubmitting}
        >
          ← Volver
        </Button>
        <Button
          type="submit"
          size="lg"
          loading={localSubmitting}
          disabled={lines.length === 0}
        >
          {localSubmitting ? 'Procesando…' : 'Confirmar pedido'}
        </Button>
      </div>
    </form>
  );
}

function generateOrderId(): string {
  const year = new Date().getFullYear();
  const seq = Math.floor(10000 + Math.random() * 89999);
  return `CUM-${year}-${seq}`;
}