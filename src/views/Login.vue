<!-- 登录 -->
<template>
  <div class="page">
    <div class="base">
      <!-- 校验规则在el-form统一配置，通过prop分发到每个el-form-item-->
      <el-form :model="form" :rules="rules" ref="FormRef">
        <el-form-item label="账号：" prop="username">
          <el-input v-model="form.username" placeholder="账号"></el-input>
        </el-form-item>

        <el-form-item label="密码：" prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码" show-password />
        </el-form-item>

        <el-button type="primary" @click="LoginIn">登录</el-button>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { reactive, ref } from 'vue'

import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useInteractionStore } from '@/stores/interaction'
import { usePostStore } from '@/stores/post'

const userStore = useUserStore()
const interactionStore = useInteractionStore()
const router = useRouter()
const postStore = usePostStore()

// 表单引用
const FormRef = ref<FormInstance>()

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
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, message: '密码至少为8位', trigger: 'blur' },
  ],
}

const LoginIn = async () => {
  if (!FormRef.value) return // 表单实例是否挂载
  await FormRef.value.validate() // 表单整体校验await，等待校验结果，失败->异常，停止
  const token = 'mock-token-' + Date.now() // 假的token
  userStore.SetToken(token, form.username)
  interactionStore.loadAll() //加载当前用户点赞状态
  postStore.loadAll() //加载帖子和评论状态
  router.push('/')
}
</script>

<style scoped></style>
