import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Image } from '@/components/ui/Image';
import { useUI } from '@/app/providers/UIProvider';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { formatPrice } from '@/lib/format';
import { searchProducts } from '@/lib/filters';
import { SEARCH_SUGGESTIONS } from '@/lib/constants';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import type { CategoryId, Product } from '@/types/product';

export function SearchOverlay() {
  const { openLayer, close } = useUI();
  const navigate = useNavigate();

  const isOpen = openLayer === 'search';
  const [query, setQuery] = useState('');

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useFocusTrap({ active: isOpen, containerRef: dialogRef });
  useLockBodyScroll(isOpen);

  // Reset al abrir/cerrar
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      // Foco diferido: garantiza que el DOM está montado
      const id = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  // ESC cierra
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  // Resultados agrupados por categoría.
  // Se calculan sobre el texto "debounced" para no filtrar en cada tecla.
  const debouncedQuery = useDebouncedValue(query, 200);

  const grouped = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed.length === 0) return null;

    const results = searchProducts(products, trimmed);

    const map = new Map<CategoryId, Product[]>();
    for (const product of results) {
      const arr = map.get(product.category) ?? [];
      arr.push(product);
      map.set(product.category, arr);
    }

    return {
      total: results.length,
      groups: Array.from(map.entries()).map(([categoryId, items]) => ({
        categoryId,
        items,
      })),
    };
  }, [debouncedQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    close();
    navigate(`/tienda?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSuggestion = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const goToProduct = (slug: string) => {
    close();
    navigate(`/producto/${slug}`);
  };

  const goToCategory = (categoryId: CategoryId) => {
    close();
    navigate(`/tienda?categoria=${categoryId}`);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-overlay-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-0 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        className={cn(
          'relative flex h-full w-full flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[80vh] sm:max-w-2xl sm:rounded-lg',
          'animate-fade-in',
        )}
      >
        <h2 id="search-overlay-title" className="sr-only">
          Buscar productos
        </h2>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search size={18} aria-hidden="true" className="shrink-0 text-muted" />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar café, región, notas de cata…"
            aria-label="Término de búsqueda"
            autoComplete="off"
            className={cn(
              'h-10 flex-1 bg-transparent font-sans text-body text-text placeholder:text-muted',
              'focus:outline-none',
            )}
          />

          <button
            type="button"
            onClick={close}
            aria-label="Cerrar buscador"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X size={16} />
          </button>
        </form>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {/* Sin query: sugerencias */}
          {!grouped && (
            <div>
              <p className="mb-3 font-sans text-caption uppercase tracking-wide text-muted">
                Sugerencias
              </p>
              <div className="flex flex-wrap gap-2">
                {SEARCH_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleSuggestion(term)}
                    className="inline-flex h-8 items-center rounded-full border border-border bg-surface px-3 font-sans text-body-sm text-text transition-colors hover:border-border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Con query y sin resultados */}
          {grouped && grouped.total === 0 && (
            <div className="py-8 text-center">
              <p className="font-sans text-body text-text">
                No encontramos <strong>«{query}»</strong>
              </p>
              <p className="mt-1 font-sans text-body-sm text-muted">
                Prueba con otro término o revisa las sugerencias.
              </p>
            </div>
          )}

          {/* Con query y resultados */}
          {grouped && grouped.total > 0 && (
            <div className="space-y-6">
              {grouped.groups.map(({ categoryId, items }) => {
                const category = categories.find((c) => c.id === categoryId);
                if (!category) return null;

                return (
                  <section key={categoryId}>
                    <header className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="font-sans text-caption uppercase tracking-wide text-muted">
                        {category.name} ({items.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToCategory(categoryId)}
                        className="font-sans text-caption text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                      >
                        Ver todo
                      </button>
                    </header>

                    <ul className="space-y-1">
                      {items.slice(0, 6).map((product) => (
                        <li key={product.id}>
                          <SearchResultRow
                            product={product}
                            onSelect={() => goToProduct(product.slug)}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}

              <div className="border-t border-border pt-4">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="font-sans text-body-sm text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  Ver los {grouped.total} resultados en el catálogo →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Fila de resultado ---------- */

function SearchResultRow({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: () => void;
}) {
  const variant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const image = product.images[0];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'flex w-full items-center gap-3 rounded-md px-2 py-2 text-left',
        'transition-colors hover:bg-surface-2',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
      )}
    >
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-surface-2">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={48}
            height={48}
            fallbackLabel={product.name}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-sans text-body-sm font-medium text-text truncate">
          {product.name}
        </p>
        <p className="font-sans text-caption text-muted truncate">
          {product.subtitle}
        </p>
      </div>

      {variant && (
        <p className="shrink-0 font-sans text-body-sm font-medium text-text tabular-nums">
          {formatPrice(variant.price)}
        </p>
      )}
    </button>
  );
}