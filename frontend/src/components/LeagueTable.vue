<script setup>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Panel from 'primevue/panel'
import Divider from 'primevue/divider'
import { ref } from 'vue'

const expandedRows = ref({})

// Mock Premier League standings
const teams = ref([
  {
    id: 1,
    position: 1,
    name: 'Arsenal',
    played: 8,
    gd: 12,
    points: 19,
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
    form: ['W', 'W', 'L', 'W', 'D'],
    previousMatch: 'Arsenal 2–1 Chelsea',
    nextMatch: 'vs Liverpool – Sun 18:30',
  },
  {
    id: 2,
    position: 2,
    name: 'Manchester City',
    played: 8,
    gd: 11,
    points: 16,
    logo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
    form: ['L', 'W', 'W', 'D', 'L'],
    previousMatch: 'Man City 1–2 Tottenham',
    nextMatch: 'vs Aston Villa – Sat 20:00',
  },
  {
    id: 3,
    position: 3,
    name: 'Liverpool',
    played: 7,
    gd: 4,
    points: 15,
    logo: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
    form: ['W', 'L', 'W', 'W', 'L'],
    previousMatch: 'Liverpool 3–0 Brentford',
    nextMatch: 'vs Brighton – Mon 22:00',
  },
  {
    id: 4,
    position: 4,
    name: 'Tottenham Hotspur',
    played: 7,
    gd: 8,
    points: 14,
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',
    form: ['W', 'W', 'D', 'W', 'L'],
    previousMatch: 'Spurs 2–2 Newcastle',
    nextMatch: 'vs Arsenal – Sat 17:00',
  },
  {
    id: 5,
    position: 5,
    name: 'Chelsea',
    played: 8,
    gd: 7,
    points: 14,
    logo: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
    form: ['L', 'W', 'W', 'D', 'W'],
    previousMatch: 'Chelsea 0–2 Arsenal',
    nextMatch: 'vs Everton – Sun 20:00',
  },
])

// Position indicator colors
const getIndicatorClass = (position) => {
  if (position <= 4) return 'bg-blue-500' // Champions League
  if (position === 5) return 'bg-orange-500' // Europa League
  if (position >= 18) return 'bg-red-500' // Relegation
  return 'bg-transparent'
}
</script>

<template>
  <div class="card bg-white dark:bg-gray-900 shadow-md rounded-xl p-4">
    <DataTable
      v-model:expandedRows="expandedRows"
      :value="teams"
      dataKey="id"
      tableStyle="width: 100%; min-width: 0;"
      responsiveLayout="scroll"
      class="text-sm"
    >
      <!-- Header -->
      <template #header>
        <div class="flex items-center gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg"
            alt="Premier League"
            class="w-10 h-10"
          />
          <h3 class="font-bold text-lg text-gray-800 dark:text-gray-100">
            Premier League Standings
          </h3>
        </div>
      </template>

      <!-- Position -->
      <Column header="#" style="width: 4rem">
        <template #body="slotProps">
          <div class="flex items-center">
            <div
              :class="['w-1 h-6 mr-2 rounded-r', getIndicatorClass(slotProps.data.position)]"
            ></div>
            <span class="font-bold">{{ slotProps.data.position }}</span>
          </div>
        </template>
      </Column>

      <!-- Expander -->
      <Column expander style="width: 3rem" />

      <!-- Team -->
      <Column field="name" header="Team">
        <template #body="slotProps">
          <div class="flex items-center gap-2">
            <img :src="slotProps.data.logo" alt="logo" class="w-6 h-6" />
            <span class="font-semibold">{{ slotProps.data.name }}</span>
          </div>
        </template>
      </Column>

      <!-- Stats -->
      <Column field="played" header="P" class="text-center" />
      <Column field="gd" header="GD" class="text-center" />
      <Column field="points" header="Pts" class="text-center font-bold" />

      <!-- Expanded Row -->
      <template #expansion="slotProps">
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-md">
          <div class="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 flex-wrap">
            <!-- Form -->
            <Panel header="Form (Last 5)" class="flex-1 text-center md:text-left">
              <div class="flex justify-center md:justify-start gap-1 flex-wrap">
                <span
                  v-for="(result, index) in slotProps.data.form"
                  :key="index"
                  class="px-2 py-1 text-xs rounded font-bold"
                  :class="{
                    'bg-green-500 text-white': result === 'W',
                    'bg-gray-400 text-white': result === 'D',
                    'bg-red-500 text-white': result === 'L',
                  }"
                >
                  {{ result }}
                </span>
              </div>
            </Panel>

            <Divider type="vertical" class="hidden md:flex" />

            <!-- Previous Match -->
            <Panel header="Previous Match" class="flex-1 text-center md:text-left">
              <p class="m-0">{{ slotProps.data.previousMatch }}</p>
            </Panel>

            <Divider type="vertical" class="hidden md:flex" />

            <!-- Next Match -->
            <Panel header="Next Match" class="flex-1 text-center md:text-left">
              <p class="m-0">{{ slotProps.data.nextMatch }}</p>
            </Panel>

            <Divider type="vertical" class="hidden md:flex" />

            <!-- League -->
            <Panel header="League" class="flex-1 text-center md:text-left">
              <Tag value="Premier League" severity="info" />
            </Panel>
          </div>
        </div>
      </template>
    </DataTable>

    <!-- Legend -->
    <div class="mt-4 text-sm text-gray-500 dark:text-gray-400">
      <p class="flex items-center gap-2">
        <span class="inline-block w-3 h-3 bg-blue-500 rounded-sm"></span> UEFA Champions League
        Qualification
      </p>
      <p class="flex items-center gap-2 mt-1">
        <span class="inline-block w-3 h-3 bg-orange-500 rounded-sm"></span> UEFA Europa League
        Qualification
      </p>
      <p class="flex items-center gap-2 mt-1">
        <span class="inline-block w-3 h-3 bg-red-500 rounded-sm"></span> Relegation Zone
      </p>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 100%;
  overflow-x: auto;
}

/* Make DataTable text slightly smaller on mobile */
@media (max-width: 768px) {
  .p-datatable {
    font-size: 0.85rem;
  }
}
</style>
