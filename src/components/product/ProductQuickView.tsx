import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Divider } from '@/components/ui/Divider';
import { ProductImage } from './ProductImage';
import { ProductBadges } from './ProductBadges';
import { formatPrice } from '@/lib/format';
import { useCart } from '@/app/providers/CartProvider';
import { flyToCart } from '@/lib/flyToCart';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import type { Product } from '@/types/product';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const { add } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);

  const [variantId, setVariantId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Reset al abrir con un producto nuevo
  useEffect(() => {
    if (product) {
      const first = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
      setVariantId(first?.id ?? null);
      setQuantity(1);
    }
  }, [product]);

  const variant = useMemo(
    () => product?.variants.find((v) => v.id === variantId) ?? null,
    [product, variantId],
  );

  const isOpen = product !== null;

  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap({ active: isOpen, containerRef });

  useLockBodyScroll(isOpen);

  // ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!product || !variant) return null;

  const isSoldOut = product.badges.includes('agotado') || variant.stock === 0;
  const hasDiscount =
    typeof variant.compareAtPrice === 'number' && variant.compareAtPrice > variant.price;

  const handleAdd = () => {
    if (isSoldOut) return;
    add(
      {
        productId: product.id,
        variantId: variant.id,
        quantity,
      },
      variant.price,
    );
    const imageUrl = product.images[0]?.src;
    if (imageRef.current && imageUrl) {
      flyToCart({ sourceRect: imageRef.current.getBoundingClientRect(), imageUrl });
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      className={cn(
        'fixed inset-0 z-50 flex items-end justify-center bg-black/40',
        'sm:items-center sm:p-6',
      )}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={containerRef}
        className={cn(
          'relative flex w-full max-h-[92vh] flex-col overflow-hidden bg-surface',
          'rounded-t-lg sm:max-w-4xl sm:rounded-lg',
          'animate-fade-in',
        )}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
          className={cn(
            'absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md',
            'bg-surface/90 text-text backdrop-blur-sm',
            'transition-colors hover:bg-surface-2',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          )}
        >
          <X size={16} />
        </button>

        <div className="flex-1 overflow-y-auto">
          <div className="grid gap-0 sm:grid-cols-2">
            {/* Imagen */}
            <div ref={imageRef} className="relative aspect-square bg-surface-2 sm:aspect-auto">
              <ProductImage
                images={product.images}
                fallbackAlt={product.name}
                enableHoverSwap={false}
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </div>

            {/* Contenido */}
            <div className="flex flex-col gap-4 p-5 sm:p-6">
              <div>
                <ProductBadges product={product} variant={variant} className="mb-2" />

                <p className="font-sans text-caption text-muted">
                  {product.subtitle}
                </p>

                <h2
                  id="quickview-title"
                  className="mt-1 font-display text-heading-md text-text"
                >
                  {product.name}
                </h2>

                <div className="mt-2 flex items-center gap-1.5">
                  <Star
                    size={12}
                    aria-hidden="true"
                    className="fill-accent text-accent"
                  />
                  <span className="font-sans text-body-sm font-medium text-text tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="font-sans text-caption text-muted">
                    ({product.reviewCount} reseñas)
                  </span>
                </div>
              </div>

              <p className="font-sans text-body-sm text-muted line-clamp-3">
                {product.shortDescription}
              </p>

              <Divider />

              {/* Variantes */}
              {product.variants.length > 1 && (
                <div>
                  <p className="mb-2 font-sans text-caption uppercase tracking-wide text-muted">
                    Presentación
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const isSelected = v.id === variant.id;
                      const out = v.stock === 0;

                      return (
                        <button
                          key={v.id}
                          type="button"
                          disabled={out}
                          aria-pressed={isSelected}
                          onClick={() => {
                            setVariantId(v.id);
                            setQuantity(1);
                          }}
                          className={cn(
                            'inline-flex h-8 items-center rounded-md border px-3',
                            'font-sans text-body-sm font-medium',
                            'transition-colors duration-[var(--ease-fast)]',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                            isSelected
                              ? 'border-brand bg-brand text-brand-fg'
                              : 'border-border bg-surface text-text hover:border-border-2',
                            out && 'cursor-not-allowed opacity-40',
                          )}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Precio */}
              <div className="flex items-baseline gap-3">
                <span className="font-sans text-price-lg font-semibold text-text tabular-nums">
                  {formatPrice(variant.price)}
                </span>
                {hasDiscount && variant.compareAtPrice !== undefined && (
                  <>
                    <span className="font-sans text-body line-through text-muted tabular-nums">
                      {formatPrice(variant.compareAtPrice)}
                    </span>
                    <Badge variant="accent">
                      −{Math.round((1 - variant.price / variant.compareAtPrice) * 100)}%
                    </Badge>
                  </>
                )}
              </div>

              {/* Cantidad + añadir */}
              <div className="flex items-center gap-3 pt-1">
                <div
                  role="group"
                  aria-label="Cantidad"
                  className="inline-flex h-11 items-center rounded-md border border-border"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Reducir cantidad"
                    className="inline-flex h-full w-10 items-center justify-center rounded-l-md text-text transition-colors hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                  >
                    −
                  </button>
                  <span
                    aria-live="polite"
                    className="w-8 text-center font-sans text-body tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(variant.stock, q + 1))
                    }
                    disabled={quantity >= variant.stock}
                    aria-label="Aumentar cantidad"
                    className="inline-flex h-full w-10 items-center justify-center rounded-r-md text-text transition-colors hover:bg-surface-2 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                  >
                    +
                  </button>
                </div>

                <Button
                  onClick={handleAdd}
                  disabled={isSoldOut}
                  fullWidth
                  size="lg"
                >
                  {isSoldOut ? 'Agotado' : 'Añadir al carrito'}
                </Button>
              </div>

              <Link
                to={`/producto/${product.slug}`}
                className="inline-flex items-center gap-1.5 font-sans text-body-sm font-medium text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
              >
                Ver producto completo
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}