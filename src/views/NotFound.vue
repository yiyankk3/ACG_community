<!-- 404提示页 -->
<template>
  <div class="not-found">
    <h1>404</h1>
    <p>页面走丢了</p>
    <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
  </div>
</template>

<script setup></script>

<style scoped>
h1 {
  color: red;
}
</style>
