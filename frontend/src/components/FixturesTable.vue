<template>
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4">Fixtures for {{ formattedDate }}</h2>

    <DataTable
      :value="fixtures"
      :loading="loading"
      dataKey="fixture.id"
      responsiveLayout="scroll"
      paginator
      :rows="10"
    >
      <template #header>
        <div class="flex flex-wrap gap-2 items-center justify-between">
          <div class="text-lg font-semibold">Today's Matches</div>
          <Dropdown
            v-model="selectedLeague"
            :options="leagueOptions"
            optionLabel="name"
            placeholder="Filter by League"
            class="w-64"
          />
        </div>
      </template>

      <Column field="league.name" header="League">
        <template #body="{ data }">
          <div class="flex items-center gap-2">
            <img :src="data.league.logo" alt="league logo" width="24" height="24" />
            <span>{{ data.league.name }}</span>
          </div>
        </template>
      </Column>

      <Column header="Home">
        <template #body="{ data }">
          <div class="flex items-center gap-2">
            <img :src="data.teams.home.logo" alt="home" width="30" height="30" />
            <span>{{ data.teams.home.name }}</span>
          </div>
        </template>
      </Column>

      <Column header="Score" body-class="text-center">
        <template #body="{ data }">
          <span v-if="data.goals.home !== null">
            {{ data.goals.home }} - {{ data.goals.away }}
          </span>
          <span v-else>-</span>
        </template>
      </Column>

      <Column header="Away">
        <template #body="{ data }">
          <div class="flex items-center gap-2 justify-end">
            <span>{{ data.teams.away.name }}</span>
            <img :src="data.teams.away.logo" alt="away" width="30" height="30" />
          </div>
        </template>
      </Column>

      <Column header="Status">
        <template #body="{ data }">
          <Tag
            :value="data.fixture.status.short"
            :severity="statusSeverity(data.fixture.status.short)"
          />
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Dropdown from 'primevue/dropdown'
import Tag from 'primevue/tag'

const fixtures = ref([])
const loading = ref(true)
const selectedLeague = ref(null)

const today = new Date().toISOString().split('T')[0]
const formattedDate = computed(() =>
  new Date(today).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
)

// Fetch fixtures
async function fetchFixtures() {
  loading.value = true
  try {
    const res = await fetch(`http://localhost:9100/api/fixtures?date=${today}`)
    const data = await res.json()
    fixtures.value = data.response
  } catch (err) {
    console.error('Error fetching fixtures:', err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchFixtures)

// Compute league filter options
const leagueOptions = computed(() => {
  const leagues = fixtures.value.map((f) => ({
    id: f.league.id,
    name: f.league.name,
  }))
  return [
    { id: null, name: 'All Leagues' },
    ...Array.from(new Map(leagues.map((l) => [l.id, l])).values()),
  ]
})

// Watch filter
watch(selectedLeague, (league) => {
  if (!league || !league.id) {
    fetchFixtures()
  } else {
    fixtures.value = fixtures.value.filter((f) => f.league.id === league.id)
  }
})

// Status color mapping
function statusSeverity(status) {
  switch (status) {
    case 'FT':
      return 'success'
    case 'NS':
      return 'info'
    case 'PST':
      return 'warn'
    case 'CANC':
      return 'danger'
    default:
      return 'secondary'
  }
}
</script>

<style scoped>
img {
  object-fit: contain;
}
</style>
