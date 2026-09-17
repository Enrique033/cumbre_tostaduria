import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import type { CheckoutStep } from '@/types/checkout';

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: 1, label: 'Información' },
  { id: 2, label: 'Envío' },
  { id: 3, label: 'Pago' },
  { id: 4, label: 'Revisión' },
];

export function CheckoutSteps() {
  const { state, setStep } = useCheckout();
  const current = state.step;

  return (
    <nav aria-label="Progreso del checkout" className="mb-8">
      <ol className="flex items-center gap-2">
        {STEPS.map((step, idx) => {
          const isDone = step.id < current;
          const isCurrent = step.id === current;
          const isFuture = step.id > current;

          return (
            <li key={step.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isDone) setStep(step.id);
                }}
                disabled={!isDone}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Paso ${step.id}: ${step.label}${
                  isDone ? ' (completado)' : isCurrent ? ' (actual)' : ''
                }`}
                className={cn(
                  'inline-flex items-center gap-2 rounded-md px-2 py-1',
                  'font-sans text-body-sm transition-colors',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  isCurrent && 'text-text font-semibold',
                  isDone && 'text-brand hover:bg-surface-2 cursor-pointer',
                  isFuture && 'text-muted cursor-default',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold',
                    isCurrent && 'bg-brand text-brand-fg',
                    isDone && 'bg-brand/10 text-brand',
                    isFuture && 'bg-surface-2 text-muted',
                  )}
                >
                  {isDone ? <Check size={10} strokeWidth={3} /> : step.id}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </button>

              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-px w-4 sm:w-8',
                    step.id < current ? 'bg-brand/30' : 'bg-border',
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
