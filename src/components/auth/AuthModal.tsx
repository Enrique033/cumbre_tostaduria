import { useEffect, useState, type FormEvent } from 'react';
import { Coffee } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useUI } from '@/app/providers/UIProvider';

export function AuthModal() {
  const { openLayer, close } = useUI();
  return openLayer === 'auth' ? <AuthForm onClose={close} /> : null;
}

function AuthForm({ onClose }: { onClose: () => void }) {
  const { user, register, login } = useAuth();
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { if (user) onClose(); }, [user, onClose]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '');
    const password = String(data.get('password') ?? '');
    if (creating && password !== data.get('confirm')) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      if (creating) await register({ name: String(data.get('name') ?? ''), email, password });
      else await login(email, password);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.');
    } finally { setBusy(false); }
  }

  return (
    <Modal open onClose={onClose} aria-label="Tu cuenta Cumbre">
      <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
        <Coffee className="mb-4 text-brand" size={32} aria-hidden="true" />
        <h2 className="font-display text-heading-lg">Tu rincón en Cumbre</h2>
        <p className="my-4 rounded-md bg-warning/10 p-3 text-body-sm">
          Demostración local. Usa un correo, contraseña y dirección ficticios. No es una cuenta segura ni se sincroniza entre dispositivos.
        </p>
        <div className="mb-5 flex gap-2" aria-label="Opciones de acceso">
          <Button variant={creating ? 'ghost' : 'secondary'} aria-pressed={!creating} onClick={() => { setCreating(false); setError(''); }} disabled={busy}>Iniciar sesión</Button>
          <Button variant={creating ? 'secondary' : 'ghost'} aria-pressed={creating} onClick={() => { setCreating(true); setError(''); }} disabled={busy}>Crear cuenta</Button>
        </div>
        <form key={String(creating)} onSubmit={submit} className="space-y-4">
          <fieldset disabled={busy} className="space-y-4">
            {creating && <Input name="name" label="Nombre" required minLength={2} maxLength={80} autoComplete="name" />}
            <Input name="email" label="Correo electrónico" type="email" required autoComplete="email" />
            <Input name="password" label="Contraseña de prueba" type="password" required minLength={creating ? 8 : 1} autoComplete={creating ? 'new-password' : 'current-password'} />
            {creating && <Input name="confirm" label="Repetir contraseña" type="password" required autoComplete="new-password" />}
          </fieldset>
          {error && <p role="alert" className="text-error text-body-sm">{error}</p>}
          <Button type="submit" fullWidth loading={busy}>{creating ? 'Crear cuenta de prueba' : 'Entrar'}</Button>
        </form>
        <Button variant="secondary" fullWidth disabled className="mt-4" aria-describedby="google-unavailable">Continuar con Google</Button>
        <p id="google-unavailable" className="mt-2 text-caption text-muted">Disponible cuando se conecte un servicio de autenticación que verifique Google en el servidor.</p>
      </div>
    </Modal>
  );
}
