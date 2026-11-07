<!-- 登录 -->
<template>
  <div class="page">
    <div class="base">
      <!-- 校验规则在el-form统一配置，通过prop分发到每个el-form-item-->
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item label="账号：" prop="username">
          <el-input v-model="form.username" placeholder="账号"></el-input>
        </el-form-item>

        <el-form-item label="密码：" prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码" show-password />
        </el-form-item>

        <el-button type="primary" @click="loginIn">登录</el-button>

        <div class="register">
          <span class="info">没有账号？</span>
          <router-link to="/register" class="toRegister">前往注册</router-link>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { reactive, ref } from 'vue'
import type { User } from '@/types'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction'
import request from '@/utils/request'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const interactionStore = useInteractionStore()
const router = useRouter()

// 表单引用
const formRef = ref<FormInstance>()

// 响应式表单数据
const form = reactive({
  username: '',
  password: '',
})

// 校验规则
// FormRules：类型注解
const rules: FormRules = {
  username: [
    // required:true 非空校验
    // trigger:'blur' blur（失焦）时触发校验
    { required: true, message: '请输入账号', trigger: 'blur' },
    { max: 50, message: '账号不能超过50个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { max: 72, message: '密码不能超过72位', trigger: 'blur' },
  ],
}

const loginIn = async () => {
  if (!formRef.value) return // 表单实例是否挂载
  try {
    await formRef.value.validate() // 表单整体校验await，等待校验结果，失败->异常，停止
  } catch {
    return
  }
  try {
    const data = await request.post<never, { token: string; user: User }>('/auth/login', {
      username: form.username,
      password: form.password,
    })
    userStore.setLogin(data.token, data.user)
    interactionStore.loadAll()
    ElMessage.success('登陆成功')
    router.push('/')
  } catch {}
}
</script>

<style scoped>
/* 表单卡片 */
.base {
  box-sizing: border-box;
  max-width: 420px;
  margin: 60px auto;
  padding: 32px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 28px rgba(107, 140, 168, 0.12);
}

.register {
  display: block;
  margin-top: 10px;
  text-decoration: none;
  font-size: 13px;
}
.info {
  color: var(--el-text-color-secondary);
}
.toRegister {
  color: var(--el-color-primary);
}
</style>
