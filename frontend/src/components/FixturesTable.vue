<script setup>
import { ref, computed } from 'vue'
import Button from 'primevue/button'
import Badge from 'primevue/badge'

const filters = [
  { label: 'Top Matches', value: 'top' },
  { label: 'Live Now', value: 'live' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Finished', value: 'finished' },
  { label: 'Cancelled', value: 'cancelled' },
]

const selectedFilter = ref('top')

// Mock Data
const matches = ref([
  {
    id: 1,
    league: 'Premier League',
    home: { name: 'Liverpool', score: 2, redCards: 1 },
    away: { name: 'Chelsea', score: 1, redCards: 4 },
    status: 'LIVE',
    minute: 67,
    previousScore: { label: 'HT', text: '1-1' },
  },
  {
    id: 2,
    league: 'La Liga',
    home: { name: 'Barcelona', score: 3, redCards: 0 },
    away: { name: 'Atletico Madrid', score: 2, redCards: 0 },
    status: 'AET',
    previousScore: { label: 'FT', text: '2-2' },
  },
  {
    id: 3,
    league: 'Serie A',
    home: { name: 'Juventus', score: 2, redCards: 0 },
    away: { name: 'Inter Milan', score: 2, redCards: 0 },
    status: 'PEN',
    previousScore: { label: 'AET', text: '2-2' },
  },
  {
    id: 4,
    league: 'Bundesliga',
    home: { name: 'Bayern Munich', score: 2, redCards: 0 },
    away: { name: 'Dortmund', score: 2, redCards: 0 },
    status: 'FT',
    previousScore: { label: 'HT', text: '1-0' },
  },
  {
    id: 5,
    league: 'Ligue 1',
    home: { name: 'PSG', score: 0, redCards: 0 },
    away: { name: 'Marseille', score: 0, redCards: 0 },
    status: 'HT',
    previousScore: { label: 'Before HT', text: '0-0' },
  },
  {
    id: 6,
    league: 'Eredivisie',
    home: { name: 'Ajax', score: 0, redCards: 0 },
    away: { name: 'PSV', score: 0, redCards: 0 },
    status: 'SCHEDULED',
    time: '18:30',
  },
  {
    id: 7,
    league: 'Championship',
    home: { name: 'Leeds United', score: 0, redCards: 0 },
    away: { name: 'Derby County', score: 0, redCards: 0 },
    status: 'CANC',
  },
  {
    id: 8,
    league: 'Serie B',
    home: { name: 'Parma', score: 1, redCards: 0 },
    away: { name: 'Palermo', score: 1, redCards: 0 },
    status: 'ABN',
  },
])

// Filtered + Sorted matches by league
const filteredMatches = computed(() => {
  let filtered = matches.value

  switch (selectedFilter.value) {
    case 'live':
      filtered = filtered.filter((m) => ['LIVE', 'AET', 'PEN', 'HT'].includes(m.status))
      break
    case 'scheduled':
      filtered = filtered.filter((m) => m.status === 'SCHEDULED')
      break
    case 'finished':
      filtered = filtered.filter((m) => ['FT', 'AET', 'PEN'].includes(m.status))
      break
    case 'cancelled':
      filtered = filtered.filter((m) => ['CANC', 'ABN'].includes(m.status))
      break
  }

  // Sort priority: LIVE → AET → PEN → HT → SCHEDULED → FT → ABN → CANC
  const order = ['LIVE', 'AET', 'PEN', 'HT', 'SCHEDULED', 'FT', 'ABN', 'CANC']
  filtered.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status))

  // Group by league
  const grouped = {}
  for (const match of filtered) {
    if (!grouped[match.league]) grouped[match.league] = []
    grouped[match.league].push(match)
  }
  return grouped
})
</script>

<template>
  <div class="p-6 space-y-6">
    <!-- Filter Buttons -->
    <div class="flex gap-3 flex-wrap justify-between items-center">
      <div class="flex gap-2">
        <Button
          v-for="filter in filters"
          :key="filter.value"
          :label="filter.label"
          :class="selectedFilter === filter.value ? 'p-button-success' : 'p-button-outlined'"
          @click="selectedFilter = filter.value"
        />
      </div>
    </div>

    <!-- Matches List -->
    <div v-for="(matches, league) in filteredMatches" :key="league" class="space-y-3">
      <h2 class="font-bold text-lg text-primary-700 flex items-center gap-2">
        <i class="pi pi-trophy text-yellow-500"></i> {{ league }}
      </h2>

      <div
        v-for="match in matches"
        :key="match.id"
        class="flex items-center justify-between bg-background-100 rounded-xl p-4 shadow-sm border border-background-300"
      >
        <!-- Left side: Teams -->
        <div class="flex flex-col gap-1 w-1/2">
          <div class="flex items-center justify-between font-medium">
            <span>{{ match.home.name }}</span>
            <div class="flex items-center gap-1">
              <span
                v-for="n in match.home.redCards"
                :key="n"
                class="pi pi-times-circle text-red-500 text-xs"
              ></span>
            </div>
          </div>

          <div class="flex items-center justify-between font-medium">
            <span>{{ match.away.name }}</span>
            <div class="flex items-center gap-1">
              <span
                v-for="n in match.away.redCards"
                :key="n"
                class="pi pi-times-circle text-red-500 text-xs"
              ></span>
            </div>
          </div>
        </div>

        <!-- Middle: Score + Status -->
        <div class="flex flex-col items-center text-center w-1/3">
          <div class="text-xl font-bold">{{ match.home.score }} - {{ match.away.score }}</div>
          <div class="text-xs text-gray-500 mt-1">
            <span v-if="match.previousScore">
              {{ match.previousScore.label }}: {{ match.previousScore.text }}
            </span>
          </div>
        </div>

        <!-- Right side: Match time or badge -->
        <div class="flex items-center justify-end gap-2 w-1/6">
          <!-- LIVE Indicator -->
          <div v-if="match.status === 'LIVE'" class="flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span class="text-xs text-green-500 font-bold">{{ match.minute }}'</span>
          </div>

          <!-- HT -->
          <Badge
            v-else-if="match.status === 'HT'"
            value="HT"
            class="bg-yellow-400 text-black font-bold"
          />

          <!-- FT -->
          <Badge
            v-else-if="match.status === 'FT'"
            value="FT"
            class="bg-gray-400 text-white font-bold"
          />

          <!-- AET -->
          <Badge
            v-else-if="match.status === 'AET'"
            value="AET"
            class="bg-purple-600 text-white font-bold"
          />

          <!-- PEN -->
          <Badge
            v-else-if="match.status === 'PEN'"
            value="PEN"
            class="bg-blue-600 text-white font-bold"
          />

          <!-- ABN -->
          <Badge
            v-else-if="match.status === 'ABN'"
            value="ABN"
            class="bg-red-700 text-white font-bold"
          />

          <!-- Cancelled -->
          <span v-else-if="match.status === 'CANC'" class="line-through text-gray-500"
            >Cancelled</span
          >

          <!-- Scheduled -->
          <span v-else class="text-sm text-gray-700">{{ match.time }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
.animate-pulse {
  animation: pulse 1s infinite;
}
</style>
