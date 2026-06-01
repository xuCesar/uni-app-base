import { TAB_BAR_PAGES } from '@/constants/routes'

export function getCurrentRoutePath() {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  return currentPage?.route ? `/${currentPage.route}` : ''
}

export function isCurrentTabBarPage() {
  const currentRoute = getCurrentRoutePath().replace(/^\//, '')
  return TAB_BAR_PAGES.some(page => page.pagePath === currentRoute)
}
