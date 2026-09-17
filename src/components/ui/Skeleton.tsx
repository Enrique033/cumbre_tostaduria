import { cn } from '@/lib/cn';

interface SkeletonProps {
  className?: string;
  /** Si es true, ocupa el 100% del ancho del contenedor. */
  fullWidth?: boolean;
}

export function Skeleton({ className, fullWidth }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden rounded-md bg-surface-2',
        'after:absolute after:inset-0 after:animate-shimmer',
        'after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent',
        fullWidth && 'w-full',
        className,
      )}
    />
  );
}