import type { I18nKey, Locale } from '@/i18n'
import { onShow } from '@dcloudio/uni-app'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { I18N_MESSAGES, translate } from '@/i18n'
import { isCurrentTabBarPage } from '@/router/current'
import { useI18nStore } from '@/stores/i18n'
import { useThemeStore } from '@/stores/theme'
import { THEMES } from '@/theme'

export function syncNativeI18n(title?: string) {
  const i18nStore = useI18nStore()
  const themeStore = useThemeStore()
  const locale = i18nStore.effectiveLocale
  const theme = THEMES[themeStore.effectiveTheme]

  if (title) {
    uni.setNavigationBarTitle({
      title,
    })
  }

  if (isCurrentTabBarPage()) {
    theme.tabBar.list.forEach((item, index) => {
      const text = index === 0 ? I18N_MESSAGES[locale]['common.home'] : I18N_MESSAGES[locale]['common.profile']
      uni.setTabBarItem({
        index,
        text,
      })
    })
  }
}

export function useI18n() {
  const store = useI18nStore()
  const { locale, i18nEnabled, effectiveLocale } = storeToRefs(store)

  const t = (key: I18nKey, values?: Record<string, string | number>) => {
    return translate(effectiveLocale.value, key, values)
  }

  const localeLabel = computed(() => I18N_MESSAGES[effectiveLocale.value][`locale.${effectiveLocale.value}` as I18nKey])

  function setLocale(nextLocale: Locale) {
    store.setLocale(nextLocale)
    syncNativeI18n()
  }

  function setI18nEnabled(enabled: boolean) {
    store.setI18nEnabled(enabled)
    syncNativeI18n()
  }

  return {
    locale,
    effectiveLocale,
    i18nEnabled,
    localeLabel,
    t,
    setLocale,
    setI18nEnabled,
  }
}

export function useSyncNativeI18n(title?: () => string) {
  onShow(() => {
    syncNativeI18n(title?.())
  })
}
