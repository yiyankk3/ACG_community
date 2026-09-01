<!-- 详情 + follow + 讨论帖 + 取景地 -->
<!-- 新增发帖 -->
<template>
  <div class="page">
    <!-- 详情介绍 -->
    <div v-if="anime" class="detail">
      <!-- 图片 -->
      <div class="coverwrap">
        <img :src="anime.cover" class="cover" :alt="anime.title" />
      </div>

      <!-- 信息 -->
      <div class="information">
        <!-- 基础信息:标题+标签 -->
        <div class="base">
          <h1 class="animetitle">{{ anime.title }}</h1>
          <div class="tags">
            <el-tag v-for="tag of anime.tags" :key="tag" class="tagitem">#{{ tag }}</el-tag>
          </div>
          <!-- follow按钮 -->
          <div class="followbut">
            <el-button @click="switchFollow" :type="isFollowed ? 'info' : 'primary'">
              {{ isFollowed ? 'UNFOLLOW' : 'FOLLOW' }}
              <span class="follow-count">{{ followCount }}</span>
            </el-button>
          </div>
        </div>

        <!-- 角色 -->
        <div class="charas">
          <p v-for="chara of anime.character" :key="chara" class="charaitem">{{ chara }}</p>
        </div>

        <!-- 简介 -->
        <div class="descbox">
          <p class="desc">简介: {{ anime.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 发帖 -->
    <div class="publish">
      <el-form :model="form" ref="formRef" :rules="rules" v-if="userStore.username">
        <el-form-item prop="title" class="title">
          <el-input v-model="form.title" placeholder="标题" />
        </el-form-item>
        <el-form-item prop="content" class="content">
          <el-input v-model="form.content" type="textarea" :rows="3" placeholder="内容" />
        </el-form-item>
        <el-button @click="submitPublish">发布</el-button>
      </el-form>
    </div>

    <!-- 讨论贴 -->
    <div class="posts">
      <a v-if="!targetPost.length" class="empty">没有相关帖子</a>
      <PostCard v-else v-for="post of targetPost" :key="post.id" :post="post" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed, reactive, ref } from 'vue'
import { useToggle } from '@/composables/useToggle'
import { useInteractionStore } from '@/stores/interaction'
import { useUserStore } from '@/stores/user'
import type { FormInstance, FormRules } from 'element-plus'
import { usePostStore } from '@/stores/post'

import AnimeList from '@/mock/anime.json'
import PostList from '@/mock/posts.json'
import PostCard from '@/components/PostCard.vue'

const postList = reactive(PostList)

// 获取作品id和对象
const route = useRoute()
const animeId = Number(route.params.id)
const anime = reactive(AnimeList.find((a) => a.id === animeId)!)
const userStore = useUserStore()
const postStore = usePostStore()

const allPost = computed(() => [...postStore.userPost, ...PostList])
const targetPost = computed(() => allPost.value.filter((a) => a.animeId === animeId))

// 发帖（持久化）
// 表单实例引用
const formRef = ref<FormInstance>()
// 响应式表单数据
const form = reactive({ title: '', content: '' })
// 校验规则
const rules: FormRules = {
  title: {
    required: true,
    message: '请输入标题',
    trigger: 'blur',
  },
  content: {
    required: true,
    message: '请输入内容',
    trigger: 'blur',
  },
}
const submitPublish = async () => {
  // 表单实例是否挂载
  if (!formRef.value) return
  // 整体校验是否通过
  await formRef.value.validate()
  postStore.addPost({
    id: Date.now(),
    title: form.title,
    content: form.content,
    animeId: animeId,
    author: userStore.username,
    likes: 0,
    comments: [],
  })
  form.title = ''
  form.content = ''
}

// 帖子点赞+持久化
const interactionStore = useInteractionStore()
const {
  isActive: isFollowed,
  count: followCount,
  toggle: switchFollow,
} = useToggle(animeId, anime.followCount, {
  isActive: interactionStore.isFollowed,
  toggle: interactionStore.toggleFollow,
})
</script>

<style scoped>
.detail {
  display: flex;
  max-width: 1100px;
  margin: 0 auto;
  padding: 36px;
  gap: 36px;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 24px rgba(0, 0, 0, 0.06);
}

.detail:hover {
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 12px 32px rgba(0, 0, 0, 0.1);
}

/* 封面区域 */
.coverwrap {
  flex: 0 0 260px;
}

.cover {
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
  display: block;
}

.cover:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.22);
}

/* 信息区域 */
.information {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

/* 标题 + 标签 */
.base {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--el-color-primary-light-7);
}
/* follow人数 */
.follow-count {
  margin-left: 8px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 10px;
}
.animetitle {
  margin: 0;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.tags {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 角色列表 */
.charas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px;
  margin: 0;
  background: var(--el-color-primary-light-9);
  border-radius: 14px;
  border: 1px solid var(--el-color-primary-light-7);
}

.charaitem {
  margin: 0;
  padding: 6px 14px;
  background: #fff;
  color: var(--el-color-primary);
  font-size: 13px;
  font-weight: 500;
  border-radius: 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.charaitem:hover {
  background: var(--el-color-primary);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

/* 简介 */
.descbox {
  background: var(--el-color-info-light-9);
  border-left: 4px solid var(--el-color-info-dark-2);
  border-radius: 0 14px 14px 0;
  padding: 20px 24px;
}

.desc {
  margin: 0;
  color: var(--el-color-primary-dark-2);
  line-height: 1.8;
  font-size: 15px;
}

.posts {
  display: flex;
  flex-direction: column;
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
  gap: 20px;
}
.publish {
  padding-top: 20px;
}
</style>
