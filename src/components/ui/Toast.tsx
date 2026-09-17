import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useToast } from '@/app/providers/ToastProvider';
import type { Toast as ToastType, ToastVariant } from '@/types/ui';

interface ToastProps {
  toast: ToastType;
}

const iconMap: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
};

const colorMap: Record<ToastVariant, string> = {
  success: 'text-success',
  error: 'text-error',
  warning: 'text-warning',
  info: 'text-info',
};

export function Toast({ toast }: ToastProps) {
  const { dismiss } = useToast();
  const Icon = iconMap[toast.variant ?? 'info'];
  const iconColor = colorMap[toast.variant ?? 'info'];

  return (
    <div
      role="status"
      className={cn(
        'pointer-events-auto flex w-full items-start gap-3',
        'rounded-md border border-border bg-surface p-3 shadow-sm',
        'animate-fade-in',
      )}
    >
      <Icon
        size={18}
        aria-hidden="true"
        className={cn('mt-0.5 shrink-0', iconColor)}
      />

      <div className="min-w-0 flex-1">
        <p className="font-sans text-body-sm font-medium text-text">
          {toast.title}
        </p>
        {toast.description && (
          <p className="mt-0.5 font-sans text-caption text-muted">
            {toast.description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Cerrar notificación"
        className={cn(
          'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm',
          'text-muted transition-colors',
          'hover:bg-surface-2 hover:text-text',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        )}
      >
        <X size={12} />
      </button>
    </div>
  );
}
