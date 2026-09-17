import {
  forwardRef,
  useId,
  type SelectHTMLAttributes,
} from 'react';
import { cn } from '@/lib/cn';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    hint,
    error,
    options,
    placeholder,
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
  const selectId = id ?? name ?? generatedId;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;

  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  const hasError = Boolean(error);

  return (
    <div className={cn(fullWidth && 'w-full', className)}>
      {label && (
        <label
          htmlFor={selectId}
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
        <select
          ref={ref}
          id={selectId}
          name={name}
          required={required}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full appearance-none rounded-md border bg-surface pl-3 pr-9',
            'font-sans text-body text-text',
            'transition-colors duration-[var(--ease-fast)]',
            'focus:outline-none focus-visible:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-surface-2',
            hasError
              ? 'border-error focus:border-error focus:ring-2 focus:ring-error/20'
              : 'border-border hover:border-border-2 focus:border-brand focus:ring-2 focus:ring-brand/20',
          )}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
        >
          <path
            d="M2 4l3 3 3-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
