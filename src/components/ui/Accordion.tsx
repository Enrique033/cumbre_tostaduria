import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface AccordionItem {
  id: string;
  title: string;
  /** Subtítulo opcional bajo el título. */
  subtitle?: string;
  content: ReactNode;
  disabled?: boolean;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Permite varios abiertos a la vez. */
  allowMultiple?: boolean;
  /** IDs abiertos por defecto (no controlado). */
  defaultOpen?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) return prev.filter((x) => x !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={cn('border-y border-border', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const contentId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-button-${item.id}`;

        return (
          <div
            key={item.id}
            className="border-b border-border last:border-b-0"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-4 py-4 text-left',
                  'transition-colors duration-[var(--ease-fast)]',
                  'hover:text-brand',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm',
                  'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:text-text',
                )}
              >
                <span className="min-w-0">
                  <span className="block font-sans text-body font-medium text-text">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="mt-0.5 block font-sans text-caption text-muted">
                      {item.subtitle}
                    </span>
                  )}
                </span>

                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={cn(
                    'shrink-0 text-muted transition-transform duration-[var(--ease-base)]',
                    isOpen && 'rotate-180',
                  )}
                />
              </button>
            </h3>

            {isOpen && (
              <div
                id={contentId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 font-sans text-body-sm text-muted animate-fade-in"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}