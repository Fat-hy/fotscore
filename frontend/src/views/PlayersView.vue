<script setup>
import StatsWidget from '@/components/StatsWidget.vue'

// Premier League sample data
const topLeagues = [
  {
    name: 'Premier League',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg',
  },
]

const topScoringTeams = [
  { name: 'Manchester City', value: 85 },
  { name: 'Liverpool', value: 78 },
  { name: 'Arsenal', value: 70 },
]

const yellowCardsTeams = [
  { name: 'Manchester United', value: 12 },
  { name: 'Everton', value: 10 },
]

const redCardsTeams = [
  { name: 'Leeds United', value: 3 },
  { name: 'Southampton', value: 2 },
]

const distanceCoveredTeams = [
  { name: 'Tottenham', value: '104 km' },
  { name: 'Chelsea', value: '102 km' },
]

const mostWinsTeams = [
  { name: 'Manchester City', value: 26 },
  { name: 'Liverpool', value: 24 },
]

const mostLossesTeams = [
  { name: 'Leeds United', value: 18 },
  { name: 'Southampton', value: 17 },
]

const xgTeams = [
  { name: 'Manchester City', value: 2.1 },
  { name: 'Liverpool', value: 1.9 },
]

const setPieceGoalsTeams = [
  { name: 'Arsenal', value: 10, extra: '4 Pens, 3 Free-Kicks, 3 Corners' },
  { name: 'Manchester United', value: 9, extra: '3 Pens, 3 Free-Kicks, 3 Corners' },
]

function goToTeam(team) {
  console.log('Clicked team:', team.name)
  // e.g., router.push(`/team/${team.name}`)
}
</script>

<template>
  <div class="flex gap-6">
    <!-- Main league content -->
    <div class="flex-1">
      <h1 class="text-2xl font-bold mb-4">Premier League 2025/2026</h1>
      <p>League overview, standings, match results, etc. (main content here)</p>
    </div>

    <!-- Sidebar stats -->
    <div class="w-80 space-y-4">
      <StatsWidget title="Top League" :items="topLeagues" @select="goToTeam" />
      <StatsWidget
        title="High Scoring Teams"
        :items="topScoringTeams"
        stat-label="Goals"
        @select="goToTeam"
      />
      <StatsWidget
        title="Most Yellow Cards"
        :items="yellowCardsTeams"
        stat-label="Yellows"
        @select="goToTeam"
      />
      <StatsWidget
        title="Most Red Cards"
        :items="redCardsTeams"
        stat-label="Reds"
        @select="goToTeam"
      />
      <StatsWidget
        title="Distance Covered"
        :items="distanceCoveredTeams"
        stat-label="Distance"
        @select="goToTeam"
      />
      <StatsWidget title="Most Wins" :items="mostWinsTeams" stat-label="Wins" @select="goToTeam" />
      <StatsWidget
        title="Most Losses"
        :items="mostLossesTeams"
        stat-label="Losses"
        @select="goToTeam"
      />
      <StatsWidget
        title="Expected Goals (xG)"
        :items="xgTeams"
        stat-label="xG"
        @select="goToTeam"
      />
      <StatsWidget
        title="Set-Piece Goals"
        :items="setPieceGoalsTeams"
        stat-label="Goals"
        :show-extra="true"
        @select="goToTeam"
      />
    </div>
  </div>
</template>
