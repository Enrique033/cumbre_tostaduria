import { useState, type FormEvent } from 'react';
import { MessageCircle, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import { useCart } from '@/app/providers/CartProvider';
import { useToast } from '@/app/providers/ToastProvider';
import { CONFIG } from '@/lib/config';
import { calculateTotals } from '@/lib/pricing';
import { findProduct, findVariant } from '@/data/products';
import { formatPrice } from '@/lib/format';

const PAYMENT_LABELS: Record<NonNullable<ReturnType<typeof useCheckout>['state']['paymentMethod']>, string> = {
  card: 'Tarjeta',
  transfer: 'Transferencia bancaria',
  yape: 'Yape',
};

export function OrderReview() {
  const { state, setStep } = useCheckout();
  const { lines } = useCart();
  const { push } = useToast();
  const [localSubmitting, setLocalSubmitting] = useState(false);
  const [configurationError, setConfigurationError] = useState('');

  const { customer, shippingMethod, paymentMethod } = state;

  const shippingLabel =
    shippingMethod === 'express'
      ? CONFIG.shippingRates.express.label
      : CONFIG.shippingRates.standard.label;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!shippingMethod || !paymentMethod || lines.length === 0) return;

    if (!CONFIG.whatsappNumber) {
      setConfigurationError('Falta configurar el número comercial de WhatsApp en VITE_WHATSAPP_NUMBER.');
      return;
    }

    setLocalSubmitting(true);
    setConfigurationError('');
    const orderTotals = calculateTotals(lines, { shippingMethod });
    const productLines = lines
      .map((line) => {
        const product = findProduct(line.productId);
        const variant = findVariant(line.productId, line.variantId);
        if (!product || !variant) return null;
        return `- ${product.name} - ${variant.label} x ${line.quantity} - ${formatPrice(variant.price * line.quantity)}`;
      })
      .filter(Boolean)
      .join('\n');

    const message = [
      'Hola, CUMBRE.',
      '',
      'Quisiera realizar la siguiente solicitud de pedido:',
      '',
      productLines,
      '',
      `Subtotal: ${formatPrice(orderTotals.subtotal)}`,
      `Envío (${shippingLabel}): ${formatPrice(orderTotals.shipping)}`,
      `Total: ${formatPrice(orderTotals.total)}`,
      '',
      `Cliente: ${customer.firstName} ${customer.lastName}`.trim(),
      `Teléfono: ${customer.phone}`,
      `Entrega: ${customer.address}${customer.reference ? ` · ${customer.reference}` : ''}, ${customer.district}, ${customer.city}`,
      '',
      'Quedo atento a la confirmación y coordinación de pago.',
    ].join('\n');

    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );

    push({
      variant: 'success',
      title: 'Solicitud preparada',
      description: 'WhatsApp se abrió con el pedido listo para enviar.',
    });
    window.setTimeout(() => setLocalSubmitting(false), 400);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-display text-heading-md text-text">
        Revisa tu pedido
      </h2>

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

      {configurationError && (
        <p role="alert" className="rounded-md border border-warning/40 bg-warning/10 px-4 py-3 font-sans text-body-sm text-coffee-700">
          {configurationError}
        </p>
      )}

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
          leadingIcon={<MessageCircle size={17} aria-hidden="true" />}
        >
          {localSubmitting ? 'Preparando…' : 'Enviar pedido por WhatsApp'}
        </Button>
      </div>
    </form>
  );
}
