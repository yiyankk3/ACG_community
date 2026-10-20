<template>
  <NavBar></NavBar>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction.ts'

const userStore = useUserStore()
const interactionStore = useInteractionStore()

onMounted(() => {
  // 刷新页面时，如果已登录就重新加载点赞
  if (userStore.token) {
    interactionStore.loadAll()
  }
})
</script>

<style scoped></style>
