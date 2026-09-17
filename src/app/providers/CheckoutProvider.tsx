import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import {
  checkoutReducer,
  initialCheckoutState,
} from '@/store/checkout/checkoutReducer';
import type {
  CheckoutState,
  CheckoutStep,
  CustomerInfo,
  PaymentMethod,
  ShippingMethod,
} from '@/types/checkout';

interface CheckoutContextValue {
  state: CheckoutState;
  setStep: (step: CheckoutStep) => void;
  updateCustomer: (patch: Partial<CustomerInfo>) => void;
  setShipping: (method: ShippingMethod) => void;
  setPayment: (method: PaymentMethod) => void;
  setErrors: (errors: Record<string, string>) => void;
  startSubmit: () => void;
  finishSubmit: () => void;
  reset: () => void;
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(checkoutReducer, initialCheckoutState);

  const setStep = useCallback((step: CheckoutStep) => {
    dispatch({ type: 'SET_STEP', step });
  }, []);

  const updateCustomer = useCallback((patch: Partial<CustomerInfo>) => {
    dispatch({ type: 'UPDATE_CUSTOMER', patch });
  }, []);

  const setShipping = useCallback((method: ShippingMethod) => {
    dispatch({ type: 'SET_SHIPPING', method });
  }, []);

  const setPayment = useCallback((method: PaymentMethod) => {
    dispatch({ type: 'SET_PAYMENT', method });
  }, []);

  const setErrors = useCallback((errors: Record<string, string>) => {
    dispatch({ type: 'SET_ERRORS', errors });
  }, []);

  const startSubmit = useCallback(() => {
    dispatch({ type: 'SUBMIT_START' });
  }, []);

  const finishSubmit = useCallback(() => {
    dispatch({ type: 'SUBMIT_SUCCESS' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value = useMemo<CheckoutContextValue>(
    () => ({
      state,
      setStep,
      updateCustomer,
      setShipping,
      setPayment,
      setErrors,
      startSubmit,
      finishSubmit,
      reset,
    }),
    [
      state,
      setStep,
      updateCustomer,
      setShipping,
      setPayment,
      setErrors,
      startSubmit,
      finishSubmit,
      reset,
    ],
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) {
    throw new Error('useCheckout debe usarse dentro de <CheckoutProvider>.');
  }
  return ctx;
}
