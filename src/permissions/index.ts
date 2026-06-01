type AuthScope = 'scope.userLocation' | 'scope.writePhotosAlbum' | 'scope.record' | 'scope.camera'

const scopeNames: Record<AuthScope, string> = {
  'scope.userLocation': '位置',
  'scope.writePhotosAlbum': '相册',
  'scope.record': '录音',
  'scope.camera': '摄像头',
}

function getSetting() {
  return new Promise<UniApp.GetSettingSuccessResult>((resolve, reject) => {
    uni.getSetting({
      success: resolve,
      fail: reject,
    })
  })
}

function authorize(scope: AuthScope) {
  return new Promise<boolean>((resolve) => {
    uni.authorize({
      scope,
      success: () => resolve(true),
      fail: () => resolve(false),
    })
  })
}

function openSetting() {
  return new Promise<boolean>((resolve) => {
    uni.openSetting({
      success: result => resolve(!!result.authSetting),
      fail: () => resolve(false),
    })
  })
}

export async function ensurePermission(scope: AuthScope) {
  const setting = await getSetting()
  const status = setting.authSetting[scope]

  if (status)
    return true

  if (status === undefined) {
    const granted = await authorize(scope)
    if (granted)
      return true
  }

  const scopeName = scopeNames[scope]
  return new Promise<boolean>((resolve) => {
    uni.showModal({
      title: '需要授权',
      content: `请在设置中开启${scopeName}权限。`,
      confirmText: '去设置',
      confirmColor: '#2563eb',
      success: async (result) => {
        if (!result.confirm) {
          resolve(false)
          return
        }

        resolve(await openSetting())
      },
      fail: () => resolve(false),
    })
  })
}

export function ensureLocationPermission() {
  return ensurePermission('scope.userLocation')
}

export function ensureAlbumPermission() {
  return ensurePermission('scope.writePhotosAlbum')
}

export function ensureRecordPermission() {
  return ensurePermission('scope.record')
}

export function ensureCameraPermission() {
  return ensurePermission('scope.camera')
}
