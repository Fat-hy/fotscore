<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { FootballService, formatSeason } from '@/services/footballService.js'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const route = useRoute()
const leagueId = ref(route.params.leagueId)

const leagueInfo = ref(null)
const standings = ref([])
const loading = ref(true)
const error = ref(null)

const loadLeagueDetails = async () => {
  loading.value = true
  error.value = null
  standings.value = []

  try {
    // Fetch all leagues to find this league's info
    const leaguesRes = await FootballService.getLeaguesListAll()
    const leagueItem = leaguesRes.response.find((l) => l.league.id === Number(leagueId.value))

    if (!leagueItem) throw new Error('League not found')

    leagueInfo.value = {
      id: leagueItem.league.id,
      name: leagueItem.league.name,
      logo: leagueItem.league.logo,
      type: leagueItem.league.type,
      country: leagueItem.country.name === 'World' ? 'International' : leagueItem.country.name,
      flag: leagueItem.country.flag || '',
      season: leagueItem.seasons.find((s) => s.current)?.year || leagueItem.seasons[0].year,
    }

    // Fetch standings for the current season
    const standingsRes = await FootballService.getLeagueStandings(
      leagueInfo.value.id,
      leagueInfo.value.season,
    )

    if (!standingsRes?.data?.response?.[0]?.league?.standings) {
      standings.value = []
    } else {
      standings.value = standingsRes.data.response[0].league.standings[0].map((team) => ({
        position: team.rank,
        name: team.team.name,
        logo: team.team.logo,
        played: team.all.played,
        win: team.all.win,
        draw: team.all.draw,
        loss: team.all.loss,
        goalsFor: team.all.goals.for,
        goalsAgainst: team.all.goals.against,
        points: team.points,
      }))
    }
  } catch (err) {
    console.error('Failed to load league details:', err)
    error.value = err.message || 'Failed to load league details'
  } finally {
    loading.value = false
  }
}

onMounted(loadLeagueDetails)
watch(
  () => route.params.leagueId,
  (newId) => {
    leagueId.value = newId
    loadLeagueDetails()
  },
)
</script>

<template>
  <div class="px-6 md:px-12 lg:px-20 py-8">
    <div v-if="loading" class="text-gray-500">Loading league details...</div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>

    <div v-else>
      <!-- League Header -->
      <div class="flex items-center gap-4 mb-6">
        <img
          v-if="leagueInfo.logo"
          :src="leagueInfo.logo"
          alt="league logo"
          class="w-12 h-12 rounded-full border"
        />
        <div>
          <h2 class="text-2xl font-bold">{{ leagueInfo.name }}</h2>
          <p class="text-gray-500 flex items-center gap-2">
            <img
              v-if="leagueInfo.flag"
              :src="leagueInfo.flag"
              alt="country flag"
              class="w-5 h-5 rounded"
            />
            {{ leagueInfo.country }} | Season {{ formatSeason(leagueInfo.season) }}
          </p>
        </div>
      </div>

      <!-- Standings Table -->
      <DataTable
        v-if="standings.length"
        :value="standings"
        responsiveLayout="scroll"
        class="shadow rounded-lg overflow-hidden"
      >
        <Column field="position" header="#" style="width: 3rem" />
        <Column header="Team">
          <template #body="slotProps">
            <div class="flex items-center gap-2">
              <img
                v-if="slotProps.data.logo"
                :src="slotProps.data.logo"
                class="w-6 h-6 rounded-full border"
              />
              <span>{{ slotProps.data.name }}</span>
            </div>
          </template>
        </Column>
        <Column field="played" header="P" style="width: 3rem" />
        <Column field="win" header="W" style="width: 3rem" />
        <Column field="draw" header="D" style="width: 3rem" />
        <Column field="loss" header="L" style="width: 3rem" />
        <Column field="goalsFor" header="GF" style="width: 3rem" />
        <Column field="goalsAgainst" header="GA" style="width: 3rem" />
        <Column field="points" header="Pts" style="width: 3rem" />
      </DataTable>

      <div v-else class="text-gray-500">Standings not available for this league/season.</div>
    </div>
  </div>
</template>

<style scoped>
.text-gray-500 {
  color: #6b7280;
}
.text-red-500 {
  color: #ef4444;
}
</style>
