<!-- 作品卡片：封面 + 标题 + 标签 -->
<template>
  <div class="card" @click="GetDetail">
    <img :src="anime.cover" class="cover" :alt="anime.title" />
    <h3 class="title">{{ anime.title }}</h3>
    <div class="tags">
      <el-tag v-for="tag of anime.tags" :key="tag" size="small">#{{ tag }}</el-tag>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()

// Anime接口
interface Anime {
  id: number
  title: string
  cover: string
  tags: string[]
}
const props = defineProps<{ anime: Anime }>() // 类型声明

const GetDetail = () => {
  router.push(`/anime/${props.anime.id}`)
}
</script>

<style scoped>
.card {
  border-radius: 12px;
  background: #fff;
  padding: 20px;
  cursor: pointer;
  transition: transform 0.2s;
  /* overflow: hidden; */
}
.card:hover {
  transform: translateY(-4px); /* 向上浮*/
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}
.cover {
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
  display: block;
}
.title {
  font-size: 16px;
}
.tag {
  display: flex;
  flex-wrap: wrap; /*行满换行*/
  gap: 6px;
}
</style>
