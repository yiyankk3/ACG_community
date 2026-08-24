import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue'),
  },
  {
    path: '/anime/:id',
    name: 'anime',
    component: () => import('../views/AnimalDetail.vue'),
  },
  {
    path: '/post/:id',
    name: 'post',
    component: () => import('../views/PostDetail.vue'),
  },
  {
    path: '/publish',
    name: 'publish',
    component: () => import('../views/Publish.vue'),
  },
  {
    path: '/spot',
    name: 'spot',
    component: () => import('../views/SpotDetail.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
