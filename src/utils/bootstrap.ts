import { cache } from '@/cache'
import { syncNativeTheme } from '@/hooks/useTheme'
import { useThemeStore } from '@/stores/theme'
import { useUserStore } from '@/stores/user'

export function bootstrapApp() {
  const token = cache.get('accessToken')
  if (token)
    useUserStore().setAccessToken(token)

  syncNativeTheme(useThemeStore().effectiveTheme)
}
