<script setup>
import { ref, onMounted } from 'vue'
import StatsWidget from '@/components/StatsWidget.vue'
import { FootballService } from '@/services/footballService.js'
// import MatchWidgets from '../components/MatchWidgets.vue'
import LeagueTable from '../components/LeagueTable.vue'
import FixturesTable from '@/components/FixturesTable.vue'

import router from '@/router'
const topLeaguesIds = [39, 1, 2, 3, 12, 78, 307, 866, 848, 140, 61, 13, 9, 11, 17]
const topLeagues = ref([])

async function fetchTopLeagues() {
  try {
    // Fetch all leagues from the API
    const res = await FootballService.getLeaguesListAll()
    const data = res.data.response || res
    // Filter only the top leagues by the specified IDs
    topLeagues.value = data
      .filter((l) => topLeaguesIds.includes(l.league.id))
      .map((l) => ({
        name: l.league.name,
        logo: l.league.logo,
        id: l.league.id,
      }))
  } catch (err) {
    console.error('Error fetching leagues:', err)
  }
}

onMounted(() => {
  fetchTopLeagues()
})

function goToLeague(league) {
  router.push(`/leagues/${league.id}`)
}
</script>

<template>
  <!-- <MatchWidgets /> -->

  <div class="grid grid-cols-1 gap-4 p-4 w-screen max-w-full md:grid-cols-[1fr_2fr_1fr]">
    <!-- Center (middle) section first on mobile -->
    <div class="order-1 md:order-2">
      <FixturesTable />
    </div>

    <!-- Left section -->
    <div class="order-2 md:order-1">
      <StatsWidget title="Top Leagues" :items="topLeagues" @select="goToLeague" />
    </div>

    <!-- Right section -->
    <div class="order-3 md:order-3">
      <LeagueTable :league="39" :season="2021" />
    </div>
  </div>
</template>

<style scoped>
html,
body,
.main-grid {
  height: 100%;
}
</style>
