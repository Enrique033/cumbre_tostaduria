import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useUI } from '@/app/providers/UIProvider';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { EmptyState } from '@/components/ui/EmptyState';
import { AccountSubscription } from '@/components/account/AccountSubscription';
import { AccountAddresses, AccountPayments } from '@/components/auth/AccountDetails';
import { updateUser, listOrders } from '@/lib/auth';
import { changePassword } from '@/lib/authMutations';
import { formatPrice, formatLongDate } from '@/lib/format';

export function AccountPage() {
  const { user, loading } = useAuth();
  const { openAuth } = useUI();
  if (loading) return <p role="status" className="p-8">Cargando cuenta…</p>;
  if (!user) return <EmptyState title="Tu espacio en CUMBRE" description="Inicia sesión para gestionar tu cuenta de demostración." actions={<Button onClick={openAuth}>Iniciar sesión</Button>} />;
  return <AccountContent key={user.id} />;
}

function AccountContent() {
  const { user, refresh } = useAuth();
  const [params, setParams] = useSearchParams();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  const orders = listOrders(user.id);
  const items = [
    { id: 'perfil', label: 'Perfil', content: <form className="max-w-lg space-y-4" onSubmit={(e) => {
      e.preventDefault();
      const name = String(new FormData(e.currentTarget).get('name') ?? '').trim();
      if (!name) { setMessage('Ingresa un nombre.'); return; }
      updateUser(user.id, { name }); refresh(); setMessage('Perfil actualizado.');
    }}>
      <Input name="name" label="Nombre" defaultValue={user.name} required maxLength={100} />
      <Input label="Correo" value={user.email} readOnly />
      <Button type="submit">Guardar perfil</Button>
    </form> },
    { id: 'pedidos', label: 'Pedidos', content: orders.length ? <ul className="space-y-4">{orders.map(order => <li key={order.id} className="rounded-md border border-border p-4">
      <h2 className="font-semibold">{order.code} · {formatPrice(order.total)}</h2>
      <p>{formatLongDate(order.createdAt)} · Pedido de demostración</p>
      <ul>{order.items.map((item, i) => <li key={i}>{item.qty} × {item.name}</li>)}</ul>
    </li>)}</ul> : <EmptyState title="Aún no tienes pedidos guardados" description="Aquí se muestran los pedidos de demostración registrados en este navegador." /> },
    { id: 'suscripcion', label: 'Suscripción', content: <AccountSubscription userId={user.id} /> },
    { id: 'direcciones', label: 'Direcciones', content: <AccountAddresses userId={user.id} /> },
    { id: 'pagos', label: 'Métodos de pago', content: <AccountPayments userId={user.id} /> },
    { id: 'seguridad', label: 'Seguridad', content: user.provider !== 'local' ? <p>Esta cuenta no tiene contraseña local.</p> : <form className="max-w-lg space-y-4" onSubmit={async (e) => {
      e.preventDefault(); if (busy) return;
      const form = e.currentTarget;
      const data = new FormData(form);
      const password = String(data.get('newPassword'));
      if (password !== data.get('confirmation')) { setMessage('Las contraseñas no coinciden.'); return; }
      setBusy(true); setMessage('');
      try { await changePassword(user.id, String(data.get('currentPassword')), password); form.reset(); setMessage('Contraseña de prueba actualizada.'); }
      catch (error) { setMessage(error instanceof Error ? error.message : 'No se pudo actualizar.'); }
      finally { setBusy(false); }
    }}>
      <Input name="currentPassword" label="Contraseña actual" type="password" autoComplete="current-password" required />
      <Input name="newPassword" label="Nueva contraseña de prueba" type="password" autoComplete="new-password" minLength={8} required />
      <Input name="confirmation" label="Confirmar contraseña" type="password" autoComplete="new-password" minLength={8} required />
      <Button type="submit" disabled={busy}>Cambiar contraseña</Button>
    </form> },
  ];
  const tab = items.some(item => item.id === params.get('tab')) ? params.get('tab')! : 'perfil';
  return <main className="mx-auto max-w-5xl space-y-6 px-4 py-10">
    <h1 className="font-display text-heading-lg">Mi cuenta</h1>
    <p className="rounded-md bg-surface-2 p-4 text-body-sm">Demostración local. No uses contraseñas, direcciones ni datos financieros reales. Los datos solo se guardan en este navegador. Google requiere un backend y no está disponible.</p>
    <Tabs items={items} value={tab} onChange={id => { setParams({ tab: id }); setMessage(''); }} />
    <p role="status">{message}</p>
  </main>;
}
