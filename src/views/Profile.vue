<!-- 我的追番 + 我的收藏（需登录） -->
<template>
  <div class="page">
    <nav class="navbar">
      <el-button @click="goTo('follow')" size="small">myFollow</el-button>
      <el-button @click="goTo('collect')" size="small">myCollect</el-button>
      <el-button @click="goTo('post')" size="small">myPost</el-button>
    </nav>
    <div id="follow" class="follow">
      <h2 class="followInfo">myFollow</h2>
      <div class="myFollow">
        <a class="empty" v-if="targetAnime.length === 0">没有目标内容</a>
        <AnimeCard v-else v-for="anime of targetAnime" :key="anime.id" :anime="anime" />
      </div>
    </div>
    <div id="collect" class="collect">
      <h2 class="collectInfo">myCollect</h2>
    </div>
    <div class="myCollect">
      <span class="empty" v-if="targetSpot.length === 0">没有目标内容</span>
      <SpotCard v-else v-for="spot of targetSpot" :key="spot.id" :spot="spot" />
    </div>
    <div id="post" class="post">
      <h2 class="postInfo">myPost</h2>
    </div>
    <div class="myPost">
      <span class="empty" v-if="postStore.myPostList.length === 0">没有目标内容</span>
      <PostCard v-else v-for="post of postStore.myPostList" :key="post.id" :post="post" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useInteractionStore } from '@/stores/interaction'
import { useAnimeStore } from '@/stores/anime'
import { useSpotStore } from '@/stores/spot'
import { usePostStore } from '@/stores/post'
import { computed, onMounted } from 'vue'
import AnimeCard from '@/components/AnimeCard.vue'
import SpotCard from '@/components/SpotCard.vue'
import PostCard from '@/components/PostCard.vue'
import { scrollIntoView } from 'element-plus/es/utils/index.mjs'

const interactionStore = useInteractionStore()
const animeStore = useAnimeStore()
const spotStore = useSpotStore()
const postStore = usePostStore()

onMounted(() => {
  interactionStore.loadCollections()
  interactionStore.loadFollows()
  animeStore.ensureLoaded().catch(() => {})
  spotStore.ensureLoaded().catch(() => {})
  postStore.getMyPosts().catch(() => {})
})

const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// follow的作品列表展示：复用AnimeCard
const targetAnime = computed(() => {
  return animeStore.animeList.filter((a) => interactionStore.followedAnimeIds.includes(a.id))
})
// collect的地点列表展示：复用SpotCard
const targetSpot = computed(() => {
  return spotStore.spotList.filter((a) => interactionStore.collectedSpotIds.includes(a.id))
})
</script>

<style scoped>
.page {
  /* 让开导航栏 */
  padding-right: 140px;
}
.navbar {
  display: flex;
  flex-direction: column;
  position: fixed; /*相对视图定位*/
  right: 24px;
}
.navbar:deep(.el-button) {
  width: 100px;
  margin-left: 0;
}
/* 窄屏处理 */
@media (max-width: 900px) {
  .navbar {
    display: none;
  }
  .page {
    padding-right: 20px;
  }
}
/* 提示信息 */
.followInfo,
.collectInfo,
.postInfo {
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

/* 帖子区域 */
.myPost {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
}
</style>
