<!-- 详情 + follow + 讨论帖 + 取景地 -->
<!-- 新增发帖 -->
<template>
  <div class="page">
    <!-- 详情介绍 -->
    <div v-if="anime" class="detail">
      <!-- 图片 -->
      <div class="coverwrap">
        <img v-lazy="anime.cover" class="cover" :alt="anime.title" />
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
    <div class="publish" v-if="userStore.token">
      <el-form :model="form" ref="formRef" :rules="rules">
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
      <a v-if="loading" class="empty">加载中...</a>
      <a v-else-if="!postStore.postList.length" class="empty">没有相关帖子</a>
      <PostCard v-else v-for="post of postStore.postList" :key="post.id" :post="post" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { reactive, ref, onMounted, computed } from 'vue'
import { useInteractionStore } from '@/stores/interaction'
import { useUserStore } from '@/stores/user'
import type { FormInstance, FormRules } from 'element-plus'
import { usePostStore } from '@/stores/post'
import { useAnimeStore } from '@/stores/anime'
import PostCard from '@/components/PostCard.vue'

// 获取作品id和对象
const route = useRoute()
const router = useRouter()
const animeStore = useAnimeStore()
const animeId = Number(route.params.id)
const anime = computed(() => animeStore.getById(animeId))

const userStore = useUserStore()
const postStore = usePostStore()
const loading = ref(true) // 加载态
// 关注持久化
const interactionStore = useInteractionStore()
const isFollowed = computed(() => interactionStore.followedAnimeIds.includes(animeId))
const followCount = computed(() => (anime.value?.followCount ?? 0) + (isFollowed.value ? 1 : 0))
const switchFollow = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }
  try {
    if (isFollowed.value) await interactionStore.unfollowAnime(animeId)
    else await interactionStore.followAnime(animeId)
  } catch {}
}

// 从后端获取帖子
onMounted(async () => {
  try {
    await Promise.all([
      animeStore.ensureLoaded(),
      postStore.fetchPosts(animeId),
      interactionStore.loadFollows(),
    ])
    if (!animeStore.getById(animeId)) router.replace({ name: 'notFound' })
  } catch {
  } finally {
    loading.value = false
  }
})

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
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  try {
    await postStore.createPost({
      title: form.title,
      content: form.content,
      animeId,
    })
    form.title = ''
    form.content = ''
  } catch {
    return
  }
}
</script>

<style scoped>
/* 详情列表 */
.detail {
  display: flex;
  max-width: 1100px;
  margin: 0 auto;
  padding: 36px;
  gap: 40px;
  background: #fff;
  border-radius: 28px;
  border: 1px solid var(--el-color-primary-light-7);
  box-shadow:
    0 4px 12px rgba(107, 140, 168, 0.06),
    0 16px 40px rgba(107, 140, 168, 0.1);
  transition: all 0.3s ease;
}

.detail:hover {
  box-shadow:
    0 8px 20px rgba(107, 140, 168, 0.08),
    0 24px 56px rgba(107, 140, 168, 0.14);
  transform: translateY(-6px);
}

/* 封面区域 */
.coverwrap {
  flex: 0 0 280px;
  position: relative;
}

.cover {
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 18px;
  object-fit: cover;
  box-shadow:
    0 8px 20px rgba(107, 140, 168, 0.12),
    0 20px 44px rgba(107, 140, 168, 0.16);
  display: block;
  transition: all 0.3s ease;
}

.cover:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow:
    0 12px 28px rgba(107, 140, 168, 0.14),
    0 32px 64px rgba(107, 140, 168, 0.2);
}

/* 信息区域 */
.information {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

/* 标题+标签 */
.base {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--el-color-primary-light-7);
}

.animetitle {
  margin: 0;
  font-size: 32px;
  font-weight: 800;
  background: linear-gradient(
    135deg,
    var(--el-color-primary-dark-2) 0%,
    var(--el-color-primary) 60%,
    var(--el-color-primary-light-3) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
  line-height: 1.25;
}

.tags {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tagitem {
  border: 1px solid var(--el-color-primary-light-5);
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary-dark-2);
  font-weight: 600;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.tagitem:hover {
  background: var(--el-color-primary);
  border-color: var(--el-color-primary);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(107, 140, 168, 0.3);
}

/* 角色列表 */
.charas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 18px 20px;
  margin: 0;
  background: linear-gradient(
    135deg,
    var(--el-color-primary-light-9) 0%,
    var(--el-color-primary-light-8) 100%
  );
  border-radius: 16px;
  border: 1px solid var(--el-color-primary-light-7);
}

.charaitem {
  margin: 0;
  padding: 7px 16px;
  background: #fff;
  color: var(--el-color-primary-dark-2);
  font-size: 13px;
  font-weight: 600;
  border-radius: 24px;
  border: 1px solid var(--el-color-primary-light-5);
  box-shadow: 0 2px 6px rgba(107, 140, 168, 0.08);
  transition: all 0.3s ease;
}

.charaitem:hover {
  background: var(--el-color-primary);
  color: #fff;
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(107, 140, 168, 0.3);
}

/* 简介 */
.descbox {
  background: var(--el-color-info-light-8);
  border-left: 4px solid var(--el-color-info);
  border-radius: 0 16px 16px 0;
  padding: 22px 26px;
  position: relative;
}

.desc {
  margin: 0;
  color: var(--el-color-primary-dark-2);
  line-height: 1.9;
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.2px;
}

/* Follow 按钮 */
.followbut {
  margin-left: auto;
  border-radius: 12px;
  padding: 10px 26px;
  font-weight: 700;
  letter-spacing: 1px;
  font-size: 13px;
  border: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Follow人数 */
.follow-count {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 10px;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  min-width: 28px;
  text-align: center;
}

/* 发帖区域 */
.publish {
  max-width: 1100px;
  margin: 28px auto 0;
  padding: 28px 32px;
  background: #fff;
  border-radius: 24px;
  border: 1px solid var(--el-color-primary-light-7);
  box-shadow:
    0 4px 12px rgba(107, 140, 168, 0.06),
    0 12px 32px rgba(107, 140, 168, 0.08);
}

.publish :deep(.el-button) {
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

.publish :deep(.el-button:hover) {
  box-shadow: 0 6px 20px rgba(107, 140, 168, 0.4);
  transform: translateY(-2px);
}

/* 帖子列表 */
.posts {
  display: flex;
  flex-direction: column;
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 0 0;
  gap: 20px;
}
</style>
