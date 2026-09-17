import { Link } from 'react-router-dom';
import { Heart, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { EmptyState } from '@/components/ui/EmptyState';
import { Image } from '@/components/ui/Image';
import { formatPrice } from '@/lib/format';
import { products } from '@/data/products';
import { useWishlist } from '@/app/providers/WishlistProvider';
import { useCart } from '@/app/providers/CartProvider';
import { useToast } from '@/app/providers/ToastProvider';
import { useUI } from '@/app/providers/UIProvider';
import type { Product } from '@/types/product';

/**
 * Panel lateral de favoritos.
 * Guarda solo IDs en localStorage, así que la información del producto
 * (precio, imagen, stock) siempre sale del catálogo actual.
 */
export function WishlistDrawer() {
  const { openLayer, close, openCart } = useUI();
  const { ids, count, remove, clear } = useWishlist();
  const { add } = useCart();
  const { push } = useToast();

  const isOpen = openLayer === 'wishlist';

  const saved = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const handleAdd = (product: Product) => {
    const variant =
      product.variants.find((v) => v.stock > 0) ?? product.variants[0];

    if (!variant) return;

    add(
      { productId: product.id, variantId: variant.id, quantity: 1 },
      variant.price,
    );

    push({
      variant: 'success',
      title: 'Añadido al carrito',
      description: `${product.name} · ${variant.label}`,
    });

    openCart();
  };

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      side="right"
      aria-label="Productos favoritos"
    >
      <header className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="font-display text-heading-md text-text">
          Favoritos
          {count > 0 && (
            <span className="ml-2 font-sans text-body-sm font-normal text-muted tabular-nums">
              ({count})
            </span>
          )}
        </h2>

        <button
          type="button"
          onClick={close}
          aria-label="Cerrar favoritos"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X size={16} />
        </button>
      </header>

      {saved.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
          <EmptyState
            icon={<Heart size={24} />}
            title="Todavía no tienes favoritos"
            description="Guarda los cafés que quieras probar con el corazón de cada producto."
            actions={
              <Link to="/tienda" onClick={close}>
                <Button>Explorar el catálogo</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
            {saved.map((product) => {
              const variant =
                product.variants.find((v) => v.stock > 0) ?? product.variants[0];
              const image = product.images[0];
              const isSoldOut =
                product.badges.includes('agotado') || variant?.stock === 0;

              return (
                <li key={product.id} className="flex gap-3 py-4">
                  <Link
                    to={`/producto/${product.slug}`}
                    onClick={close}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {image && (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={80}
                        height={80}
                        fallbackLabel={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-sans text-body-sm font-medium text-text">
                          {product.name}
                        </p>
                        <p className="truncate font-sans text-caption text-muted">
                          {variant?.label ?? product.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(product.id)}
                        aria-label={`Quitar ${product.name} de favoritos`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <p className="font-sans text-body-sm font-semibold text-text tabular-nums">
                      {variant ? formatPrice(variant.price) : '—'}
                    </p>

                    <div className="mt-auto">
                      {isSoldOut ? (
                        <span className="font-sans text-caption text-warning">
                          Agotado por ahora
                        </span>
                      ) : (
                        <Button
                          size="sm"
                          variant="secondary"
                          leadingIcon={<Plus size={14} />}
                          onClick={() => handleAdd(product)}
                          aria-label={`Añadir ${product.name} desde favoritos al carrito`}
                        >
                          Añadir al carrito
                        </Button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <footer className="border-t border-border bg-surface px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-1.5 font-sans text-caption text-muted underline-offset-2 hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
              >
                <Trash2 size={12} aria-hidden="true" />
                Vaciar favoritos
              </button>

              <Link
                to="/tienda"
                onClick={close}
                className="font-sans text-caption text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
              >
                Seguir explorando
              </Link>
            </div>
          </footer>
        </>
      )}
    </Drawer>
  );
}

