<template>
  <div class="comment">
    <h2 class="author">{{ comment.author }}</h2>
    <p class="content">{{ comment.content }}</p>
    <img :src="isLiked ? good : ungood" @click="SwitchGood" class="good" />
    <p class="likes">{{ likeCount }}</p>
  </div>
</template>

<script setup lang="ts">
import { useInteractionStore } from '@/stores/interaction'
import { useToggle } from '@/composables/useToggle'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

interface Comment {
  id: number
  author: string
  content: string
  likes: number
}
const props = defineProps<{ comment: Comment; pid: number }>()

const interactionStore = useInteractionStore()
const key = `${props.pid}_${props.comment.id}`
const {
  isActive: isLiked,
  count: likeCount,
  toggle: SwitchGood,
} = useToggle(key, props.comment.likes, {
  isActive: interactionStore.isCommentLiked,
  toggle: interactionStore.toggleCommentLike,
})
</script>

<style scoped>
.comment {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--el-color-primary-light-5);
  position: relative;
  padding: 0px 10px 20px;
}
.author {
  padding: 5px;
  max-width: 30%;
  font-size: small;
  color: #fff;
  background: var(--el-color-primary);
  border-radius: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
