<!-- 帖子详情 + 评论 + 点赞-->
<template>
  <div class="page">
    <p v-if="loading" class="empty">加载中...</p>
    <div v-else-if="post" class="info">
      <div class="base">
        <h2 class="author">{{ post.user.nickname }}</h2>
        <span class="spottag" v-if="post.spot">📍{{ post.spot.name }}</span>
        <p class="title">{{ post.title }}</p>
        <p class="content">{{ post.content }}</p>
        <div v-if="images.length" class="images" :class="{ single: images.length === 1 }">
          <el-image
            v-for="(img, i) of images"
            :key="img"
            :src="img"
            :preview-src-list="images"
            :initial-index="i"
            fit="cover"
            class="post-img"
            preview-teleported
            @click.stop
          />
        </div>
        <div class="like-box">
          <img :src="isLiked ? good : ungood" @click="switchGood" class="good" alt="点赞" />
          <span class="likes">{{ likeCount }}</span>
        </div>
      </div>
      <div class="input">
        <el-form :model="form" :rules="rules" ref="formRef" v-if="userStore.token">
          <el-form-item prop="content">
            <el-input v-model="form.content" type="textarea" :row="2" placeholder="写点什么吧" />
            <el-button class="inputbut" @click="submitComment">发送</el-button>
          </el-form-item>
        </el-form>
      </div>
      <p v-if="!allcomment.length" class="empty">还没有评论,留下你的评论吧!</p>
      <CommentCard v-else v-for="comment of allcomment" :key="comment.id" :comment="comment" />
    </div>
    <p v-else class="empty">帖子不存在</p>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router'
import { useInteractionStore } from '@/stores/interaction'
import { usePostStore } from '@/stores/post'
import { useUserStore } from '@/stores/user'
import { computed, ref, reactive, onMounted } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'
import CommentCard from '@/components/CommentCard.vue'

const route = useRoute()
const router = useRouter()
const postStore = usePostStore()
const userStore = useUserStore()
const interactionStore = useInteractionStore()
const loading = ref(true)

const postId = Number(route.params.id)
const post = computed(() => postStore.currentPost)
const images = computed(() => post.value?.images ?? [])
const allcomment = computed(() => post.value?.comments ?? [])

onMounted(async () => {
  postStore.currentPost = null // 防止残留上个帖子的数据
  try {
    await postStore.fetchPostDetail(postId)
  } catch (error) {
    // 只有 404 才代表"资源不存在"，跳统一 404 页；
    // 断网/500 不能当成 404，留给拦截器提示 + 页面显示"加载失败"
    if ((error as any)?.response?.status === 404) {
      router.replace({ name: 'notFound' })
    }
  } finally {
    loading.value = false
  }
})

// 帖子点赞
const isLiked = computed(() => post.value?.likedByMe ?? false)
const likeCount = computed(() => post.value?.likes ?? 0)

const switchGood = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }
  if (!post.value) return
  try {
    const result = isLiked.value
      ? await interactionStore.unlikePost(post.value.id)
      : await interactionStore.likePost(post.value.id)
    post.value.likedByMe = result.liked
    post.value.likes = result.likes
  } catch {}
}

// 发评论
// 表单引用
const formRef = ref<FormInstance>()
// 响应式表单数据
const form = reactive({ content: '' })
// 表单校验
const rules: FormRules = {
  content: [
    { required: true, message: '请输入内容', trigger: 'blur' },
    { max: 600, message: '评论不能超过600个字符', trigger: 'blur' },
  ],
}

const submitComment = async () => {
  if (!formRef.value) return // 表单实例是否挂载
  try {
    await formRef.value.validate() // 表单整体校验await，等待校验结果，失败->停止
  } catch {
    return
  }
  try {
    postStore.createComment(postId, form.content)
    form.content = ''
  } catch {
    return
  }
}
</script>

<style scoped>
/* 帖子详情 */
.info {
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 20px;
}

/* 基本信息 */
.base {
  display: flex;
  flex-direction: column;
  gap: 10px;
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

/* 作者 */
.author {
  display: inline-block;
  align-self: flex-start;
  max-width: 100%;
  font-size: 15px;
  font-weight: 500;
  padding: 3px 12px;
  background: var(--el-color-primary-light-9);
  border-radius: 8px;
  color: var(--el-color-primary-dark-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 帖子标题 */
.title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  color: #333;
  letter-spacing: 0.3px;
  overflow-wrap: anywhere;
}

/* 帖子内容 */
.content {
  margin: 0;
  color: #666;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.9;
  overflow-wrap: anywhere;
}

/* 评论区域 */
.input {
  display: flex;
  flex-direction: column;
}
.input :deep(.el-button) {
  margin-top: 10px;
  border-radius: 20px;
  padding: 10px 32px;
  font-weight: 600;
  letter-spacing: 1px;
  border: none;
  color: #fff;
  background: var(--el-color-primary);
  box-shadow: 0 4px 14px rgba(107, 140, 168, 0.3);
  transition: all 0.3s ease;
}
.input :deep(.el-button:hover) {
  box-shadow: 0 6px 20px rgba(107, 140, 168, 0.4);
  transform: translateY(-2px);
}

.images {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  max-width: 720px;
  margin: 4px 0;
}
.images .post-img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  display: block;
  object-fit: cover;
}
.images.single {
  grid-template-columns: 1fr;
  max-width: 200px;
}

/* 点赞 */
.like-box {
  display: flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
}
.good {
  width: 22px;
  height: 22px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.good:hover {
  transform: scale(1.1);
}
.likes {
  font-size: 14px;
  color: #999;
}
.spottag {
  display: inline-block;
  align-self: flex-start;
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
