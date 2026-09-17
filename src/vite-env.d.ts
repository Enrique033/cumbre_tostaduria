interface ImportMetaEnv {
  readonly VITE_TAX_RATE?: string;
  readonly VITE_FREE_SHIPPING_THRESHOLD?: string;
  readonly VITE_CURRENCY?: string;
  readonly VITE_LOCALE?: string;
  readonly VITE_APP_ENV?: 'development' | 'production';
   
  readonly VITE_GOOGLE_CLIENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
