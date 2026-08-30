<template>
  <div class="comment">
    <h2 class="author">{{ comment.author }}</h2>
    <p class="content">{{ comment.content }}</p>
    <img :src="isLiked ? good : ungood" @click="SwitchGood" class="good" />
    <p class="likes">{{ likeCount }}</p>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { useLikeStore } from '@/stores/like'
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

interface Comment {
  id: number
  author: string
  content: string
  likes: number
}
const props = defineProps<{ comment: Comment; pid: number }>()

// 评论点赞模块
const userStore = useUserStore()
const likeStore = useLikeStore()
const router = useRouter()
const isLiked = computed(() => likeStore.isCommentLiked(props.pid, props.comment.id))
const likeCount = computed(() => props.comment.likes + (isLiked.value ? 1 : 0))
const SwitchGood = () => {
  if (!userStore.username) {
    router.push('/login')
    return
  }
  likeStore.switchCommentLike(props.pid, props.comment.id)
}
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
