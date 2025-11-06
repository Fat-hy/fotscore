// src/composables/useGlobalLoader.js
import { ref, onMounted, onUnmounted } from 'vue'

const isLoading = ref(false)

export function useGlobalLoader() {
  const startLoading = () => (isLoading.value = true)
  const stopLoading = () => (isLoading.value = false)

  // Optional event listeners for global control
  onMounted(() => {
    window.addEventListener('app:loading:start', startLoading)
    window.addEventListener('app:loading:stop', stopLoading)
  })
  onUnmounted(() => {
    window.removeEventListener('app:loading:start', startLoading)
    window.removeEventListener('app:loading:stop', stopLoading)
  })

  return { isLoading, startLoading, stopLoading }
}
