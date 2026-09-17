import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { CountdownTimer } from './CountdownTimer';
import { formatPrice } from '@/lib/format';
import { findProduct } from '@/data/products';

interface PromoBannerProps {
  /** ID del producto destacado en la promo. */
  productId: string;
  /** Fecha de cierre de la promoción. */
  endsAt: string | number | Date;
  /** Texto sobre el contador. */
  label?: string;
}

export function PromoBanner({
  productId,
  endsAt,
  label = 'Cierra el domingo a medianoche',
}: PromoBannerProps) {
  const product = findProduct(productId);
  if (!product) return null;

  // Variante de referencia para mostrar precio (la primera disponible)
  const variant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  if (!variant) return null;

  const hasDiscount =
    typeof variant.compareAtPrice === 'number' && variant.compareAtPrice > variant.price;

  const image = product.images[0];

  return (
    <section
      aria-labelledby="promo-title"
      className="relative overflow-hidden bg-coffee-900 text-brand-fg"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:py-16">
        {/* Visual */}
        <div className="order-2 lg:order-1">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/15 shadow-lift">
            <div aria-hidden="true" className="absolute inset-x-8 top-3 z-10 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            {image && (
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={720}
                fallbackLabel={product.name}
                className="h-full w-full object-cover transition-transform duration-[var(--ease-slow)] hover:scale-[1.03]"
              />
            )}
          </div>
        </div>

        {/* Texto + CTA */}
        <div className="order-1 space-y-5 lg:order-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 font-sans text-caption font-semibold uppercase tracking-[0.2em] text-gold-soft">
            Lote de la semana
          </p>

          <h2
            id="promo-title"
            className="font-display text-display-md text-white"
          >
            {product.name}
          </h2>

          <p className="max-w-md font-sans text-body text-white/75">
            {product.shortDescription}
          </p>

          <div className="flex flex-wrap items-baseline gap-3 pt-1">
            <span className="font-sans text-price-lg font-semibold text-gold-soft tabular-nums">
              {formatPrice(variant.price)}
            </span>

            {hasDiscount && (
              <>
                <span className="font-sans text-body text-white/60 line-through tabular-nums">
                  {formatPrice(variant.compareAtPrice!)}
                </span>
                <Badge variant="accent">
                  −
                  {Math.round(
                    (1 - variant.price / variant.compareAtPrice!) * 100,
                  )}
                  %
                </Badge>
              </>
            )}
          </div>

          <CountdownTimer
            target={endsAt}
            label={label}
            className="!text-left [&_*]:!text-white"
          />

          <div className="pt-2">
            <Link to={`/producto/${product.slug}`}>
              <Button
                variant="secondary"
                size="lg"
                trailingIcon={<ArrowRight size={16} />}
                className="!border-gold/60 !bg-gold-soft !text-coffee-900 hover:!bg-white"
              >
                Aprovechar el lote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}