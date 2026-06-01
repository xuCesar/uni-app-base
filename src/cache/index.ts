export interface CacheSchema {
  accessToken: string
  refreshToken: string
  expiresAt: string
  privacyAgreed: boolean
  themeStore: string
  i18nStore: string
}

const defaults: CacheSchema = {
  accessToken: '',
  refreshToken: '',
  expiresAt: '',
  privacyAgreed: false,
  themeStore: '',
  i18nStore: '',
}

class TypedCache {
  get<K extends keyof CacheSchema>(key: K): CacheSchema[K] {
    const value = uni.getStorageSync(key)
    return (value === '' || value === undefined || value === null)
      ? defaults[key]
      : value
  }

  set<K extends keyof CacheSchema>(key: K, value: CacheSchema[K]) {
    uni.setStorageSync(key, value)
  }

  remove<K extends keyof CacheSchema>(key: K) {
    uni.removeStorageSync(key)
  }

  reset() {
    Object.keys(defaults).forEach((key) => {
      uni.removeStorageSync(key)
    })
  }
}

export const cache = new TypedCache()
