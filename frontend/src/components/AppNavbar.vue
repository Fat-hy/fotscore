<script setup>
import { ref } from 'vue'
import Menubar from 'primevue/menubar'
import { useRoute } from 'vue-router'

const route = useRoute()

const mainItems = ref([
  { label: 'Scores', to: '/' },
  { label: 'Leagues', to: '/all-leagues' },
  { label: 'News', to: '/news' },
  { label: 'Transfers', to: '/transfers' },
  { label: 'Players', to: '/players' },
])

const rightItems = ref([
  { label: 'Support', to: '/support' },
  { label: 'About', to: '/about' },
])
</script>

<template>
  <div class="card h-20 bg-background-50 dark:bg-background-900">
    <Menubar class="h-full font-bold text-lg text-text-800 dark:text-text-100" :model="mainItems">
      <!-- Logo -->
      <template #start>
        <img src="@/assets/logo.svg" alt="Fotscore Logo" class="h-12 w-auto" />
      </template>

      <!-- Main Menu Items -->
      <template #item="{ item, props }">
        <router-link
          v-if="item.to"
          :to="item.to"
          class="relative flex items-center h-full px-4 transition-colors duration-200 text-text-800 dark:text-text-100 hover:text-primary-500"
        >
          <span
            class="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary-500 after:transition-all after:duration-200"
            :class="{
              'after:w-full': route.path === item.to,
              'hover:after:w-full': route.path !== item.to,
            }"
          >
            {{ item.label }}
          </span>
        </router-link>
        <a
          v-else
          class="relative flex items-center h-full px-4 transition-colors duration-200 text-text-800 dark:text-text-100 hover:text-primary-500"
          v-bind="props.action"
        >
          <span
            class="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary-500 after:transition-all after:duration-200 hover:after:w-full"
          >
            {{ item.label }}
          </span>
        </a>
      </template>

      <!-- Right-side items -->
      <template #end>
        <div class="flex items-center h-full">
          <router-link
            v-for="item in rightItems"
            :key="item.label"
            :to="item.to"
            class="relative flex items-center h-full px-3 transition-colors duration-200 text-text-800 dark:text-text-100 hover:text-primary-500"
          >
            <span
              class="relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary-500 after:transition-all after:duration-200"
              :class="{
                'after:w-full': route.path === item.to,
                'hover:after:w-full': route.path !== item.to,
              }"
            >
              {{ item.label }}
            </span>
          </router-link>
        </div>
      </template>
    </Menubar>
  </div>
</template>

<style scoped>
.card {
  height: 6rem; /* 80px navbar height */
}
.p-menubar {
  border: none;
  padding: 2rem 1rem;
}
</style>
