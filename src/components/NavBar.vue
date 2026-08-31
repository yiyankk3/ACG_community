<!-- Logo + 首页/发布 + 用户区 -->
<template>
  <header>
    <el-menu mode="horizontal" class="nav" router>
      <el-menu-item index="/">首页</el-menu-item>
      <el-menu-item index="/publish">发帖</el-menu-item>
      <el-menu-item index="/spot">圣地巡礼</el-menu-item>
      <el-menu-item v-if="!userStore.token" index="/login">登录</el-menu-item>
      <el-menu-item v-else index="/profile">{{ userStore.username }}</el-menu-item>
      <el-menu-item v-if="userStore.username" class="out">
        <el-button type="primary" @click="LogOut">退出登录</el-button>
      </el-menu-item>
    </el-menu>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const interactionStore = useInteractionStore()
const router = useRouter()

const LogOut = () => {
  userStore.RemoveToken()
  interactionStore.loadAll() //加载当前用户点赞状态
  router.push('/')
}
</script>

<style scoped></style>
