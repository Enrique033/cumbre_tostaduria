import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { OrderSuccess } from '@/components/checkout/OrderSuccess';
import { EmptyState } from '@/components/ui/EmptyState';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getConfirmationMetadata } from '@/lib/seo';
import { loadOrderSnapshot, clearOrderSnapshot } from '@/lib/storage';

export function ConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();

  const order = useMemo(() => loadOrderSnapshot(), []);

  const meta = useMemo(
    () => getConfirmationMetadata(orderId ?? ''),
    [orderId],
  );
  useDocumentMeta(meta);

  // Limpia el snapshot al desmontar.
  useEffect(() => () => clearOrderSnapshot(), []);

  if (!order || (orderId && order.orderId !== orderId)) {
    return (
      <div className='mx-auto max-w-6xl px-5 py-12'>
        <EmptyState
          title='No encontramos tu pedido'
          description='Puede que la sesión haya expirado o que el enlace sea inválido.'
          actions={
            <Link to='/tienda'>
              <Button>Volver a la tienda</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return <OrderSuccess order={order} />;
}
