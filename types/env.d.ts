/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_API_BASE?: string
  readonly VITE_APP_REQUEST_TIMEOUT?: string
  readonly VITE_APP_FILE_TIMEOUT?: string
  readonly VITE_APP_THEME_SWITCH_ENABLED?: string
  readonly VITE_APP_I18N_ENABLED?: string
  readonly VITE_APP_DEFAULT_LOCALE?: string
  readonly VITE_APP_MOCK_ENABLED?: string
  readonly VITE_APP_MOCK_SCENARIO?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
