<template>
  <div class="card">
    <div class="cover">
      <img class="image" v-lazy="spot.image" :alt="spot.name" />
    </div>
    <div class="info">
      <h3 class="aname">{{ animeName }}</h3>
      <h2 class="name">{{ spot.name }}</h2>
      <p class="desc">{{ spot.desc }}</p>
      <div class="like-box">
        <img class="good" :src="isCollected ? star : unstar" @click="switchGood" alt="收藏" />
        <span class="likes">{{ spot.collected }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Spot } from '@/types/index'
import { computed } from 'vue'
import { useInteractionStore } from '@/stores/interaction'
import { useAnimeStore } from '@/stores/anime'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

import star from '@/icon/star.png'
import unstar from '@/icon/unstar.png'

const interactionStore = useInteractionStore()
const animeStore = useAnimeStore()
const userStore = useUserStore()
const router = useRouter()

const props = defineProps<{ spot: Spot }>()
const animeName = computed(() => animeStore.getById(props.spot.animeId)?.title ?? '未知')

const isCollected = computed(() => interactionStore.collectedSpotIds.includes(props.spot.id))
const switchGood = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }
  try {
    const result = isCollected.value
      ? await interactionStore.uncollectSpot(props.spot.id)
      : await interactionStore.collectSpot(props.spot.id)
    props.spot.collected = result.count
  } catch {}
}
</script>

<style scoped>
/* 地点卡片 */
.card {
  display: flex;
  height: 200px;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  gap: 20px;
  margin: 0 20px;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
}
.cover {
  width: 280px;
  height: 200px;
  overflow: hidden;
}

/* 封面 */
.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.image:hover {
  transform: scale(1.05);
}

/* 地点详情 */
.info {
  flex: 1;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  position: relative;
}

/* 作品关联名 */
.aname {
  display: inline-block;
  align-self: flex-start;
  margin: 0 0 6px 0;
  font-size: 13px;
  color: #fff;
  background: var(--el-color-info);
  border-radius: 8px;
  font-weight: 500;
  padding: 5px;
}

/* 地点名 */
.name {
  margin: 0 0 10px 0;
  font-size: 20px;
  font-weight: 700;
  color: #333;
}

/* 描述 */
.desc {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
