<script setup>
import Card from 'primevue/card'

const leagues = [
  {
    name: 'Premier League',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/f2/Premier_League_Logo.svg',
  },
  {
    name: 'UEFA Champions League',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/UEFA_Champions_League_logo_no_text_great.svg/640px-UEFA_Champions_League_logo_no_text_great.svg.png',
  },
  {
    name: 'UEFA Europa League',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/UEFA_Europa_League_logo_%282024_version%29.svg/640px-UEFA_Europa_League_logo_%282024_version%29.svg.png',
  },
  {
    name: 'La Liga',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/LL_SIMBOLO_LALIGA.png/640px-LL_SIMBOLO_LALIGA.png',
  },
  {
    name: 'Serie A',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Serie_A.svg/640px-Serie_A.svg.png',
  },
  {
    name: 'Bundesliga',
    logo: 'https://upload.wikimedia.org/wikipedia/en/d/df/Bundesliga_logo_%282017%29.svg',
  },
  {
    name: 'Ligue 1',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Logo_Ligue_1_McDonald%27s_2024.svg/640px-Logo_Ligue_1_McDonald%27s_2024.svg.png',
  },
  {
    name: 'Saudi Pro League',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Saudi_Pro_League_Logo.svg/640px-Saudi_Pro_League_Logo.svg.png',
  },
  {
    name: 'MLS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Major_League_Soccer_Crest_Logo_Black_Transparent_2024.svg/640px-Major_League_Soccer_Crest_Logo_Black_Transparent_2024.svg.png',
  },
  {
    name: 'CAF Champions League',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Coppa_Africa.svg/640px-Coppa_Africa.svg.png',
  },
]
</script>

<template>
  <Card
    class="w-full max-w-md mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-md transition-colors duration-300 overflow-hidden"
  >
    <!-- Header -->
    <template #header>
      <div class="bg-gray-100 dark:bg-gray-800 p-4 text-center">
        <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100">Top Leagues</h2>
      </div>
    </template>

    <!-- Content -->
    <template #content>
      <ul class="flex flex-col gap-3 mt-2">
        <li
          v-for="league in leagues"
          :key="league.name"
          class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <!-- Circle wrapper -->
          <div
            class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 p-2"
          >
            <img
              :src="league.logo"
              :alt="league.name"
              class="w-full h-full object-contain rounded-full"
            />
          </div>

          <span class="text-gray-900 dark:text-gray-100 font-medium">{{ league.name }}</span>
        </li>
      </ul>
    </template>

    <!-- Footer -->
    <template #footer>
      <div class="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">2025/2026</div>
    </template>
  </Card>
</template>
