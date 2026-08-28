<template>
  <div class="card" @click="GetDetail">
    <p class="author">{{ post.author }}</p>
    <h2 class="title">{{ post.title }}</h2>
    <p class="content">{{ post.content }}</p>
    <p class="likes">点赞 {{ post.likes }}</p>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()

interface Post {
  id: number
  title: string
  content: string
  animeId: number
  author: string
  likes: number
}
const props = defineProps<{ post: Post }>()

const GetDetail = () => {
  router.push(`/post/${props.post.id}`)
}
</script>

<style scoped>
.card {
  border-radius: 12px;
  background: #fff;
  padding: 20px;
  cursor: pointer;
  transition: transform 0.2s;
  position: relative;
}
.card:hover {
  transform: translateY(-4px); /* 向上浮*/
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}
.author {
  display: inline-block;
  max-width: 30%;
  padding: 8px;
  margin: 0%;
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
  font-size: 16px;
}
.content {
  font-size: x-small;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.likes {
  position: absolute;
  bottom: 8px;
  right: 20px;
  margin: 0;
  font-size: x-small;
  color: #999;
}
</style>
