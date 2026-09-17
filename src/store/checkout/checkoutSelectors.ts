import { CONFIG } from '@/lib/config';
import type {
  CheckoutState,
  CheckoutStep,
} from '@/types/checkout';

export function selectStep(state: CheckoutState): CheckoutStep {
  return state.step;
}

export function selectIsFirstStep(state: CheckoutState): boolean {
  return state.step === 1;
}

export function selectIsLastStep(state: CheckoutState): boolean {
  return state.step === 4;
}

export function selectIsCustomerComplete(state: CheckoutState): boolean {
  const c = state.customer;
  return (
    c.firstName.trim() !== '' &&
    c.lastName.trim() !== '' &&
    c.email.trim() !== '' &&
    c.phone.trim() !== '' &&
    c.address.trim() !== '' &&
    c.district.trim() !== '' &&
    c.city.trim() !== ''
  );
}

export function selectIsShippingComplete(state: CheckoutState): boolean {
  return state.shippingMethod !== null;
}

export function selectIsPaymentComplete(state: CheckoutState): boolean {
  return state.paymentMethod !== null;
}

export function selectIsReadyToSubmit(state: CheckoutState): boolean {
  return (
    selectIsCustomerComplete(state) &&
    selectIsShippingComplete(state) &&
    selectIsPaymentComplete(state)
  );
}

export function selectShippingCost(state: CheckoutState): number {
  if (!state.shippingMethod) return 0;
  return CONFIG.shippingRates[state.shippingMethod].price;
}

export function selectHasErrors(state: CheckoutState): boolean {
  return Object.keys(state.errors).length > 0;
}

export function selectErrorFor(
  state: CheckoutState,
  field: string,
): string | undefined {
  return state.errors[field];
}

export function selectErrorCount(state: CheckoutState): number {
  return Object.keys(state.errors).length;
}
