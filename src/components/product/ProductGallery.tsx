import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import { ProductBadges } from './ProductBadges';
import type { Product } from '@/types/product';

interface ProductGalleryProps {
  product: Product;
  className?: string;
}

/** Umbral de arrastre (px) para considerar un swipe. */
const SWIPE_THRESHOLD = 48;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Galería-carrusel del producto:
 * · Track deslizante con transición suave (sin saltos).
 * · Flechas prev/next con loop infinito.
 * · Swipe táctil con arrastre en vivo.
 * · Teclado (flechas) y thumbnails sincronizados.
 * · Zoom al hover en la imagen activa.
 */
export function ProductGallery({ product, className }: ProductGalleryProps) {
  const images = product.images;
  const count = images.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const pointerState = useRef<{ id: number; startX: number; captured: boolean } | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActiveIndex(((index % count) + count) % count);
    },
    [count],
  );
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // Mantiene el thumbnail activo visible mientras navegas.
  useEffect(() => {
    thumbRefs.current[activeIndex]?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeIndex]);

  if (count === 0) return null;

  const active = images[activeIndex] ?? images[0]!;

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  };

  /* ---------- Swipe con pointer events ---------- */

  const onPointerDown = (e: React.PointerEvent) => {
    if (count <= 1 || e.pointerType === 'mouse') return;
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
    transform: `translateX(calc(${-activeIndex * 100}% + ${drag}px))`,
    transition:
      dragging || prefersReducedMotion()
        ? 'none'
        : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <div className={cn('flex flex-col gap-4 lg:flex-row-reverse lg:gap-3', className)}>
      {/* Carrusel principal */}
      <div
        ref={containerRef}
        role='group'
        aria-roledescription='carrusel'
        aria-label={`Imágenes de ${product.name}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className='relative flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'
      >
        <div className='relative aspect-square overflow-hidden rounded-lg bg-surface-2'>
          <div className='flex h-full w-full' style={trackStyle}>
            {images.map((img, idx) => (
              <div
                key={img.src}
                aria-hidden={idx !== activeIndex}
                onMouseEnter={idx === activeIndex ? () => setZoomed(true) : undefined}
                onMouseLeave={idx === activeIndex ? () => setZoomed(false) : undefined}
                onMouseMove={idx === activeIndex ? handleMouseMove : undefined}
                className='relative h-full w-full shrink-0'
              >
                <Image
                  src={img.src}
                  alt={img.alt || product.name}
                  width={800}
                  height={800}
                  priority={idx === 0}
                  fallbackLabel={product.name}
                  draggable={false}
                  style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
                  className={cn(
                    'h-full w-full select-none object-cover',
                    'transition-transform duration-[var(--ease-slow)]',
                    idx === activeIndex && zoomed ? 'scale-150 cursor-zoom-in' : 'scale-100',
                  )}
                />
              </div>
            ))}
          </div>

          {/* Badges flotantes */}
          <ProductBadges
            product={product}
            className='pointer-events-none absolute left-3 top-3 z-10'
          />

          {/* Flechas */}
          {count > 1 && (
            <>
              <button
                type='button'
                onClick={prev}
                aria-label='Imagen anterior'
                className='absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-surface/90 text-text shadow-sm backdrop-blur transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent'
              >
                <ChevronLeft size={18} aria-hidden='true' />
              </button>
              <button
                type='button'
                onClick={next}
                aria-label='Imagen siguiente'
                className='absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-surface/90 text-text shadow-sm backdrop-blur transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent'
              >
                <ChevronRight size={18} aria-hidden='true' />
              </button>
            </>
          )}

          {/* Contador */}
          {count > 1 && (
            <span
              aria-hidden='true'
              className='absolute bottom-3 right-3 rounded-full bg-coffee-900/85 px-2.5 py-1 font-sans text-caption font-medium text-white tabular-nums'
            >
              {activeIndex + 1} / {count}
            </span>
          )}
        </div>

        {/* Dots (móvil) */}
        {count > 1 && (
          <div className='mt-3 flex justify-center gap-1.5 lg:hidden' role='presentation'>
            {images.map((img, idx) => (
              <button
                key={img.src}
                type='button'
                onClick={() => goTo(idx)}
                aria-label={`Ir a la imagen ${idx + 1} de ${count}`}
                aria-current={idx === activeIndex}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-[var(--ease-base)]',
                  idx === activeIndex ? 'w-6 bg-brand' : 'w-1.5 bg-border hover:bg-border-2',
                )}
              />
            ))}
          </div>
        )}

        {/* Estado para lectores de pantalla */}
        <p aria-live='polite' className='sr-only'>
          {`Imagen ${activeIndex + 1} de ${count}: ${active.alt || product.name}`}
        </p>
      </div>

      {/* Thumbnails (desktop: vertical · mobile: horizontal scroll) */}
      {images.length > 1 && (
        <ul
          className={cn(
            'flex gap-2 lg:flex-col lg:shrink-0',
            'overflow-x-auto lg:overflow-visible',
            'scrollbar-none',
          )}
        >
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={img.src} className="shrink-0">
                <button
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type='button'
                  onClick={() => goTo(idx)}
                  aria-label={`Ver imagen ${idx + 1} de ${count}`}
                  aria-current={isActive}
                  className={cn(
                    'relative h-16 w-16 overflow-hidden rounded-md bg-surface-2 lg:h-20 lg:w-20',
                    'transition-[box-shadow] duration-[var(--ease-fast)]',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    isActive
                      ? 'ring-2 ring-brand ring-offset-2 ring-offset-bg'
                      : 'ring-1 ring-transparent hover:ring-border-2',
                  )}
                >
                  <Thumbnail src={img.src} alt={img.alt || product.name} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------- Thumbnail con manejo de carga ---------- */

function Thumbnail({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span aria-hidden="true" className="absolute inset-0 bg-surface-2" />}
      <Image
        src={src}
        alt={alt}
        fallbackLabel={alt}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover',
          'transition-opacity duration-[var(--ease-base)]',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </>
  );
}