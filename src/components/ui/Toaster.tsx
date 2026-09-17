import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';
import { Toast } from './Toast';
import { useToast } from '@/app/providers/ToastProvider';

export function Toaster() {
  const { toasts, dismiss } = useToast();

  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map((t) =>
      window.setTimeout(() => dismiss(t.id), t.duration ?? 4000),
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [toasts, dismiss]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      aria-live="polite"
      aria-atomic="false"
      className={cn(
        'pointer-events-none fixed bottom-4 right-4 z-[100]',
        'flex w-full max-w-sm flex-col gap-2',
        'pl-4 sm:pl-0',
      )}
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>,
    document.body,
  );
}
