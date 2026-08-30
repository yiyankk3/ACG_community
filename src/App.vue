<template>
  <NavBar></NavBar>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useLikeStore } from '@/stores/like'

const userStore = useUserStore()
const likeStore = useLikeStore()

onMounted(() => {
  if (userStore.token) {
    likeStore.loadLike() // 刷新页面时，如果已登录就重新加载点赞状态
  }
})
</script>

<style scoped></style>
