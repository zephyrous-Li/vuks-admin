<template>
  <div class="error-page">
    <h1>404</h1>
    <p>页面未找到</p>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.error-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
}

error-page h1 {
  font-size: 6rem;
  margin: 0;
  color: #1890ff;
}

error-page p {
  font-size: 1.5rem;
  margin: 1rem 0 2rem;
  color: #666;
}

error-page a {
  color: #1890ff;
  text-decoration: none;
  font-size: 1.2rem;
}

error-page a:hover {
  text-decoration: underline;
}
</style>