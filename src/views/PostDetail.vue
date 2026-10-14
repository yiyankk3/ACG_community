<!-- 帖子详情 + 评论 + 点赞-->
<template>
  <div class="page">
    <div v-if="post" class="info">
      <div class="base">
        <h2 class="author">{{ userStore.userById(post.userId)?.nickname ?? '未知用户' }}</h2>
        <p class="title">{{ post.title }}</p>
        <p class="content">{{ post.content }}</p>
        <div class="like-box">
          <img :src="isLiked ? good : ungood" @click="switchGood" class="good" alt="点赞" />
          <span class="likes">{{ likeCount }}</span>
        </div>
      </div>
      <div class="input">
        <el-form :model="form" :rules="rules" ref="formRef" v-if="userStore.token">
          <el-form-item prop="content">
            <el-input
              v-model="form.content"
              type="textarea"
              :rows="2"
              placeholder="写点什么吧..."
            />
            <el-button class="inputbut" @click="submitComment">发送</el-button>
          </el-form-item>
        </el-form>
      </div>

      <CommentCard
        v-for="comment of allComment"
        :key="comment.id"
        :comment="comment"
        :pid="post.id"
      />
    </div>
    <p v-else class="empty">帖子不存在</p>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useToggle } from '@/composables/useToggle'
import { useInteractionStore } from '@/stores/interaction'
import { useUserStore } from '@/stores/user'
import { usePostStore } from '@/stores/post'
import { ref, reactive, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import PostList from '@/mock/posts.json'
import good from '@/icon/good.png'
import ungood from '@/icon/ungood.png'
import CommentCard from '@/components/CommentCard.vue'

const route = useRoute()
const userStore = useUserStore()
const postStore = usePostStore()

const postId = Number(route.params.id)
const post = computed(() => [...PostList, ...postStore.userPost].find((a) => a.id === postId)!)

// 帖子点赞+持久化
const interactionStore = useInteractionStore()
const {
  isActive: isLiked,
  count: likeCount,
  toggle: switchGood,
} = useToggle(postId, post.value?.likes ?? 0, {
  isActive: interactionStore.isPostLiked,
  toggle: interactionStore.togglePostLike,
})

// 评论(持久化）
const allComment = computed(() => [
  ...(post.value?.comments ?? []), // mock 原始评论在前
  ...(postStore.userComment[postId] || []), // 用户新增评论在后
])

// 表单引用
const formRef = ref<FormInstance>()
// 响应式表单数据
const form = reactive({ content: '' })
// 校验规则
// FormRules：类型注解
const rules: FormRules = {
  // required:true 非空校验
  // trigger:'blur' blur（失焦）时触发校验
  content: { required: true, message: '请输入内容', trigger: 'blur' },
}
const submitComment = async () => {
  if (!formRef.value) return // 表单实例是否挂载
  await formRef.value.validate() // 表单整体校验await，等待校验结果，失败->异常，停止
  postStore.addComment(postId, {
    id: Date.now(),
    userId: userStore.currentId!,
    content: form.content,
    likes: 0,
  })
  form.content = ''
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
  font-size: 15px;
  font-weight: 500;
  padding: 3px 12px;
  background: var(--el-color-primary-light-9);
  border-radius: 8px;
  color: var(--el-color-primary-dark-2);
}

/* 帖子标题 */
.title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  color: #333;
  letter-spacing: 0.3px;
}

/* 帖子内容 */
.content {
  margin: 0;
  color: #666;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.9;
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
</style>
