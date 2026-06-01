function readNumberEnv(value: string | undefined, fallback: number) {
  const result = Number(value)
  return Number.isFinite(result) && result > 0 ? result : fallback
}

function normalizeBaseUrl(value: string | undefined) {
  return (value || '').replace(/\/+$/, '')
}

export const appConfig = {
  apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_APP_API_BASE),
  requestTimeout: readNumberEnv(import.meta.env.VITE_APP_REQUEST_TIMEOUT, 15000),
  fileTimeout: readNumberEnv(import.meta.env.VITE_APP_FILE_TIMEOUT, 30000),
  themeSwitchDefaultEnabled: import.meta.env.VITE_APP_THEME_SWITCH_ENABLED === 'true',
  i18nDefaultEnabled: import.meta.env.VITE_APP_I18N_ENABLED === 'true',
  defaultLocale: import.meta.env.VITE_APP_DEFAULT_LOCALE || 'zh-CN',
  mockEnabled: import.meta.env.VITE_APP_MOCK_ENABLED !== 'false',
  mockScenario: import.meta.env.VITE_APP_MOCK_SCENARIO || '',
}

export function buildApiUrl(url: string) {
  if (/^https?:\/\//.test(url))
    return url

  if (!appConfig.apiBaseUrl)
    return url

  return `${appConfig.apiBaseUrl}${url.startsWith('/') ? url : `/${url}`}`
}

export function getMockScenarioHeader() {
  if (!appConfig.mockScenario)
    return {}

  return {
    'x-mock-scenario': appConfig.mockScenario,
  }
}
