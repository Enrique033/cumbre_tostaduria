import { cn } from '@/lib/cn';

interface TastingNotesProps {
  notes: string[];
  className?: string;
}

export function TastingNotes({ notes, className }: TastingNotesProps) {
  if (notes.length === 0) return null;

  return (
    <div className={cn('', className)}>
      <p className="mb-2 font-sans text-caption uppercase tracking-wide text-muted">
        Notas de cata
      </p>

      <ul className="flex flex-wrap gap-1.5">
        {notes.map((note) => (
          <li
            key={note}
            className={cn(
              'inline-flex h-7 items-center rounded-full',
              'border border-border bg-surface px-3',
              'font-sans text-body-sm text-text',
            )}
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}
