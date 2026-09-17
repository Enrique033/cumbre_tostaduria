import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface BreadcrumbItem {
  label: string;
  /** Si no se pasa `to`, el ítem se considera el actual (no clickable). */
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const current = items[items.length - 1];
  const middle = items.slice(1, -1);

  return (
    <nav
      aria-label="Ruta de navegación"
      className={cn('font-sans text-caption text-muted', className)}
    >
      {/* Mobile: colapsado */}
      <ol className="flex items-center gap-1.5 sm:hidden">
        <li>
          <Link
            to={items[0]!.to ?? '/'}
            className="hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            {items[0]!.label}
          </Link>
        </li>
        <Separator />
        <li aria-current="page" className="truncate text-text">
          {current!.label}
        </li>
      </ol>

      {/* Desktop: completo */}
      <ol className="hidden items-center gap-1.5 sm:flex">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;

          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <Separator />}

              {isLast || !item.to ? (
                <span aria-current="page" className="text-text">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      {/* sr-only cuando hay elementos colapsados en mobile */}
      {middle.length > 0 && (
        <span className="sr-only">
          {middle.map((m) => m.label).join(' / ')}
        </span>
      )}
    </nav>
  );
}

function Separator() {
  return (
    <ChevronRight
      size={12}
      aria-hidden="true"
      className="shrink-0 text-muted/70"
    />
  );
}