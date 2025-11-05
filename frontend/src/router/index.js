import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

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
      path: '/all-leagues',
      name: 'Leagues',
      component: () => import('../views/LeagueView.vue'),
      meta: { title: 'Leagues | FOTSCORE' },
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

// 🧠 Update document title on route change
router.afterEach((to) => {
  const defaultTitle = 'FOTSCORE'
  document.title = to.meta.title || defaultTitle
})

export default router
