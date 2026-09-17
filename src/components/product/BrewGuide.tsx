import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface BrewMethod {
  id: string;
  name: string;
  ratio: string;
  grind: string;
  time: string;
  steps: string[];
}

const METHODS: BrewMethod[] = [
  {
    id: 'v60',
    name: 'V60',
    ratio: '1:16 · 15 g café / 240 g agua',
    grind: 'Media, como sal de mesa',
    time: '2:30 – 3:00',
    steps: [
      'Calienta el agua a 92–94 °C.',
      'Enjuaga el filtro con agua caliente y descarta el agua.',
      'Añade 15 g de café y nivela la cama.',
      'Vierte 40 g de agua y espera 30 s (bloom).',
      'Vierte en círculos hasta 240 g en tres tandas.',
      'El goteo debe terminar cerca de 2:45.',
    ],
  },
  {
    id: 'prensa',
    name: 'Prensa francesa',
    ratio: '1:14 · 20 g café / 280 g agua',
    grind: 'Gruesa, como sal marina',
    time: '4:00',
    steps: [
      'Calienta el agua a 94 °C.',
      'Añade 20 g de café molido grueso.',
      'Vierte 280 g de agua en 30 s.',
      'Tapa sin presionar y espera 4 min.',
      'Rompe la costra con una cuchara y retira la espuma.',
      'Presiona suavemente y sirve de inmediato.',
    ],
  },
  {
    id: 'espresso',
    name: 'Espresso',
    ratio: '1:2 · 18 g café / 36 g espresso',
    grind: 'Fina',
    time: '25 – 30 s',
    steps: [
      'Calienta la máquina 15 min antes.',
      'Muele 18 g de café fino.',
      'Distribuye y compacta con presión uniforme.',
      'Extrae 36 g en 25–30 s.',
      'Ajusta la molienda si el tiempo se sale del rango.',
    ],
  },
];

export function BrewGuide({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="brew-guide-title"
      className={cn('', className)}
    >
      <h2
        id="brew-guide-title"
        className="font-display text-heading-md text-text"
      >
        Cómo prepararlo
      </h2>

      <p className="mt-2 max-w-xl font-sans text-body-sm text-muted">
        Tres métodos para sacarle todo el perfil a este café.
      </p>

      <div className="mt-6 border-y border-border">
        {METHODS.map((method) => (
          <details
            key={method.id}
            className="group border-b border-border last:border-b-0"
          >
            <summary
              className={cn(
                'flex cursor-pointer list-none items-center justify-between gap-4 py-4',
                '[&::-webkit-details-marker]:hidden',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm',
              )}
            >
              <div className="min-w-0">
                <p className="font-sans text-body font-semibold text-text">
                  {method.name}
                </p>
                <p className="mt-0.5 font-sans text-caption text-muted">
                  {method.ratio} · {method.time}
                </p>
              </div>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="shrink-0 text-muted transition-transform duration-[var(--ease-base)] group-open:rotate-180"
              />
            </summary>

            <div className="pb-5">
              <p className="mb-3 font-sans text-body-sm text-muted">
                <span className="font-medium text-text">Molienda:</span>{' '}
                {method.grind}
              </p>
              <ol className="space-y-2">
                {method.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 font-sans text-body-sm text-text"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2 font-sans text-[10px] font-semibold text-muted tabular-nums"
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
