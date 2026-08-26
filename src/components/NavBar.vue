<!-- Logo + 首页/发布 + 用户区 -->
<template>
  <header>
    <el-menu mode="horizontal" class="nav" router>
      <el-menu-item index="/">首页</el-menu-item>
      <el-menu-item index="/publish">讨论</el-menu-item>
      <el-menu-item index="/spot">圣地巡礼</el-menu-item>
      <el-menu-item v-if="!userStore.token" index="/login">登录</el-menu-item>
      <el-menu-item v-else index="/profile">{{ userStore.username }}</el-menu-item>
    </el-menu>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
</script>

<style scoped>
.nav:deep(.el-menu-item:hover) {
  background: #999;
}
</style>
