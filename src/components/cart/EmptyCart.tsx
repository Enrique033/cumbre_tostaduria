import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useUI } from '@/app/providers/UIProvider';

export function EmptyCart() {
  const { close } = useUI();

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <span
        aria-hidden="true"
        className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-muted"
      >
        <ShoppingBag size={24} />
      </span>

      <h2 className="font-display text-heading-md text-text">
        Tu carrito está vacío
      </h2>
      <p className="mt-2 max-w-xs font-sans text-body-sm text-muted">
        Explora nuestros microlotes y encuentra tu próximo café.
      </p>

      <div className="mt-6">
        <Link to="/tienda" onClick={close}>
          <Button>Ver el café</Button>
        </Link>
      </div>
    </div>
  );
}
