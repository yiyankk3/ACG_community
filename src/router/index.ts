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
    meta: { requiresAuth: true }, // 自定义元数据标记需要登录
  },
  {
    path: '/anime/:id',
    name: 'anime',
    component: () => import('../views/AnimeDetail.vue'),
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
    meta: { requiresAuth: true },
  },
  {
    path: '/spot',
    name: 'spot',
    component: () => import('../views/SpotDetail.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('../views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

//路由守卫
router.beforeEach((to, from) => {
  const isLoggedIn = localStorage.getItem('token')

  //未登录要去需要权限的界面（个人主页+发帖界面）,重定位登录界面
  if (!isLoggedIn && to.meta.requiresAuth) {
    return { name: 'login' }
  }
})
export default router
