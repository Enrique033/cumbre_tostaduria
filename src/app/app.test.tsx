import { PaymentForm } from '@/components/checkout/PaymentForm';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import * as cartMotion from '@/lib/flyToCart';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '@/app/providers/CartProvider';
import { UIProvider } from '@/app/providers/UIProvider';
import { ToastProvider } from '@/app/providers/ToastProvider';
import { CheckoutProvider } from '@/app/providers/CheckoutProvider';
import { WishlistProvider } from '@/app/providers/WishlistProvider';
import { AuthProvider } from '@/app/providers/AuthProvider';
import { SiteLayout } from '@/app/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { HelpPage } from '@/pages/HelpPage';
import { AboutPage } from '@/pages/AboutPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import type { Address } from '@/types/auth';

/** Siembra un usuario demo y su sesión en localStorage. */
function seedUser(
  id = 'u_test',
  name = 'Ana Prueba',
  email = 'ana@test.pe',
): void {
  localStorage.setItem(
    'cumbre.users',
    JSON.stringify([
      { id, email, name, provider: 'local', createdAt: new Date().toISOString() },
    ]),
  );
  localStorage.setItem('cumbre.session.userId', JSON.stringify(id));
}

function renderWithProviders(
  ui: React.ReactElement,
  { route = '/' } = {},
) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ToastProvider>
        <UIProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <CheckoutProvider>
                  <SiteLayout />
                  {ui}
                </CheckoutProvider>
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </UIProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('integración de la aplicación', () => {
  it('muestra las marcas en el checkout y permite cambiar de método de pago', async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<PaymentForm />);
    const form = container.querySelector('form');
    expect(form).not.toBeNull();
    for (const brand of ['Visa', 'Mastercard', 'American Express', 'Yape', 'Transferencia bancaria']) {
      expect(form?.querySelector(`[role="img"][aria-label="${brand}"]`)).not.toBeNull();
    }
    for (const value of ['card', 'transfer', 'yape']) {
      const radio = form?.querySelector<HTMLInputElement>(`input[name="payment"][value="${value}"]`);
      expect(radio).not.toBeNull();
      await user.click(radio!);
      expect(radio).toBeChecked();
      expect(form?.querySelectorAll('input[name="payment"]:checked')).toHaveLength(1);
    }
  });

  it('renderiza el layout con header y footer', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getAllByRole('banner').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('contentinfo').length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
  });

  it('la home muestra secciones principales', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText('Categorías')).toBeInTheDocument();
    expect(screen.getByText('Más vendidos')).toBeInTheDocument();
    expect(screen.getByText('Recibe tu café cada mes')).toBeInTheDocument();
  });

  it('el catálogo renderiza productos y herramientas de filtro', () => {
    renderWithProviders(<CatalogPage />, { route: '/tienda' });
    expect(screen.getByRole('combobox', { name: 'Ordenar productos por' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  it('la página de ayuda muestra el acordeón de FAQs', () => {
    renderWithProviders(<HelpPage />);
    expect(screen.getByText('¿En qué podemos ayudarte?')).toBeInTheDocument();
    expect(screen.getAllByRole('button').length).toBeGreaterThan(0);
  });

  it('la página 404 renderiza el mensaje', () => {
    renderWithProviders(<NotFoundPage />);
    expect(screen.getByText('No encontramos esta página')).toBeInTheDocument();
  });

  it('añadir un producto al carrito actualiza el badge del header', async () => {
    const user = userEvent.setup();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderWithProviders(<CatalogPage />, { route: '/tienda' });

    const addButtons = screen.getAllByRole('button', { name: /añadir/i });
    expect(addButtons.length).toBeGreaterThan(0);
    await user.click(addButtons[0]!);

    // El handler es asíncrono (setTimeout de 250ms); avanzamos para que se complete.
    await act(async () => {
      await vi.runAllTimersAsync();
    });

    // El badge del carrito debe mostrar "1"
    const buttons = screen.getAllByRole('button');
    const cartButtons = buttons.filter((btn) => {
      const label = btn.getAttribute('aria-label') ?? '';
      return /^abrir carrito/i.test(label);
    });
    expect(cartButtons).toHaveLength(1);
    const cartButton = cartButtons[0]!;
    expect(cartButton.getAttribute('aria-label')).toMatch(/1/);
    vi.useRealTimers();
  });

  it('añadir desde una tarjeta actualiza el contador y anima su imagen', async () => {
    const product = products.find((item) =>
      !item.badges.includes('agotado') && item.variants.some((variant) => variant.stock > 0),
    )!;
    const flight = vi.spyOn(cartMotion, 'flyToCart').mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      renderWithProviders(<ProductCard product={product} />);
      await user.click(screen.getByRole('button', {
        name: `Añadir ${product.name} al carrito`,
      }));
      await waitFor(() => expect(flight).toHaveBeenCalledTimes(1));
      expect(flight).toHaveBeenCalledWith({
        imageUrl: product.images[0]!.src,
        sourceRect: expect.objectContaining({ width: expect.any(Number), left: expect.any(Number) }),
      });
      expect(screen.getByRole('button', { name: 'Abrir carrito, 1 producto' }))
        .toHaveAttribute('data-cart-anchor');
    } finally {
      flight.mockRestore();
    }
  });

  it('nosotros renderiza el contenido', () => {
    renderWithProviders(<AboutPage />);
    expect(screen.getByText('Trabajamos con quien cultiva.')).toBeInTheDocument();
  });
});

describe('cuentas y checkout con datos guardados', () => {
  it('el icono de persona abre el modal y permite crear una cuenta de prueba', async () => {
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);

    await user.click(
      screen.getByRole('button', { name: 'Iniciar sesión o crear cuenta' }),
    );
    const dialog = await screen.findByRole('dialog', { name: 'Tu cuenta Cumbre' });
    expect(dialog).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Crear cuenta' }));
    await user.type(screen.getByLabelText(/^Nombre\s*\*?$/), 'Ana Prueba');
    await user.type(screen.getByLabelText(/^Correo electrónico\s*\*?$/), 'ana@test.pe');
    await user.type(screen.getByLabelText(/^Contraseña de prueba\s*\*?$/), 'cafecaliente1');
    await user.type(screen.getByLabelText(/^Repetir contraseña\s*\*?$/), 'cafecaliente1');
    await user.click(screen.getByRole('button', { name: 'Crear cuenta de prueba' }));

    // Al crear la sesión el modal se cierra y el header muestra el menú de cuenta
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: 'Tu cuenta Cumbre' }),
      ).not.toBeInTheDocument();
    });
    expect(
      await screen.findByRole('button', { name: 'Cuenta de Ana Prueba' }),
    ).toBeInTheDocument();
  });

  it('un usuario con sesión ve su menú de cuenta y puede cerrarla', async () => {
    seedUser();
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);

    await user.click(
      await screen.findByRole('button', { name: 'Cuenta de Ana Prueba' }),
    );
    expect(
      screen.getByRole('menu', { name: 'Cuenta de Ana Prueba' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Mi cuenta' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Mis pedidos' })).toBeInTheDocument();

    await user.click(screen.getByRole('menuitem', { name: 'Cerrar sesión' }));
    expect(
      screen.getByRole('button', { name: 'Iniciar sesión o crear cuenta' }),
    ).toBeInTheDocument();
  });

  it('el checkout sugiere usar una dirección guardada y precarga el formulario', async () => {
    seedUser();
    const savedAddress: Address = {
      id: 'addr_1',
      label: 'Casa',
      fullName: 'Luis García',
      phone: '987654321',
      line1: 'Av. Los Álamos 123',
      district: 'Miraflores',
      city: 'Lima',
      region: 'Lima',
      postalCode: '15074',
      isDefault: true,
    };
    localStorage.setItem(
      'cumbre.account.u_test.addresses',
      JSON.stringify([savedAddress]),
    );
    const product = products.find((p) => p.variants.some((v) => v.stock > 0))!;
    const variant = product.variants.find((v) => v.stock > 0)!;
    localStorage.setItem(
      'cumbre.cart',
      JSON.stringify({
        version: 1,
        lines: [
          {
            productId: product.id,
            variantId: variant.id,
            quantity: 1,
            priceAtAdd: variant.price,
          },
        ],
      }),
    );

    const user = userEvent.setup();
    renderWithProviders(<CheckoutPage />, { route: '/checkout?paso=1' });

    await user.click(
      screen.getByRole('button', {
        name: /Usar Casa \(predeterminada\): Av\. Los Álamos 123/,
      }),
    );

    expect(screen.getByLabelText(/^Nombre\s*\*?$/)).toHaveValue('Luis');
    expect(screen.getByLabelText(/^Apellido\s*\*?$/)).toHaveValue('García');
    expect(screen.getByLabelText(/^Correo electrónico\s*\*?$/)).toHaveValue('ana@test.pe');
    expect(screen.getByLabelText(/^Teléfono\s*\*?$/)).toHaveValue('987654321');
    expect(screen.getByLabelText(/^Dirección\s*\*?$/)).toHaveValue('Av. Los Álamos 123');
    expect(screen.getByLabelText(/^Distrito\s*\*?$/)).toHaveValue('Miraflores');
    expect(screen.getByLabelText(/^Ciudad\s*\*?$/)).toHaveValue('Lima');
    await user.click(
      screen.getByRole('button', { name: 'Usar una dirección nueva' }),
    );
    expect(screen.getByLabelText(/^Dirección\s*\*?$/)).toHaveValue('');
  });
});
