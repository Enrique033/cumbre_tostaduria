import { cn } from '@/lib/cn';
import type { Product } from '@/types/product';

interface TraceabilityTableProps {
  product: Product;
  className?: string;
}

export function TraceabilityTable({ product, className }: TraceabilityTableProps) {
  if (!product.origin) return null;

  const rows = product.specifications;

  return (
    <section
      aria-labelledby="traceability-title"
      className={cn('', className)}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="traceability-title"
          className="font-display text-heading-md text-text"
        >
          Ficha de trazabilidad
        </h2>
        <p className="font-sans text-caption text-muted">
          De dónde viene y cómo se procesó. Si no lo sabemos, no lo vendemos.
        </p>
      </div>

      <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 bg-surface px-5 py-4"
          >
            <dt className="font-sans text-caption uppercase tracking-wide text-muted">
              {row.label}
            </dt>
            <dd className="font-sans text-body-sm font-medium text-text">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
