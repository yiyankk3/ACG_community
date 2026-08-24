<!-- Logo + 首页/发布 + 用户区 -->
<template>
  <h2>导航栏目</h2>
  <nav>
    <RouterLink to="/">首页</RouterLink>
    <RouterLink to="/publish">发帖</RouterLink>
    <RouterLink to="/spot">圣地巡礼</RouterLink>
    <RouterLink to="/login">登录</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>

<script setup></script>

<style scoped></style>
