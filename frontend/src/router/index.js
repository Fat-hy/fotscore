import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { FootballService } from '@/services/footballService.js'
import { useGlobalLoader } from '@/composables/useGlobalLoader.js'

const { startLoading, stopLoading } = useGlobalLoader()

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Scores',
      component: HomeView,
      meta: { title: 'Scores | FOTSCORE' },
    },
    {
      path: '/leagues',
      name: 'Leagues',
      component: () => import('../views/LeagueView.vue'),
      meta: { title: 'All Leagues | FOTSCORE' },
    },
    {
      path: '/leagues/:leagueId',
      name: 'League Details',
      component: () => import('../views/LeagueDetailsView.vue'),
      meta: { title: 'League | FOTSCORE' },
    },
    {
      path: '/news',
      name: 'News',
      component: () => import('../views/NewsView.vue'),
      meta: { title: 'News | FOTSCORE' },
    },
    {
      path: '/transfers',
      name: 'Transfers',
      component: () => import('../views/TransfersView.vue'),
      meta: { title: 'Transfers | FOTSCORE' },
    },
    {
      path: '/players',
      name: 'Players',
      component: () => import('../views/PlayersView.vue'),
      meta: { title: 'Players | FOTSCORE' },
    },
    {
      path: '/support',
      name: 'Support',
      component: () => import('../views/SupportView.vue'),
      meta: { title: 'Support | FOTSCORE' },
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'About | FOTSCORE' },
    },
    // 404 fallback (must be last)
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
      props: (route) => ({ path: route.path }),
      meta: { title: '404 - Page Not Found | FOTSCORE' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  startLoading()
  next()
})

router.afterEach(async (to) => {
  const defaultTitle = 'FOTSCORE'

  try {
    if (to.name === 'League Details' && to.params.leagueId) {
      const leagueId = Number(to.params.leagueId)
      const { response } = await FootballService.getLeaguesListAll()
      const league = response.find((l) => l.league.id === leagueId)
      if (league) document.title = `${league.league.name} | ${defaultTitle}`
      else document.title = to.meta.title || defaultTitle
    } else {
      document.title = to.meta.title || defaultTitle
    }
  } catch (err) {
    console.error('Title fetch error:', err)
    document.title = to.meta.title || defaultTitle
  } finally {
    // Small delay to prevent flicker
    setTimeout(stopLoading, 300)
  }
})

export default router
