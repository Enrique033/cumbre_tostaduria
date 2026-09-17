import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { IconButton } from '@/components/ui/IconButton';
import { Skeleton } from '@/components/ui/Skeleton';

export function App() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <div className="mx-auto max-w-5xl px-6 py-16 space-y-16">
        {/* — Encabezado — */}
        <header className="space-y-4">
          <p className="font-sans text-caption uppercase tracking-[0.2em] text-muted">
            Fase 1A · Primitivos UI
          </p>
          <h1 className="font-display text-display-xl text-brand">
            CUMBRE
          </h1>
          <p className="font-sans text-body text-muted max-w-xl">
            Tostaduría de café de especialidad. Microlotes peruanos tostados
            dos veces por semana en Lima.
          </p>
        </header>

        <Divider spaced />

        {/* — Tipografía — */}
        <section className="space-y-6">
          <SectionTitle>Tipografía</SectionTitle>
          <div className="space-y-3">
            <p className="font-display text-display-lg text-text">
              Display LG · Newsreader
            </p>
            <p className="font-display text-display-md text-text">
              Display MD · Newsreader
            </p>
            <p className="font-sans text-heading-md font-semibold text-text">
              Heading MD · Inter
            </p>
            <p className="font-sans text-body text-text">
              Body · Inter. Café de Cajamarca con notas de jazmín, durazno y
              miel.
            </p>
            <p className="font-sans text-body-sm text-muted">
              Body SM · Inter muted. Tostado hace 3 días.
            </p>
            <p className="font-sans text-caption uppercase tracking-wide text-muted">
              Caption · Inter
            </p>
          </div>
        </section>

        <Divider spaced />

        {/* — Colores — */}
        <section className="space-y-6">
          <SectionTitle>Colores</SectionTitle>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            <Swatch name="bg" className="bg-bg border border-border" />
            <Swatch name="surface" className="bg-surface border border-border" />
            <Swatch name="surface-2" className="bg-surface-2" />
            <Swatch name="brand" className="bg-brand" />
            <Swatch name="accent" className="bg-accent" />
            <Swatch name="success" className="bg-success" />
            <Swatch name="warning" className="bg-warning" />
            <Swatch name="error" className="bg-error" />
            <Swatch name="info" className="bg-info" />
          </div>
        </section>

        <Divider spaced />

        {/* — Botones — */}
        <section className="space-y-6">
          <SectionTitle>Button</SectionTitle>

          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button leadingIcon={<ShoppingCart size={16} />}>
              Añadir al carrito
            </Button>
            <Button variant="secondary" loading>
              Procesando…
            </Button>
            <Button disabled>Deshabilitado</Button>
          </div>

          <div className="max-w-xs">
            <Button fullWidth size="lg">
              Ir al checkout
            </Button>
          </div>
        </section>

        <Divider spaced />

        {/* — IconButton — */}
        <section className="space-y-6">
          <SectionTitle>IconButton</SectionTitle>
          <div className="flex items-center gap-3">
            <IconButton aria-label="Favoritos" variant="ghost">
              <Heart size={18} />
            </IconButton>
            <IconButton aria-label="Carrito" variant="solid">
              <ShoppingCart size={18} />
            </IconButton>
            <IconButton aria-label="Destacar" variant="outline">
              <Star size={18} />
            </IconButton>
            <IconButton aria-label="Favoritos" size="sm">
              <Heart size={14} />
            </IconButton>
            <IconButton aria-label="Favoritos" size="lg">
              <Heart size={22} />
            </IconButton>
          </div>
        </section>

        <Divider spaced />

        {/* — Badges — */}
        <section className="space-y-6">
          <SectionTitle>Badge</SectionTitle>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Neutral</Badge>
            <Badge variant="brand">Nuevo</Badge>
            <Badge variant="accent">−18%</Badge>
            <Badge variant="success">En stock</Badge>
            <Badge variant="warning">Quedan 4</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="soldout">Agotado</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge size="sm" variant="brand">
              Nuevo
            </Badge>
            <Badge size="sm" variant="accent">
              −18%
            </Badge>
            <Badge size="sm" variant="warning">
              Quedan 4
            </Badge>
          </div>
        </section>

        <Divider spaced />

        {/* — Chips — */}
        <section className="space-y-6">
          <SectionTitle>Chip</SectionTitle>
          <div className="flex flex-wrap items-center gap-2">
            <Chip>Café</Chip>
            <Chip selected>Región: Cusco</Chip>
            <Chip>Lavado</Chip>
            <Chip selected onRemove={() => {}}>
              Tueste claro
            </Chip>
            <Chip onRemove={() => {}}>Proceso: natural</Chip>
          </div>
        </section>

        <Divider spaced />

        {/* — Skeleton — */}
        <section className="space-y-6">
          <SectionTitle>Skeleton</SectionTitle>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/5]" fullWidth />
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

/* ---------- Helpers locales del banco de pruebas ---------- */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-sans text-heading-sm font-semibold text-text">
      {children}
    </h2>
  );
}

function Swatch({ name, className }: { name: string; className: string }) {
  return (
    <div className="space-y-2">
      <div className={`h-16 w-full rounded-md ${className}`} />
      <p className="font-sans text-caption text-muted text-center">{name}</p>
    </div>
  );
}