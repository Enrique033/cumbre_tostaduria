import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { FilterState, SortOption } from '@/types/product';
import {
  DEFAULT_FILTERS,
  parseFiltersFromParams,
  serializeFiltersToParams,
  countActiveFilters,
} from '@/lib/filters';

export interface UseFiltersReturn {
  filters: FilterState;
   
  activeCount: number;
   
  hasActiveFilters: boolean;
   
  setFilters: (next: FilterState) => void;
   
  patchFilters: (patch: Partial<FilterState>) => void;
   
  clearFilter: (key: keyof FilterState) => void;
   
  clearFilters: () => void;
   
  setSort: (sort: SortOption) => void;
}

export function useFilters(): UseFiltersReturn {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<FilterState>(
    () => parseFiltersFromParams(searchParams),
    [searchParams],
  );

  const activeCount = useMemo(() => countActiveFilters(filters), [filters]);
  const hasActiveFilters = activeCount > 0;

  const setFilters = useCallback(
    (next: FilterState) => {
      const params = serializeFiltersToParams(next);

      setSearchParams(params, { replace: false });
    },
    [setSearchParams],
  );

  const patchFilters = useCallback(
    (patch: Partial<FilterState>) => {
      setFilters({ ...filters, ...patch });
    },
    [filters, setFilters],
  );

  const clearFilter = useCallback(
    (key: keyof FilterState) => {
      const next = { ...filters, [key]: DEFAULT_FILTERS[key] };
      setFilters(next);
    },
    [filters, setFilters],
  );

  const clearFilters = useCallback(() => {

    const next: FilterState = { ...DEFAULT_FILTERS, sort: filters.sort };
    setFilters(next);
  }, [filters.sort, setFilters]);

  const setSort = useCallback(
    (sort: SortOption) => {
      setFilters({ ...filters, sort });
    },
    [filters, setFilters],
  );

  return {
    filters,
    activeCount,
    hasActiveFilters,
    setFilters,
    patchFilters,
    clearFilter,
    clearFilters,
    setSort,
  };
}
