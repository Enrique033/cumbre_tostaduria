import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { ProductBadges } from '@/components/product/ProductBadges';
import { useCart } from '@/app/providers/CartProvider';
import { useToast } from '@/app/providers/ToastProvider';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types/product';

interface FeaturedCarouselProps {
  products: Product[];
  /** Milisegundos por diapositiva cuando el autoplay está activo. */
  interval?: number;
  className?: string;
}

const SWIPE_THRESHOLD = 48;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Carrusel de productos destacados de la home:
 * · Autoplay con pausa al hover/foco (y con movimiento reducido).
 * · Flechas, dots tipo pill y barra de progreso del slide.
 * · Swipe táctil con arrastre en vivo y teclado (flechas).
 * · Diapositivas inactivas `inert` (sin focus atrapado).
 */
export function FeaturedCarousel({ products, interval = 6000, className }: FeaturedCarouselProps) {
  const slides = useMemo(() => products.slice(0, 6), [products]);
  const count = slides.length;

  const { add } = useCart();
  const { push } = useToast();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const pointerState = useRef<{ id: number; startX: number; captured: boolean } | null>(null);

  const goTo = useCallback(
    (i: number) => {
      if (count) setActive(((i % count) + count) % count);
    },
    [count],
  );
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay: se detiene con hover/foco o si el usuario prefiere menos movimiento.
  useEffect(() => {
    if (paused || count <= 1 || prefersReducedMotion()) return;
    const t = window.setInterval(next, interval);
    return () => window.clearInterval(t);
  }, [paused, count, interval, next]);

  if (count === 0) return null;

  const product = slides[active]!;
  const variant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const isSoldOut =
    !variant || variant.stock === 0 || product.badges.includes('agotado');

  const handleAdd = () => {
    if (!variant || isSoldOut) return;
    add({ productId: product.id, variantId: variant.id, quantity: 1 }, variant.price);
    push({ variant: 'success', title: 'Añadido al carrito', description: product.name });
  };

  /* ---------- Swipe con pointer events ---------- */

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    pointerState.current = { id: e.pointerId, startX: e.clientX, captured: false };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = pointerState.current;
    if (!st || st.id !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    if (!st.captured && Math.abs(dx) > 8) {
      st.captured = true;
      try {
        e.currentTarget.setPointerCapture(st.id);
      } catch {
        /* noop */
      }
    }
    if (st.captured) setDrag(dx);
  };
  const endDrag = (e: React.PointerEvent) => {
    const st = pointerState.current;
    if (!st || st.id !== e.pointerId) return;
    pointerState.current = null;
    setDragging(false);
    const dx = e.clientX - st.startX;
    setDrag(0);
    if (Math.abs(dx) >= SWIPE_THRESHOLD) {
      if (dx < 0) next();
      else prev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const trackStyle: CSSProperties = {
    transform: `translateX(calc(${-active * 100}% + ${drag}px))`,
    transition:
      dragging || prefersReducedMotion()
        ? 'none'
        : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <section
      aria-roledescription='carrusel'
      aria-label='Productos destacados'
      className={cn('border-y border-border bg-surface', className)}
    >
      <div className='mx-auto max-w-6xl px-5 py-12 lg:py-16'>
        <header className='mb-8 flex flex-wrap items-end justify-between gap-4'>
          <div>
            <p className='inline-flex items-center gap-2 font-sans text-caption font-semibold uppercase tracking-[0.22em] text-accent'>
              <span aria-hidden='true' className='h-px w-7 bg-accent/60' />
              De la casa
            </p>
            <h2 className='mt-3 font-display text-display-md text-text'>
              Los favoritos de la tostaduría
            </h2>
          </div>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={prev}
              aria-label='Destacado anterior'
              className='flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-[var(--ease-fast)] hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
            >
              <ChevronLeft size={18} aria-hidden='true' />
            </button>
            <button
              type='button'
              onClick={next}
              aria-label='Destacado siguiente'
              className='flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-[var(--ease-fast)] hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
            >
              <ChevronRight size={18} aria-hidden='true' />
            </button>
          </div>
        </header>

        <div
          className='relative'
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className='overflow-hidden rounded-2xl'>
            <div className='flex' style={trackStyle}>
              {slides.map((p, i) => {
                const sv = p.variants.find((v) => v.stock > 0) ?? p.variants[0];
                const soldOut = !sv || sv.stock === 0 || p.badges.includes('agotado');
                const discount =
                  sv && typeof sv.compareAtPrice === 'number' && sv.compareAtPrice > sv.price;
                return (
                  <div
                    key={p.id}
                    role='group'
                    aria-roledescription='diapositiva'
                    aria-label={`${i + 1} de ${count}: ${p.name}`}
                    inert={i !== active}
                    className='w-full shrink-0'
                  >
                    <article className='grid overflow-hidden rounded-2xl border border-border bg-bg shadow-card lg:grid-cols-[1.05fr_1fr]'>
                      <div className='img-zoom relative h-72 overflow-hidden bg-surface-2 sm:h-96 lg:h-[460px]'>
                        <Image
                          src={p.images[0]?.src ?? ''}
                          alt={p.images[0]?.alt || p.name}
                          width={900}
                          height={700}
                          priority={i === 0}
                          fallbackLabel={p.name}
                          className='h-full w-full object-cover'
                        />
                        <ProductBadges
                          product={p}
                          className='pointer-events-none absolute left-4 top-4 z-10'
                        />
                        <span
                          aria-hidden='true'
                          className='absolute bottom-4 right-4 rounded-full bg-coffee-900/85 px-2.5 py-1 font-sans text-caption font-medium text-white tabular-nums'
                        >
                          {i + 1} / {count}
                        </span>
                      </div>

                      <div className='flex flex-col justify-center gap-4 p-6 lg:p-10'>
                        <p className='font-sans text-caption uppercase tracking-[0.14em] text-muted'>
                          {p.subtitle}
                        </p>
                        <h3 className='font-display text-display-md text-text'>
                          <Link
                            to={`/producto/${p.slug}`}
                            className='rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
                          >
                            {p.name}
                          </Link>
                        </h3>

                        <div className='flex items-center gap-1.5'>
                          <Star size={14} aria-hidden='true' className='fill-gold text-gold' />
                          <span className='font-sans text-body-sm font-medium text-text tabular-nums'>
                            {p.rating.toFixed(1)}
                          </span>
                          <span className='font-sans text-caption text-muted tabular-nums'>
                            ({p.reviewCount} reseñas)
                          </span>
                        </div>

                        <p className='prose-readable font-sans text-body-sm text-muted'>
                          {p.shortDescription}
                        </p>

                        {p.tastingNotes.length > 0 && (
                          <ul className='flex flex-wrap gap-1.5' aria-label='Notas de cata'>
                            {p.tastingNotes.slice(0, 4).map((note) => (
                              <li
                                key={note}
                                className='rounded-full border border-gold/40 bg-gold-soft px-2.5 py-1 font-sans text-caption text-coffee-700'
                              >
                                {note}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className='flex flex-wrap items-center gap-x-4 gap-y-3 pt-1'>
                          <div className='flex items-baseline gap-2'>
                            {sv && (
                              <span className='font-sans text-price-lg font-semibold text-text tabular-nums'>
                                {formatPrice(sv.price)}
                              </span>
                            )}
                            {discount && sv?.compareAtPrice !== undefined && (
                              <span className='font-sans text-body-sm line-through text-muted tabular-nums'>
                                {formatPrice(sv.compareAtPrice)}
                              </span>
                            )}
                          </div>

                          <div className='flex items-center gap-2'>
                            <Button
                              onClick={handleAdd}
                              disabled={soldOut}
                              leadingIcon={<Plus size={16} aria-hidden='true' />}
                            >
                              {soldOut ? 'Agotado' : 'Añadir'}
                            </Button>
                            <Link to={`/producto/${p.slug}`}>
                              <Button
                                variant='secondary'
                                trailingIcon={<ArrowRight size={16} aria-hidden='true' />}
                              >
                                Ver ficha
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots + contador */}
          <div className='mt-5 flex items-center justify-between gap-4'>
            <div className='flex gap-1.5'>
              {slides.map((p, i) => (
                <button
                  key={p.id}
                  type='button'
                  onClick={() => goTo(i)}
                  aria-label={`Ir al destacado ${i + 1}: ${p.name}`}
                  aria-current={i === active}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-[var(--ease-base)]',
                    i === active ? 'w-8 bg-brand' : 'w-2 bg-border hover:bg-border-2',
                  )}
                />
              ))}
            </div>
            <span className='font-sans text-caption text-muted tabular-nums' aria-hidden='true'>
              {active + 1} / {count}
            </span>
          </div>

          {/* Barra de progreso del autoplay */}
          <div className='relative mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border/70'>
            <span
              key={`${active}-${paused}`}
              aria-hidden='true'
              className='animate-carousel-progress absolute inset-0 bg-gold'
              style={{
                animationDuration: `${interval}ms`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
