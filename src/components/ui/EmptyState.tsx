import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  /** CTA principal u otras acciones. */
  actions?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actions,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center',
        'px-6 py-16',
        className,
      )}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-muted"
        >
          {icon}
        </span>
      )}

      <h2 className="font-display text-heading-md text-text">{title}</h2>

      {description && (
        <p className="mt-2 max-w-sm font-sans text-body-sm text-muted">
          {description}
        </p>
      )}

      {actions && (
        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {actions}
        </div>
      )}
    </div>
  );
}