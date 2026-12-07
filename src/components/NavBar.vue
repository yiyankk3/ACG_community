<!-- 品牌 + 导航 + 用户区 -->
<template>
  <header class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="brand">
        <span class="brand-mark">A</span>
        <span class="brand-name">ACG 社区</span>
      </RouterLink>
      <nav class="links">
        <RouterLink to="/" class="link" :class="{ active: route.path === '/' }">首页</RouterLink>
        <RouterLink to="/spot" class="link" :class="{ active: route.path.startsWith('/spot') }"
          >圣地巡礼</RouterLink
        >
      </nav>
      <div class="user">
        <RouterLink v-if="!userStore.token" to="/login" class="login-btn">登录</RouterLink>
        <el-dropdown v-else trigger="click" @command="handleCommand">
          <span class="user-entry">
            <el-avatar :size="28" class="avatar">{{ avatarText }}</el-avatar>
            <span class="nickname">{{ userStore.username }}</span>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人主页</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction'

const userStore = useUserStore()
const interactionStore = useInteractionStore()
const route = useRoute()
const router = useRouter()

const avatarText = computed(() => (userStore.username || 'U').slice(0, 1).toUpperCase())

const handleCommand = (command) => {
  if (command === 'profile') {
    router.push('/profile')
    return
  }
  userStore.removeToken()
  interactionStore.resetUserState() // 清除上个用户状态
  router.push('/')
}
</script>

<style scoped>
/* 导航栏 */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  border-bottom: 1px solid var(--app-border);
}

.navbar-inner {
  display: flex;
  align-items: center;
  gap: 32px;
  max-width: var(--app-max-width);
  height: 60px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

/* 品牌区 */
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 15px;
  font-weight: 800;
}

.brand-name {
  color: var(--app-text);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.2px;
}

/* 菜单 */
.links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.link {
  padding: 6px 12px;
  border-radius: 8px;
  color: #4b5563;
  font-size: 14px;
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.link:hover {
  background: #f3f4f6;
  color: var(--app-text);
}

.link.active {
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary-dark-2);
  font-weight: 600;
}

/* 用户区 */
.user {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.login-btn {
  padding: 7px 18px;
  border-radius: 8px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 14px;
  text-decoration: none;
  transition: background 0.2s ease;
}

.login-btn:hover {
  background: var(--el-color-primary-dark-2);
}

.user-entry {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  outline: none;
}

.avatar {
  background: var(--el-color-primary-light-8);
  color: var(--el-color-primary-dark-2);
  font-weight: 700;
}

.nickname {
  font-size: 14px;
  color: #374151;
}
</style>
