import type { ApiResponse, RequestOptions } from '@/api/core/http'
import type { LoginResponse } from '@/api/endpoints/auth'
import type { UserProfile } from '@/api/endpoints/user'
import { RequestError } from '@/api/core/errors'
import { appConfig } from '@/config/app'

type MockScenario = 'login-failed' | 'unauthorized' | 'server-error' | 'empty-user' | 'refresh-failed' | ''

function resolveScenario(url: string, options: RequestOptions): MockScenario {
  const fromHeader = options.header?.['x-mock-scenario' as keyof typeof options.header]
  const fromQuery = /[?&]mockScenario=([^&]+)/.exec(url)?.[1]
  return decodeURIComponent(String(fromQuery || fromHeader || appConfig.mockScenario || '')) as MockScenario
}

function createSuccess<T>(data: T): ApiResponse<T> {
  return {
    success: true,
    code: 0,
    message: 'ok',
    data,
  }
}

function createAuthPayload(): LoginResponse {
  return {
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  }
}

function createMockError(message: string, statusCode: number, code: string | number) {
  return new RequestError(message, {
    code,
    statusCode,
    details: {
      success: false,
      code,
      message,
    },
  })
}

export function getMockResponse<T>(url: string, options: RequestOptions): T | null {
  if (!appConfig.mockEnabled || appConfig.apiBaseUrl)
    return null

  const path = url.split('?')[0]
  const scenario = resolveScenario(url, options)

  if (scenario === 'unauthorized')
    throw createMockError('登录状态已过期', 401, 'UNAUTHORIZED')

  if (scenario === 'server-error')
    throw createMockError('服务暂时不可用', 500, 'SERVER_ERROR')

  if (path === '/auth/login') {
    if (scenario === 'login-failed')
      throw createMockError('账号或密码不正确', 400, 'LOGIN_FAILED')

    return createSuccess(createAuthPayload()).data as T
  }

  if (path === '/auth/refresh') {
    if (scenario === 'refresh-failed')
      throw createMockError('刷新登录状态失败', 401, 'REFRESH_FAILED')

    return createSuccess(createAuthPayload()).data as T
  }

  if (path === '/user/me') {
    if (scenario === 'empty-user')
      return createSuccess({ id: '', nickname: '' } satisfies UserProfile).data as T

    return createSuccess({
      id: 'mock-user-id',
      nickname: 'uni-app 用户',
    } satisfies UserProfile).data as T
  }

  return null
}
