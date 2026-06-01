import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import { createSSRApp } from 'vue'
import App from './App.vue'
import { queryClient } from './lib/vue-query'
import './styles.scss'

export function createApp() {
  const app = createSSRApp(App)

  app.use(createPinia())
  app.use(VueQueryPlugin, { queryClient })

  return {
    app,
  }
}
