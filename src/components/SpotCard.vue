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

// 收藏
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
  height: 160px;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  gap: 16px;
  margin: 0 20px 16px;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}
.cover {
  width: 200px;
  height: 160px;
  flex-shrink: 0;
  overflow: hidden;
}

/* 封面 */
.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.card:hover .image {
  transform: scale(1.05);
}

/* 地点详情 */
.info {
  flex: 1; /* 占满图片用掉的card剩余空间 */
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0; /* 最小宽度为0，防止内容超出（配合flex: 1） */
  position: relative; /* 相对定位-收藏键 */
}

/* 作品关联名 */
.aname {
  display: inline-block;
  /* flex子项默认align-self横向拉伸 */
  align-self: flex-start; /* 只覆盖aname内容大小 */
  margin: 0 0 4px 0;
  font-size: 12px;
  color: #fff;
  background: var(--el-color-info);
  border-radius: 6px;
  font-weight: 500;
  padding: 3px 8px;
}

/* 地点名 */
.name {
  margin: 0 0 6px 0;
  font-size: 17px;
  font-weight: 700;
  color: #333;
}

/* 描述 */
.desc {
  margin: 0 0 8px 0;
  font-size: 13px;
  font-weight: 400;
  color: #666;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 收藏 */
.like-box {
  display: flex;
  align-items: center;
  gap: 6px;
}
.good {
  width: 20px;
  height: 20px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.good:hover {
  transform: scale(1.15);
}
.likes {
  font-size: 13px;
  color: #999;
}
</style>
