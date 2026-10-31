<!-- 取景地列表（筛选 + 收藏）-->
<template>
  <div class="page">
    <el-input v-model="input" placeholder="想去圣地巡礼哪部作品呢..." clearable />
    <div class="card">
      <a v-if="loading" class="empty">加载中...</a>
      <a class="empty" v-else-if="targetSpot.length === 0">没有目标内容</a>
      <VirtualList v-else :list="targetSpot" :itemHeight="200" :containerHeight="600">
        <template #default="{ item }">
          <SpotCard :spot="item" />
        </template>
      </VirtualList>
    </div>
  </div>
</template>

<script setup lang="ts">
import SpotCard from '@/components/SpotCard.vue'
import AnimeList from '@/mock/anime.json'
import VirtualList from '@/components/VirtualList.vue'
import { useSpotStore } from '@/stores/spot'
import { useAnimeStore } from '@/stores/anime'
import { ref, computed, onMounted } from 'vue'
const input = ref('')
const loading = ref(true)
const animeStore = useAnimeStore()
const spotStore = useSpotStore()

onMounted(async () => {
  try {
    await Promise.all([animeStore.ensureLoaded(), spotStore.ensureLoaded()])
  } finally {
    loading.value = false
  }
})

const targetSpot = computed(() => {
  const query = input.value.trim()
  if (!query) return spotStore.spotList //没有查询默认显示所有数据

  const anime = AnimeList.find((a) => a.title.includes(query))
  if (!anime) return []
  return spotStore.spotList.filter((a) => a.animeId === anime.id)
})
</script>

<style scoped>
.card {
  margin-top: 20px;
}
</style>
