import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import { products } from '@/data/products';
import { useCart } from '@/app/providers/CartProvider';

export function CartRecommendations() {
  const { lines, add } = useCart();

  const inCart = new Set(lines.map((l) => l.productId));

  const suggestions = products
    .filter((p) => !inCart.has(p.id))
    .filter((p) => p.variants.some((v) => v.stock > 0))
    .sort((a, b) => {
      // Prioriza accesorios
      const score = (cat: string) => (cat === 'accesorios' ? 0 : 1);
      return score(a.category) - score(b.category);
    })
    .slice(0, 2);

  if (suggestions.length === 0) return null;

  return (
    <section aria-labelledby="cart-reco-title" className="space-y-3">
      <h3
        id="cart-reco-title"
        className="font-sans text-body-sm font-semibold text-text"
      >
        Añade un accesorio
      </h3>

      <ul className="grid grid-cols-2 gap-3">
        {suggestions.map((product) => {
          const variant = product.variants.find((v) => v.stock > 0);
          if (!variant) return null;

          const image = product.images[0];

          return (
            <li
              key={product.id}
              className="flex flex-col gap-2 rounded-md border border-border bg-surface p-2"
            >
              <div className="aspect-square overflow-hidden rounded-sm bg-surface-2">
                {image && (
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={160}
                    height={160}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="min-w-0">
                <p className="font-sans text-caption font-medium text-text line-clamp-2">
                  {product.name}
                </p>
                <p className="font-sans text-body-sm font-semibold text-text tabular-nums mt-0.5">
                  {formatPrice(variant.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  add(
                    {
                      productId: product.id,
                      variantId: variant.id,
                      quantity: 1,
                    },
                    variant.price,
                  )
                }
                className={cn(
                  'mt-auto inline-flex h-8 items-center justify-center gap-1',
                  'rounded-md border border-border bg-surface',
                  'font-sans text-caption font-medium text-text',
                  'transition-colors hover:border-border-2 hover:bg-surface-2',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                )}
              >
                <Plus size={12} aria-hidden="true" />
                Añadir
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}