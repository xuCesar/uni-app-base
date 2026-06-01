import type { ThemeName } from '@/theme'
import { onShow } from '@dcloudio/uni-app'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { isCurrentTabBarPage } from '@/router/current'
import { useThemeStore } from '@/stores/theme'
import { THEMES } from '@/theme'

export function syncNativeTheme(themeName: ThemeName) {
  const theme = THEMES[themeName]

  uni.setNavigationBarColor({
    frontColor: theme.navigationBarTextStyle === 'white' ? '#ffffff' : '#000000',
    backgroundColor: theme.navigationBarBackgroundColor,
  })

  uni.setBackgroundColor({
    backgroundColor: theme.backgroundColor,
  })

  if (isCurrentTabBarPage()) {
    uni.setTabBarStyle({
      color: theme.tabBar.color,
      selectedColor: theme.tabBar.selectedColor,
      backgroundColor: theme.tabBar.backgroundColor,
      borderStyle: theme.tabBar.borderStyle,
    })

    theme.tabBar.list.forEach((item, index) => {
      uni.setTabBarItem({
        index,
        text: item.text,
      })
    })
  }
}

export function useTheme() {
  const store = useThemeStore()
  const { theme, themeSwitchEnabled, effectiveTheme } = storeToRefs(store)

  const themeClass = computed(() => `app-theme-${effectiveTheme.value}`)

  function setTheme(themeName: ThemeName) {
    store.setTheme(themeName)
    syncNativeTheme(store.effectiveTheme)
  }

  function setThemeSwitchEnabled(enabled: boolean) {
    store.setThemeSwitchEnabled(enabled)
    syncNativeTheme(store.effectiveTheme)
  }

  return {
    theme,
    effectiveTheme,
    themeSwitchEnabled,
    themeClass,
    setTheme,
    setThemeSwitchEnabled,
  }
}

export function useSyncNativeTheme() {
  const store = useThemeStore()
  onShow(() => {
    syncNativeTheme(store.effectiveTheme)
  })
}
