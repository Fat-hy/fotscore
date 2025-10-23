<script setup>
import { ref } from 'vue'
import Menubar from 'primevue/menubar'

const items = ref([
  {
    label: 'Scores',
    icon: 'pi pi-bolt',
  },
  {
    label: 'Favorites',
    icon: 'pi pi-star',
  },
  {
    label: 'Statistics',
    icon: 'pi pi-chart-line',
  },
])
</script>

<template>
  <div class="card">
    <Menubar :model="items">
      <!-- Logo -->
      <template #start>
        <img src="@/assets/logo.svg" alt="Fotscore Logo" width="35" height="40" class="h-8" />
      </template>

      <!-- Menu Items -->
      <template #item="{ item, props, hasSubmenu, root }">
        <a v-ripple class="flex items-center" v-bind="props.action">
          <i :class="item.icon" class="mr-2"></i>
          <span>{{ item.label }}</span>

          <Badge
            v-if="item.badge"
            :class="{ 'ml-auto': !root, 'ml-2': root }"
            :value="item.badge"
          />
          <span
            v-if="item.shortcut"
            class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1"
          >
            {{ item.shortcut }}
          </span>

          <i
            v-if="hasSubmenu"
            :class="[
              'pi pi-angle-down ml-auto',
              { 'pi-angle-down': root, 'pi-angle-right': !root },
            ]"
          ></i>
        </a>
      </template>

      <!-- Right-side Elements -->
      <template #end>
        <div class="flex items-center gap-2">
          <InputText placeholder="Search" type="text" class="w-32 sm:w-auto" />
          <Avatar
            image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png"
            shape="circle"
          />
        </div>
      </template>
    </Menubar>
  </div>
</template>
