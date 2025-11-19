<template>
  <div class="w-full flex flex-col items-center justify-center py-8 text-gray-500">
    <i class="pi pi-spin pi-spinner text-xl"></i>
    <p class="mt-2 text-sm">{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Loading...',
  },
})
</script>

<style scoped>
/* Keeps it small and minimal */
</style>
