import { useEffect, type RefObject } from 'react';

interface Options {
  active: boolean;
  containerRef: RefObject<HTMLElement | null>;
  /** Selector opcional para el elemento inicial. Por defecto: primer focusable. */
  initialFocusSelector?: string;
  /** Devuelve el foco al abridor al desactivar. Por defecto true. */
  returnFocus?: boolean;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => !el.hasAttribute('aria-hidden') && el.offsetParent !== null);
}

export function useFocusTrap({
  active,
  containerRef,
  initialFocusSelector,
  returnFocus = true,
}: Options): void {
  useEffect(() => {
    if (!active) return;

    const container = containerRef.current;
    if (!container) return;

    const previousActive = document.activeElement as HTMLElement | null;

    // Foco inicial (diferido para que el contenedor esté montado y visible).
    const focusId = window.setTimeout(() => {
      const target = initialFocusSelector
        ? container.querySelector<HTMLElement>(initialFocusSelector)
        : getFocusable(container)[0];

      if (target) target.focus();
      else {
        container.setAttribute('tabindex', '-1');
        container.focus();
      }
    }, 0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (current === first || !container.contains(current)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (current === last || !container.contains(current)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusId);
      document.removeEventListener('keydown', onKeyDown);

      if (returnFocus && previousActive && document.body.contains(previousActive)) {
        previousActive.focus();
      }
    };
  }, [active, containerRef, initialFocusSelector, returnFocus]);
}