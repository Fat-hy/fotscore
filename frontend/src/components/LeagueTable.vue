<script setup>
import { ref, watch, onMounted } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import Panel from 'primevue/panel'
import Divider from 'primevue/divider'
import { FootballService, formatSeason } from '@/services/footballService.js'
import LocalLoader from './LocalLoader.vue'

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
          logo: row.team?.logo || '',
          played: row.all?.played || 0,
          gd: row.goalsDiff || 0,
          points: row.points || 0,
          form: row.form ? row.form.split('') : [],
          description: row.description || '',
          leagueName: league?.name || '-',
          leagueLogo: league?.logo || '',
        })
      }
    }
  }
  return list
}

/**
 * Advanced status → color logic
 */
const getIndicatorClass = (description) => {
  if (!description) return 'bg-transparent'

  const desc = description.toLowerCase()

  // 🔴 Relegation
  if (desc.includes('relegation')) return 'bg-red-500'

  // 🟣 Playoffs or promotion rounds
  if (desc.includes('playoff') || desc.includes('play-off')) return 'bg-indigo-500'

  // 🟢 Promotion but check tier
  if (desc.includes('promotion') || desc.includes('advance') || desc.includes('qualified')) {
    // 1️⃣ Champions/Elite tier (UCL, Libertadores, AFC CL, CAF CL)
    if (
      desc.includes('champions league') ||
      desc.includes('libertadores') ||
      desc.includes('caf champions') ||
      desc.includes('afc champions') ||
      desc.includes('ucl') ||
      desc.includes('elite')
    )
      return 'bg-blue-500'

    // 2️⃣ Europa/Sudamericana tier
    if (
      desc.includes('europa') ||
      desc.includes('sudamericana') ||
      desc.includes('confederation') ||
      desc.includes('afc cup') ||
      desc.includes('uel')
    )
      return 'bg-orange-500'

    // 3️⃣ Conference/Challenge/UECL tier
    if (desc.includes('conference') || desc.includes('challenge') || desc.includes('uecl'))
      return 'bg-teal-500'

    // 🟢 Generic promotion or advancement
    return 'bg-green-500'
  }

  // 🟡 Special qualifiers (CAF/AFC qualifiers, etc.)
  if (desc.includes('caf')) return 'bg-yellow-500'

  // default neutral
  return 'bg-gray-300 dark:bg-gray-700'
}

const getTagSeverity = (description) => {
  if (!description) return null
  const desc = description.toLowerCase()

  if (desc.includes('relegation')) return 'danger'
  if (desc.includes('playoff') || desc.includes('play-off')) return 'contrast'

  // Promotion with tiers
  if (desc.includes('promotion') || desc.includes('advance') || desc.includes('qualified')) {
    if (
      desc.includes('champions') ||
      desc.includes('libertadores') ||
      desc.includes('elite') ||
      desc.includes('ucl')
    )
      return 'info'
    if (desc.includes('europa') || desc.includes('sudamericana') || desc.includes('uel'))
      return 'warn'
    if (desc.includes('conference') || desc.includes('uecl') || desc.includes('challenge'))
      return 'secondary'
    return 'success'
  }

  return 'info'
}

onMounted(fetchStandings)
watch(() => [props.league, props.season, props.ttl], fetchStandings, { deep: true })
</script>

<template>
  <div class="card bg-white dark:bg-gray-900 shadow-md rounded-xl p-4">
    <!-- Loading -->
    <LocalLoader v-if="loading" message="Loading standings..." />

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
              :severity="getTagSeverity(slotProps.data.description)"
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
img {
  object-fit: contain;
}
@media (max-width: 768px) {
  .p-datatable {
    font-size: 0.85rem;
  }
}
</style>
