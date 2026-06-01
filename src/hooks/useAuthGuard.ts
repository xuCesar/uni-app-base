import { onShow } from '@dcloudio/uni-app'
import { ROUTE_AUTH_CONFIG } from '@/constants/routes'
import { getRouteNameByPath } from '@/router'
import { hasLoginToken, redirectToLogin } from '@/router/auth'

export function useAuthGuard() {
  onShow(() => {
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    const routeName = currentPage?.route ? getRouteNameByPath(currentPage.route) : undefined

    if (!routeName)
      return

    if (ROUTE_AUTH_CONFIG[routeName].required && !hasLoginToken())
      redirectToLogin()
  })
}
