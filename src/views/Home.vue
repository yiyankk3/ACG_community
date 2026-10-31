<!-- 首页(作品列表：（标签筛选 + 搜索）) -->
<template>
  <div class="page">
    <!-- 搜索框 -->
    <el-input class="search" v-model="searchInput" placeholder="输入作品名" clearable />

    <!-- 标签栏 -->
    <div class="tags">
      <el-tag
        class="tagitem"
        v-for="tag of tagList"
        :key="tag"
        @click="selectTag(tag)"
        :type="targetTag === tag ? 'info' : 'primary'"
        :style="{
          color:
            targetTag === tag ? 'var(--el-color-info-dark-2)' : 'var(--el-color-primary-dark-2)',
        }"
      >
        #{{ tag }}
      </el-tag>
    </div>

    <!-- 作品列表 -->
    <div class="grid">
      <a v-if="loading" class="empty">加载中...</a>
      <a v-else-if="targetAnimeList.length === 0" class="empty">没有目标内容</a>
      <!-- 父传子props -->
      <AnimeCard v-else v-for="anime of targetAnimeList" :key="anime.id" :anime="anime" />
    </div>
  </div>
</template>

<script setup lang="ts">
import AnimeCard from '@/components/AnimeCard.vue'
import { useAnimeStore } from '@/stores/anime'
import { ref, computed, onMounted } from 'vue'

const animeStore = useAnimeStore()
const loading = ref(true)
onMounted(async () => {
  try {
    await animeStore.ensureLoaded()
  } finally {
    loading.value = false
  }
})

// 去重后的所有tag
const tagList = computed(() => ['全部', ...new Set(animeStore.animeList.flatMap((a) => a.tags))])

// 被选中的tag
const targetTag = ref('全部')

// 搜索内容
const searchInput = ref('')

const selectTag = (tag: string) => {
  targetTag.value = tag
}

// 过滤tag筛选/搜索结果
const targetAnimeList = computed(() => {
  let list = animeStore.animeList

  // 1.tag筛选
  if (targetTag.value && targetTag.value !== '全部') {
    list = animeStore.animeList.filter((a) => a.tags.includes(targetTag.value)) //选中tag，过滤目标数据
  }
  // 2.搜索筛选
  if (searchInput.value) {
    list = list.filter((a) => a.title.includes(searchInput.value))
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
