import { cn } from '@/lib/cn';

interface DividerProps {
  className?: string;
  /** Orientación. */
  orientation?: 'horizontal' | 'vertical';
  /** Añade espaciado vertical externo. */
  spaced?: boolean;
}

export function Divider({
  className,
  orientation = 'horizontal',
  spaced = false,
}: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch',
        spaced && orientation === 'horizontal' && 'my-6',
        spaced && orientation === 'vertical' && 'mx-4',
        className,
      )}
    />
  );
}