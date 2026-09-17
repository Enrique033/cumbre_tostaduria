import { describe, it, expect } from 'vitest';
import {
  checkoutReducer,
  initialCheckoutState,
} from '@/store/checkout/checkoutReducer';
import {
  selectIsReadyToSubmit,
  selectShippingCost,
} from '@/store/checkout/checkoutSelectors';

describe('checkoutReducer', () => {
  it('cambia el paso y limpia errores', () => {
    const withErrors = {
      ...initialCheckoutState,
      errors: { email: 'invalido' },
    };
    const next = checkoutReducer(withErrors, { type: 'SET_STEP', step: 2 });
    expect(next.step).toBe(2);
    expect(next.errors).toEqual({});
  });

  it('actualiza campos del cliente y limpia el error del campo tocado', () => {
    const withErrors = {
      ...initialCheckoutState,
      errors: { email: 'invalido', phone: 'mal' },
    };
    const next = checkoutReducer(withErrors, {
      type: 'UPDATE_CUSTOMER',
      patch: { email: 'a@b.co' },
    });
    expect(next.customer.email).toBe('a@b.co');
    expect(next.errors.email).toBeUndefined();
    expect(next.errors.phone).toBe('mal');
  });

  it('SUBMIT_START / SUBMIT_SUCCESS alternan isSubmitting', () => {
    const start = checkoutReducer(initialCheckoutState, { type: 'SUBMIT_START' });
    expect(start.isSubmitting).toBe(true);
    const end = checkoutReducer(start, { type: 'SUBMIT_SUCCESS' });
    expect(end.isSubmitting).toBe(false);
  });

  it('RESET vuelve al estado inicial', () => {
    const modified = checkoutReducer(initialCheckoutState, {
      type: 'SET_STEP',
      step: 3,
    });
    const reset = checkoutReducer(modified, { type: 'RESET' });
    expect(reset).toEqual(initialCheckoutState);
  });
});

describe('checkoutSelectors', () => {
  it('no está listo para enviar con estado inicial', () => {
    expect(selectIsReadyToSubmit(initialCheckoutState)).toBe(false);
  });

  it('está listo con cliente, envío y pago completos', () => {
    let state = checkoutReducer(initialCheckoutState, {
      type: 'UPDATE_CUSTOMER',
      patch: {
        firstName: 'Ana',
        lastName: 'Test',
        email: 'ana@test.com',
        phone: '987654321',
        address: 'Av. X 123',
        district: 'Miraflores',
        city: 'Lima',
      },
    });
    state = checkoutReducer(state, { type: 'SET_SHIPPING', method: 'standard' });
    state = checkoutReducer(state, { type: 'SET_PAYMENT', method: 'yape' });

    expect(selectIsReadyToSubmit(state)).toBe(true);
    expect(selectShippingCost(state)).toBe(1200);
  });
});
