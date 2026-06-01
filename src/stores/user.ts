import { defineStore } from 'pinia'

interface UserState {
  accessToken: string
  isLogged: boolean
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    accessToken: '',
    isLogged: false,
  }),
  actions: {
    setAccessToken(token: string) {
      this.accessToken = token
      this.isLogged = !!token
    },
    clearAuth() {
      this.accessToken = ''
      this.isLogged = false
    },
  },
})
