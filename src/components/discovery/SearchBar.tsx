import { Search } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useUI } from '@/app/providers/UIProvider';

interface SearchBarProps {
  className?: string;
  /** Texto placeholder. Por defecto: "Buscar café, región o método". */
  placeholder?: string;
}

export function SearchBar({
  className,
  placeholder = 'Buscar café, región o método',
}: SearchBarProps) {
  const { openSearch } = useUI();

  return (
    <button
      type="button"
      onClick={openSearch}
      aria-label="Abrir buscador"
      className={cn(
        'group inline-flex h-10 w-full items-center gap-2 rounded-md border border-border bg-surface px-3',
        'font-sans text-body-sm text-muted text-left',
        'transition-colors duration-[var(--ease-fast)]',
        'hover:border-border-2',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
    >
      <Search size={16} aria-hidden="true" className="shrink-0 text-muted" />
      <span className="truncate">{placeholder}</span>
    </button>
  );
}