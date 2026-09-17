import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import type { Category } from '@/types/product';

interface CategoryCardProps {
  category: Category;
  /** Número de productos en la categoría. */
  count: number;
  className?: string;
}

export function CategoryCard({ category, count, className }: CategoryCardProps) {
  return (
    <Link
      to={`/tienda?categoria=${category.id}`}
      className={cn(
        'card-lift group relative block overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-card',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
    >
      <div className="aspect-[4/5] w-full overflow-hidden">
        <Image
          src={category.image.src}
          alt={category.image.alt}
          width={480}
          height={600}
          fallbackLabel={category.name}
          className={cn(
            'h-full w-full object-cover',
            'transition-transform duration-[var(--ease-slow)]',
            'group-hover:scale-[1.06]',
          )}
        />
      </div>

      {/* brillo superior */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-3 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

      {/* Overlay inferior */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-coffee-900/90 via-coffee-900/35 to-transparent p-4 pt-14">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-2.5 py-1 font-sans text-caption font-semibold text-white backdrop-blur-sm">
          {count} {count === 1 ? 'producto' : 'productos'}
        </p>
        <p className="mt-2 font-display text-heading-md text-white">
          {category.name}
        </p>
        <p className="mt-0.5 font-sans text-caption text-white/80">
          {category.descriptor}
        </p>
      </div>
    </Link>
  );
}