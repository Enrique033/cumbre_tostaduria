import { useEffect, useState } from 'react';

/**
 * Devuelve una versión retrasada del valor.
 * El valor solo se actualiza cuando dejan de llegar cambios durante `delay` ms.
 */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  return debounced;
}