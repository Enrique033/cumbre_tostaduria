import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Spinner } from './Spinner';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Muestra un spinner y deshabilita el botón. */
  loading?: boolean;
  /** Icono a la izquierda del texto. */
  leadingIcon?: ReactNode;
  /** Icono a la derecha del texto. */
  trailingIcon?: ReactNode;
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean;
}

const baseClasses = [
  'inline-flex items-center justify-center gap-2',
  'font-sans font-medium',
  'rounded-md',
  'transition-colors duration-[var(--ease-fast)]',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'select-none whitespace-nowrap',
].join(' ');

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-brand-fg hover:bg-brand-hover active:bg-brand-hover',
  secondary:
    'bg-surface text-text border border-border hover:border-border-2 hover:bg-surface-2 active:bg-surface-2',
  ghost:
    'bg-transparent text-text hover:bg-surface-2 active:bg-surface-2',
  danger:
    'bg-error text-white hover:opacity-90 active:opacity-80',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-body-sm',
  md: 'h-11 px-5 text-body',
  lg: 'h-13 px-6 text-heading-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      leadingIcon,
      trailingIcon,
      fullWidth,
      disabled,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {loading ? (
          <Spinner size="sm" label="Procesando" />
        ) : (
          leadingIcon
        )}
        {children}
        {!loading && trailingIcon}
      </button>
    );
  },
);