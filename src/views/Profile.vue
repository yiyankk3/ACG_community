<!-- 我的追番 + 我的收藏（需登录） -->
<template>
  <div class="page">
    <div class="base">
      <h2>个人主页</h2>
      <h3>用户名：{{ userStore.username }}</h3>
      <el-button type="primary" @click="LogOut">退出登录</el-button>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const LogOut = () => {
  userStore.RemoveToken()
  router.push('/')
}
</script>

<style scoped></style>
