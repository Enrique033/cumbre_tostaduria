import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Divider } from '@/components/ui/Divider';
import { Image } from '@/components/ui/Image';
import { formatPrice } from '@/lib/format';
import { findProduct, findVariant } from '@/data/products';
import { useCart } from '@/app/providers/CartProvider';

export function OrderSummaryPanel() {
  const { lines, totals } = useCart();
  const [openMobile, setOpenMobile] = useState(false);

  const itemCount = totals.itemCount;

  return (
    <div className="rounded-md border border-border bg-surface">
      {/* Cabecera (clickable en mobile) */}
      <button
        type="button"
        onClick={() => setOpenMobile((v) => !v)}
        aria-expanded={openMobile}
        aria-controls="order-summary-body"
        className={cn(
          'flex w-full items-center justify-between gap-2 px-4 py-3',
          'lg:cursor-default lg:pointer-events-none',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        )}
      >
        <span className="font-sans text-body font-semibold text-text">
          Resumen
          <span className="ml-1.5 font-normal text-muted tabular-nums">
            ({itemCount})
          </span>
        </span>

        <span className="flex items-center gap-2 lg:hidden">
          <span className="font-sans text-body font-semibold text-text tabular-nums">
            {formatPrice(totals.total)}
          </span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={cn(
              'text-muted transition-transform duration-[var(--ease-base)]',
              openMobile && 'rotate-180',
            )}
          />
        </span>
      </button>

      {/* Cuerpo */}
      <div
        id="order-summary-body"
        className={cn(
          'overflow-hidden transition-[max-height,opacity] duration-[var(--ease-base)]',
          openMobile ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0',
          'lg:max-h-none lg:opacity-100',
        )}
      >
        <Divider />

        <div className="space-y-3 p-4">
          <ul className="space-y-3">
            {lines.map((line) => {
              const product = findProduct(line.productId);
              const variant = findVariant(line.productId, line.variantId);
              if (!product || !variant) return null;

              const image = product.images[0];
              const lineTotal = variant.price * line.quantity;

              return (
                <li
                  key={`${line.productId}-${line.variantId}`}
                  className="flex items-start gap-3"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-surface-2">
                    {image && (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={48}
                        height={48}
                        fallbackLabel={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-text px-1 font-sans text-[10px] font-semibold text-brand-fg tabular-nums"
                    >
                      {line.quantity}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-body-sm font-medium text-text line-clamp-2">
                      {product.name}
                    </p>
                    <p className="font-sans text-caption text-muted truncate">
                      {variant.label}
                    </p>
                  </div>

                  <p className="shrink-0 font-sans text-body-sm font-medium text-text tabular-nums">
                    {formatPrice(lineTotal)}
                  </p>
                </li>
              );
            })}
          </ul>

          <Divider className="my-2" />

          <dl className="space-y-1.5">
            <Row label="Subtotal" value={formatPrice(totals.subtotal)} />

            {totals.discount > 0 && (
              <Row
                label="Descuento"
                value={`−${formatPrice(totals.discount)}`}
                valueClassName="text-accent"
              />
            )}

            <Row
              label="Envío"
              value={totals.shipping === 0 ? 'Gratis' : formatPrice(totals.shipping)}
            />

            <Row
              label="IGV incluido (18%)"
              value={formatPrice(totals.taxIncluded)}
              small
            />

            <Divider className="my-2" />

            <Row
              label="Total"
              value={formatPrice(totals.total)}
              labelClassName="font-semibold text-heading-sm"
              valueClassName="font-semibold text-heading-sm"
            />
          </dl>
        </div>
      </div>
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
        className={cn(
          'font-sans text-body-sm text-text',
          small && 'text-caption text-muted',
          labelClassName,
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          'font-sans text-body-sm tabular-nums text-text',
          small && 'text-caption text-muted',
          valueClassName,
        )}
      >
        {value}
      </dd>
    </div>
  );
}