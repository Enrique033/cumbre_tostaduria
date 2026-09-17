import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeVariant =
  | 'neutral'
  | 'brand'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'new'
  | 'soldout';

type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const baseClasses = [
  'inline-flex items-center gap-1',
  'font-sans font-medium uppercase tracking-wide',
  'rounded-sm',
  'whitespace-nowrap',
].join(' ');

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-2 text-muted',
  brand: 'bg-brand text-brand-fg',
  accent: 'bg-accent text-white',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  info: 'bg-info/10 text-info',
  new: 'bg-brand text-brand-fg',
  soldout: 'bg-text text-brand-fg',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'h-5 px-1.5 text-[10px]',
  md: 'h-6 px-2 text-caption',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  icon,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
