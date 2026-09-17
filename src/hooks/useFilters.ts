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
  /** Número de filtros activos (excluye el sort). */
  activeCount: number;
  /** true si hay al menos un filtro activo. */
  hasActiveFilters: boolean;
  /** Reemplaza el estado completo de filtros. */
  setFilters: (next: FilterState) => void;
  /** Modifica parcialmente (merge). */
  patchFilters: (patch: Partial<FilterState>) => void;
  /** Quita un filtro concreto. */
  clearFilter: (key: keyof FilterState) => void;
  /** Limpia todo, dejando sólo el sort por defecto. */
  clearFilters: () => void;
  /** Cambia el ordenamiento. */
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
      // replace: false para que el botón atrás funcione paso a paso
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
    // Preserva el ordenamiento actual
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