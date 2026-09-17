import type {
  CheckoutState,
  CheckoutStep,
  CustomerInfo,
  PaymentMethod,
  ShippingMethod,
} from '@/types/checkout';

/* ─────────────────────────────────────────────
   Acciones
   ───────────────────────────────────────────── */

export type CheckoutAction =
  | { type: 'SET_STEP'; step: CheckoutStep }
  | { type: 'UPDATE_CUSTOMER'; patch: Partial<CustomerInfo> }
  | { type: 'SET_SHIPPING'; method: ShippingMethod }
  | { type: 'SET_PAYMENT'; method: PaymentMethod }
  | { type: 'SET_ERRORS'; errors: Record<string, string> }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'RESET' };

/* ─────────────────────────────────────────────
   Estado inicial
   ───────────────────────────────────────────── */

const emptyCustomer: CustomerInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  district: '',
  city: '',
  reference: '',
};

export const initialCheckoutState: CheckoutState = {
  step: 1,
  customer: emptyCustomer,
  shippingMethod: null,
  paymentMethod: null,
  errors: {},
  isSubmitting: false,
};

/* ─────────────────────────────────────────────
   Reducer
   ───────────────────────────────────────────── */

export function checkoutReducer(
  state: CheckoutState,
  action: CheckoutAction,
): CheckoutState {
  switch (action.type) {
    case 'SET_STEP': {
      if (state.step === action.step) return state;
      // Al cambiar de paso, limpiamos los errores del paso anterior.
      return { ...state, step: action.step, errors: {} };
    }

    case 'UPDATE_CUSTOMER': {
      const nextCustomer: CustomerInfo = { ...state.customer, ...action.patch };

      // Si el campo que se acaba de modificar tenía error, lo quitamos.
      let nextErrors = state.errors;
      const touchedFields = Object.keys(action.patch);
      const hasRelevantError = touchedFields.some((f) => f in state.errors);

      if (hasRelevantError) {
        nextErrors = { ...state.errors };
        for (const field of touchedFields) {
          delete nextErrors[field];
        }
      }

      return { ...state, customer: nextCustomer, errors: nextErrors };
    }

    case 'SET_SHIPPING': {
      if (state.shippingMethod === action.method) return state;
      return { ...state, shippingMethod: action.method };
    }

    case 'SET_PAYMENT': {
      if (state.paymentMethod === action.method) return state;
      return { ...state, paymentMethod: action.method };
    }

    case 'SET_ERRORS': {
      return { ...state, errors: action.errors };
    }

    case 'CLEAR_ERRORS': {
      if (Object.keys(state.errors).length === 0) return state;
      return { ...state, errors: {} };
    }

    case 'SUBMIT_START': {
      return { ...state, isSubmitting: true, errors: {} };
    }

    case 'SUBMIT_SUCCESS': {
      return { ...state, isSubmitting: false };
    }

    case 'RESET': {
      return initialCheckoutState;
    }

    default: {
      action satisfies never;
      return state;
    }
  }
}