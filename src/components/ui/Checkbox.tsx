import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  hint?: string;
  error?: string;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      hint,
      error,
      indeterminate = false,
      className,
      id,
      disabled,
      checked,
      ...rest
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;

    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
    const hasError = Boolean(error);
    const isOn = Boolean(checked) || indeterminate;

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
              type="checkbox"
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
                'pointer-events-none absolute inset-0 inline-flex items-center justify-center rounded-sm border',
                'transition-colors duration-[var(--ease-fast)]',
                'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
                hasError
                  ? 'border-error'
                  : isOn
                    ? 'border-brand bg-brand text-brand-fg'
                    : 'border-border-2 bg-surface',
              )}
            >
              {indeterminate ? (
                <Minus size={10} strokeWidth={3} />
              ) : checked ? (
                <Check size={11} strokeWidth={3} />
              ) : null}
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
  },
);
