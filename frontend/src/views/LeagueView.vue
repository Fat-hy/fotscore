<template>
  <div class="bg-surface-0 dark:bg-surface-950 px-6 py-8 md:px-12 lg:px-20">
    <!-- Breadcrumb -->
    <ul class="list-none p-0 m-0 flex items-center font-medium mb-5">
      <li>
        <a
          class="text-surface-500 dark:text-surface-300 no-underline leading-normal cursor-pointer hover:text-primary"
          >Football</a
        >
      </li>
      <li class="px-2">
        <i
          class="pi pi-angle-right text-surface-500 dark:text-surface-300 text-sm leading-normal"
        />
      </li>
      <li>
        <span class="text-surface-900 dark:text-surface-0 leading-normal">Leagues</span>
      </li>
    </ul>

    <!-- Header -->
    <div class="flex items-start flex-col md:justify-between md:flex-row">
      <div>
        <div class="font-bold text-3xl text-surface-900 dark:text-surface-0 mb-4">
          Football Leagues
        </div>
        <div class="flex items-center text-surface-700 dark:text-surface-300 flex-wrap gap-8">
          <div class="flex items-center gap-2">
            <i class="pi pi-globe text-base leading-normal" />
            <span>{{ domesticCount }} Domestic Leagues</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="pi pi-flag text-base leading-normal" />
            <span>{{ internationalCount }} International Competitions</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="pi pi-calendar text-base leading-normal" />
            <span>Season {{ currentSeason }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Tabs -->
  <div class="px-6 md:px-12 lg:px-20 mt-4">
    <TabView v-model:activeIndex="activeTab" class="shadow-lg rounded-lg overflow-hidden">
      <TabPanel header="Domestic Leagues">
        <LeagueList type="domestic" />
      </TabPanel>
      <TabPanel header="International Competitions">
        <LeagueList type="international" />
      </TabPanel>
    </TabView>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import LeagueList from '../components/LeagueList.vue'

const activeTab = ref(0)
const domesticCount = ref(312) // You can dynamically update these via your FootballService later
const internationalCount = ref(25)
const currentSeason = new Date().getFullYear()
</script>

<style scoped>
.bg-surface-0 {
  background-color: #ffffff;
}

.dark\:bg-surface-950 {
  background-color: #0f172a;
}

.font-bold {
  font-weight: 700;
}

.text-primary {
  color: #2563eb;
}
</style>
