import { useUI } from '@/app/providers/UIProvider';
import { useCart } from '@/app/providers/CartProvider';
import { Drawer } from '@/components/ui/Drawer';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { CartRecommendations } from './CartRecommendations';
import { EmptyCart } from './EmptyCart';
import { FreeShippingProgress } from './FreeShippingProgress';

export function CartDrawer() {
  const { openLayer, close } = useUI();
  const { lines, totals } = useCart();

  const isOpen = openLayer === 'cart';
  const itemCount = totals.itemCount;

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      side="right"
      aria-label="Carrito de compras"
    >
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="font-display text-heading-md text-text">
          Tu carrito
          {itemCount > 0 && (
            <span className="ml-2 font-sans text-body-sm font-normal text-muted tabular-nums">
              ({itemCount})
            </span>
          )}
        </h2>

        <button
          type="button"
          onClick={close}
          aria-label="Cerrar carrito"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </header>

      {/* Body */}
      {lines.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-5">
            {totals.freeShippingRemaining > 0 && (
              <div className="py-4 border-b border-border">
                <FreeShippingProgress />
              </div>
            )}

            <ul className="divide-y divide-border">
              {lines.map((line) => (
                <li key={`${line.productId}-${line.variantId}`}>
                  <CartItem line={line} />
                </li>
              ))}
            </ul>

            <div className="py-5">
              <CartRecommendations />
            </div>
          </div>

          {/* Footer */}
          <footer className="border-t border-border bg-surface px-5 py-4">
            <CartSummary />
          </footer>
        </>
      )}
    </Drawer>
  );
}