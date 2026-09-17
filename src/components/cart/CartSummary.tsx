import { Link } from 'react-router-dom';
import { RotateCcw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/app/providers/CartProvider';
import { useUI } from '@/app/providers/UIProvider';

export function CartSummary() {
  const { totals } = useCart();
  const { close } = useUI();

  const shippingLabel = totals.shipping === 0 ? 'Gratis' : formatPrice(totals.shipping);

  return (
    <div className="space-y-4">
      <dl className="space-y-2">
        <Row label="Subtotal" value={formatPrice(totals.subtotal)} />

        {totals.discount > 0 && (
          <Row
            label="Descuento"
            value={`−${formatPrice(totals.discount)}`}
            valueClassName="text-accent"
          />
        )}

        <Row label="Envío" value={shippingLabel} />

        <Row
          label="IGV incluido (18%)"
          value={formatPrice(totals.taxIncluded)}
          valueClassName="text-muted"
          small
        />

        <Divider className="my-2" />

        <Row
          label="Total"
          value={formatPrice(totals.total)}
          labelClassName="text-heading-sm font-semibold"
          valueClassName="text-heading-sm font-semibold"
        />
      </dl>

      <div className="space-y-2">
        <Link to="/checkout" onClick={close} className="block">
          <Button fullWidth size="lg">
            Ir al checkout
          </Button>
        </Link>

        <Button
          variant="ghost"
          fullWidth
          onClick={close}
        >
          Seguir comprando
        </Button>
      </div>

      <ul className="flex items-center justify-center gap-4 pt-1">
        <li className="inline-flex items-center gap-1 font-sans text-caption text-muted">
          <ShieldCheck size={12} aria-hidden="true" />
          Pago seguro
        </li>
        <li className="inline-flex items-center gap-1 font-sans text-caption text-muted">
          <RotateCcw size={12} aria-hidden="true" />
          30 días
        </li>
      </ul>
    </div>
  );
}

/* ---------- Helper local ---------- */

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
          small && 'text-caption',
          labelClassName ?? '',
        ].join(' ')}
      >
        {label}
      </dt>
      <dd
        className={[
          'font-sans text-body-sm tabular-nums text-text',
          small && 'text-caption',
          valueClassName ?? '',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  );
}