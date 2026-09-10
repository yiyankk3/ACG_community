<template>
  <NavBar></NavBar>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction.ts'
import { usePostStore } from '@/stores/post.ts'

const userStore = useUserStore()
const interactionStore = useInteractionStore()
const postStore = usePostStore()

onMounted(() => {
  // 刷新页面时，如果已登录就重新加载点赞/发帖/评论状态
  if (userStore.token) {
    interactionStore.loadAll()
    postStore.loadAll()
  }
})
</script>

<style scoped></style>
