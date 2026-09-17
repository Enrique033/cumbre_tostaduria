import { useEffect, type RefObject } from 'react';

type AnyRef = RefObject<HTMLElement | null>;

export function useOnClickOutside(
  refs: AnyRef | AnyRef[],
  handler: (event: MouseEvent | TouchEvent) => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    const refsArray = Array.isArray(refs) ? refs : [refs];

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const inside = refsArray.some((ref) => ref.current?.contains(target));
      if (!inside) handler(event);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [refs, handler, enabled]);
}
