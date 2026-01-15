/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CURRENCY_API_KEY: string;
  readonly VITE_ANOTHER_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
