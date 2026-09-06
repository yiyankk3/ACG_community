<template>
  <div class="card" @click="GetDetail">
    <p class="author">{{ post.author }}</p>
    <h2 class="title">{{ post.title }}</h2>
    <p class="content">{{ post.content }}</p>
    <div class="like-box">
      <img v-lazy="isLiked ? good : ungood" @click.stop="SwitchGood" class="good" />
      <span class="likes">{{ likeCount }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useToggle } from '@/composables/useToggle'
import { useInteractionStore } from '@/stores/interaction'
import type { Post } from '@/types/index'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

const router = useRouter()
const interactionStore = useInteractionStore()
const props = defineProps<{ post: Post }>()

const GetDetail = () => {
  router.push(`/post/${props.post.id}`)
}

// 帖子点赞模块：复用组合式函数
const {
  isActive: isLiked,
  count: likeCount,
  toggle: SwitchGood,
} = useToggle(props.post.id, props.post.likes, {
  isActive: interactionStore.isPostLiked,
  toggle: interactionStore.togglePostLike,
})
</script>

<style scoped>
/* 帖子卡片 */
.card {
  border-radius: 12px;
  background: #fff;
  padding: 10px 15px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: transform 0.2s;
  position: relative;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24);
}

/* 作者 */
.author {
  display: inline-block;
  align-self: flex-start;
  font-size: 15px;
  font-weight: 500;
  padding: 3px 12px;
  background: var(--el-color-primary-light-9);
  border-radius: 8px;
  color: var(--el-color-primary-dark-2);
  font-size: small;
  font-weight: 500;
}

/* 标题 */
.title {
  color: #333;
  font-size: 16px;
}

/* 帖子内容 */
.content {
  font-size: x-small;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
