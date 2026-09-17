import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { routes } from '@/lib/routes';

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  useDocumentMeta({ title, description: `${title}: información sobre la demostración de CUMBRE en Perú.` });
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-16">
      <p className="text-caption uppercase tracking-widest text-muted">Información legal</p>
      <h1 className="mt-3 font-display text-heading-lg text-text">{title}</h1>
      <p className="mt-3 text-caption text-muted">Actualizada el 17 de setiembre de 2026</p>
      <div className="mt-8 rounded-md border border-border bg-surface-2 p-5 text-body-sm">
        CUMBRE es una demo ficticia: no procesa pagos ni realiza entregas. Usa solo datos de prueba.
        Estos textos requieren revisión legal y adaptación antes de una operación comercial real.
      </div>
      <div className="mt-10 space-y-8 text-body-sm leading-relaxed text-muted">{children}</div>
      <nav aria-label="Páginas legales" className="mt-10 flex flex-wrap gap-5 border-t border-border pt-6 text-body-sm underline underline-offset-4">
        <Link to={routes.privacy()}>Privacidad</Link>
        <Link to={routes.terms()}>Términos</Link>
        <Link to={routes.cookies()}>Cookies</Link>
      </nav>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2 className="mb-3 font-display text-heading-sm text-text">{title}</h2>{children}</section>;
}
