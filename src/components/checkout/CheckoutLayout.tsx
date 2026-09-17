import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { OrderSummaryPanel } from './OrderSummaryPanel';

interface CheckoutLayoutProps {
  children: ReactNode;
}

export function CheckoutLayout({ children }: CheckoutLayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header minimal */}
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="font-display text-heading-sm text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            CUMBRE
          </Link>

          <span className="inline-flex items-center gap-1.5 font-sans text-caption text-muted">
            <Lock size={12} aria-hidden="true" />
            Pago seguro simulado
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-5 py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          <div className="min-w-0">{children}</div>

          <aside className="lg:sticky lg:top-8 lg:self-start">
            <OrderSummaryPanel />
          </aside>
        </div>
      </main>

      {/* Nota legal */}
      <footer className="mx-auto max-w-6xl px-5 pb-12">
        <p className="text-center font-sans text-caption text-muted">
          Esta es una demo. Ningún pago es procesado.
        </p>
      </footer>
    </div>
  );
}