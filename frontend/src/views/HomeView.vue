<script setup>
// import MatchWidgets from '../components/MatchWidgets.vue'
import LeagueTable from '../components/LeagueTable.vue'
import TopTable from '@/components/TopTable.vue'
import FixturesTable from '@/components/FixturesTable.vue'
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
      <TopTable />
    </div>

    <!-- Right section -->
    <div class="order-3 md:order-3">
      <LeagueTable />
    </div>
  </div>
</template>

<style scoped>
/* Optional: give sections full height of viewport if desired */
html,
body,
.main-grid {
  height: 100%;
}
</style>
