import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { cn } from '@/lib/cn';
import type { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
  /** Muestra skeletons en lugar de productos. */
  loading?: boolean;
  /** Número de skeletons si loading=true. Por defecto 8. */
  skeletonCount?: number;
  className?: string;
}

export function ProductGrid({
  products,
  onQuickView,
  loading = false,
  skeletonCount = 8,
  className,
}: ProductGridProps) {
  const gridClasses = cn(
    'grid grid-cols-2 gap-x-4 gap-y-8',
    'sm:grid-cols-2 md:grid-cols-3',
    'lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-4',
    className,
  );

  if (loading) {
    return (
      <div className={gridClasses} aria-hidden="true">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <div
      role="list"
      aria-label="Productos"
      className={gridClasses}
    >
      {products.map((product) => (
        <div role="listitem" key={product.id}>
          <ProductCard product={product} onQuickView={onQuickView} />
        </div>
      ))}
    </div>
  );
}