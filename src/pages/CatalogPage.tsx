import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductQuickView } from '@/components/product/ProductQuickView';
import { FilterPanel } from '@/components/discovery/FilterPanel';
import { SortSelect } from '@/components/discovery/SortSelect';
import { ActiveFilterChips } from '@/components/discovery/ActiveFilterChips';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Drawer } from '@/components/ui/Drawer';
import { useFilters } from '@/hooks/useFilters';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getCatalogMetadata } from '@/lib/seo';
import { filterProducts, sortProducts } from '@/lib/filters';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import type { Product } from '@/types/product';

export function CatalogPage() {
  const { filters, activeCount, clearFilters } = useFilters();
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const results = useMemo(
    () => sortProducts(filterProducts(products, filters), filters.sort),
    [filters],
  );

  const categoryName =
    filters.categories.length === 1
      ? categories.find((c) => c.id === filters.categories[0])?.name
      : undefined;

  const meta = useMemo(
    () =>
      getCatalogMetadata({
        categoryName,
        region: filters.regions[0],
        query: filters.q || undefined,
        resultCount: results.length,
      }),
    [categoryName, filters.regions, filters.q, results.length],
  );
  useDocumentMeta(meta);

  return (
    <div className='mx-auto max-w-6xl px-5 py-8 lg:py-10'>
      <Breadcrumbs
        items={[
          { label: 'Inicio', to: '/' },
          { label: categoryName ?? 'Tienda' },
        ]}
      />

      <header className='mt-6 mb-8 border-b border-border pb-8'>
        <p className='font-sans text-caption font-semibold uppercase tracking-[0.18em] text-accent'>
          Catálogo CUMBRE
        </p>
        <h1 className='mt-3 max-w-3xl font-display text-display-lg leading-[0.96] text-text'>{meta.title}</h1>
      </header>

      <div className='grid gap-8 lg:grid-cols-[240px_1fr]'>
        
        <aside className='hidden lg:block'>
          <FilterPanel variant='sidebar' />
        </aside>

        <div>
          
          <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
            <p className='font-sans text-body-sm text-muted tabular-nums'>
              {results.length} {results.length === 1 ? 'producto' : 'productos'}
            </p>

            <div className='flex items-center gap-2'>
              <Button
                variant='secondary'
                size='sm'
                className='lg:hidden'
                onClick={() => setFilterSheetOpen(true)}
              >
                Filtrar{activeCount > 0 ? ` (${activeCount})` : ''}
              </Button>
              <SortSelect />
            </div>
          </div>

          <div className='mb-4'>
            <ActiveFilterChips />
          </div>

          {results.length === 0 ? (
            <EmptyState
              title='Sin resultados'
              description='No encontramos productos con esos filtros. Prueba ajustando la búsqueda.'
              actions={
                <Button onClick={clearFilters} variant='secondary'>
                  Limpiar filtros
                </Button>
              }
            />
          ) : (
            <ProductGrid products={results} onQuickView={setQuickView} />
          )}
        </div>
      </div>

      <Drawer
        open={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        side='left'
        width='wide'
        aria-label='Filtros'
      >
        <FilterPanel
          variant='sheet'
          onApply={() => setFilterSheetOpen(false)}
        />
      </Drawer>

      <ProductQuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
