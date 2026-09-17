export interface FlyToCartOptions {
  /** Rectángulo del elemento origen (imagen de la tarjeta). */
  sourceRect: DOMRect;
  /** URL de la imagen que vuela. */
  imageUrl: string;
  /** Destino; por defecto el botón con `[data-cart-anchor]`. */
  target?: HTMLElement | null;
  /** Duración en ms. */
  duration?: number;
}

/**
 * Anima una imagen volando desde la tarjeta hasta el icono del carrito con
 * una trayectoria curva (arco parabólico) usando la Web Animations API.
 * Al llegar, hace rebotar el icono y "pop" al badge del contador.
 * Se desactiva automáticamente con `prefers-reduced-motion`.
 */
export function flyToCart({
  sourceRect,
  imageUrl,
  target,
  duration = 750,
}: FlyToCartOptions): void {
  if (typeof document === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // La compra debe funcionar también en navegadores sin Web Animations API.
  if (typeof Element.prototype.animate !== 'function') return;

  const cartButton = target ?? document.querySelector<HTMLElement>('[data-cart-anchor]');
  if (!cartButton) return;

  const targetRect = cartButton.getBoundingClientRect();
  const startX = sourceRect.left + sourceRect.width / 2;
  const startY = sourceRect.top + sourceRect.height / 2;
  const endX = targetRect.left + targetRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2;
  const dx = endX - startX;
  const dy = endY - startY;

  const ghost = document.createElement('img');
  ghost.src = imageUrl;
  ghost.alt = '';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.className = 'fly-to-cart';
  ghost.style.left = `${startX}px`;
  ghost.style.top = `${startY}px`;
  document.body.appendChild(ghost);

  const bounce = () => {
    ghost.remove();
    cartButton.classList.remove('cart-bounce');
    void cartButton.offsetWidth; // reinicia la animación
    cartButton.classList.add('cart-bounce');
    const badge = cartButton.querySelector<HTMLElement>('[data-cart-badge]');
    if (badge) {
      badge.classList.remove('cart-badge-pop');
      void badge.offsetWidth;
      badge.classList.add('cart-badge-pop');
    }
  };

  const animation = ghost.animate(
    [
      {
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: 1,
        offset: 0,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      {
        transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.35 - 90}px)) scale(0.55)`,
        offset: 0.55,
        easing: 'cubic-bezier(0.55, 0, 1, 0.45)',
      },
      {
        transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.12)`,
        opacity: 0.85,
        offset: 1,
      },
    ],
    { duration, fill: 'forwards' },
  );

  animation.onfinish = bounce;
  animation.oncancel = () => ghost.remove();
  // Red de seguridad por si la pestaña pierde el foco.
  window.setTimeout(() => {
    if (ghost.isConnected) bounce();
  }, duration + 120);
}

/** Busca la imagen dentro de un elemento contenedor para el vuelo. */
export function findFlyImage(container: HTMLElement | null): string | null {
  return container?.querySelector('img')?.src ?? null;
}
