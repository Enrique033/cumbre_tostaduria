import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { ReviewCard } from './ReviewCard';
import type { Review } from '@/types/product';

interface ReviewListProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
  /** Cuántas reseñas se muestran inicialmente. */
  initialVisible?: number;
  className?: string;
}

export function ReviewList({
  reviews,
  rating,
  reviewCount,
  initialVisible = 6,
  className,
}: ReviewListProps) {
  const [visible, setVisible] = useState(initialVisible);

  const distribution = computeDistribution(reviews);
  const total = reviews.length || 1;

  return (
    <section
      aria-labelledby="reviews-title"
      className={cn('', className)}
    >
      <h2
        id="reviews-title"
        className="font-display text-heading-md text-text"
      >
        Reseñas
      </h2>

      {/* Cabecera: media + distribución */}
      <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
        <div>
          <p className="font-display text-display-md text-text tabular-nums">
            {rating.toFixed(1)}
          </p>

          <div
            className="mt-1 flex items-center gap-0.5"
            role="img"
            aria-label={`${rating.toFixed(1)} de 5 estrellas`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                aria-hidden="true"
                className={cn(
                  i < Math.round(rating)
                    ? 'fill-accent text-accent'
                    : 'fill-surface-2 text-surface-2',
                )}
              />
            ))}
          </div>

          <p className="mt-1 font-sans text-caption text-muted tabular-nums">
            {reviewCount} {reviewCount === 1 ? 'reseña' : 'reseñas'}
          </p>
        </div>

        {/* Distribución */}
        <ul className="space-y-1.5">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = distribution[stars] ?? 0;
            const pct = (count / total) * 100;
            return (
              <li key={stars} className="flex items-center gap-3">
                <span className="w-3 font-sans text-caption text-muted tabular-nums">
                  {stars}
                </span>
                <Star
                  size={10}
                  aria-hidden="true"
                  className="fill-surface-2 text-surface-2"
                />
                <div
                  role="progressbar"
                  aria-valuenow={Math.round(pct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${stars} estrellas`}
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"
                >
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-8 text-right font-sans text-caption text-muted tabular-nums">
                  {count}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Lista */}
      {reviews.length > 0 ? (
        <>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {reviews.slice(0, visible).map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>

          {visible < reviews.length && (
            <div className="mt-6 flex justify-center">
              <Button
                variant="secondary"
                onClick={() => setVisible((v) => v + initialVisible)}
              >
                Ver más reseñas
              </Button>
            </div>
          )}
        </>
      ) : (
        <p className="mt-8 font-sans text-body-sm text-muted">
          Todavía no hay reseñas para este producto.
        </p>
      )}
    </section>
  );
}

/* ---------- Helper local ---------- */

function computeDistribution(reviews: Review[]): Record<number, number> {
  const out: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const r of reviews) {
    const stars = Math.min(5, Math.max(1, Math.round(r.rating)));
    out[stars] = (out[stars] ?? 0) + 1;
  }
  return out;
}