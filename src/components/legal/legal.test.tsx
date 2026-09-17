import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { PaymentBrandBadges } from './PaymentBrandBadges';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { CookiesPage } from '@/pages/CookiesPage';

const key = 'cumbre.storage-notice.v1';

describe('información legal y medios de pago', () => {
  it('cierra el aviso sin registrar consentimiento y recuerda el cierre', async () => {
    const user = userEvent.setup();
    const view = render(<MemoryRouter><CookieBanner /></MemoryRouter>);
    expect(screen.queryByRole('button', { name: 'Aceptar' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Más información' })).toHaveAttribute('href', '/cookies');
    await user.click(screen.getByRole('button', { name: 'Entendido' }));
    expect(screen.queryByLabelText('Aviso de almacenamiento')).not.toBeInTheDocument();
    expect(localStorage.getItem(key)).toBe('dismissed');
    expect(localStorage.getItem('cumbre.cookie-consent')).toBeNull();
    view.unmount();
    render(<MemoryRouter><CookieBanner /></MemoryRouter>);
    expect(screen.queryByLabelText('Aviso de almacenamiento')).not.toBeInTheDocument();
  });

  it('permite cerrar el aviso si el almacenamiento está bloqueado', async () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
    try {
      render(<MemoryRouter><CookieBanner /></MemoryRouter>);
      await userEvent.setup().click(screen.getByRole('button', { name: 'Entendido' }));
      expect(screen.queryByLabelText('Aviso de almacenamiento')).not.toBeInTheDocument();
    } finally {
      get.mockRestore();
      set.mockRestore();
    }
  });

  it('permite navegar entre páginas legales y actualiza el título', async () => {
    render(
      <MemoryRouter initialEntries={['/cookies']}>
        <Routes>
          <Route path="/cookies" element={<CookiesPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/terminos" element={<TermsPage />} />
        </Routes>
      </MemoryRouter>,
    );
    const user = userEvent.setup();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Política de cookies y almacenamiento');
    await user.click(screen.getByRole('link', { name: /^Privacidad$/ }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Política de privacidad');
    expect(document.title).toBe('Política de privacidad | CUMBRE');
    await user.click(screen.getByRole('link', { name: 'términos de uso' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Términos y condiciones');
    expect(document.title).toBe('Términos y condiciones | CUMBRE');
  });

  it('identifica las cinco marcas sin depender de imágenes remotas', () => {
    const { container } = render(<PaymentBrandBadges />);
    for (const name of ['Visa', 'Mastercard', 'American Express', 'Yape', 'Transferencia bancaria']) {
      expect(screen.getByRole('img', { name })).toBeInTheDocument();
    }
    expect(container.querySelector('img[src]')).toBeNull();
    expect(container.querySelector('circle')).toHaveAttribute('fill', '#EB001B');
  });
});
