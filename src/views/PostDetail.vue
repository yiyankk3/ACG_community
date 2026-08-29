<!-- 帖子详情 + 评论 + 点赞-->
<template>
  <div class="page">
    <div class="info">
      <div class="base">
        <h2 class="pauthor">{{ post.author }}</h2>
        <p class="ptitle">{{ post.title }}</p>
        <p class="pcontent">{{ post.content }}</p>
        <img :src="isLiked ? good : ungood" @click="SwitchGood" class="good" />
        <p class="likes">{{ likeCount }}</p>
      </div>

      <div class="comments">
        <div v-for="comment of post.comments" :key="comment.id" class="comment">
          <h2 class="author">{{ comment.author }}</h2>
          <p class="ccontent">{{ comment.content }}</p>
          <p class="likes">{{ comment.likes }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLikeStore } from '@/stores/like'
import { usePostLike } from '@/composables/PostLike'
import PostList from '@/mock/posts.json'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'

const route = useRoute()
const postId = Number(route.params.id)
const post = PostList.find((a) => a.id === postId)

// 点赞模块
const likeStore = useLikeStore()

// 帖子点赞模块：复用组合式函数
const { isLiked, likeCount, SwitchGood } = usePostLike(postId, post.likes)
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
.ptitle {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--el-color-primary-dark-2);
  letter-spacing: 0.3px;
}
.pcontent {
  margin: 0;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.9;
  color: var(--el-color-primary);
}
.comment {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--el-color-primary-light-5);
  position: relative;
  padding: 0px 10px 20px;
}
</style>
