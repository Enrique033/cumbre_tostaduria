# DEVLOG — Tarea en curso

## Objetivo (petición del usuario)
1. **Filtro de precio**: el máximo muestra S/ 3.50 porque `FilterPanel.tsx` tiene `PRICE_MAX = 350` hardcodeado (precios en **céntimos**: 350 = S/ 3.50). Precios reales: S/ 38.00 – S/ 289.00 (3800–28900 cént). FIX: derivar límites desde `src/data/products.ts`.
2. **Animación al añadir al carrito**: "vuelo" de la imagen al icono del carrito + rebote del icono + pop del contador. Archivos base YA creados: `src/lib/flyToCart.ts` (89 líneas), `src/styles/motion.css` (114 líneas). Falta: integrar en ProductCard, ProductQuickView, ProductPage y Header (`ref`/id del botón carrito + clase bounce). Respetar `prefers-reduced-motion`.
3. **Cuentas/login**: registro/login local (hash SHA-256 + salt), Google vía GIS si `VITE_GOOGLE_CLIENT_ID` (modo demo si no, con aviso), icono persona en header + menú, página `/cuenta` (perfil, direcciones, métodos de pago, pedidos, seguridad), y en checkout sugerir dirección/método guardados o uno nuevo.
   - YA creados: `src/types/auth.ts`, `src/lib/auth.ts` (130 l), `src/lib/authMutations.ts` (82 l).
   - `AuthProvider.tsx` stub eliminado → recrear completo exportando también `useAuth`.

## Estado de verificación (último run)
- Typecheck: fallaba SOLO por auth a medio hacer. Tras eliminar stub, debe quedar verde.
- Tests: 67 tests pasaban antes de auth. ESLint: 0 errores (7 warnings fast-refresh).

## Plan de edits (orden)
- F1 `lib/priceRange.ts` (nuevo): `PRICE_BOUNDS` desde PRODUCTS. 
- F2 `FilterPanel.tsx`: borrar `PRICE_MAX = 350`; usar PRICE_BOUNDS; labels con `formatPrice`.
- F3 `useFilters.ts` / `filters.ts`: default y clamps del rango con PRICE_BOUNDS.
- A1 `AuthProvider.tsx` (nuevo completo): estado sesión + login/register/google/logout + CRUD direcciones/pagos/pedidos + export `useAuth`.
- A2 `components/auth/AuthModal.tsx` (nuevo): login/registro + Google.
- A3 `UIProvider`/`types/ui.ts`: `authModalOpen`, `openAuth/closeAuth`.
- A4 `Header.tsx`: icono persona (menú si logueado, abre modal si no) + ref carrito para vuelo.
- A5 `MobileMenu.tsx`: bloque de cuenta.
- A6 `pages/AccountPage.tsx` (nuevo) + `routes.ts` + `router.tsx`: ruta `/cuenta`.
- A7 `main.tsx`: `<AuthProvider>` + `import './styles/motion.css'`.
- A8 ProductCard/QuickView/ProductPage: `flyToCart(imgEl)`.
- A9 Checkout: `ShippingForm`/`PaymentForm` sugieren dirección/método guardado; guardar pedido en cuenta al confirmar.
- V `npm run typecheck && npx eslint . && npx vitest run && npm run build`.

## Decisiones
- Precios SIEMPRE en céntimos; formatear con `formatPrice` de `lib/format.ts`.
- Auth es DEMO local (sin backend): se avisa en UI. Con `VITE_GOOGLE_CLIENT_ID` real se usa Google Identity Services.
