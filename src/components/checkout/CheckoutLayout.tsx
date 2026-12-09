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
      
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-sans text-body-sm font-bold tracking-[0.18em] text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/25 bg-bg font-display text-body font-normal normal-case tracking-normal">C</span>
            CUMBRE
          </Link>

          <span className="inline-flex items-center gap-1.5 font-sans text-caption text-muted">
            <Lock size={12} aria-hidden="true" />
            Solicitud de pedido por WhatsApp
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          <div className="min-w-0">{children}</div>

          <aside className="lg:sticky lg:top-8 lg:self-start">
            <OrderSummaryPanel />
          </aside>
        </div>
      </main>

    </div>
  );
}
