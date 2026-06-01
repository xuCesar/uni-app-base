import type { TAB_BAR_ROUTE_NAMES } from '@/constants/routes'
import { cache } from '@/cache'
import { RouteName, ROUTES } from '@/constants/routes'
import { getRouteNameByPath, isTabBarRoute, redirectTo, reLaunch, switchTab } from '.'
import { getCurrentRoutePath } from './current'

export function redirectToLogin() {
  const redirect = getCurrentRoutePath() || ROUTES[RouteName.HOME]
  if (redirect === ROUTES[RouteName.LOGIN])
    return

  redirectTo(RouteName.LOGIN, { redirect })
}

export function redirectAfterLogin(fallback: RouteName = RouteName.HOME) {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const redirect = (currentPage as { options?: Record<string, unknown> } | undefined)?.options?.redirect

  if (typeof redirect === 'string') {
    const routeName = getRouteNameByPath(redirect)
    if (routeName && isTabBarRoute(routeName)) {
      switchTab(routeName as (typeof TAB_BAR_ROUTE_NAMES)[number])
      return
    }

    uni.redirectTo({ url: redirect })
    return
  }

  if (isTabBarRoute(fallback)) {
    switchTab(fallback as (typeof TAB_BAR_ROUTE_NAMES)[number])
    return
  }

  reLaunch(fallback)
}

export function hasLoginToken() {
  return !!cache.get('accessToken')
}
