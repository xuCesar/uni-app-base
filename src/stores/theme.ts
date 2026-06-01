import type { ThemeName } from '@/theme'
import { defineStore } from 'pinia'
import { cache } from '@/cache'
import { appConfig } from '@/config/app'
import { DEFAULT_THEME, isThemeName } from '@/theme'

interface PersistedThemeState {
  theme?: ThemeName
  themeSwitchEnabled?: boolean
}

function readPersistedThemeState(): PersistedThemeState {
  try {
    const value = cache.get('themeStore')
    return value ? JSON.parse(value) : {}
  }
  catch {
    return {}
  }
}

function writePersistedThemeState(state: PersistedThemeState) {
  cache.set('themeStore', JSON.stringify(state))
}

const persisted = readPersistedThemeState()

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: isThemeName(persisted.theme) ? persisted.theme : DEFAULT_THEME,
    themeSwitchEnabled: persisted.themeSwitchEnabled ?? appConfig.themeSwitchDefaultEnabled,
  }),
  getters: {
    effectiveTheme: state => state.themeSwitchEnabled ? state.theme : DEFAULT_THEME,
  },
  actions: {
    persist() {
      writePersistedThemeState({
        theme: this.theme,
        themeSwitchEnabled: this.themeSwitchEnabled,
      })
    },
    setTheme(theme: ThemeName) {
      if (!this.themeSwitchEnabled)
        return

      this.theme = theme
      this.persist()
    },
    setThemeSwitchEnabled(enabled: boolean) {
      this.themeSwitchEnabled = enabled
      this.persist()
    },
  },
})
