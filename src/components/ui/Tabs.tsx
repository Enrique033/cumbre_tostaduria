import { useId, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Variante visual. */
  variant?: 'underline' | 'pill';
  className?: string;
}

export function Tabs({ items, value, onChange, variant = 'underline', className }: TabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    const enabled = items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => !item.disabled);

    const currentPos = enabled.findIndex(({ idx }) => idx === currentIndex);
    if (currentPos === -1) return;

    let nextPos = currentPos;
    if (e.key === 'ArrowRight') nextPos = (currentPos + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') nextPos = (currentPos - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') nextPos = 0;
    else if (e.key === 'End') nextPos = enabled.length - 1;
    else return;

    e.preventDefault();
    const target = enabled[nextPos];
    if (!target) return;
    onChange(target.item.id);

    const node = listRef.current?.querySelector<HTMLButtonElement>(
      `[data-tab-id="${target.item.id}"]`,
    );
    node?.focus();
  };

  const active = items.find((i) => i.id === value);

  return (
    <div className={className}>
      <div
        ref={listRef}
        role="tablist"
        aria-label="Secciones"
        className={cn(
          'flex items-center gap-1 overflow-x-auto',
          variant === 'underline' && 'border-b border-border',
          variant === 'pill' && 'rounded-md bg-surface-2 p-1',
        )}
      >
        {items.map((item, idx) => {
          const isActive = item.id === value;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              data-tab-id={item.id}
              role="tab"
              id={tabId}
              type="button"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              disabled={item.disabled}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                'inline-flex h-10 items-center whitespace-nowrap px-3',
                'font-sans text-body-sm font-medium',
                'transition-colors duration-[var(--ease-fast)]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                'disabled:cursor-not-allowed disabled:opacity-40',
                variant === 'underline' && [
                  '-mb-px border-b-2',
                  isActive
                    ? 'border-brand text-brand'
                    : 'border-transparent text-muted hover:text-text',
                ],
                variant === 'pill' && [
                  'rounded-sm',
                  isActive
                    ? 'bg-surface text-text shadow-xs'
                    : 'text-muted hover:text-text',
                ],
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {active && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className="pt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
        >
          {active.content}
        </div>
      )}
    </div>
  );
}