import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/analysis-a',
    component: () => import('../views/AnalysisA.vue')
  },
  {
    path: '/analysis-b',
    component: () => import('../views/AnalysisB.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router