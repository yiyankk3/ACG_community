<!-- 我的追番 + 我的收藏（需登录） -->
<template>
  <div class="page">
    <div class="follow">
      <h2 class="followInfo">myFollow</h2>
      <div class="myFollow">
        <h2 v-if="targetAnime.length === 0">没有目标内容</h2>
        <AnimeCard v-else v-for="anime of targetAnime" :key="anime.id" :anime="anime" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useInteractionStore } from '@/stores/interaction'
import { computed } from 'vue'

import AnimeCard from '@/components/AnimeCard.vue'
import AnimeList from '@/mock/anime.json'

const interactionStore = useInteractionStore()

// follow的作品列表展示：复用AnimeCard
const targetAnime = computed(() => {
  return AnimeList.filter((a) => interactionStore.followId.includes(a.id))
})
</script>

<style scoped>
.base {
  position: fixed;
  top: 20px;
  right: 20px;
}
.followInfo {
  font-size: 15px;
  font-weight: 500;
  width: 10%;
  padding: 5px;
  color: #fff;
  border-radius: 8px;
  background: var(--el-color-info-light-3);
}
.myFollow {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /*自动计算列数*/
  gap: 10px;
  padding: 20px;
}
</style>
