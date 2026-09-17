import { useMemo, useRef, useState } from 'react';
import { flyToCart } from '@/lib/flyToCart';


import { useParams } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductBadges } from '@/components/product/ProductBadges';
import { VariantSelector } from '@/components/product/VariantSelector';
import { GrindSelector } from '@/components/product/GrindSelector';
import { TastingNotes } from '@/components/product/TastingNotes';
import { TraceabilityTable } from '@/components/product/TraceabilityTable';
import { ReviewList } from '@/components/product/ReviewList';
import { BrewGuide } from '@/components/product/BrewGuide';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { useCart } from '@/app/providers/CartProvider';
import { useToast } from '@/app/providers/ToastProvider';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getProductMetadata } from '@/lib/seo';
import { findProductBySlug } from '@/data/products';
import { reviewsForProduct } from '@/data/reviews';
import { formatPrice, relativeDaysLabel } from '@/lib/format';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { add } = useCart();
  const { push } = useToast();
  const galleryRef = useRef<HTMLDivElement>(null);

  const product = useMemo(
    () => (slug ? findProductBySlug(slug) : undefined),
    [slug],
  );

  const [variantId, setVariantId] = useState<string | null>(null);

  const variant = useMemo(() => {
    if (!product) return undefined;
    return (
      product.variants.find((v) => v.id === variantId) ??
      product.variants.find((v) => v.stock > 0) ??
      product.variants[0]
    );
  }, [product, variantId]);

  const meta = useMemo(
    () =>
      product
        ? getProductMetadata(product)
        : { title: 'Producto no encontrado', description: 'Este producto no existe.' },
    [product],
  );
  useDocumentMeta(meta);

  if (!product) {
    return (
      <div className='mx-auto max-w-6xl px-5 py-12'>
        <EmptyState
          title='Producto no encontrado'
          description='El producto que buscas no existe o fue retirado del catálogo.'
          actions={
            <Button onClick={() => window.history.back()} variant='secondary'>
              Volver
            </Button>
          }
        />
      </div>
    );
  }

  const reviews = reviewsForProduct(product.id);
  const isSoldOut = product.badges.includes('agotado') || !variant || variant.stock === 0;
  const hasDiscount =
    variant &&
    typeof variant.compareAtPrice === 'number' &&
    variant.compareAtPrice > variant.price;

  const handleAdd = () => {
    if (!variant || isSoldOut) return;
    add(
      { productId: product.id, variantId: variant.id, quantity: 1 },
      variant.price,
    );
    const imageUrl = product.images[0]?.src;
    if (galleryRef.current && imageUrl) {
      flyToCart({ sourceRect: galleryRef.current.getBoundingClientRect(), imageUrl });
    }
    push({
      variant: 'success',
      title: 'Añadido al carrito',
      description: product.name,
    });
  };

  return (
    <div className='mx-auto max-w-6xl px-5 py-8 lg:py-12'>
      <Breadcrumbs
        items={[
          { label: 'Inicio', to: '/' },
          { label: 'Tienda', to: '/tienda' },
          { label: product.name },
        ]}
      />

      <div className='mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14'>
        <div ref={galleryRef}>
          <ProductGallery key={product.id} product={product} />
        </div>

        <div className='space-y-6'>
          <div>
            <p className='font-sans text-caption uppercase tracking-[0.14em] text-accent'>
              {product.subtitle}
            </p>
            <h1 className='mt-1.5 font-display text-display-lg leading-tight text-text'>
              {product.name}
            </h1>
          </div>

          <div className='flex flex-wrap items-center gap-2'>
            <ProductBadges product={product} variant={variant} />
            {product.roastedAt && (
              <span className='font-sans text-caption text-muted'>
                Tostado {relativeDaysLabel(product.roastedAt)}
              </span>
            )}
          </div>

          <div className='flex items-baseline gap-3 border-b border-border pb-5'>
            {variant && (
              <span className='font-sans text-price-lg font-semibold text-text tabular-nums'>
                {formatPrice(variant.price)}
              </span>
            )}
            {hasDiscount && variant?.compareAtPrice !== undefined && (
              <span className='font-sans text-body line-through text-muted tabular-nums'>
                {formatPrice(variant.compareAtPrice)}
              </span>
            )}
          </div>

          <p className='font-sans text-body text-muted prose-readable'>
            {product.shortDescription}
          </p>

          <TastingNotes notes={product.tastingNotes} />

          {/* Tarjeta de compra: presentación + molienda + CTA */}
          <div className='rounded-xl border border-border bg-surface p-5 shadow-sm'>
            <div className='space-y-5'>
              <VariantSelector
                variants={product.variants}
                selectedId={variant?.id ?? ''}
                onChange={setVariantId}
              />

              <GrindSelector
                variants={product.variants}
                selectedId={variant?.id ?? ''}
                currentWeight={variant?.weight}
                onChange={setVariantId}
              />

              <div className='border-t border-border pt-5'>
                <Button size='lg' className='w-full sm:w-auto' onClick={handleAdd} disabled={isSoldOut}>
                  {isSoldOut ? 'Agotado' : 'Añadir al carrito'}
                </Button>
                {!isSoldOut && variant && variant.stock <= 5 && (
                  <p className='mt-2 font-sans text-caption text-warning tabular-nums'>
                    Quedan {variant.stock} en stock
                  </p>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className='font-display text-heading-sm text-text'>Sobre este café</h2>
            <p className='mt-2 font-sans text-body-sm text-muted prose-readable whitespace-preserve'>
              {product.longDescription}
            </p>
          </div>
        </div>
      </div>

      <div className='mt-16 space-y-12'>
        <TraceabilityTable product={product} />
        <BrewGuide />
        <ReviewList
          reviews={reviews}
          rating={product.rating}
          reviewCount={product.reviewCount}
        />
      </div>
    </div>
  );
}
