export enum AppErrorType {
  NETWORK = 'NETWORK',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION = 'VALIDATION',
  SERVER = 'SERVER',
  BUSINESS = 'BUSINESS',
  UNKNOWN = 'UNKNOWN',
}

export interface AppErrorOptions {
  type?: AppErrorType
  code?: string | number
  statusCode?: number
  details?: unknown
}

export class AppError extends Error {
  type: AppErrorType
  code?: string | number
  statusCode?: number
  details?: unknown

  constructor(message: string, options: AppErrorOptions = {}) {
    super(message)
    this.name = 'AppError'
    this.type = options.type || resolveErrorType(options.statusCode)
    this.code = options.code
    this.statusCode = options.statusCode
    this.details = options.details
  }
}

export class RequestError extends AppError {
  constructor(message: string, options: AppErrorOptions = {}) {
    super(message, options)
    this.name = 'RequestError'
  }
}

export function resolveErrorType(statusCode?: number) {
  if (!statusCode)
    return AppErrorType.UNKNOWN
  if (statusCode === 401)
    return AppErrorType.UNAUTHORIZED
  if (statusCode === 403)
    return AppErrorType.FORBIDDEN
  if (statusCode === 404)
    return AppErrorType.NOT_FOUND
  if (statusCode === 422 || statusCode === 400)
    return AppErrorType.VALIDATION
  if (statusCode >= 500)
    return AppErrorType.SERVER
  return AppErrorType.BUSINESS
}

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError
}

export function isUnauthorizedError(error: unknown) {
  return isAppError(error) && error.type === AppErrorType.UNAUTHORIZED
}

export function getFriendlyErrorMessage(error: unknown) {
  if (!isAppError(error))
    return error instanceof Error ? error.message : '操作失败，请稍后重试'

  const fallbackMap: Record<AppErrorType, string> = {
    [AppErrorType.NETWORK]: '网络连接失败，请检查网络后重试',
    [AppErrorType.UNAUTHORIZED]: '登录状态已过期，请重新登录',
    [AppErrorType.FORBIDDEN]: '当前账号没有操作权限',
    [AppErrorType.NOT_FOUND]: '请求的资源不存在',
    [AppErrorType.VALIDATION]: '提交内容有误，请检查后重试',
    [AppErrorType.SERVER]: '服务暂时不可用，请稍后重试',
    [AppErrorType.BUSINESS]: '操作失败，请稍后重试',
    [AppErrorType.UNKNOWN]: '操作失败，请稍后重试',
  }

  return error.message || fallbackMap[error.type]
}
