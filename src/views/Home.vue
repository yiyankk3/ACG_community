<!-- 首页(作品列表：（标签筛选 + 搜索）) -->
<template>
  <!-- 标签栏 -->
  <div class="tags">
    <el-tag
      class="tagitem"
      v-for="tag of TagList"
      :key="tag"
      @click="SelectTag(tag)"
      :type="TargetTag === tag ? 'info' : 'primary'"
    >
      {{ tag }}
    </el-tag>
  </div>

  <!-- 作品列表 -->
  <div class="grid">
    <!-- 父传子props -->
    <AnimeCard v-for="anime of TargetAnimeList" :key="anime.id" :anime="anime" />
  </div>
</template>

<script setup lang="ts">
import AnimeCard from '@/components/AnimeCard.vue'
import AnimeList from '@/mock/anime.json'
import { ref, computed } from 'vue'

// 去重后的所有tag
const TagList = ['全部', ...new Set(AnimeList.flatMap((a) => a.tags))]

// 被选中的tag
const TargetTag = ref('全部')

const SelectTag = (tag: string) => {
  TargetTag.value = tag
}

// 过滤tag筛选结果
const TargetAnimeList = computed(() => {
  if (!TargetTag.value || TargetTag.value === '全部') return AnimeList
  return AnimeList.filter((a) => a.tags.includes(TargetTag.value)) //选中tag，过滤目标数据
})
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /*自动计算列数*/
  gap: 10px;
  padding: 20px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  padding: 10px;
  gap: 10px;
}
</style>
