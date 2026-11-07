<template>
  <div class="card" @click="getDetail">
    <div class="media">
      <img v-if="images.length" v-lazy="images[0]" class="cover" alt="帖子图片" />
      <div v-else class="text-cover" :class="{ short: post.content.length < 20 }">
        {{ post.content }}
      </div>
    </div>
    <div class="spotinfo">
      <span v-if="post.spot" class="spottag">📍{{ post.spot.name }}</span>
    </div>
    <h3 class="title">{{ post.title }}</h3>
    <div class="meta">
      <span class="author">{{ post.user.nickname }}</span>
      <div class="like-box">
        <img :src="isLiked ? good : ungood" @click.stop="switchGood" class="good" alt="点赞" />
        <span class="likes">{{ post.likes }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { useInteractionStore } from '@/stores/interaction'
import { useUserStore } from '@/stores/user'
import type { Post } from '@/types/index'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

const router = useRouter()
const interactionStore = useInteractionStore()
const userStore = useUserStore()
const props = defineProps<{ post: Post }>()
const images = computed(() => props.post.images ?? [])

// 帖子点赞
const isLiked = computed(() => props.post.likedByMe ?? false)
const switchGood = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }
  try {
    const result = isLiked.value
      ? await interactionStore.unlikePost(props.post.id)
      : await interactionStore.likePost(props.post.id)
    props.post.likes = result.likes
    props.post.likedByMe = result.liked
  } catch {}
}

const getDetail = () => {
  router.push(`/post/${props.post.id}`)
}
</script>

<style scoped>
/* 帖子卡片 */
.card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

/* 封面区：有图显示第一张，无图显示内容 */
.media {
  width: 100%;
  aspect-ratio: 1; /* 正方形 */
  border-radius: 10px;
  overflow: hidden; /* 隐藏超出部分 */
  background: var(--el-color-primary-light-9);
}
.cover {
  /* 显示为media的`aspect-ratio`+填满容器 */
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.text-cover {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 14px;
  background: linear-gradient(
    135deg,
    var(--el-color-primary-light-9),
    var(--el-color-primary-light-8)
  );
  color: #666;
  font-size: 13px;
  line-height: 1.7;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 6;
  -webkit-box-orient: vertical;
}
.text-cover.short {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: var(--el-color-primary-dark-2);
  line-height: 1.6;
}

/* 标题 */
.title {
  margin: 12px 0 10px;
  color: #333;
  font-size: 15px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 底部：左作者，右点赞 */
.meta {
  /* 不管上面内容有多少，都保持在卡片底部 */
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.author {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 10px;
  background: var(--el-color-primary-light-9);
  border-radius: 6px;
  color: var(--el-color-primary-dark-2);
  max-width: 60%; /* 最大宽度为底栏60% */
  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis; /* 裁剪显示省略号 */
  white-space: nowrap; /* 不换行 */
}

/* 点赞（覆盖全局 .like-box 的 absolute 定位，保持在 meta 行内） */
.like-box {
  position: static;
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0; /* 不压缩 */
}
.good {
  width: 18px;
  height: 18px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.good:hover {
  transform: scale(1.15);
}
.likes {
  font-size: 12px;
  color: #999;
}

.spotinfo {
  margin: 8px 0px 0px;
}
.spottag {
  display: inline-block;
  max-width: 100%;
  font-size: 12px;
  font-weight: 500;
  padding: 2px 10px;
  background: var(--el-color-info-light-9);
  border-radius: 6px;
  color: var(--el-color-info-dark-2);

  overflow: hidden; /* 隐藏超出部分 */
  text-overflow: ellipsis; /* 裁剪显示省略号 */
  white-space: nowrap; /* 不换行 */
}
</style>
