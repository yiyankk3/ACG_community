<!-- 取景地列表（筛选 + 收藏）-->
<template>
  <div class="page">
    <el-input v-model="input" placeholder="想去圣地巡礼哪部作品呢..." clearable />
    <div class="card">
      <a class="empty" v-if="targetSpot.length === 0">没有目标内容</a>
      <SpotCard v-else v-for="spot of targetSpot" :key="spot.id" :spot="spot" />
    </div>
  </div>
</template>

<script setup lang="ts">
import SpotList from '@/mock/spots.json'
import SpotCard from '@/components/SpotCard.vue'
import AnimeList from '@/mock/anime.json'

import { ref, computed } from 'vue'
const input = ref('')
const targetSpot = computed(() => {
  const query = input.value.trim()
  if (!query) return SpotList //没有查询默认显示所有数据

  const anime = computed(() => AnimeList.find((a) => a.title.includes(input.value)))
  if (!anime) return []
  return SpotList.filter((a) => a.animeId === anime.value?.id)
})
</script>

<style scoped>
.card {
  margin-top: 20px;
}
</style>
