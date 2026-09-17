import { Minus, Plus, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import { formatPrice } from '@/lib/format';
import { findProduct, findVariant } from '@/data/products';
import { useCart } from '@/app/providers/CartProvider';
import type { CartLine } from '@/types/cart';

interface CartItemProps {
  line: CartLine;
}

export function CartItem({ line }: CartItemProps) {
  const { updateQuantity, remove } = useCart();

  const product = findProduct(line.productId);
  const variant = findVariant(line.productId, line.variantId);

  if (!product || !variant) return null;

  const lineTotal = variant.price * line.quantity;
  const image = product.images[0];

  const handleDecrement = () => {
    if (line.quantity > 1) {
      updateQuantity(line.productId, line.variantId, line.quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (line.quantity < variant.stock) {
      updateQuantity(line.productId, line.variantId, line.quantity + 1);
    }
  };

  const atMax = line.quantity >= variant.stock;

  return (
    <article className="flex gap-3 py-4">
      {/* Imagen */}
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-surface-2">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={80}
            height={80}
            fallbackLabel={product.name}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Contenido */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-sans text-body-sm font-medium text-text truncate">
              {product.name}
            </p>
            <p className="font-sans text-caption text-muted truncate">
              {variant.label}
            </p>
          </div>

          <button
            type="button"
            onClick={() => remove(line.productId, line.variantId)}
            aria-label={`Eliminar ${product.name} del carrito`}
            className={cn(
              'shrink-0 -mr-1 -mt-1 inline-flex h-7 w-7 items-center justify-center',
              'rounded-md text-muted transition-colors',
              'hover:bg-surface-2 hover:text-text',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            )}
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          {/* Stepper */}
          <div
            role="group"
            aria-label={`Cantidad de ${product.name}`}
            className="inline-flex h-8 items-center rounded-md border border-border"
          >
            <button
              type="button"
              onClick={handleDecrement}
              disabled={line.quantity <= 1}
              aria-label="Reducir cantidad"
              className={cn(
                'inline-flex h-full w-8 items-center justify-center rounded-l-md',
                'text-text transition-colors',
                'hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
              )}
            >
              <Minus size={12} />
            </button>

            <span
              aria-live="polite"
              className="w-8 text-center font-sans text-body-sm tabular-nums"
            >
              {line.quantity}
            </span>

            <button
              type="button"
              onClick={handleIncrement}
              disabled={atMax}
              aria-label="Aumentar cantidad"
              className={cn(
                'inline-flex h-full w-8 items-center justify-center rounded-r-md',
                'text-text transition-colors',
                'hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
              )}
            >
              <Plus size={12} />
            </button>
          </div>

          {/* Precio */}
          <p className="font-sans text-body-sm font-semibold text-text tabular-nums">
            {formatPrice(lineTotal)}
          </p>
        </div>

        {atMax && (
          <p className="font-sans text-caption text-warning">
            Solo quedan {variant.stock} en stock
          </p>
        )}
      </div>
    </article>
  );
}