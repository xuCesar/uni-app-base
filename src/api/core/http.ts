import { appConfig, buildApiUrl, getMockScenarioHeader } from '@/config/app'
import { toastError } from '@/feedback'
import { getMockResponse } from '@/mock'
import { redirectToLogin } from '@/router/auth'
import { clearAuthState, ensureAccessToken } from './auth'
import { AppErrorType, isUnauthorizedError, RequestError } from './errors'

export interface ApiResponse<T> {
  success: boolean
  code: string | number
  message: string
  data: T
}

export interface RequestOptions extends Omit<UniApp.RequestOptions, 'url' | 'success' | 'fail' | 'complete' | 'data' | 'header'> {
  data?: unknown
  header?: Record<string, unknown>
  skipAuth?: boolean
  showErrorToast?: boolean
}

function normalizeMethod(method?: UniApp.RequestOptions['method']) {
  return method || 'GET'
}

async function requestByUni<T>(url: string, options: RequestOptions) {
  const token = options.skipAuth ? null : await ensureAccessToken()
  const header: Record<string, unknown> = {
    'Content-Type': 'application/json',
    ...getMockScenarioHeader(),
    ...(options.header || {}),
  }

  if (!options.skipAuth && token)
    header.Authorization = `Bearer ${token}`

  return new Promise<T>((resolve, reject) => {
    uni.request({
      ...options,
      url: buildApiUrl(url),
      method: normalizeMethod(options.method),
      data: options.data as UniApp.RequestOptions['data'],
      timeout: options.timeout || appConfig.requestTimeout,
      header,
      success: (res) => {
        const payload = res.data as ApiResponse<T>
        if (res.statusCode >= 200 && res.statusCode < 300 && payload?.success) {
          resolve(payload.data)
          return
        }

        reject(new RequestError(payload?.message || 'Request failed', {
          code: payload?.code,
          statusCode: res.statusCode,
          details: payload,
        }))
      },
      fail: (error) => {
        reject(new RequestError(error.errMsg || 'Network error', {
          type: AppErrorType.NETWORK,
          details: error,
        }))
      },
    })
  })
}

export async function request<T>(url: string, options: RequestOptions = {}) {
  try {
    const mockPayload = getMockResponse<T>(url, options)
    if (mockPayload)
      return mockPayload

    return await requestByUni<T>(url, options)
  }
  catch (error: unknown) {
    if (isUnauthorizedError(error)) {
      clearAuthState()
      redirectToLogin()
    }

    if (options.showErrorToast !== false)
      toastError(error)

    throw error
  }
}
