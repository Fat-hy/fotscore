<!-- src/components/GlobalLoader.vue -->
<template>
  <div class="fixed top-0 left-0 w-full z-50">
    <ProgressBar v-if="isLoading" mode="indeterminate" style="height: 4px" class="bg-primary" />
  </div>
</template>

<script setup>
import ProgressBar from 'primevue/progressbar'
import { useGlobalLoader } from '@/composables/useGlobalLoader.js'

const { isLoading } = useGlobalLoader()
</script>
