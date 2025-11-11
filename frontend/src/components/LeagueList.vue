<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { FootballService } from '@/services/footballService'

const props = defineProps({
  international: { type: Boolean, default: false },
})

const router = useRouter()
const leagues = ref([])
const isInternational = computed(() => props.international)

const fetchLeagues = async () => {
  try {
    const response = await FootballService.getLeaguesListAll()
    leagues.value = response.data.response || []
  } catch (error) {
    console.error('Error fetching leagues:', error)
  }
}

const filteredLeagues = computed(() => {
  return leagues.value.filter(
    (l) => (isInternational.value ? l.country.name === 'World' : l.country.name !== 'World'),
    console.log(leagues.value),
  )
})

const goToLeague = (league) => {
  router.push(`/leagues/${league.league.id}`)
}

onMounted(fetchLeagues)
</script>

<template>
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4 text-center">
      {{ isInternational ? 'International Competitions' : 'Domestic Leagues' }}
    </h2>

    <div
      v-if="filteredLeagues.length"
      class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    >
      <div
        v-for="league in filteredLeagues"
        :key="league.league.id"
        @click="goToLeague(league)"
        class="cursor-pointer bg-gray-800 hover:bg-gray-700 transition p-4 rounded-2xl flex flex-col items-center text-center shadow-md"
      >
        <img :src="league.league.logo" :alt="league.league.name" class="w-16 h-16 mb-2" />
        <h3 class="text-lg font-semibold text-white">
          {{ league.league.name }}
        </h3>
        <p class="text-sm text-gray-400 flex items-center justify-center gap-2">
          <img
            v-if="league.country.flag"
            :src="league.country.flag"
            alt=""
            class="w-5 h-5 rounded-full"
          />
          <span>{{ league.country.name }}</span>
        </p>
      </div>
    </div>

    <p v-else class="text-gray-400 text-center">No leagues found.</p>
  </div>
</template>

<style scoped>
img {
  object-fit: contain;
}
</style>
