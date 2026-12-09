import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import { products } from '@/data/products';

interface MegaMenuProps {
  open: boolean;
  onClose: () => void;
}

const REGIONS = ['Cajamarca', 'Cusco', 'Amazonas', 'San Martín', 'Junín'];

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const coffees = products.filter((p) => p.category === 'cafe');

  return (
    <div
      aria-hidden={!open}
      className={cn(
        'absolute inset-x-0 top-full z-30 hidden lg:block',
        'border-b border-border bg-surface',
        'transition-[opacity,transform] duration-[var(--ease-base)]',
        open
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-1 opacity-0',
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-7 px-5 py-6 lg:grid-cols-[1fr_220px]">
        
        <div>
          <p className="mb-3 font-sans text-caption font-semibold uppercase tracking-[0.16em] text-accent">
            Por región
          </p>

          <ul className="grid max-w-xl grid-cols-2 gap-x-12 gap-y-0 border-y border-border py-2">
            {REGIONS.map((region) => {
              const count = coffees.filter(
                (p) => p.origin?.region === region,
              ).length;

              return (
                <li key={region}>
                  <Link
                    to={`/tienda?categoria=cafe&region=${encodeURIComponent(region)}`}
                    onClick={onClose}
                    className="inline-flex min-h-9 items-center justify-between gap-3 border-b border-border/60 py-1 pr-3 font-sans text-body-sm text-text transition-colors last:border-b-0 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    <span>{region}</span>
                    <span className="text-caption text-muted tabular-nums">
                      {count}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-3">
            <Link
              to="/tienda?categoria=cafe"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-sans text-body-sm font-medium text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
            >
              Ver todo el café
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className="border-l border-border pl-6">
          <p className="mb-2 font-sans text-caption font-semibold uppercase tracking-[0.16em] text-accent">
            Esta semana
          </p>

          {coffees[0] && (
            <Link
              to={`/producto/${coffees[0].slug}`}
              onClick={onClose}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
            >
              {coffees[0].images[0] && (
                <div className="aspect-[16/9] overflow-hidden rounded-sm bg-surface-2">
                  <Image
                    src={coffees[0].images[0]!.src}
                    alt={coffees[0].images[0]!.alt}
                    width={220}
                    height={124}
                    fallbackLabel={coffees[0].name}
                    className="h-full w-full object-cover transition-transform duration-[var(--ease-slow)] group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <p className="mt-3 font-sans text-body-sm font-medium text-text">
                {coffees[0].name}
              </p>
              <p className="font-sans text-caption text-muted">
                {coffees[0].subtitle}
              </p>
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
