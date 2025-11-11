<script setup>
import { ref, watch, onMounted } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Panel from 'primevue/panel'
import Divider from 'primevue/divider'
import { FootballService, formatSeason } from '@/services/footballService.js'

const props = defineProps({
  league: { type: Number, required: true },
  season: { type: Number, required: true },
  ttl: { type: Number, default: 300 },
})

const raw = ref(null)
const teams = ref([])
const loading = ref(false)
const error = ref(null)
const expandedRows = ref({})

const fetchStandings = async () => {
  if (!props.league || !props.season) return
  loading.value = true
  error.value = null

  try {
    const res = await FootballService.getLeagueStandings(props.league, props.season, props.ttl)
    const data = res.data || res
    raw.value = data
    teams.value = normalizeStandings(data)
  } catch (err) {
    error.value = err?.message || 'Failed to load standings'
    teams.value = []
  } finally {
    loading.value = false
  }
}

const normalizeStandings = (apiData) => {
  const list = []
  const response = apiData?.response || []
  if (!response.length) return list

  for (const resp of response) {
    const league = resp.league
    const standingsGroups = league.standings || []

    for (const group of standingsGroups) {
      if (!Array.isArray(group)) continue
      for (const row of group) {
        list.push({
          id: row.team?.id || row.rank,
          position: row.rank || 0,
          name: row.team?.name || '-',
          logo: row.team?.logo || 'https://via.placeholder.com/40',
          played: row.all?.played || 0,
          gd: row.goalsDiff || 0,
          points: row.points || 0,
          form: row.form ? row.form.split('') : [],
          description: row.description || '',
          leagueName: league?.name || '-',
          leagueLogo: league?.logo || 'https://via.placeholder.com/40',
        })
      }
    }
  }
  return list
}

/**
 * Map API `description` to a color and tag type.
 */
const getIndicatorClass = (description) => {
  if (!description) return 'bg-transparent'

  const desc = description.toLowerCase()
  if (desc.includes('champions league')) return 'bg-blue-500'
  if (desc.includes('europa')) return 'bg-orange-500'
  if (desc.includes('conference')) return 'bg-teal-500'
  if (desc.includes('relegation')) return 'bg-red-500'
  if (desc.includes('promotion')) return 'bg-green-500'
  if (desc.includes('copa libertadores')) return 'bg-purple-500'
  if (desc.includes('libertadores')) return 'bg-blue-500'
  if (desc.includes('sudamericana')) return 'bg-pink-500'
  if (desc.includes('caf')) return 'bg-yellow-500'
  if (desc.includes('playoff')) return 'bg-indigo-500'
  if (desc.includes('qualified')) return 'bg-green-400'
  if (desc.includes('afc')) return 'bg-blue-400'
  return 'bg-gray-300 dark:bg-gray-700'
}

onMounted(fetchStandings)
watch(() => [props.league, props.season, props.ttl], fetchStandings, { deep: true })
</script>

<template>
  <div class="card bg-white dark:bg-gray-900 shadow-md rounded-xl rounded-b-full p-4">
    <!-- Loading -->
    <div v-if="loading" class="text-center py-8">
      <i class="pi pi-spin pi-spinner text-2xl text-blue-500"></i>
      <p class="mt-2 text-gray-600 dark:text-gray-300">Loading standings...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="text-center py-6 text-red-500">
      <p>{{ error }}</p>
      <button @click="fetchStandings" class="mt-2 underline text-sm">Retry</button>
    </div>

    <!-- No data -->
    <div v-else-if="!teams.length" class="text-center py-6 text-gray-500">
      No standings available.
    </div>

    <!-- Table -->
    <DataTable
      v-else
      v-model:expandedRows="expandedRows"
      :value="teams"
      dataKey="id"
      responsiveLayout="scroll"
      class="text-sm"
    >
      <template #header>
        <div class="flex items-center gap-2">
          <img :src="teams[0]?.leagueLogo" alt="League" class="w-10 h-10 rounded" />
          <h3 class="font-bold text-lg text-gray-800 dark:text-gray-100">
            {{ teams[0]?.leagueName || 'Standings' }}
          </h3>
          <span class="text-gray-500 ml-2">{{ formatSeason(props.season) }} Season</span>
        </div>
      </template>

      <!-- Position -->
      <Column header="#" style="width: 4rem">
        <template #body="slotProps">
          <div class="flex items-center">
            <div
              :class="['w-1 h-6 mr-2 rounded-r', getIndicatorClass(slotProps.data.description)]"
            ></div>
            <span class="font-bold">{{ slotProps.data.position }}</span>
          </div>
        </template>
      </Column>

      <!-- Expander -->
      <Column expander style="width: 3rem" />

      <!-- Team -->
      <Column header="Team">
        <template #body="slotProps">
          <div class="flex items-center gap-2">
            <img :src="slotProps.data.logo" alt="logo" class="w-6 h-6" />
            <span class="font-semibold">{{ slotProps.data.name }}</span>
          </div>
        </template>
      </Column>

      <Column field="played" header="P" class="text-center" />
      <Column field="gd" header="GD" class="text-center" />
      <Column field="points" header="Pts" class="text-center font-bold" />

      <!-- Expansion -->
      <template #expansion="slotProps">
        <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-md">
          <Panel header="Form (Last 5)" class="flex-1">
            <div class="flex justify-center md:justify-start gap-1 flex-wrap">
              <span
                v-for="(r, i) in slotProps.data.form"
                :key="i"
                class="px-2 py-1 text-xs rounded font-bold"
                :class="{
                  'bg-green-500 text-white': r === 'W',
                  'bg-gray-400 text-white': r === 'D',
                  'bg-red-500 text-white': r === 'L',
                }"
              >
                {{ r }}
              </span>
            </div>
          </Panel>

          <Divider />
          <Panel header="Status" class="flex-1 text-center md:text-left">
            <Tag
              :value="slotProps.data.description || 'No status'"
              :severity="slotProps.data.description ? 'info' : 'secondary'"
            />
          </Panel>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.card {
  width: 100%;
  overflow-x: auto;
}
@media (max-width: 768px) {
  .p-datatable {
    font-size: 0.85rem;
  }
}
</style>
