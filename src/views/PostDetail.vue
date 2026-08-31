<!-- 帖子详情 + 评论 + 点赞-->
<template>
  <div class="page">
    <div class="info">
      <div class="base">
        <h2 class="author">{{ post.author }}</h2>
        <p class="title">{{ post.title }}</p>
        <p class="content">{{ post.content }}</p>
        <img :src="isLiked ? good : ungood" @click="SwitchGood" class="good" />
        <p class="likes">{{ likeCount }}</p>
      </div>
      <CommentCard
        v-for="comment of post.comments"
        :key="comment.id"
        :comment="comment"
        :pid="post.id"
      />
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useToggle } from '@/composables/useToggle'
import PostList from '@/mock/posts.json'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'
import CommentCard from '@/components/CommentCard.vue'
import { useInputTag } from 'element-plus/es/components/input-tag/src/composables/use-input-tag.mjs'
import { useInteractionStore } from '@/stores/interaction'

const route = useRoute()
const postId = Number(route.params.id)
const post = PostList.find((a) => a.id === postId)

const interactionStore = useInteractionStore()
const {
  isActive: isLiked,
  count: likeCount,
  toggle: SwitchGood,
} = useToggle(postId, post.likes, {
  isActive: interactionStore.isPostLiked,
  toggle: interactionStore.togglePostLike,
})
</script>

<style scoped>
.info {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 800px;
  margin: 0 auto;
  min-width: 0;
}
.base {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 0px 15px 35px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(107, 140, 168, 0.08);
  border: 1px solid rgba(107, 140, 168, 0.1);
  position: relative;
  transition: box-shadow 0.3s ease;
}
.base:hover {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}
.author {
  display: inline-block;
  max-width: 30%;
  padding: 8px;
  background: var(--el-color-primary-light-9);
  border-radius: 8px;
  color: var(--el-color-primary-dark-2);
  font-size: small;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--el-color-primary-dark-2);
  letter-spacing: 0.3px;
}
.content {
  margin: 0;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.9;
  color: var(--el-color-primary);
}
</style>
