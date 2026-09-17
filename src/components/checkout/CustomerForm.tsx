import { useRef, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCheckout } from '@/app/providers/CheckoutProvider';
import { useCart } from '@/app/providers/CartProvider';
import { useAuth } from '@/hooks/useAuth';
import { listAddresses } from '@/lib/auth';
import type { Address } from '@/types/auth';
import {
  validateEmail,
  validatePhonePE,
  validateRequired,
} from '@/lib/validation';

type Field = 'firstName' | 'lastName' | 'email' | 'phone' | 'address' | 'district' | 'city';

export function CustomerForm() {
  const { state, updateCustomer, setErrors, setStep } = useCheckout();
  const { lines } = useCart();
  const { customer, errors } = state;
  const { user } = useAuth();
  const addresses = user ? listAddresses(user.id) : [];
  const applyAddress = (address: Address) => {
    const [firstName = '', ...surname] = address.fullName.trim().split(/\s+/);
    updateCustomer({
      firstName, lastName: surname.join(' '),
      email: customer.email || user?.email || '', phone: address.phone,
      address: address.line1, district: address.district ?? address.city,
      // No adivinar la ciudad de direcciones antiguas con un único campo.
      city: address.district ? address.city : '', reference: address.line2 ?? '',
    });
    setErrors({});
  };

  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};

    if (!validateRequired(customer.firstName)) next.firstName = 'Ingresa tu nombre.';
    if (!validateRequired(customer.lastName)) next.lastName = 'Ingresa tu apellido.';
    if (!validateRequired(customer.email)) next.email = 'Ingresa tu correo.';
    else if (!validateEmail(customer.email)) next.email = 'El correo no parece válido.';

    if (!validateRequired(customer.phone)) next.phone = 'Ingresa tu teléfono.';
    else if (!validatePhonePE(customer.phone)) next.phone = 'Debe tener 9 dígitos.';

    if (!validateRequired(customer.address)) next.address = 'Ingresa tu dirección.';
    if (!validateRequired(customer.district)) next.district = 'Ingresa tu distrito.';
    if (!validateRequired(customer.city)) next.city = 'Ingresa tu ciudad.';

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0] as Field;
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`);
      el?.focus();
      return;
    }

    setStep(2);
  };

  // No se puede continuar con el carrito vacío
  if (lines.length === 0) {
    return (
      <div className="rounded-md border border-warning/30 bg-warning/10 p-4">
        <p className="font-sans text-body-sm text-text">
          Tu carrito está vacío. Añade productos antes de continuar.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
      {addresses.length > 0 && (
        <section aria-label="Direcciones guardadas" className="space-y-3 rounded-md border border-border bg-surface-2 p-4">
          <h2 className="font-display text-heading-md">¿Usamos una dirección guardada?</h2>
          <p className="text-body-sm">Datos de demostración. Revisa el destinatario y completa la ciudad antes de continuar.</p>
          {addresses.map(address => (
            <Button key={address.id} variant="secondary" onClick={() => applyAddress(address)}>
              Usar {address.label}{address.isDefault ? ' (predeterminada)' : ''}: {address.line1}
            </Button>
          ))}
          <Button variant="ghost" onClick={() => {
            updateCustomer({ address: '', district: '', city: '', reference: '' });
            setErrors({});
            formRef.current?.querySelector<HTMLInputElement>('[name="address"]')?.focus();
          }}>Usar una dirección nueva</Button>
        </section>
      )}
      <section className="space-y-4">
        <h2 className="font-display text-heading-md text-text">Contacto</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            name="firstName"
            label="Nombre"
            autoComplete="given-name"
            value={customer.firstName}
            onChange={(e) => updateCustomer({ firstName: e.target.value })}
            error={errors.firstName}
            required
          />
          <Input
            name="lastName"
            label="Apellido"
            autoComplete="family-name"
            value={customer.lastName}
            onChange={(e) => updateCustomer({ lastName: e.target.value })}
            error={errors.lastName}
            required
          />
        </div>

        <Input
          name="email"
          type="email"
          label="Correo electrónico"
          autoComplete="email"
          inputMode="email"
          value={customer.email}
          onChange={(e) => updateCustomer({ email: e.target.value })}
          error={errors.email}
          hint="Te enviaremos la confirmación aquí."
          required
        />

        <Input
          name="phone"
          type="tel"
          label="Teléfono"
          autoComplete="tel"
          inputMode="tel"
          placeholder="9XXXXXXXX"
          value={customer.phone}
          onChange={(e) => updateCustomer({ phone: e.target.value })}
          error={errors.phone}
          required
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-heading-md text-text">
          Dirección de entrega
        </h2>

        <Input
          name="address"
          label="Dirección"
          autoComplete="street-address"
          placeholder="Av. Ejemplo 123, Dpto. 4B"
          value={customer.address}
          onChange={(e) => updateCustomer({ address: e.target.value })}
          error={errors.address}
          required
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            name="city"
            label="Ciudad"
            autoComplete="address-level2"
            value={customer.city}
            onChange={(e) => updateCustomer({ city: e.target.value })}
            error={errors.city}
            required
          />
          <Input
            name="district"
            label="Distrito"
            autoComplete="address-level3"
            value={customer.district}
            onChange={(e) => updateCustomer({ district: e.target.value })}
            error={errors.district}
            required
          />
        </div>

        <Input
          name="reference"
          label="Referencia"
          hint="Opcional. Ayúdanos a encontrar tu dirección."
          value={customer.reference}
          onChange={(e) => updateCustomer({ reference: e.target.value })}
        />
      </section>

      <div className="flex items-center justify-end">
        <Button type="submit" size="lg">
          Continuar al envío
        </Button>
      </div>
    </form>
  );
}