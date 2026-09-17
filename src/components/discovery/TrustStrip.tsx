import { RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { cn } from '@/lib/cn';

const SIGNALS = [
  {
    Icon: Truck,
    title: 'Envío gratis',
    description: 'En pedidos desde S/ 120',
  },
  {
    Icon: Sparkles,
    title: 'Tostado fresco',
    description: 'Martes y viernes, en Lima',
  },
  {
    Icon: ShieldCheck,
    title: 'Pago seguro',
    description: 'Tarjeta, transferencia o Yape',
  },
  {
    Icon: RotateCcw,
    title: 'Devolución 30 días',
    description: 'Si no te convence, te lo cambiamos',
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Beneficios de comprar en CUMBRE"
      className="relative border-y border-border bg-surface"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <ul className="mx-auto grid max-w-6xl gap-3 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:py-8">
        {SIGNALS.map(({ Icon, title, description }, i) => (
          <li
            key={title}
            className={cn(
              'group flex items-start gap-3 rounded-xl border border-transparent p-3',
              'transition-all duration-[var(--ease-base)] hover:border-border hover:bg-bg hover:shadow-sm',
              i === 0 && 'sm:border-gold/30 sm:bg-gold-soft/40',
            )}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-fg shadow-xs transition-transform duration-[var(--ease-base)] group-hover:-translate-y-0.5"
            >
              <Icon size={18} strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="font-sans text-body-sm font-semibold text-text">
                {title}
              </p>
              <p className="font-sans text-caption text-muted">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
