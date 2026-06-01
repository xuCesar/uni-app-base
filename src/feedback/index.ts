import { getFriendlyErrorMessage } from '@/errors'

export function toastSuccess(title: string) {
  uni.showToast({
    title,
    icon: 'success',
  })
}

export function toastError(error: unknown) {
  uni.showToast({
    title: getFriendlyErrorMessage(error),
    icon: 'none',
  })
}

export function showLoading(title = '加载中') {
  uni.showLoading({
    title,
    mask: true,
  })
}

export function hideLoading() {
  uni.hideLoading()
}

export function confirm(content: string, title = '确认操作') {
  return new Promise<boolean>((resolve) => {
    uni.showModal({
      title,
      content,
      confirmColor: '#2563eb',
      success: result => resolve(result.confirm),
      fail: () => resolve(false),
    })
  })
}
