<!-- Logo + 首页/发布 + 用户区 -->
<template>
  <h2>导航栏目</h2>
  <nav>
    <RouterLink to="/">首页</RouterLink>
    <RouterLink to="/publish">发帖</RouterLink>
    <RouterLink to="/spot">圣地巡礼</RouterLink>
    <RouterLink v-if="!userStore.token" to="/login">登录</RouterLink>
    <RouterLink v-else to="/profile">{{ userStore.username }}</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
</script>

<style scoped></style>
