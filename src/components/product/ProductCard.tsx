import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Heart, Plus, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { ProductImage } from './ProductImage';
import { ProductBadges } from './ProductBadges';
import { formatPrice } from '@/lib/format';
import { flyToCart } from '@/lib/flyToCart';
import { useCart } from '@/app/providers/CartProvider';
import { useWishlist } from '@/app/providers/WishlistProvider';
import { useToast } from '@/app/providers/ToastProvider';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  /** Callback para abrir el QuickView. Si no se pasa, no se muestra el botón. */
  onQuickView?: (product: Product) => void;
  /** Prioridad de carga de la primera imagen (usar 'high' en los rails de Home). */
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  onQuickView,
  priority = false,
  className,
}: ProductCardProps) {
  const { add } = useCart();
  const { has: isSavedFn, toggle: toggleWishlist } = useWishlist();
  const { push } = useToast();

  const isSaved = isSavedFn(product.id);

  // Estado local para la microinteracción del botón
  const [adding, setAdding] = useState(false);
  const flyRef = useRef<HTMLDivElement | null>(null);
  const [added, setAdded] = useState(false);

  // Variante por defecto: la primera con stock (o la primera si todas agotadas)
  const variant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];

  if (!variant) return null;

  const isSoldOut =
    product.badges.includes('agotado') || variant.stock === 0;

  const hasDiscount =
    typeof variant.compareAtPrice === 'number' &&
    variant.compareAtPrice > variant.price;

  const productUrl = `/producto/${product.slug}`;

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isSoldOut || adding) return;

    setAdding(true);
    // Simula latencia mínima para que la microinteracción se perciba
    await new Promise((r) => setTimeout(r, 250));

    add(
      {
        productId: product.id,
        variantId: variant.id,
        quantity: 1,
      },
      variant.price,
    );

    setAdding(false);
    setAdded(true);

    const imageUrl = product.images[0]?.src;
    if (flyRef.current && imageUrl) {
      flyToCart({ sourceRect: flyRef.current.getBoundingClientRect(), imageUrl });
    }

    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product.id);

    push({
      variant: 'info',
      title: isSaved ? 'Quitado de favoritos' : 'Guardado en favoritos',
      description: product.name,
      duration: 2500,
    });
  };

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-all duration-[var(--ease-slow)] hover:shadow-lift',
        className,
      )}
    >
      {/* Imagen */}
      <div ref={flyRef} className="relative aspect-[4/5] overflow-hidden bg-surface-2">
        <Link
          to={productUrl}
          aria-label={`Ver ${product.name}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
        >
          <ProductImage
            images={product.images}
            fallbackAlt={product.name}
            enableHoverSwap
            priority={priority}
          />
        </Link>

        {/* Badges (esquina superior izquierda) */}
        <ProductBadges
          product={product}
          variant={variant}
          className="pointer-events-none absolute left-2.5 top-2.5 z-10"
        />

        {/* Acciones flotantes (esquina superior derecha) */}
        <div
          className={cn(
            'absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5',
            'opacity-100 transition-opacity duration-[var(--ease-base)]',
            'lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100',
          )}
        >
          <button
            type="button"
            onClick={handleWishlist}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Quitar ${product.name} de favoritos`
                : `Guardar ${product.name} en favoritos`
            }
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-full',
              'bg-surface text-text shadow-xs',
              'transition-colors hover:bg-surface-2',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            )}
          >
            <Heart
              size={14}
              className={cn(isSaved && 'fill-accent text-accent')}
            />
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={handleQuickView}
              aria-label={`Vista rápida de ${product.name}`}
              className={cn(
                'inline-flex h-8 w-8 items-center justify-center rounded-full',
                'bg-surface text-text shadow-xs',
                'transition-colors hover:bg-surface-2',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              )}
            >
              <Eye size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col gap-1.5 px-3 pb-3 pt-2.5">
        {/* Categoría + subtítulo (una línea fija) */}
        <p className="line-clamp-1 font-sans text-caption uppercase tracking-[0.12em] text-muted">
          {product.subtitle}
        </p>

        {/* Nombre (reserva 2 líneas para alinear todas las tarjetas) */}
        <h3 className="line-clamp-2 min-h-[2.4em] font-sans text-body-sm font-medium leading-[1.2] text-text">
          <Link
            to={productUrl}
            className="hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
          >
            {product.name}
          </Link>
        </h3>

        {/* Rating (altura fija) */}
        <div className="flex h-[1.1em] items-center gap-1">
          <Star
            size={11}
            aria-hidden="true"
            className="fill-accent text-accent"
          />
          <span className="font-sans text-caption font-medium text-text tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="font-sans text-caption text-muted tabular-nums">
            ({product.reviewCount})
          </span>
        </div>

        {/* Precio + CTA (botón full-width como en grandes tiendas) */}
        <div className="mt-auto pt-2">
          <div className="min-w-0">
            {hasDiscount && variant.compareAtPrice !== undefined ? (
              <p className="font-sans text-caption text-muted line-through tabular-nums">
                {formatPrice(variant.compareAtPrice)}
              </p>
            ) : (
              // Reserva la línea del tachado para que el precio y el CTA
              // queden a la misma altura en todas las tarjetas.
              <p aria-hidden="true" className="font-sans text-caption invisible">
                &nbsp;
              </p>
            )}
            <p className="font-sans text-body font-semibold text-text tabular-nums">
              {formatPrice(variant.price)}
            </p>
          </div>

          {isSoldOut ? (
            <Button
              size="sm"
              variant="secondary"
              disabled
              aria-label={`${product.name} agotado`}
              className="mt-2 w-full"
            >
              Agotado
            </Button>
          ) : (
            <Button
              size="sm"
              variant={added ? 'secondary' : 'primary'}
              onClick={handleAdd}
              disabled={adding}
              aria-label={`Añadir ${product.name} al carrito`}
              leadingIcon={
                adding ? (
                  <Spinner size="sm" label="Añadiendo" />
                ) : added ? (
                  <Check size={14} />
                ) : (
                  <Plus size={14} />
                )
              }
              className="mt-2 w-full"
            >
              <span className="hidden sm:inline">
                {added ? 'Añadido' : 'Añadir'}
              </span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}