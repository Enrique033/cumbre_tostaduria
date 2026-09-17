import '@testing-library/jest-dom/vitest';
import { webcrypto } from 'node:crypto';

// Web Crypto: jsdom no incluye `crypto.subtle`, necesario para el hash
// SHA-256 de las contraseñas de demostración (lib/auth.ts).
if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, 'crypto', {
    value: webcrypto,
    configurable: true,
    writable: true,
  });
}

// localStorage / sessionStorage limpios entre tests
beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

// Polyfill mínimo de matchMedia para jsdom.
// Responde "desktop" por defecto a consultas min-width para que tests
// que dependen de matchMedia no lancen y el carrito se abra en desktop.
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = (query: string): MediaQueryList => {
    const mql: MediaQueryList = {
      matches: /(min-width\s*:\s*\d+px)/i.test(query),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    } as unknown as MediaQueryList;
    return mql;
  };
}
