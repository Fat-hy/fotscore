<script setup>
import { ref, onMounted, watch } from 'vue'
import { FootballService } from '@/services/footballService.js'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

// Props: "type" can be "Domestic" or "International"
const props = defineProps({
  type: {
    type: String,
    default: 'Domestic',
  },
})

const leagues = ref([])
const expandedRowGroups = ref([])
const loading = ref(true)
const error = ref(null)

const loadLeagues = async () => {
  loading.value = true
  error.value = null
  leagues.value = []

  try {
    const res =
      props.type === 'Domestic'
        ? await FootballService.getLeaguesListAllWithCountries()
        : await FootballService.getLeaguesListAll()

    if (props.type === 'Domestic') {
      // Expected: { response: { leagues: [ { ccode, name, leagues: [...] } ] } }
      leagues.value = res.response.leagues.flatMap((country) =>
        (country.leagues || []).map((league) => ({
          groupName: country.name,
          code: country.ccode,
          id: league.id,
          name: league.name,
          logo: league.logo,
        })),
      )
    } else {
      // Expected: { response: { competitions: [ { id, name, type, logo } ] } }
      leagues.value = res.response.league.map((comp) => ({
        groupName: 'International Competitions',
        code: 'INTL',
        id: comp.id,
        name: comp.name,
        logo: comp.logo,
      }))
    }
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(loadLeagues)
watch(() => props.type, loadLeagues)
</script>

<template>
  <div class="card p-4">
    <h2 class="text-2xl font-semibold mb-4">
      {{ props.type === 'Domestic' ? 'Leagues Grouped by Country' : 'International Competitions' }}
    </h2>

    <div v-if="loading" class="text-gray-500">
      Loading {{ props.type.toLowerCase() }} leagues...
    </div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>

    <DataTable
      v-else
      v-model:expandedRowGroups="expandedRowGroups"
      :value="leagues"
      tableStyle="min-width: 60rem"
      expandableRowGroups
      rowGroupMode="subheader"
      groupRowsBy="groupName"
      sortMode="single"
      sortField="groupName"
      :sortOrder="1"
      dataKey="id"
      responsiveLayout="scroll"
      class="shadow rounded-lg overflow-hidden"
    >
      <!-- Group Header -->
      <template #groupheader="slotProps">
        <div class="flex items-center gap-2">
          <span class="font-bold">{{ slotProps.data.groupName }}</span>
          <small v-if="props.type === 'Domestic'" class="text-gray-400 uppercase ml-1">
            ({{ slotProps.data.code }})
          </small>
        </div>
      </template>

      <!-- Table Columns -->
      <Column field="name" header="League" style="width: 40%">
        <template #body="slotProps">
          <div class="flex items-center gap-2">
            <img
              :src="slotProps.data.logo"
              alt="league logo"
              class="w-6 h-6 rounded-full border"
              @error="(e) => (e.target.style.display = 'none')"
            />
            <span>{{ slotProps.data.name }}</span>
          </div>
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<style scoped>
@media (max-width: 768px) {
  .card {
    padding: 1rem;
  }
  h2 {
    font-size: 1.25rem;
  }
}
</style>
