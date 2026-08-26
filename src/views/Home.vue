<!-- 首页(番剧列表：（标签筛选 + 搜索）) -->
<template>
  <div class="grid">
    <!-- 父传子props -->
    <AnimeCard v-for="anime of AnimeList" :key="anime.id" :anime="anime" />
  </div>
</template>

<script setup lang="ts">
import AnimeCard from '@/components/AnimeCard.vue'
import AnimeList from '@/mock/anime.json'
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /*自动计算列数*/
  gap: 10px;
  padding: 20px;
}
</style>
