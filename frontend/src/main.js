import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import App from './App.vue'
import router from './router'
import { isLoading } from '@/composables/useGlobalLoader.js'

const app = createApp(App)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
})

app.use(createPinia())
app.use(router)

// Global loading indicator event listeners
window.addEventListener('app:loading:start', () => {
  isLoading.value = true
})
window.addEventListener('app:loading:stop', () => {
  isLoading.value = false
})

app.mount('#app')
