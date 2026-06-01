import type { Locale } from '@/i18n'
import { defineStore } from 'pinia'
import { cache } from '@/cache'
import { appConfig } from '@/config/app'
import { DEFAULT_LOCALE, resolveLocale } from '@/i18n'

interface PersistedI18nState {
  locale?: Locale
  i18nEnabled?: boolean
}

function readPersistedI18nState(): PersistedI18nState {
  try {
    const value = cache.get('i18nStore')
    return value ? JSON.parse(value) : {}
  }
  catch {
    return {}
  }
}

function writePersistedI18nState(state: PersistedI18nState) {
  cache.set('i18nStore', JSON.stringify(state))
}

const persisted = readPersistedI18nState()

export const useI18nStore = defineStore('i18n', {
  state: () => ({
    locale: resolveLocale(persisted.locale || appConfig.defaultLocale),
    i18nEnabled: persisted.i18nEnabled ?? appConfig.i18nDefaultEnabled,
  }),
  getters: {
    effectiveLocale: state => state.i18nEnabled ? state.locale : DEFAULT_LOCALE,
  },
  actions: {
    persist() {
      writePersistedI18nState({
        locale: this.locale,
        i18nEnabled: this.i18nEnabled,
      })
    },
    setLocale(locale: Locale) {
      if (!this.i18nEnabled)
        return

      this.locale = locale
      this.persist()
    },
    setI18nEnabled(enabled: boolean) {
      this.i18nEnabled = enabled
      this.persist()
    },
  },
})
