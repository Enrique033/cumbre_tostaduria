import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from 'react';
import { cn } from '@/lib/cn';

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, hint, error, className, id, disabled, checked, ...rest },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  const hasError = Boolean(error);

  return (
    <div className={cn('', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'flex cursor-pointer items-start gap-2.5 select-none',
          disabled && 'cursor-not-allowed opacity-60',
        )}
      >
        <span className="relative mt-0.5 inline-flex h-4 w-4 shrink-0">
          <input
            ref={ref}
            id={inputId}
            type="radio"
            checked={checked}
            disabled={disabled}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            className="peer sr-only"
            {...rest}
          />

          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 inline-flex items-center justify-center rounded-full border',
              'transition-colors duration-[var(--ease-fast)]',
              'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
              hasError
                ? 'border-error'
                : checked
                  ? 'border-brand'
                  : 'border-border-2 bg-surface',
            )}
          >
            {checked && <span className="h-2 w-2 rounded-full bg-brand" />}
          </span>
        </span>

        {(label || hint) && (
          <span className="min-w-0 flex-1">
            {label && (
              <span className="block font-sans text-body-sm text-text">
                {label}
              </span>
            )}
            {hint && !error && (
              <span
                id={hintId}
                className="mt-0.5 block font-sans text-caption text-muted"
              >
                {hint}
              </span>
            )}
          </span>
        )}
      </label>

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
