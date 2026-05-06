import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/table',
      name: 'Table',
      component: () => import('@/views/table.vue'),
    },
  ],
})

export default router
