import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { listAddresses, listPaymentMethods } from '@/lib/auth';
import { upsertAddress, removeAddress, makeDefaultAddress, upsertPaymentMethod, removePaymentMethod, makeDefaultPaymentMethod } from '@/lib/accountService';

const fields = [
  ['label', 'Etiqueta (Casa, Oficina)'], ['fullName', 'Destinatario'],
  ['phone', 'Teléfono'], ['line1', 'Dirección'], ['line2', 'Referencia'],
  ['city', 'Ciudad / distrito'], ['region', 'Departamento'], ['postalCode', 'Código postal'],
] as const;

export function AccountAddresses({ userId }: { userId: string }) {
  const [addresses, setAddresses] = useState(() => listAddresses(userId));
  const [message, setMessage] = useState('');
  return <section className="space-y-6">
    <h2 className="font-display text-heading-md">Direcciones de prueba</h2>
    {!addresses.length && <p>No tienes direcciones guardadas.</p>}
    <ul className="grid gap-4 sm:grid-cols-2">{addresses.map(address => <li key={address.id} className="space-y-2 rounded-md border border-border p-4">
      <h3 className="font-semibold">{address.label}{address.isDefault ? ' · Predeterminada' : ''}</h3>
      <p>{address.fullName} · {address.line1}, {address.city}, {address.region}</p>
      <div className="flex flex-wrap gap-2">
        {!address.isDefault && <Button variant="secondary" onClick={() => setAddresses(makeDefaultAddress(userId, address.id))}>Usar por defecto</Button>}
        <Button variant="ghost" onClick={() => { setAddresses(removeAddress(userId, address.id)); setMessage('Dirección eliminada.'); }}>Eliminar {address.label}</Button>
      </div>
    </li>)}</ul>
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={e => {
      e.preventDefault(); const form = e.currentTarget; const data = new FormData(form);
      const text = (name: string) => String(data.get(name) ?? '').trim();
      if (fields.some(([name]) => name !== 'line2' && !text(name))) { setMessage('Completa los campos obligatorios.'); return; }
      try {
        setAddresses(upsertAddress(userId, { label: text('label'), fullName: text('fullName'), phone: text('phone'), line1: text('line1'), line2: text('line2'), city: text('city'), region: text('region'), postalCode: text('postalCode') }));
        form.reset(); setMessage('Dirección guardada.');
      } catch { setMessage('No se pudo guardar la dirección.'); }
    }}>
      {fields.map(([name, label]) => <Input key={name} name={name} label={label} required={name !== 'line2'} maxLength={160} />)}
      <Button type="submit">Guardar dirección</Button>
    </form>
    <p role="status">{message}</p>
  </section>;
}

export function AccountPayments({ userId }: { userId: string }) {
  const [methods, setMethods] = useState(() => listPaymentMethods(userId));
  const [message, setMessage] = useState('');
  return <section className="space-y-4">
    <h2 className="font-display text-heading-md">Referencias de pago de prueba</h2>
    <p>Solo guardamos marca y últimos cuatro dígitos ficticios. No son tarjetas tokenizadas ni permiten cobros. Nunca ingreses un número completo ni CVV.</p>
    {!methods.length && <p>No tienes referencias guardadas.</p>}
    <ul className="space-y-3">{methods.map(method => <li key={method.id} className="space-y-2 rounded-md border border-border p-4">
      <p>{method.brand} ···· {method.last4}{method.isDefault ? ' · Predeterminada' : ''}</p>
      <div className="flex flex-wrap gap-2">
        {!method.isDefault && <Button variant="secondary" onClick={() => setMethods(makeDefaultPaymentMethod(userId, method.id))}>Usar por defecto</Button>}
        <Button variant="ghost" onClick={() => setMethods(removePaymentMethod(userId, method.id))}>Eliminar referencia {method.last4}</Button>
      </div>
    </li>)}</ul>
    <form className="max-w-lg space-y-4" onSubmit={e => {
      e.preventDefault(); const form = e.currentTarget; const data = new FormData(form);
      try {
        setMethods(upsertPaymentMethod(userId, { brand: String(data.get('brand')).trim(), last4: String(data.get('last4')), holder: 'Titular de prueba', expiry: '12/30' }));
        form.reset(); setMessage('Referencia de prueba guardada.');
      } catch { setMessage('No se pudo guardar la referencia.'); }
    }}>
      <Input name="brand" label="Marca de prueba" defaultValue="Visa" required maxLength={30} />
      <Input name="last4" label="Últimos cuatro dígitos ficticios" pattern="[0-9]{4}" maxLength={4} inputMode="numeric" required />
      <Button type="submit">Guardar referencia de prueba</Button>
    </form>
    <p role="status">{message}</p>
  </section>;
}
