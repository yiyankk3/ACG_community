<!-- 首页(作品列表：（标签筛选 + 搜索）) -->
<template>
  <div class="page">
    <!-- 搜索框 -->
    <el-input class="search" v-model="SearchInput" placeholder="输入作品名" clearable />

    <!-- 标签栏 -->
    <div class="tags">
      <el-tag
        class="tagitem"
        v-for="tag of TagList"
        :key="tag"
        @click="SelectTag(tag)"
        :type="TargetTag === tag ? 'info' : 'primary'"
        :style="{
          color:
            TargetTag === tag ? 'var(--el-color-info-dark-2)' : 'var(--el-color-primary-dark-2)',
        }"
      >
        #{{ tag }}
      </el-tag>
    </div>

    <!-- 作品列表 -->
    <div class="grid">
      <a v-if="TargetAnimeList.length === 0" class="empty">没有目标内容</a>
      <!-- 父传子props -->
      <AnimeCard v-else v-for="anime of TargetAnimeList" :key="anime.id" :anime="anime" />
    </div>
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

// 搜索内容
const SearchInput = ref('')

const SelectTag = (tag: string) => {
  TargetTag.value = tag
}

// 过滤tag筛选/搜索结果
const TargetAnimeList = computed(() => {
  let list = AnimeList

  // 1.tag筛选
  if (TargetTag.value && TargetTag.value !== '全部') {
    list = AnimeList.filter((a) => a.tags.includes(TargetTag.value)) //选中tag，过滤目标数据
  }
  // 2.搜索筛选
  if (SearchInput.value) {
    list = AnimeList.filter((a) => a.title.includes(SearchInput.value))
  }
  return list
})
</script>

<style scoped>
/* AnimeCard显示 */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /*自动计算列数*/
  gap: 10px;
  padding: 20px;
}

/* tag区域 */
.tags {
  display: flex;
  flex-wrap: wrap;
  padding: 10px;
  gap: 10px;
}
</style>
