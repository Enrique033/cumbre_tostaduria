import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  /** Icono a la izquierda del campo. */
  leadingIcon?: ReactNode;
  /** Slot a la derecha (por ejemplo, un botón "Mostrar"). */
  trailingSlot?: ReactNode;
  fullWidth?: boolean;
}

const baseFieldClasses = [
  'w-full h-11 rounded-md border bg-surface px-3',
  'font-sans text-body text-text placeholder:text-muted',
  'transition-colors duration-[var(--ease-fast)]',
  'focus:outline-none focus-visible:outline-none',
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-surface-2',
].join(' ');

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    hint,
    error,
    leadingIcon,
    trailingSlot,
    fullWidth = true,
    className,
    id,
    name,
    required,
    disabled,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? name ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const hasError = Boolean(error);

  return (
    <div className={cn(fullWidth && 'w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block font-sans text-body-sm font-medium text-text"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-accent">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          >
            {leadingIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          required={required}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={cn(
            baseFieldClasses,
            leadingIcon ? 'pl-9' : undefined,
            trailingSlot ? 'pr-10' : undefined,
            hasError
              ? 'border-error focus:border-error focus:ring-2 focus:ring-error/20'
              : 'border-border hover:border-border-2 focus:border-brand focus:ring-2 focus:ring-brand/20',
          )}
          {...rest}
        />

        {trailingSlot && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">
            {trailingSlot}
          </span>
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="mt-1.5 font-sans text-caption text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 font-sans text-caption text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
});