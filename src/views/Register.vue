<template>
  <div class="page">
    <div class="base">
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item label="账号：" prop="username">
          <el-input v-model="form.username" placeholder="账号"></el-input>
        </el-form-item>

        <el-form-item label="昵称：" prop="nickname">
          <el-input v-model="form.nickname" placeholder="昵称"></el-input>
        </el-form-item>

        <el-form-item label="密码：" prop="password">
          <el-input v-model="form.password" placeholder="密码" type="password" show-password />
        </el-form-item>

        <el-form-item label="确认：" prop="confirmPassword">
          <el-input
            v-model="form.confirmPassword"
            placeholder="请重新输入密码"
            type="password"
            show-password
          />
        </el-form-item>

        <el-button type="primary" @click="registerIn">注册</el-button>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

// 表单引用
const formRef = ref<FormInstance>()

// 响应式表单数据
const form = reactive({
  username: '',
  nickname: '',
  password: '',
  confirmPassword: '',
})

// 校验规则
const rules: FormRules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码' },
    { min: 6, trigger: 'blur', message: '密码至少6位' },
  ],
  confirmPassword: [
    { required: true, message: '请重新输入密码进行确认' },
    {
      validator: (rule, value, callback) => {
        value === form.password ? callback() : callback(new Error('两次输入的密码不一致'))
      },
      trigger: 'blur',
    },
  ],
}

const registerIn = async () => {
  if (!formRef.value) return // 表单实例是否挂载
  try {
    await formRef.value.validate() // 表单整体校验await，等待校验结果，失败->异常，停止
  } catch {
    return
  }

  try {
    await axios.post('http://localhost:3000/auth/register', {
      username: form.username,
      nickname: form.nickname,
      password: form.password,
    })
    ElMessage.success('注册成功')
    router.push('/login')
  } catch (err: any) {
    ElMessage.error(err.response?.status === 409 ? '账号已存在' : '注册失败，请重新输入')
  }
}
</script>

<style scoped></style>
