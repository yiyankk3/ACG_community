<template>
  <div class="comment">
    <h2 class="author">{{ comment.user.nickname }}</h2>
    <p class="content">{{ comment.content }}</p>
    <div class="like-box">
      <img :src="isLiked ? good : ungood" @click="switchGood" class="good" alt="点赞" />
      <p class="likes">{{ comment.likes }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useInteractionStore } from '@/stores/interaction'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import type { Comment } from '@/types/index'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

const props = defineProps<{ comment: Comment }>()
const interactionStore = useInteractionStore()
const userStore = useUserStore()
const router = useRouter()

const isLiked = computed(() => props.comment.likedByMe ?? false)
const switchGood = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }
  try {
    // liked=true走unlike
    const result = isLiked.value
      ? await interactionStore.unlikeComment(props.comment.id)
      : await interactionStore.likeComment(props.comment.id)
    props.comment.likes = result.likes
    props.comment.likedByMe = result.liked
  } catch {}
}
</script>

<style scoped>
/* 评论卡片 */
.comment {
  position: relative;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--el-color-primary-light-5);
  padding: 0px 10px 20px;
  margin-bottom: 10px;
}

/* 作者 */
.author {
  align-self: flex-start;
  max-width: 100%;
  font-size: 15px;
  font-weight: 500;
  padding: 3px 12px;
  color: #fff;
  border-radius: 8px;
  background: var(--el-color-primary-light-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 内容 */
.content {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  overflow-wrap: anywhere;
}
</style>
