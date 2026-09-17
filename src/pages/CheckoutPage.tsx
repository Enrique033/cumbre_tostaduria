import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { CheckoutLayout } from '@/components/checkout/CheckoutLayout';
import { CheckoutSteps } from '@/components/checkout/CheckoutSteps';
import { CustomerForm } from '@/components/checkout/CustomerForm';
import { ShippingForm } from '@/components/checkout/ShippingForm';
import { PaymentForm } from '@/components/checkout/PaymentForm';
import { OrderReview } from '@/components/checkout/OrderReview';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import { useCart } from '@/app/providers/CartProvider';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { getCheckoutMetadata } from '@/lib/seo';

export function CheckoutPage() {
  const { state } = useCheckout();
  const { lines } = useCart();
  const navigate = useNavigate();

  const meta = useMemo(() => getCheckoutMetadata(), []);
  useDocumentMeta(meta);

  return (
    <CheckoutLayout>
      <CheckoutSteps />

      {lines.length === 0 ? (
        <div className='rounded-md border border-border bg-surface p-6 text-center'>
          <p className='font-sans text-body text-text'>Tu carrito está vacío.</p>
          <button
            type='button'
            onClick={() => navigate('/tienda')}
            className='mt-3 font-sans text-body-sm text-brand hover:underline'
          >
            Ir a la tienda
          </button>
        </div>
      ) : (
        <div>
          {state.step === 1 && <CustomerForm />}
          {state.step === 2 && <ShippingForm />}
          {state.step === 3 && <PaymentForm />}
          {state.step === 4 && <OrderReview />}
        </div>
      )}
    </CheckoutLayout>
  );
}
