<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useGlobalLoader } from '@/composables/useGlobalLoader.js'
import { FootballService } from '@/services/footballService.js'
import LeagueTable from '@/components/LeagueTable.vue'
import Dropdown from 'primevue/dropdown'
import Divider from 'primevue/divider'
import 'primeicons/primeicons.css'

const route = useRoute()
const { startLoading, stopLoading } = useGlobalLoader()

const league = ref(null)
const standings = ref([])
const seasons = ref([])
const selectedSeason = ref(new Date().getFullYear())
const loading = ref(true)
const error = ref(null)

const fetchLeagueData = async () => {
  try {
    startLoading()
    loading.value = true
    error.value = null

    const leagueId = Number(route.params.leagueId)
    if (!leagueId) throw new Error('Invalid league ID')

    const leaguesRes = await FootballService.getLeaguesListAll()
    const leagueList = leaguesRes?.data?.response || []
    const leagueItem = leagueList.find((l) => l.league.id === leagueId)

    if (!leagueItem) throw new Error('League not found')

    league.value = leagueItem.league
    seasons.value = leagueItem.seasons.map((s) => s.year).reverse()
    selectedSeason.value = seasons.value[0] || new Date().getFullYear()

    await fetchSeasonData(leagueId, selectedSeason.value)
    document.title = `${league.value.name} | FOTSCORE`
  } catch (err) {
    console.error('Error loading league details:', err)
    error.value = err.message || 'Failed to load league data'
  } finally {
    stopLoading()
    loading.value = false
  }
}

const fetchSeasonData = async (leagueId, season) => {
  try {
    startLoading()
    loading.value = true
    standings.value = []

    const standingsRes = await FootballService.getLeagueStandings(leagueId, season)
    standings.value = standingsRes?.data?.response?.[0]?.league?.standings?.[0] || []
  } catch (err) {
    console.error('Error fetching season data:', err)
  } finally {
    stopLoading()
    loading.value = false
  }
}

watch(() => route.params.leagueId, fetchLeagueData)
watch(selectedSeason, (newSeason) => {
  if (league.value?.id) fetchSeasonData(league.value.id, newSeason)
})

onMounted(fetchLeagueData)
</script>

<template>
  <div class="p-4 md:p-6">
    <!-- Loading -->
    <div v-if="loading" class="text-center text-gray-500 py-10">
      <i class="pi pi-spin pi-spinner text-3xl"></i>
      <p>Loading league data...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="text-center text-red-500 py-10">
      <i class="pi pi-times-circle text-2xl mb-2"></i>
      <p>{{ error }}</p>
    </div>

    <!-- League content -->
    <div v-else-if="league" class="max-w-6xl mx-auto">
      <div class="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div class="flex items-center gap-3">
          <img
            v-if="league.logo"
            :src="league.logo"
            alt="League logo"
            class="w-14 h-14 object-contain"
          />
          <h1 class="text-3xl font-bold">{{ league.name }}</h1>
        </div>

        <Dropdown
          v-model="selectedSeason"
          :options="seasons"
          placeholder="Select Season"
          class="w-40"
        />
      </div>

      <Divider />

      <!-- Standings Table -->
      <LeagueTable :league="league.id" :season="2021" />
    </div>
  </div>
</template>
