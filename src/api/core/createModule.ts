import type { RequestOptions } from './http'
import { request } from './http'

export interface ApiModuleOptions<P> {
  url: string | ((params: P) => string)
  method?: UniApp.RequestOptions['method']
  options?: RequestOptions
}

export function createApiModule<P, R>(config: ApiModuleOptions<P>) {
  return (params: P, options: RequestOptions = {}) => {
    const url = typeof config.url === 'function' ? config.url(params) : config.url
    const method = config.method || options.method || 'GET'
    const data = method === 'GET' ? options.data : params

    return request<R>(url, {
      ...config.options,
      ...options,
      method,
      data,
    })
  }
}
