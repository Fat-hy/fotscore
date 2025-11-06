<script setup>
import AppNavbar from './components/AppNavbar.vue'
import GlobalLoader from '@/components/GlobalLoader.vue'
</script>
<template>
  <AppNavbar />
  <RouterView />
  <GlobalLoader />
</template>
