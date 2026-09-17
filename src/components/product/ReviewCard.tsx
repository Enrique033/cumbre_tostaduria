import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatDate } from '@/lib/format';
import type { Review } from '@/types/product';

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  const initials = review.author
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <article
      className={cn(
        'rounded-xl border border-border bg-surface p-5 transition-shadow duration-[var(--ease-fast)] hover:shadow-sm',
        className,
      )}
    >
      <header className="flex items-start gap-3">
        {/* Avatar con iniciales */}
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 font-sans text-caption font-semibold text-brand"
        >
          {initials}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <p className="font-sans text-body-sm font-semibold text-text">
              {review.author}
            </p>
            <p className="font-sans text-caption text-muted">
              {formatDate(review.createdAt)}
            </p>
          </div>

          {/* Rating en estrellas */}
          <div
            className="mt-1 flex items-center gap-0.5"
            role="img"
            aria-label={`${review.rating} de 5 estrellas`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                aria-hidden="true"
                className={cn(
                  i < Math.round(review.rating)
                    ? 'fill-accent text-accent'
                    : 'fill-surface-2 text-surface-2',
                )}
              />
            ))}
          </div>
        </div>
      </header>

      {review.title && (
        <h3 className="mt-3 font-sans text-body-sm font-semibold text-text">
          {review.title}
        </h3>
      )}

      <p className="mt-1.5 font-sans text-body-sm text-muted whitespace-pre-line">
        {review.body}
      </p>

      {review.demo && (
        <p className="mt-3 font-sans text-caption text-muted/70">
          Reseña ficticia de demostración
        </p>
      )}
    </article>
  );
}