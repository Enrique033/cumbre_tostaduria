import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Headphones,
  Home,
  LogOut,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Drawer } from '@/components/ui/Drawer';
import { Divider } from '@/components/ui/Divider';
import { useUI } from '@/app/providers/UIProvider';
import { useAuth } from '@/hooks/useAuth';
import { routes } from '@/lib/routes';
import { categories } from '@/data/categories';

const NAV_PRIMARY = [
  { label: 'Inicio', to: '/' },
  { label: 'Tienda', to: '/tienda' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Ayuda', to: '/ayuda' },
];

const REGIONS = ['Cajamarca', 'Cusco', 'Amazonas', 'San Martín', 'Junín'];

export function MobileMenu() {
  const { openLayer, close, openAuth } = useUI();
  const { user, logout } = useAuth();
  const isOpen = openLayer === 'mobileMenu';

  const handleNavigate = () => close();

  return (
    <Drawer
      open={isOpen}
      onClose={close}
      side="left"
      aria-label="Menú de navegación"
      width="full"
    >
      <div className="flex h-full flex-col">
        
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <Link
            to="/"
            onClick={handleNavigate}
            className="flex items-center gap-2 font-sans text-body-sm font-bold tracking-[0.18em] text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/25 bg-surface-2 font-display text-body font-normal tracking-normal">C</span>
            CUMBRE
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar menú"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-text hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <nav aria-label="Menú principal" className="flex-1 overflow-y-auto">
          <div className="space-y-3 border-b border-border bg-surface px-5 py-4">
            {user ? (
              <>
                <Link to={routes.account()} onClick={handleNavigate} className="flex items-center gap-3 rounded-sm py-2 text-brand focus-visible:outline-2 focus-visible:outline-accent">
                  <User size={20} aria-hidden="true" /> Mi cuenta · {user.name}
                </Link>
                <button type="button" onClick={() => { logout(); close(); }} className="flex items-center gap-3 rounded-sm py-2 text-error focus-visible:outline-2 focus-visible:outline-accent">
                  <LogOut size={18} aria-hidden="true" /> Cerrar sesión
                </button>
              </>
            ) : (
              <button type="button" onClick={openAuth} className="flex items-center gap-3 rounded-sm py-2 text-brand focus-visible:outline-2 focus-visible:outline-accent">
                <User size={20} aria-hidden="true" /> Iniciar sesión o crear cuenta
              </button>
            )}
          </div>
          
          <ul className="px-5 py-4">
            {NAV_PRIMARY.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={handleNavigate}
                  className={cn(
                    'flex items-center justify-between py-3',
                    'font-sans text-heading-sm text-text',
                    'hover:text-brand',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm',
                  )}
                >
                  {item.label}
                  <ChevronRight size={16} aria-hidden="true" className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <Divider />

          <div className="px-5 py-5">
            <p className="mb-3 font-sans text-caption uppercase tracking-[0.15em] text-muted">
              Explorar
            </p>
            <ul className="space-y-1">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/tienda?categoria=${cat.id}`}
                    onClick={handleNavigate}
                    className="flex items-center gap-3 py-2.5 font-sans text-body text-text hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    <ShoppingBag size={16} aria-hidden="true" className="text-muted" />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Divider />

          <div className="px-5 py-5">
            <p className="mb-3 font-sans text-caption uppercase tracking-[0.15em] text-muted">
              Café por región
            </p>
            <ul className="space-y-1">
              {REGIONS.map((region) => (
                <li key={region}>
                  <Link
                    to={`/tienda?categoria=cafe&region=${encodeURIComponent(region)}`}
                    onClick={handleNavigate}
                    className="block py-2 font-sans text-body-sm text-text hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    {region}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Divider />

          <div className="px-5 py-5">
            <ul className="space-y-1">
              <li>
                <Link
                  to="/ayuda"
                  onClick={handleNavigate}
                  className="flex items-center gap-3 py-2.5 font-sans text-body text-text hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  <Headphones size={16} aria-hidden="true" className="text-muted" />
                  Centro de ayuda
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  onClick={handleNavigate}
                  className="flex items-center gap-3 py-2.5 font-sans text-body text-text hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  <Home size={16} aria-hidden="true" className="text-muted" />
                  Volver al inicio
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <footer className="border-t border-border bg-surface px-5 py-4">
          <p className="font-sans text-caption text-muted">
            hola@cumbre.demo · Lima, Perú
          </p>
        </footer>
      </div>
    </Drawer>
  );
}
