<template>
  <div class="min-h-screen flex items-center justify-center bg-background px-6 py-16">
    <Card
      class="w-full max-w-3xl bg-card text-card-foreground shadow-2xl rounded-3xl transition-all duration-300 hover:shadow-primary/30 hover:scale-[1.01]"
    >
      <!-- Header -->
      <template #title>
        <div class="text-center pt-10 pb-6">
          <h1 class="text-8xl font-extrabold text-primary mb-2 tracking-tight select-none">
            4<span class="inline-block animate-spin-slow">⚽</span>4
          </h1>
          <h2 class="text-3xl font-semibold mb-2">Page Not Found</h2>
          <p class="text-muted-foreground max-w-lg mx-auto">
            We couldn’t find the page you were looking for. Try one of the sections below.
          </p>
        </div>
      </template>

      <!-- Body -->
      <template #content>
        <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 px-8 pb-12 pt-4">
          <router-link
            v-for="link in quickLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-2 px-6 py-3 rounded-xl bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm hover:shadow-lg min-w-[150px] justify-center"
          >
            <i :class="link.icon + ' text-lg'"></i>
            <span class="text-lg">{{ link.label }}</span>
          </router-link>
        </div>

        <!-- Requested path info -->
        <div v-if="path" class="mt-4 text-center text-sm text-muted-foreground">
          <p>
            Requested URL:
            <span class="font-mono text-foreground">{{ path }}</span>
          </p>
        </div>
      </template>

      <!-- Footer -->
      <template #footer>
        <div class="text-center text-xs text-muted-foreground py-6 border-t border-border">
          <p>© {{ new Date().getFullYear() }} FOTSCORE — All Rights Reserved</p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import Card from 'primevue/card'

defineProps({
  path: {
    type: String,
    default: '',
  },
})

const quickLinks = [
  { label: 'Home', to: '/', icon: 'pi pi-home' },
  { label: 'Leagues', to: '/all-leagues', icon: 'pi pi-globe' },
  { label: 'News', to: '/news', icon: 'pi pi-megaphone' },
  { label: 'Transfers', to: '/transfers', icon: 'pi pi-arrow-right-arrow-left' },
  { label: 'Players', to: '/players', icon: 'pi pi-users' },
  { label: 'Support', to: '/support', icon: 'pi pi-envelope' },
  { label: 'About', to: '/about', icon: 'pi pi-info-circle' },
]
</script>

<style scoped>
/* Slow spin for the football icon */
@keyframes spin-slow {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.animate-spin-slow {
  animation: spin-slow 6s linear infinite;
}
</style>
