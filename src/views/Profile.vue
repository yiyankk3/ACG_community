<!-- 我的追番 + 我的收藏（需登录） -->
<template>
  <div class="page">
    <div class="follow">
      <h2 class="followInfo">myFollow</h2>
      <div class="myFollow">
        <a class="empty" v-if="targetAnime.length === 0">没有目标内容</a>
        <AnimeCard v-else v-for="anime of targetAnime" :key="anime.id" :anime="anime" />
      </div>
    </div>
    <div class="collect">
      <h2 class="collectInfo">myCollect</h2>
    </div>
    <div class="myCollect">
      <span class="empty" v-if="targetSpot.length === 0">没有目标内容</span>
      <SpotCard v-else v-for="spot of targetSpot" :key="spot.id" :spot="spot" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useInteractionStore } from '@/stores/interaction'
import { useAnimeStore } from '@/stores/anime'
import { useSpotStore } from '@/stores/spot'
import { computed, onMounted } from 'vue'
import AnimeCard from '@/components/AnimeCard.vue'
import SpotCard from '@/components/SpotCard.vue'

const interactionStore = useInteractionStore()
const animeStore = useAnimeStore()
const spotStore = useSpotStore()

// follow的作品列表展示：复用AnimeCard
const targetAnime = computed(() => {
  return animeStore.animeList.filter((a) => interactionStore.followedAnimeIds.includes(a.id))
})
// collect的地点列表展示：复用SpotCard
const targetSpot = computed(() => {
  return spotStore.spotList.filter((a) => interactionStore.collectedSpotIds.includes(a.id))
})
onMounted(() => {
  interactionStore.loadCollections()
  interactionStore.loadFollows()
  animeStore.ensureLoaded().catch(() => {})
  spotStore.ensureLoaded().catch(() => {})
})
</script>

<style scoped>
/* 提示信息 */
.followInfo,
.collectInfo {
  display: inline-block;
  font-size: 15px;
  font-weight: 500;
  padding: 5px 12px;
  color: #fff;
  border-radius: 8px;
  background: var(--el-color-primary-light-3);
  margin: 0%;
}

/* 关注作品区 */
.myFollow {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /*自动计算列数*/
  gap: 10px;
  padding: 20px;
}

/* 收藏地址区域、 */
.myCollect {
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 8px;
}
</style>
