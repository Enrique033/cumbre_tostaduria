import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { routes } from '@/lib/routes';

const STORAGE_KEY = 'cumbre.storage-notice.v1';

/** Aviso informativo: cerrarlo NO autoriza tratamientos opcionales. */
export function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'dismissed';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'dismissed');
    } catch {
      // El aviso se puede cerrar aunque el navegador bloquee el almacenamiento.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside aria-label="Aviso de almacenamiento" className="fixed inset-x-3 bottom-3 z-30 rounded-lg border border-border bg-surface p-4 shadow-lg sm:inset-x-auto sm:right-4 sm:max-w-sm">
      <div className="flex items-start gap-3">
        <Cookie size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
        <div>
          <p className="text-body-sm font-semibold text-text">Tu navegador recuerda tu visita</p>
          <p className="mt-1 text-caption leading-relaxed text-muted">
            Guardamos localmente el carrito, favoritos y datos de la cuenta demo.
            No incorporamos analítica ni publicidad de seguimiento. Cerrar este aviso no otorga consentimiento.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <button type="button" onClick={dismiss} className="rounded-md bg-brand px-4 py-2 text-body-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              Entendido
            </button>
            <Link to={routes.cookies()} className="text-body-sm text-text underline underline-offset-4">Más información</Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

