// src/composables/useGlobalLoader.js
import { ref } from 'vue'

const isLoading = ref(false)

export function useGlobalLoader() {
  const startLoading = () => (isLoading.value = true)
  const stopLoading = () => (isLoading.value = false)

  return { isLoading, startLoading, stopLoading }
}

export { isLoading }
