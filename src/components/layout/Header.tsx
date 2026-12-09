import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, LogOut, Menu, Package, ShoppingCart, User, UserCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/ui/IconButton';
import { SearchBar } from '@/components/discovery/SearchBar';
import { useCart } from '@/app/providers/CartProvider';
import { useUI } from '@/app/providers/UIProvider';
import { useWishlist } from '@/app/providers/WishlistProvider';
import { useAuth } from '@/hooks/useAuth';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { routes } from '@/lib/routes';
import { MegaMenu } from './MegaMenu';

const NAV = [
  { label: 'Café', to: '/tienda?categoria=cafe', mega: 'cafe' as const },
  { label: 'Equipos', to: '/tienda?categoria=equipos' },
  { label: 'Accesorios', to: '/tienda?categoria=accesorios' },
  { label: 'Kits', to: '/tienda?categoria=kits' },
  { label: 'Nosotros', to: '/nosotros' },
];

export function Header() {
  const location = useLocation();
  const { totals } = useCart();
  const { openCart, openMobileMenu, openWishlist, openAuth } = useUI();
  const { count: wishlistCount } = useWishlist();
  const { user, logout } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [openAccount, setOpenAccount] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openMega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMega(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openMega]);

  useOnClickOutside(headerRef, () => setOpenMega(null), openMega !== null);

  useOnClickOutside(accountRef, () => setOpenAccount(false), openAccount);
  useEffect(() => {
    if (!openAccount) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenAccount(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openAccount]);

  const handleLogout = () => {
    setOpenAccount(false);
    logout();
  };

  const itemCount = totals.itemCount;

  return (
    <header
      ref={headerRef}
      role="banner"
      className={cn(
        'sticky top-0 z-40 border-b border-border/90 bg-bg/92 backdrop-blur-md',
        'transition-[padding] duration-[var(--ease-base)]',
        scrolled ? 'py-2' : 'py-3.5',
      )}
      onMouseLeave={() => setOpenMega(null)}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5">
        
        <IconButton
          aria-label="Abrir menú"
          variant="ghost"
          onClick={openMobileMenu}
          className="lg:hidden"
        >
          <Menu size={20} />
        </IconButton>

        <Link
          to="/"
          aria-label="CUMBRE — Inicio"
          className="group shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="flex items-center gap-2 font-sans text-[15px] font-bold tracking-[0.18em] text-brand">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-full border border-brand/25 bg-surface-2 font-display text-body text-brand transition-transform duration-[var(--ease-slow)] group-hover:rotate-6"
            >
              C
            </span>
            CUMBRE
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="ml-4 hidden lg:block"
        >
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const hasMega = 'mega' in item && item.mega;
              const isOpen = openMega === item.label;
              const selectedCategory = new URLSearchParams(location.search).get('categoria');
              const categoryId = item.to.split('categoria=')[1];
              const isActive = item.to === '/nosotros'
                ? location.pathname === '/nosotros'
                : location.pathname === '/tienda' &&
                  (selectedCategory ? selectedCategory === categoryId : categoryId === 'cafe');

              return (
                <li
                  key={item.label}
                  onMouseEnter={() => setOpenMega(hasMega ? item.label : null)}
                >
                  <Link
                    to={item.to}
                    aria-haspopup={hasMega ? 'true' : undefined}
                    aria-expanded={hasMega ? isOpen : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onFocus={() => setOpenMega(hasMega ? item.label : null)}
                    className={cn(
                      'relative inline-flex h-9 items-center px-3',
                      'font-sans text-body-sm font-medium text-text',
                      'transition-colors duration-[var(--ease-fast)]',
                      'hover:text-brand',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                      isActive && 'after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px after:bg-accent',
                      isOpen && 'text-brand',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto hidden max-w-xs flex-1 lg:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          
          <div className="lg:hidden">
            <SearchBar
              className="h-9 w-9 justify-center border-transparent bg-transparent px-0 hover:border-transparent hover:bg-surface-2"
              placeholder=""
            />
          </div>

          <div ref={accountRef} className="relative">
            <button
              type="button"
              onClick={() => (user ? setOpenAccount((v) => !v) : openAuth())}
              aria-label={
                user
                  ? `Cuenta de ${user.name}`
                  : 'Iniciar sesión o crear cuenta'
              }
              aria-haspopup={user ? 'menu' : undefined}
              aria-expanded={user ? openAccount : undefined}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-md',
                'text-text transition-colors duration-[var(--ease-fast)]',
                'hover:bg-surface-2',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              )}
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt=""
                  className="h-7 w-7 rounded-full object-cover"
                />
              ) : user ? (
                <UserCircle size={20} className="text-brand" />
              ) : (
                <User size={20} />
              )}
            </button>

            {user && openAccount && (
              <div
                role="menu"
                aria-label={`Cuenta de ${user.name}`}
                className={cn(
                  'account-dropdown-in absolute right-0 top-full z-50 mt-2 w-60',
                  'rounded-md border border-border bg-surface py-2 shadow-lg',
                )}
              >
                <div className="px-4 pb-2 pt-1">
                  <p className="truncate font-sans text-body-sm font-semibold text-text">
                    {user.name}
                  </p>
                  <p className="truncate font-sans text-caption text-muted">
                    {user.email}
                  </p>
                </div>
                <div className="my-1 h-px bg-border" role="presentation" />
                <Link
                  to={routes.account()}
                  role="menuitem"
                  onClick={() => setOpenAccount(false)}
                  className={cn(
                    'flex items-center gap-2.5 px-4 py-2',
                    'font-sans text-body-sm text-text transition-colors hover:bg-surface-2',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
                  )}
                >
                  <UserCircle size={16} aria-hidden="true" className="text-muted" />
                  Mi cuenta
                </Link>
                <Link
                  to={routes.accountTab('pedidos')}
                  role="menuitem"
                  onClick={() => setOpenAccount(false)}
                  className={cn(
                    'flex items-center gap-2.5 px-4 py-2',
                    'font-sans text-body-sm text-text transition-colors hover:bg-surface-2',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
                  )}
                >
                  <Package size={16} aria-hidden="true" className="text-muted" />
                  Mis pedidos
                </Link>
                <div className="my-1 h-px bg-border" role="presentation" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className={cn(
                    'flex w-full items-center gap-2.5 px-4 py-2 text-left',
                    'font-sans text-body-sm text-error transition-colors hover:bg-surface-2',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
                  )}
                >
                  <LogOut size={16} aria-hidden="true" />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Abrir favoritos${
              wishlistCount > 0
                ? `, ${wishlistCount} ${wishlistCount === 1 ? 'producto' : 'productos'}`
                : ''
            }`}
            className={cn(
              'relative inline-flex h-10 w-10 items-center justify-center rounded-md',
              'text-text transition-colors duration-[var(--ease-fast)]',
              'hover:bg-surface-2',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            )}
          >
            <Heart
              size={18}
              className={cn(
                wishlistCount > 0 && 'fill-accent text-accent',
              )}
            />

            {wishlistCount > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center',
                  'rounded-full bg-accent px-1 font-sans text-[10px] font-semibold text-white tabular-nums',
                )}
              >
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            data-cart-anchor
            onClick={openCart}
            aria-label={`Abrir carrito${itemCount > 0 ? `, ${itemCount} ${itemCount === 1 ? 'producto' : 'productos'}` : ''}`}
            className={cn(
              'relative inline-flex h-10 w-10 items-center justify-center rounded-md',
              'text-text transition-colors duration-[var(--ease-fast)]',
              'hover:bg-surface-2',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
            )}
          >
            <ShoppingCart size={20} />

            {itemCount > 0 && (
              <span
                data-cart-badge
                aria-hidden="true"
                className={cn(
                  'absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center',
                  'rounded-full bg-accent px-1 font-sans text-[10px] font-semibold text-white tabular-nums',
                )}
              >
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <MegaMenu open={openMega === 'Café'} onClose={() => setOpenMega(null)} />
    </header>
  );
}
