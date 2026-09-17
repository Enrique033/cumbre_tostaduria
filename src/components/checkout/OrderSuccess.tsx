import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { Image } from '@/components/ui/Image';
import { formatPrice } from '@/lib/format';
import { CONFIG } from '@/lib/config';
import type { CartLine } from '@/types/cart';
import { findProduct, findVariant } from '@/data/products';

interface OrderSnapshot {
  orderId: string;
  placedAt: string;
  customerName: string;
  shippingMethod: 'standard' | 'express';
  district: string;
  city: string;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  taxIncluded: number;
  total: number;
}

interface OrderSuccessProps {
  order: OrderSnapshot;
}

export function OrderSuccess({ order }: OrderSuccessProps) {
  const eta = estimateDelivery(order.shippingMethod);

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      {/* Icono check */}
      <div className="flex justify-center">
        <span
          aria-hidden="true"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success"
        >
          <Check size={28} strokeWidth={2.5} />
        </span>
      </div>

      <div className="mt-6 text-center">
        <h1 className="font-display text-display-md text-text">
          Pedido confirmado
        </h1>
        <p className="mt-3 font-sans text-body text-muted">
          Gracias, {order.customerName}. Tostamos tu café el próximo martes.
        </p>
      </div>

      {/* Datos clave */}
      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        <KeyVal label="Pedido" value={order.orderId} />
        <KeyVal label="Entrega estimada" value={eta} />
        <KeyVal
          label="Envío"
          value={`${
            order.shippingMethod === 'express'
              ? CONFIG.shippingRates.express.label
              : CONFIG.shippingRates.standard.label
          } · ${order.district}, ${order.city}`}
        />
      </dl>

      <Divider className="my-8" />

      {/* Items */}
      <ul className="space-y-4">
        {order.lines.map((line) => {
          const product = findProduct(line.productId);
          const variant = findVariant(line.productId, line.variantId);
          if (!product || !variant) return null;

          const image = product.images[0];
          const lineTotal = variant.price * line.quantity;

          return (
            <li
              key={`${line.productId}-${line.variantId}`}
              className="flex items-center gap-3"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-surface-2">
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={56}
                    height={56}
                    fallbackLabel={product.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-body-sm font-medium text-text line-clamp-1">
                  {product.name}
                </p>
                <p className="font-sans text-caption text-muted">
                  {variant.label} · x{line.quantity}
                </p>
              </div>
              <p className="font-sans text-body-sm font-medium text-text tabular-nums">
                {formatPrice(lineTotal)}
              </p>
            </li>
          );
        })}
      </ul>

      <Divider className="my-6" />

      {/* Totales */}
      <dl className="space-y-1.5">
        <Row label="Subtotal" value={formatPrice(order.subtotal)} />
        <Row
          label="Envío"
          value={order.shipping === 0 ? 'Gratis' : formatPrice(order.shipping)}
        />
        <Row
          label="IGV incluido (18%)"
          value={formatPrice(order.taxIncluded)}
          small
        />
        <Divider className="my-2" />
        <Row
          label="Total"
          value={formatPrice(order.total)}
          labelClassName="font-semibold text-heading-sm"
          valueClassName="font-semibold text-heading-sm"
        />
      </dl>

      {/* CTAs */}
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link to="/tienda">
          <Button fullWidth size="lg" variant="primary">
            Seguir comprando
          </Button>
        </Link>
        <Link to="/tienda?categoria=cafe">
          <Button fullWidth size="lg" variant="secondary">
            Recibir cada mes
          </Button>
        </Link>
      </div>

      <p className="mt-8 text-center font-sans text-caption text-muted">
        Demo · ningún pago fue procesado
      </p>
    </div>
  );
}

/* ---------- Helpers locales ---------- */

function estimateDelivery(method: 'standard' | 'express'): string {
  const days = method === 'express' ? 2 : 5;
  const from = new Date();
  from.setDate(from.getDate() + Math.max(1, days - 2));
  const to = new Date();
  to.setDate(to.getDate() + days);

  const fmt = new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
  });

  return `${fmt.format(from)} – ${fmt.format(to)}`;
}

interface KeyValProps {
  label: string;
  value: string;
}

function KeyVal({ label, value }: KeyValProps) {
  return (
    <div>
      <dt className="font-sans text-caption uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd className="mt-1 font-sans text-body-sm font-medium text-text">
        {value}
      </dd>
    </div>
  );
}

interface RowProps {
  label: string;
  value: string;
  labelClassName?: string;
  valueClassName?: string;
  small?: boolean;
}

function Row({ label, value, labelClassName, valueClassName, small }: RowProps) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt
        className={[
          'font-sans text-body-sm text-text',
          small ? 'text-caption text-muted' : '',
          labelClassName ?? '',
        ].join(' ')}
      >
        {label}
      </dt>
      <dd
        className={[
          'font-sans text-body-sm tabular-nums text-text',
          small ? 'text-caption text-muted' : '',
          valueClassName ?? '',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  );
}