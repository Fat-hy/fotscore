<script setup>
import { defineProps, defineEmits } from 'vue'
import Card from 'primevue/card'

/**
 * Props:
 * - title: Header text
 * - items: Array of objects { name, logo?, value?, extra? }
 * - statLabel: Label for the stat (Goals, Yellow Cards, xG, etc.)
 * - showExtra: Boolean to optionally show secondary info
 */
const props = defineProps({
  title: { type: String, default: 'Leaderboard' },
  items: { type: Array, default: () => [] },
  statLabel: { type: String, default: '' },
  showExtra: { type: Boolean, default: false },
})

const emit = defineEmits(['select'])

function handleSelect(item) {
  emit('select', item)
}
</script>

<template>
  <Card class="w-full bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden">
    <!-- Header -->
    <template #header>
      <div class="bg-gray-100 dark:bg-gray-800 p-4 text-center">
        <h2 class="text-lg font-bold text-gray-800 dark:text-gray-100">{{ title }}</h2>
      </div>
    </template>

    <!-- Content -->
    <template #content>
      <ul class="flex flex-col gap-2 mt-2">
        <li
          v-for="item in items"
          :key="item.name"
          class="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          @click="handleSelect(item)"
        >
          <div class="flex items-center gap-2">
            <div
              v-if="item.logo"
              class="w-10 h-10 flex items-center justify-center p-2 bg-gray-200 dark:bg-gray-700 rounded-lg"
            >
              <img :src="item.logo" :alt="item.name" class="w-9 h-9 object-contain" />
            </div>
            <div class="flex flex-col">
              <span class="text-gray-900 dark:text-gray-100 font-medium">{{ item.name }}</span>
              <span
                v-if="props.showExtra && item.extra"
                class="text-xs text-gray-500 dark:text-gray-400"
                >{{ item.extra }}</span
              >
            </div>
          </div>
          <span class="text-sm font-semibold text-blue-500 dark:text-blue-400">
            {{ item.value ?? '' }} {{ statLabel }}
          </span>
        </li>
      </ul>
    </template>
  </Card>
</template>
