import { cache } from '@/cache'
import { appConfig, buildApiUrl } from '@/config/app'
import { AppErrorType, RequestError } from '@/errors'
import { hideLoading, showLoading, toastError } from '@/feedback'

export interface UploadFileOptions {
  url: string
  filePath: string
  name?: string
  formData?: Record<string, string | number | boolean>
  showLoading?: boolean
}

export interface DownloadFileOptions {
  url: string
  filePath?: string
  showLoading?: boolean
}

function createAuthHeader() {
  const token = cache.get('accessToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function uploadFile<T>(options: UploadFileOptions) {
  if (options.showLoading !== false)
    showLoading('上传中')

  try {
    return await new Promise<T>((resolve, reject) => {
      uni.uploadFile({
        url: buildApiUrl(options.url),
        filePath: options.filePath,
        name: options.name || 'file',
        timeout: appConfig.fileTimeout,
        formData: options.formData,
        header: createAuthHeader(),
        success: (res) => {
          try {
            const payload = JSON.parse(res.data) as { success: boolean, data: T, message?: string, code?: string | number }
            if (res.statusCode >= 200 && res.statusCode < 300 && payload.success) {
              resolve(payload.data)
              return
            }

            reject(new RequestError(payload.message || '文件上传失败', {
              code: payload.code,
              statusCode: res.statusCode,
              details: payload,
            }))
          }
          catch (error) {
            reject(new RequestError('文件上传响应解析失败', {
              type: AppErrorType.UNKNOWN,
              details: error,
            }))
          }
        },
        fail: (error) => {
          reject(new RequestError(error.errMsg || '文件上传失败', {
            type: AppErrorType.NETWORK,
            details: error,
          }))
        },
      })
    })
  }
  catch (error) {
    toastError(error)
    throw error
  }
  finally {
    if (options.showLoading !== false)
      hideLoading()
  }
}

export async function downloadFile(options: DownloadFileOptions) {
  if (options.showLoading !== false)
    showLoading('下载中')

  try {
    return await new Promise<string>((resolve, reject) => {
      uni.downloadFile({
        url: buildApiUrl(options.url),
        filePath: options.filePath,
        timeout: appConfig.fileTimeout,
        header: createAuthHeader(),
        success: (res) => {
          if (res.statusCode >= 200 && res.statusCode < 300 && res.tempFilePath) {
            resolve(res.tempFilePath)
            return
          }

          reject(new RequestError('文件下载失败', {
            statusCode: res.statusCode,
            details: res,
          }))
        },
        fail: (error) => {
          reject(new RequestError(error.errMsg || '文件下载失败', {
            type: AppErrorType.NETWORK,
            details: error,
          }))
        },
      })
    })
  }
  catch (error) {
    toastError(error)
    throw error
  }
  finally {
    if (options.showLoading !== false)
      hideLoading()
  }
}

export function openDocument(filePath: string) {
  return uni.openDocument({
    filePath,
    showMenu: true,
  })
}
